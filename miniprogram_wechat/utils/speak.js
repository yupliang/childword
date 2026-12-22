const audio = require("./audio.js");
const settings = require("./settings.js");

const LANG = "en_US";

let manager = null;
let managerReady = false;
let activeSession = null;

function normalizeResult(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s']/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function matchesExpected(result, expectedEn) {
  const got = normalizeResult(result);
  const expect = normalizeResult(expectedEn);
  if (!got || !expect) return false;
  return got === expect;
}

function ensureManager() {
  if (managerReady) return manager;
  try {
    const plugin = requirePlugin("WechatSI");
    manager = plugin.getRecordRecognitionManager();
    managerReady = true;
  } catch (e) {
    manager = null;
    managerReady = false;
  }
  return manager;
}

function softUnavailable(message) {
  wx.showToast({
    title: message || "跟读暂时不可用",
    icon: "none",
    duration: 2000,
  });
}

function discardTempFile(path) {
  if (!path) return;
  try {
    wx.getFileSystemManager().unlink({ filePath: path });
  } catch (e) {}
}

function clearSessionTimers(session) {
  if (session && session.timer) {
    clearTimeout(session.timer);
    session.timer = null;
  }
}

function finishSession(session, payload) {
  if (!session || session.done) return;
  session.done = true;
  clearSessionTimers(session);
  if (activeSession === session) activeSession = null;
  discardTempFile(payload && payload.tempFilePath);
  if (typeof session.onDone === "function") {
    session.onDone(payload);
  }
}

function bindManagerHandlers(mgr) {
  mgr.onStart = function () {
    const session = activeSession;
    if (!session || session.done) return;
    if (typeof session.onStarted === "function") session.onStarted();
  };

  mgr.onStop = function (res) {
    const session = activeSession;
    if (!session || session.done) return;
    const result = (res && res.result) || "";
    const ok = matchesExpected(result, session.expectedEn);
    finishSession(session, {
      ok: ok,
      empty: !normalizeResult(result),
      tempFilePath: res && res.tempFilePath,
    });
  };

  mgr.onError = function () {
    const session = activeSession;
    if (!session || session.done) return;
    finishSession(session, { ok: false, error: true, unavailable: true });
  };
}

function authorizeRecord() {
  return new Promise((resolve) => {
    wx.getSetting({
      success(setting) {
        if (setting.authSetting && setting.authSetting["scope.record"]) {
          resolve(true);
          return;
        }
        wx.authorize({
          scope: "scope.record",
          success() {
            resolve(true);
          },
          fail() {
            resolve(false);
          },
        });
      },
      fail() {
        resolve(false);
      },
    });
  });
}

/**
 * Start a follow-read session for one English word.
 * @param {{ expectedEn: string, onStarted?: Function, onDone: Function }} options
 * @returns {Promise<boolean>} false if could not start
 */
function startSpeak(options) {
  const expectedEn = options && options.expectedEn;
  if (!expectedEn) return Promise.resolve(false);
  const durationMs = (options && options.durationMs) || settings.getRecordMs();

  stopSpeak(true);

  const mgr = ensureManager();
  if (!mgr) {
    softUnavailable("跟读暂时不可用");
    return Promise.resolve(false);
  }

  return authorizeRecord().then((ok) => {
    if (!ok) {
      softUnavailable("需要麦克风才能跟读");
      return false;
    }

    audio.stopAudio();
    bindManagerHandlers(mgr);

    const session = {
      expectedEn: expectedEn,
      onStarted: options.onStarted,
      onDone: options.onDone,
      done: false,
      timer: null,
    };
    activeSession = session;

    try {
      mgr.start({ duration: durationMs, lang: LANG });
    } catch (e) {
      softUnavailable("跟读暂时不可用");
      activeSession = null;
      return false;
    }

    session.timer = setTimeout(() => {
      if (activeSession === session && !session.done) {
        try {
          mgr.stop();
        } catch (err) {}
      }
    }, durationMs + 200);

    return true;
  });
}

function stopSpeak(silent) {
  const session = activeSession;
  const mgr = manager;
  clearSessionTimers(session);

  if (silent) {
    if (session && !session.done) {
      finishSession(session, { ok: false, cancelled: true });
    }
    if (mgr) {
      try {
        mgr.stop();
      } catch (e) {}
    }
    return;
  }

  if (mgr) {
    try {
      mgr.stop();
    } catch (e) {}
  }
}

function isSpeaking() {
  return !!(activeSession && !activeSession.done);
}

module.exports = {
  matchesExpected,
  normalizeResult,
  startSpeak,
  stopSpeak,
  isSpeaking,
};

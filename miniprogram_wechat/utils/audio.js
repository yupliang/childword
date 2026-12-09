const { categories } = require("./data.js");
const praise = require("./praise.js");

// 单词发音：微信同声传译实时合成（不再打包 m4a）
const TTS_LANG = "en_US";
// 合成链接约 3 小时有效，提前 10 分钟视为过期，避免播放时正好失效
const CACHE_MARGIN_MS = 10 * 60 * 1000;
const DEFAULT_TTL_MS = 3 * 60 * 60 * 1000;
const SPEAK_ERROR_TIP = "发音加载失败，请检查网络";

let playGeneration = 0;
let currentAudio = null;
let plugin = null;

const wordById = {};
categories.forEach((cat) => {
  cat.words.forEach((word) => {
    wordById[word.id] = word;
  });
});

// text -> { src, expireAt }，同一个词在有效期内复用，防连点触发限流 (-40001)
const speechCache = {};
// text -> Promise<src>，同一个词的并发请求合并为一次
const pendingSpeech = {};

function getPlugin() {
  if (plugin) return plugin;
  try {
    plugin = requirePlugin("WechatSI");
  } catch (e) {
    plugin = null;
  }
  return plugin;
}

function toExpireAt(expiredTime) {
  if (!expiredTime) return Date.now() + DEFAULT_TTL_MS;
  // 文档为秒级时间戳，兼容毫秒
  return expiredTime < 1e12 ? expiredTime * 1000 : expiredTime;
}

function fetchSpeech(text) {
  const cached = speechCache[text];
  if (cached && cached.expireAt - CACHE_MARGIN_MS > Date.now()) {
    return Promise.resolve(cached.src);
  }
  if (pendingSpeech[text]) return pendingSpeech[text];

  const p = getPlugin();
  if (!p) return Promise.reject(new Error("WechatSI unavailable"));

  const request = new Promise((resolve, reject) => {
    p.textToSpeech({
      lang: TTS_LANG,
      content: text,
      success(res) {
        delete pendingSpeech[text];
        if (!res || res.retcode !== 0 || !res.filename) {
          reject(new Error("tts retcode " + (res && res.retcode)));
          return;
        }
        speechCache[text] = {
          src: res.filename,
          expireAt: toExpireAt(res.expired_time),
        };
        resolve(res.filename);
      },
      fail(err) {
        delete pendingSpeech[text];
        reject(err || new Error("tts fail"));
      },
    });
  });
  pendingSpeech[text] = request;
  return request;
}

function showSpeakError() {
  wx.showToast({
    title: SPEAK_ERROR_TIP,
    icon: "none",
    duration: 2000,
  });
}

function stopAudio() {
  playGeneration += 1;
  if (currentAudio) {
    try {
      currentAudio.stop();
      currentAudio.destroy();
    } catch (e) {}
    currentAudio = null;
  }
}

// 本地音频（ding.wav）
function playLocal(src, volume, onEnded) {
  const audio = wx.createInnerAudioContext();
  audio.src = src;
  audio.volume = volume;
  currentAudio = audio;
  audio.onEnded(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    if (onEnded) onEnded();
  });
  audio.onError(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    if (onEnded) onEnded();
  });
  audio.play();
  return audio;
}

// 合成得到的远程临时链接
function playSpeech(text, src, generation) {
  const audio = wx.createInnerAudioContext();
  audio.src = src;
  audio.volume = 1;
  currentAudio = audio;
  audio.onEnded(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
  });
  audio.onError(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    // 链接可能已失效，丢弃缓存，下次重新合成
    delete speechCache[text];
    if (generation === playGeneration) showSpeakError();
  });
  audio.play();
}

function speakText(text, generation) {
  fetchSpeech(text)
    .then((src) => {
      if (generation !== playGeneration) return;
      playSpeech(text, src, generation);
    })
    .catch(() => {
      if (generation === playGeneration) showSpeakError();
    });
}

function playWord(wordId) {
  const word = wordById[wordId];
  stopAudio();
  if (!word) return;
  speakText(word.en, playGeneration);
}

function playOpenWithDing(wordId) {
  const word = wordById[wordId];
  stopAudio();
  const generation = playGeneration;
  if (word) {
    // 叮声期间并行预取，叮完基本就能直接播
    fetchSpeech(word.en).catch(() => {});
  }
  playLocal("/audio/ding.wav", 0.5, () => {
    if (generation !== playGeneration) return;
    if (word) speakText(word.en, generation);
  });
}

// 考试模式：只给点击反馈（叮），结束后回调，用于自动开始录音
function playTapCue(onEnded) {
  stopAudio();
  playLocal("/audio/ding.wav", 0.5, onEnded);
}

// 考试模式读对后的夸奖：优先家长录音，没有则用同声传译「Great!」，失败静默（文字 great 仍会显示）
function playPraise() {
  const custom = praise.getPraisePath();
  if (custom) {
    stopAudio();
    playLocal(custom, 1);
    return;
  }
  const text = "Great!";
  const generation = playGeneration;
  fetchSpeech(text)
    .then((src) => {
      if (generation !== playGeneration) return;
      playSpeech(text, src, generation);
    })
    .catch(() => {});
}

module.exports = {
  stopAudio,
  playWord,
  playOpenWithDing,
  playTapCue,
  playPraise,
};

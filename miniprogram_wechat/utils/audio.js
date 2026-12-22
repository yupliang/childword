const { categories } = require("./data.js");
const praise = require("./praise.js");

// 单词发音：预先合成好的真人感女声（Jenny），随各场景分包一起打包，离线可用。
// 同声传译实时合成只保留给「Great!」默认夸奖，以及本地文件缺失时的兜底。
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
    wordById[word.id] = { en: word.en, packageRoot: cat.packageRoot };
  });
});

// 单词音频随场景分包；颜色词在主包 /audio
function wordAudioPath(wordId) {
  const word = wordById[wordId];
  if (!word) return "";
  const base = word.packageRoot ? `/${word.packageRoot}/audio` : "/audio";
  return `${base}/${wordId}.m4a`;
}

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
function playSpeech(text, src, generation, onEnded) {
  const audio = wx.createInnerAudioContext();
  audio.src = src;
  audio.volume = 1;
  currentAudio = audio;
  audio.onEnded(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    if (onEnded) onEnded();
  });
  audio.onError(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    // 链接可能已失效，丢弃缓存，下次重新合成
    delete speechCache[text];
    if (generation === playGeneration) showSpeakError();
    if (onEnded) onEnded();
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

// 播放包内单词音频；文件缺失或解码失败时退回同声传译，保证新增词不会无声
function speakWord(wordId, generation) {
  const word = wordById[wordId];
  if (!word) return;
  const audio = wx.createInnerAudioContext();
  audio.src = wordAudioPath(wordId);
  audio.volume = 1;
  currentAudio = audio;
  audio.onEnded(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
  });
  audio.onError(() => {
    if (currentAudio === audio) currentAudio = null;
    audio.destroy();
    if (generation === playGeneration) speakText(word.en, generation);
  });
  audio.play();
}

function playWord(wordId) {
  stopAudio();
  speakWord(wordId, playGeneration);
}

function playOpenWithDing(wordId) {
  stopAudio();
  const generation = playGeneration;
  playLocal("/audio/ding.wav", 0.5, () => {
    if (generation !== playGeneration) return;
    speakWord(wordId, generation);
  });
}

// 考试模式：只给点击反馈（叮），结束后回调，用于自动开始录音
function playTapCue(onEnded) {
  stopAudio();
  playLocal("/audio/ding.wav", 0.5, onEnded);
}

// 读对后的夸奖：优先家长录音，没有则用同声传译「Great!」，失败静默（文字 great 仍会显示）
// onEnded：播完或播放出错时回调；被 stopAudio 主动打断时不回调
function playPraise(onEnded) {
  const custom = praise.getPraisePath();
  if (custom) {
    stopAudio();
    playLocal(custom, 1, onEnded);
    return;
  }
  const text = "Great!";
  const generation = playGeneration;
  fetchSpeech(text)
    .then((src) => {
      if (generation !== playGeneration) return;
      playSpeech(text, src, generation, onEnded);
    })
    .catch(() => {
      if (generation === playGeneration && onEnded) onEnded();
    });
}

module.exports = {
  stopAudio,
  playWord,
  playOpenWithDing,
  playTapCue,
  playPraise,
};

const { categories } = require("./data.js");

let playGeneration = 0;
let currentAudio = null;

const packageRootByWordId = {};
categories.forEach((cat) => {
  cat.words.forEach((word) => {
    packageRootByWordId[word.id] = cat.packageRoot || null;
  });
});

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

function playSrc(src, volume, onEnded) {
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

function wordAudioPath(wordId) {
  const packageRoot = packageRootByWordId[wordId];
  if (packageRoot) {
    return `/${packageRoot}/audio/${wordId}.m4a`;
  }
  return `/audio/${wordId}.m4a`;
}

function playWord(wordId) {
  stopAudio();
  playSrc(wordAudioPath(wordId), 1);
}

function playOpenWithDing(wordId) {
  stopAudio();
  const generation = playGeneration;
  playSrc("/audio/ding.wav", 0.5, () => {
    if (generation !== playGeneration) return;
    playSrc(wordAudioPath(wordId), 1);
  });
}

module.exports = {
  stopAudio,
  playWord,
  playOpenWithDing,
  wordAudioPath,
};

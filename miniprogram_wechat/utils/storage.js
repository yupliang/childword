const { STORAGE_KEY } = require("./data.js");

function loadLearned() {
  try {
    const list = wx.getStorageSync(STORAGE_KEY);
    if (!Array.isArray(list)) return [];
    return list;
  } catch (e) {
    return [];
  }
}

function saveLearned(list) {
  wx.setStorageSync(STORAGE_KEY, list);
}

function isLearned(wordId) {
  return loadLearned().indexOf(wordId) !== -1;
}

function toggleLearned(wordId) {
  const list = loadLearned();
  const idx = list.indexOf(wordId);
  if (idx === -1) list.push(wordId);
  else list.splice(idx, 1);
  saveLearned(list);
  return list.indexOf(wordId) !== -1;
}

function progressFor(words) {
  const learned = loadLearned();
  const done = words.filter((w) => learned.indexOf(w.id) !== -1).length;
  return {
    done,
    total: words.length,
    complete: done === words.length,
  };
}

module.exports = {
  loadLearned,
  saveLearned,
  isLearned,
  toggleLearned,
  progressFor,
};

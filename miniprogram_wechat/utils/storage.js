const { STORAGE_KEY, TESTED_STORAGE_KEY } = require("./data.js");

function loadList(key) {
  try {
    const list = wx.getStorageSync(key);
    if (!Array.isArray(list)) return [];
    return list;
  } catch (e) {
    return [];
  }
}

function saveList(key, list) {
  wx.setStorageSync(key, list);
}

function loadLearned() {
  return loadList(STORAGE_KEY);
}

function saveLearned(list) {
  saveList(STORAGE_KEY, list);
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

function loadTested() {
  return loadList(TESTED_STORAGE_KEY);
}

function markTested(wordId) {
  const list = loadTested();
  if (list.indexOf(wordId) !== -1) return false;
  list.push(wordId);
  saveList(TESTED_STORAGE_KEY, list);
  return true;
}

function clearTested(wordIds) {
  const remove = {};
  (wordIds || []).forEach((id) => {
    remove[id] = true;
  });
  const next = loadTested().filter((id) => !remove[id]);
  saveList(TESTED_STORAGE_KEY, next);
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
  loadTested,
  markTested,
  clearTested,
  progressFor,
};

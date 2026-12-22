const { STORAGE_KEY, TESTED_STORAGE_KEY } = require("./data.js");

// 小红花：每个分类考试全部通过后奖励一朵，存分类 id，每个分类最多一朵
const FLOWER_STORAGE_KEY = "zhiyizhi-flowers-v1";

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

function isAllTested(words) {
  const tested = loadTested();
  return (
    words.length > 0 && words.every((w) => tested.indexOf(w.id) !== -1)
  );
}

function loadFlowers() {
  return loadList(FLOWER_STORAGE_KEY);
}

function hasFlower(categoryId) {
  return loadFlowers().indexOf(categoryId) !== -1;
}

// 返回 true 表示这是新拿到的花
function awardFlower(categoryId) {
  const list = loadFlowers();
  if (list.indexOf(categoryId) !== -1) return false;
  list.push(categoryId);
  saveList(FLOWER_STORAGE_KEY, list);
  return true;
}

// 按现有考试进度补发小红花（升级前就已考完的分类），返回当前花的列表
function syncFlowers(categories) {
  const list = loadFlowers();
  let changed = false;
  categories.forEach((cat) => {
    if (list.indexOf(cat.id) === -1 && isAllTested(cat.words)) {
      list.push(cat.id);
      changed = true;
    }
  });
  if (changed) saveList(FLOWER_STORAGE_KEY, list);
  return list;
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
  isAllTested,
  loadFlowers,
  hasFlower,
  awardFlower,
  syncFlowers,
  progressFor,
};

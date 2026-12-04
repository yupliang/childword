import { categories, STORAGE_KEY } from "./data.js";
import { categoryIcon, sceneRenderers } from "./scenes.js";

/** @type {Set<string>} */
let learned = loadLearned();
/** @type {string | null} */
let currentCategoryId = null;
/** @type {string | null} */
let activeWordId = null;
/** @type {HTMLAudioElement | null} */
let currentAudio = null;
/** Bumps whenever playback is cancelled so queued ding→word can't leak. */
let playGeneration = 0;

const DING_SRC = "audio/ding.wav";
const DING_VOLUME = 0.5;

const app = document.getElementById("app");

function loadLearned() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const list = JSON.parse(raw);
    return new Set(Array.isArray(list) ? list : []);
  } catch {
    return new Set();
  }
}

function saveLearned() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...learned]));
}

function stopAudio() {
  playGeneration += 1;
  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

function startWordAudio(wordId, generation) {
  if (generation !== playGeneration) return;
  const audio = new Audio(`audio/${wordId}.m4a`);
  audio.volume = 1;
  currentAudio = audio;
  audio.play().catch(() => {
    /* autoplay may be blocked until a tap; tap already happened */
  });
}

/** Replay: word only. */
function playWord(wordId) {
  stopAudio();
  startWordAudio(wordId, playGeneration);
}

/** First open: soft ding, then word. */
function playOpenWithDing(wordId) {
  stopAudio();
  const generation = playGeneration;
  const ding = new Audio(DING_SRC);
  ding.volume = DING_VOLUME;
  currentAudio = ding;
  ding.onended = () => {
    startWordAudio(wordId, generation);
  };
  ding.play().catch(() => {
    startWordAudio(wordId, generation);
  });
}

function categoryById(id) {
  return categories.find((c) => c.id === id) ?? null;
}

function wordById(category, wordId) {
  return category.words.find((w) => w.id === wordId) ?? null;
}

function progressFor(category) {
  const done = category.words.filter((w) => learned.has(w.id)).length;
  return { done, total: category.words.length, complete: done === category.words.length };
}

function renderHome() {
  currentCategoryId = null;
  activeWordId = null;
  stopAudio();

  const buttons = categories
    .map((cat) => {
      const { done, total, complete } = progressFor(cat);
      return `
      <button class="category-btn ${complete ? "is-done" : ""}" type="button" data-open="${cat.id}">
        <span class="cat-icon">${categoryIcon(cat.id)}</span>
        <span class="cat-copy">
          <strong>${cat.title}</strong>
          <span>${complete ? cat.doneHint : "点图学单词"}</span>
        </span>
        <span class="cat-progress">${done} / ${total}</span>
      </button>`;
    })
    .join("");

  app.innerHTML = `
    <section class="home">
      <header class="brand">
        <h1>指一指</h1>
        <p>看图学英语单词</p>
      </header>
      <p class="tip">点图听单词，孩子说对后点学过了</p>
      <div class="category-list">${buttons}</div>
    </section>`;
}

function renderScene() {
  const category = categoryById(currentCategoryId);
  if (!category) {
    renderHome();
    return;
  }

  const { done, total, complete } = progressFor(category);
  const renderer = sceneRenderers[category.id];
  const svg = renderer(learned, activeWordId);
  const word = activeWordId ? wordById(category, activeWordId) : null;

  app.innerHTML = `
    <section class="scene">
      <div class="scene-bar">
        <button class="back-btn" type="button" data-back aria-label="返回">←</button>
        <h2>${category.title}</h2>
        <span class="scene-progress">${done} / ${total}</span>
      </div>
      ${complete ? `<div class="done-banner">${category.doneHint}</div>` : ""}
      <div class="stage" data-stage>${svg}</div>
    </section>
    ${
      word
        ? `
    <div class="overlay" data-overlay>
      <div class="card" role="dialog" aria-label="${word.en}">
        <p class="card-en">${word.en}</p>
        <p class="card-zh">${word.zh}</p>
        <div class="card-actions">
          <button class="action action-replay" type="button" data-replay>再听一次</button>
          <button class="action action-learn ${learned.has(word.id) ? "is-on" : ""}" type="button" data-learn>
            ${learned.has(word.id) ? "取消学过" : "学过了"}
          </button>
        </div>
      </div>
    </div>`
        : ""
    }`;
}

function openWord(wordId) {
  activeWordId = wordId;
  renderScene();
  playOpenWithDing(wordId);
}

function closeWord() {
  activeWordId = null;
  stopAudio();
  renderScene();
}

function toggleLearned(wordId) {
  if (learned.has(wordId)) learned.delete(wordId);
  else learned.add(wordId);
  saveLearned();
  renderScene();
}

app.addEventListener("click", (event) => {
  const target = /** @type {HTMLElement} */ (event.target);
  const open = target.closest("[data-open]");
  if (open) {
    currentCategoryId = open.getAttribute("data-open");
    activeWordId = null;
    renderScene();
    return;
  }

  if (target.closest("[data-back]")) {
    renderHome();
    return;
  }

  const hotspot = target.closest("[data-word]");
  if (hotspot && target.closest("[data-stage]")) {
    const wordId = hotspot.getAttribute("data-word");
    if (wordId) openWord(wordId);
    return;
  }

  if (target.closest("[data-replay]") && activeWordId) {
    playWord(activeWordId);
    return;
  }

  if (target.closest("[data-learn]") && activeWordId) {
    toggleLearned(activeWordId);
    return;
  }

  if (target.matches("[data-overlay]")) {
    closeWord();
  }
});

renderHome();

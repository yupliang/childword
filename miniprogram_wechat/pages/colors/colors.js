const { categoryById } = require("../../utils/data.js");
const storage = require("../../utils/storage.js");
const audio = require("../../utils/audio.js");

Page({
  data: {
    words: [],
    tiles: [],
    done: 0,
    total: 0,
    complete: false,
    doneHint: "",
    activeWord: null,
    learnedOn: false,
  },

  onLoad() {
    const category = categoryById("colors");
    this.setData({
      words: category.words,
      total: category.words.length,
      doneHint: category.doneHint,
    });
    this.refreshTiles();
  },

  onUnload() {
    audio.stopAudio();
  },

  onHide() {
    audio.stopAudio();
  },

  refreshTiles() {
    const learned = storage.loadLearned();
    const tiles = this.data.words.map((w) => ({
      id: w.id,
      en: w.en,
      zh: w.zh,
      color: w.color,
      light: w.id === "white" || w.id === "yellow",
      learned: learned.indexOf(w.id) !== -1,
    }));
    const done = tiles.filter((t) => t.learned).length;
    const active = this.data.activeWord;
    this.setData({
      tiles,
      done,
      complete: done === tiles.length,
      learnedOn: active ? learned.indexOf(active.id) !== -1 : false,
    });
  },

  onTapWord(e) {
    const id = e.currentTarget.dataset.id;
    const word = this.data.words.find((w) => w.id === id);
    if (!word) return;
    this.setData({
      activeWord: Object.assign({}, word, {
        light: word.id === "white" || word.id === "yellow",
      }),
      learnedOn: storage.isLearned(id),
    });
    audio.playOpenWithDing(id);
  },

  onReplay() {
    if (!this.data.activeWord) return;
    audio.playWord(this.data.activeWord.id);
  },

  onToggleLearn() {
    if (!this.data.activeWord) return;
    const on = storage.toggleLearned(this.data.activeWord.id);
    this.setData({ learnedOn: on });
    this.refreshTiles();
  },

  onCloseCard() {
    audio.stopAudio();
    this.setData({ activeWord: null });
  },

  noop() {},
});

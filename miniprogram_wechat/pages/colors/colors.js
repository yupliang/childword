const { categoryById } = require("../../utils/data.js");
const storage = require("../../utils/storage.js");
const audio = require("../../utils/audio.js");
const speak = require("../../utils/speak.js");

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
    speak.stopSpeak(true);
    audio.stopAudio();
  },

  onHide() {
    speak.stopSpeak(true);
    audio.stopAudio();
  },

  refreshTiles() {
    const learned = storage.loadLearned();
    const tiles = this.data.words.map((w) => ({
      id: w.id,
      en: w.en,
      zh: w.zh,
      color: w.color,
      light:
        w.id === "white" ||
        w.id === "yellow" ||
        w.id === "pink" ||
        w.id === "orange_color",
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
    speak.stopSpeak(true);
    this.setData({
      activeWord: Object.assign({}, word, {
        light:
          word.id === "white" ||
          word.id === "yellow" ||
          word.id === "pink" ||
          word.id === "orange_color",
      }),
      learnedOn: storage.isLearned(id),
    });
    audio.playOpenWithDing(id);
  },

  onToggleLearn() {
    if (!this.data.activeWord) return;
    const on = storage.toggleLearned(this.data.activeWord.id);
    this.setData({ learnedOn: on });
    this.refreshTiles();
  },

  onCloseCard() {
    speak.stopSpeak(true);
    audio.stopAudio();
    this.setData({ activeWord: null });
  },
});

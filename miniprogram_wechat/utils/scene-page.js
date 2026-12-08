const { categoryById } = require("./data.js");
const storage = require("./storage.js");
const audio = require("./audio.js");

function createScenePage(categoryId, assetBase) {
  return {
    data: {
      categoryId,
      title: "",
      doneHint: "",
      words: [],
      tiles: [],
      done: 0,
      total: 0,
      complete: false,
      activeWord: null,
      activeSrc: "",
      learnedOn: false,
    },

    onLoad() {
      const category = categoryById(categoryId);
      if (!category) {
        wx.navigateBack();
        return;
      }
      this.setData({
        title: category.title,
        doneHint: category.doneHint,
        words: category.words,
        total: category.words.length,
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
        src: `${assetBase}/${w.id}.png`,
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
        activeWord: word,
        activeSrc: `${assetBase}/${id}.png`,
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
      this.setData({ activeWord: null, activeSrc: "" });
    },

    noop() {},
  };
}

module.exports = {
  createScenePage,
};

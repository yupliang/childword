const { categoryById } = require("./data.js");
const storage = require("./storage.js");
const audio = require("./audio.js");
const speak = require("./speak.js");

// 需要深色字在浅色底上显示的色块
const LIGHT_COLOR_IDS = {
  white: true,
  yellow: true,
  pink: true,
  orange_color: true,
};

/**
 * @param {string} categoryId
 * @param {string|null} assetBase 图片目录（色块页传 null）
 * @param {{ useColor?: boolean }} [options]
 */
function createScenePage(categoryId, assetBase, options) {
  const useColor = !!(options && options.useColor);

  return {
    data: {
      mode: "learn",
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
      // 考试模式：叮声结束后递增，词卡据此自动开始录音
      listenSeq: 0,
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
      speak.stopSpeak(true);
      audio.stopAudio();
    },

    onHide() {
      speak.stopSpeak(true);
      audio.stopAudio();
    },

    refreshTiles() {
      const testMode = this.data.mode === "test";
      const learned = storage.loadLearned();
      const tested = testMode ? storage.loadTested() : [];

      const tiles = this.data.words.map((w) => {
        const isDone = testMode
          ? tested.indexOf(w.id) !== -1
          : learned.indexOf(w.id) !== -1;
        const tile = { id: w.id, en: w.en, zh: w.zh, learned: isDone };
        if (useColor) {
          tile.color = w.color;
          tile.light = !!LIGHT_COLOR_IDS[w.id];
        } else {
          tile.src = `${assetBase}/${w.id}.png`;
        }
        return tile;
      });

      const done = tiles.filter((t) => t.learned).length;
      const active = this.data.activeWord;
      this.setData({
        tiles,
        done,
        complete: done === tiles.length,
        learnedOn:
          active && !testMode ? learned.indexOf(active.id) !== -1 : false,
      });
    },

    onModeChange(e) {
      const mode = e.currentTarget.dataset.mode;
      if (!mode || mode === this.data.mode) return;
      speak.stopSpeak(true);
      audio.stopAudio();
      this._listenSeq = (this._listenSeq || 0) + 1;
      this.setData({ mode, activeWord: null, activeSrc: "" });
      this.refreshTiles();
    },

    onTapWord(e) {
      const id = e.currentTarget.dataset.id;
      const word = this.data.words.find((w) => w.id === id);
      if (!word) return;
      speak.stopSpeak(true);

      const testMode = this.data.mode === "test";
      this._listenSeq = (this._listenSeq || 0) + 1;
      this.setData({
        activeWord: Object.assign({}, word, {
          light: !!LIGHT_COLOR_IDS[word.id],
        }),
        activeSrc: useColor ? "" : `${assetBase}/${id}.png`,
        learnedOn: testMode ? false : storage.isLearned(id),
      });

      if (testMode) {
        // 考试模式：不领读，叮声结束后自动开始录音
        const seq = this._listenSeq;
        audio.playTapCue(() => {
          if (this._listenSeq !== seq || !this.data.activeWord) return;
          this.setData({ listenSeq: seq });
        });
      } else {
        audio.playOpenWithDing(id);
      }
    },

    onTested(e) {
      const id = e.detail && e.detail.id;
      if (!id) return;
      if (!storage.markTested(id)) return;
      this.refreshTiles();
    },

    onResetTest() {
      if (this.data.mode !== "test" || this.data.done === 0) return;
      wx.showModal({
        title: "重新考试",
        content: "确定要清空当前分类的考试进度吗？",
        confirmText: "清空",
        success: (res) => {
          if (!res.confirm) return;
          storage.clearTested(this.data.words.map((w) => w.id));
          this.refreshTiles();
        },
      });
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
      this._listenSeq = (this._listenSeq || 0) + 1;
      this.setData({ activeWord: null, activeSrc: "" });
    },
  };
}

module.exports = {
  createScenePage,
};

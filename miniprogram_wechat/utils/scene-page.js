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

// 最后一个词读对后，等夸奖音频播完再弹小红花；万一没收到播完回调，最多等这么久
const FLOWER_MAX_WAIT_MS = 6000;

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
      // 小红花：本分类是否已拿到；showFlower 为庆祝画面是否显示
      hasFlower: false,
      showFlower: false,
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
      this._flowerPending = false;
      this.clearFlowerTimer();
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
        hasFlower: storage.hasFlower(categoryId),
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
      this._flowerPending = false;
      this.clearFlowerTimer();
      speak.stopSpeak(true);
      audio.stopAudio();
      this._listenSeq = (this._listenSeq || 0) + 1;
      this.setData({ mode, activeWord: null, activeSrc: "", showFlower: false });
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
        // 考试模式：不领读，直接让卡片自动录音（卡片会先叮一声再录）
        this.setData({ listenSeq: this._listenSeq });
      } else {
        // 学习模式：只领读；叮声在点「跟读」开始录音时才播
        audio.playWord(id);
      }
    },

    onTested(e) {
      const id = e.detail && e.detail.id;
      if (!id) return;
      if (!storage.markTested(id)) return;
      this.refreshTiles();
      this.checkFlower();
    },

    clearFlowerTimer() {
      if (this._flowerTimer) {
        clearTimeout(this._flowerTimer);
        this._flowerTimer = null;
      }
    },

    // 本分类考试全部通过：先发花，等夸奖播完（onPraised）再关掉词卡弹出小红花
    checkFlower() {
      if (!storage.isAllTested(this.data.words)) return;
      storage.awardFlower(categoryId);
      this._flowerPending = true;
      this.clearFlowerTimer();
      // 兜底：夸奖没有播完回调时也要弹
      this._flowerTimer = setTimeout(() => {
        this._flowerTimer = null;
        this.showFlowerNow();
      }, FLOWER_MAX_WAIT_MS);
    },

    onPraised() {
      if (this._flowerPending) this.showFlowerNow();
    },

    // 此时夸奖已播完（或孩子已手动关卡片），不打断任何音频
    showFlowerNow() {
      if (!this._flowerPending) return;
      this._flowerPending = false;
      this.clearFlowerTimer();
      speak.stopSpeak(true);
      this._listenSeq = (this._listenSeq || 0) + 1;
      this.setData({
        activeWord: null,
        activeSrc: "",
        showFlower: true,
        hasFlower: true,
      });
    },

    onCloseFlower() {
      this.setData({ showFlower: false });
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
      // 孩子在夸奖播完前手动关了卡片：夸奖已被中止，直接弹小红花
      this.showFlowerNow();
    },
  };
}

module.exports = {
  createScenePage,
};

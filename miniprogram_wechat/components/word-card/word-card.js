const audio = require("../../utils/audio.js");
const speak = require("../../utils/speak.js");

Component({
  properties: {
    word: {
      type: Object,
      value: null,
    },
    imageSrc: {
      type: String,
      value: "",
    },
    useColor: {
      type: Boolean,
      value: false,
    },
    learnedOn: {
      type: Boolean,
      value: false,
    },
    // 考试模式：不做学习相关按钮，叮声后自动录音，读对说 great
    testMode: {
      type: Boolean,
      value: false,
    },
    // 小红花庆祝画面（全部考过时由页面打开）
    flower: {
      type: Boolean,
      value: false,
    },
    // 页面每次要求自动录音时递增
    listenSeq: {
      type: Number,
      value: 0,
    },
  },

  data: {
    speaking: false,
    speakPhase: "",
    speakHint: "",
  },

  observers: {
    word(next) {
      // 换词或关闭时，取消还没播完的提示音（否则叮声结束后会给旧词开录）
      if (this._cueing) {
        this.cancelCue();
        this.setData({ speaking: false, speakPhase: "", speakHint: "" });
      }
      if (!next) {
        speak.stopSpeak(true);
        this.setData({
          speaking: false,
          speakPhase: "",
          speakHint: "",
        });
      }
    },

    listenSeq(seq) {
      if (!seq || !this.data.testMode || !this.data.word) return;
      if (this.data.speaking) return;
      this.runListen();
    },
  },

  lifetimes: {
    detached() {
      this.cancelCue();
      speak.stopSpeak(true);
    },
  },

  methods: {
    noop() {},

    promptText(word) {
      return this.data.testMode ? "请大声读出来" : "请说 " + word.en;
    },

    onReplay() {
      if (this.data.speaking || !this.data.word) return;
      this.setData({ speakPhase: "", speakHint: "" });
      audio.playWord(this.data.word.id);
      this.triggerEvent("replay");
    },

    onToggleLearn() {
      if (this.data.speaking) return;
      this.triggerEvent("togglelearn");
    },

    onCloseFlower() {
      this.triggerEvent("closeflower");
    },

    onClose() {
      this.cancelCue();
      speak.stopSpeak(true);
      audio.stopAudio();
      this.setData({
        speaking: false,
        speakPhase: "",
        speakHint: "",
      });
      this.triggerEvent("close");
    },

    // 手动点按钮开始（学习模式的「跟读」，考试模式的「按一下开始说」「再试一次」）
    onSpeakTap() {
      if (this.data.speaking) {
        // 提示音还没播完就点「说完了」：直接取消，不开录
        if (this._cueing) {
          this.cancelCue();
          audio.stopAudio();
          this.setData({ speaking: false, speakPhase: "", speakHint: "" });
          return;
        }
        speak.stopSpeak(false);
        return;
      }
      this.runListen(false);
    },

    // 取消尚未结束的提示音，使其回调不再开始录音
    cancelCue() {
      this._cueToken = (this._cueToken || 0) + 1;
      this._cueing = false;
    },

    // 每次开始录音前都先叮一声，叮完再录（避免把叮声录进去）
    runListen() {
      const word = this.data.word;
      if (!word) return;

      this.setData({
        speaking: true,
        speakPhase: "recording",
        speakHint: this.promptText(word),
      });

      this.cancelCue();
      const token = this._cueToken;
      this._cueing = true;
      audio.playTapCue(() => {
        if (token !== this._cueToken) return;
        this._cueing = false;
        this.startRecording(word);
      });
    },

    startRecording(word) {
      speak
        .startSpeak({
          expectedEn: word.en,
          onStarted: () => {
            this.setData({
              speaking: true,
              speakPhase: "recording",
              speakHint: this.promptText(word),
            });
          },
          onDone: (payload) => {
            this.handleSpeakDone(payload);
          },
        })
        .then((started) => {
          if (!started) {
            this.setData({
              speaking: false,
              speakPhase: "",
              speakHint: "",
            });
          }
        });
    },

    handleSpeakDone(payload) {
      if (!payload || payload.cancelled) {
        this.setData({
          speaking: false,
          speakPhase: "",
          speakHint: "",
        });
        return;
      }

      if (payload.unavailable || payload.error) {
        this.setData({
          speaking: false,
          speakPhase: "retry",
          speakHint: "跟读暂时不可用，先听一听吧",
        });
        return;
      }

      if (payload.ok) {
        const testMode = this.data.testMode;
        this.setData({
          speaking: false,
          speakPhase: "ok",
          speakHint: testMode ? "great" : "真棒！",
        });
        // 学习、考试模式读对都播夸奖；只有考试模式才记录考试进度
        const wordId = this.data.word && this.data.word.id;
        // 夸奖播完（或出错）后再通知页面，用于等夸奖结束再弹小红花
        audio.playPraise(() => {
          if (testMode && wordId) this.triggerEvent("praised", { id: wordId });
        });
        if (testMode && wordId) {
          this.triggerEvent("tested", { id: wordId });
        }
        return;
      }

      // 没读对或没声音：等孩子点「再试一次」
      this.setData({
        speaking: false,
        speakPhase: "retry",
        speakHint: this.data.testMode
          ? "没听清，再试一次"
          : "再听一遍，再试一次",
      });
    },
  },
});

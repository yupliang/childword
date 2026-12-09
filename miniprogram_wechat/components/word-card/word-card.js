const audio = require("../../utils/audio.js");
const speak = require("../../utils/speak.js");

// 考试模式录音时长（学习模式「跟读」仍用 speak.js 的默认 3 秒）
const TEST_RECORD_MS = 1500;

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
      this._autoRetries = 0;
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
      this._autoRetries = 0;
      this.runListen(true);
    },
  },

  lifetimes: {
    detached() {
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

    onClose() {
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
        speak.stopSpeak(false);
        return;
      }
      this.runListen(false);
    },

    runListen(auto) {
      const word = this.data.word;
      if (!word) return;

      this.setData({
        speaking: true,
        speakPhase: "recording",
        speakHint: this.promptText(word),
      });

      speak
        .startSpeak({
          expectedEn: word.en,
          durationMs: this.data.testMode ? TEST_RECORD_MS : undefined,
          onStarted: () => {
            this.setData({
              speaking: true,
              speakPhase: "recording",
              speakHint: this.promptText(word),
            });
          },
          onDone: (payload) => {
            this.handleSpeakDone(payload, auto);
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

    handleSpeakDone(payload, auto) {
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
        if (testMode && this.data.word) {
          audio.playPraise();
          this.triggerEvent("tested", { id: this.data.word.id });
        }
        return;
      }

      // 没读对或没声音：自动录音时先自动重录一次
      if (auto && this.data.testMode && (this._autoRetries || 0) < 1) {
        this._autoRetries = (this._autoRetries || 0) + 1;
        this.setData({
          speaking: false,
          speakPhase: "retry",
          speakHint: "没听清，再说一次",
        });
        this.runListen(true);
        return;
      }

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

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
    // 考试模式：不做学习相关按钮，只保留跟读与听提示
    testMode: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    speaking: false,
    speakPhase: "",
    speakHint: "",
  },

  observers: {
    word(next) {
      if (!next) {
        speak.stopSpeak(true);
        this.setData({
          speaking: false,
          speakPhase: "",
          speakHint: "",
        });
      }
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

    onSpeakTap() {
      const word = this.data.word;
      if (!word) return;

      if (this.data.speaking) {
        speak.stopSpeak(false);
        return;
      }

      this.setData({
        speaking: true,
        speakPhase: "recording",
        speakHint: this.promptText(word),
      });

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
        this.setData({
          speaking: false,
          speakPhase: "ok",
          speakHint: "真棒！",
        });
        if (this.data.testMode && this.data.word) {
          this.triggerEvent("tested", { id: this.data.word.id });
        }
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

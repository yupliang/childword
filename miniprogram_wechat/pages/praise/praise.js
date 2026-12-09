const praise = require("../../utils/praise.js");
const audio = require("../../utils/audio.js");

const MAX_RECORD_MS = 5000;

const recorder = wx.getRecorderManager();

Page({
  data: {
    recording: false,
    saving: false,
    hasCustom: false,
  },

  onLoad() {
    this.refresh();
    recorder.onStop((res) => {
      this.setData({ recording: false });
      this.handleRecorded(res && res.tempFilePath);
    });
    recorder.onError(() => {
      this.setData({ recording: false });
      wx.showToast({ title: "录音失败，请重试", icon: "none" });
    });
  },

  onUnload() {
    this.stopRecording();
    audio.stopAudio();
  },

  onHide() {
    this.stopRecording();
    audio.stopAudio();
  },

  refresh() {
    this.setData({ hasCustom: praise.hasCustomPraise() });
  },

  onRecordTap() {
    if (this.data.saving) return;
    if (this.data.recording) {
      this.stopRecording();
      return;
    }
    this.startRecording();
  },

  startRecording() {
    audio.stopAudio();
    praise.ensureRecordAuth().then((ok) => {
      if (!ok) {
        wx.showToast({ title: "需要麦克风权限，请在设置中开启", icon: "none" });
        return;
      }
      try {
        recorder.start({
          duration: MAX_RECORD_MS,
          format: "mp3",
          numberOfChannels: 1,
        });
        this.setData({ recording: true });
      } catch (e) {
        wx.showToast({ title: "录音失败，请重试", icon: "none" });
      }
    });
  },

  stopRecording() {
    if (!this.data.recording) return;
    try {
      recorder.stop();
    } catch (e) {}
  },

  handleRecorded(tempFilePath) {
    if (!tempFilePath) return;
    this.setData({ saving: true });
    praise
      .savePraise(tempFilePath)
      .then(() => {
        this.setData({ saving: false, hasCustom: true });
        wx.showToast({ title: "已保存", icon: "success" });
        audio.playPraise();
      })
      .catch(() => {
        this.setData({ saving: false });
        wx.showToast({ title: "保存失败，请重录", icon: "none" });
      });
  },

  onPlay() {
    if (!this.data.hasCustom) return;
    audio.playPraise();
  },

  onReset() {
    if (!this.data.hasCustom) return;
    wx.showModal({
      title: "恢复默认",
      content: "删除录音后，读对时将使用默认语音「Great!」",
      confirmText: "删除",
      success: (res) => {
        if (!res.confirm) return;
        praise.deletePraise();
        this.refresh();
        wx.showToast({ title: "已恢复默认", icon: "none" });
      },
    });
  },
});

const settings = require("../../utils/settings.js");

// 滑条用「十分之一秒」整数，避免小数精度问题
function toTenths(ms) {
  return Math.round(ms / 100);
}

function toSeconds(tenths) {
  return (tenths / 10).toFixed(1);
}

Page({
  data: {
    min: settings.RECORD_MS_MIN / 100,
    max: settings.RECORD_MS_MAX / 100,
    step: settings.RECORD_MS_STEP / 100,
    tenths: toTenths(settings.RECORD_MS_DEFAULT),
    seconds: toSeconds(toTenths(settings.RECORD_MS_DEFAULT)),
    defaultSeconds: toSeconds(toTenths(settings.RECORD_MS_DEFAULT)),
  },

  onShow() {
    const tenths = toTenths(settings.getRecordMs());
    this.setData({ tenths, seconds: toSeconds(tenths) });
  },

  // 拖动中：只更新显示
  onSliding(e) {
    const tenths = e.detail.value;
    this.setData({ seconds: toSeconds(tenths) });
  },

  // 松手：立即保存
  onSlideEnd(e) {
    const saved = settings.setRecordMs(e.detail.value * 100);
    const tenths = toTenths(saved);
    this.setData({ tenths, seconds: toSeconds(tenths) });
  },

  onReset() {
    const saved = settings.setRecordMs(settings.RECORD_MS_DEFAULT);
    const tenths = toTenths(saved);
    this.setData({ tenths, seconds: toSeconds(tenths) });
  },
});

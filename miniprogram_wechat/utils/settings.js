// 家长设置：目前只有「跟读判定时间」（录音多久后自动判定）
const RECORD_MS_KEY = "zhiyizhi-record-ms-v1";

const RECORD_MS_DEFAULT = 1400;
const RECORD_MS_MIN = 1000;
const RECORD_MS_MAX = 3000;
const RECORD_MS_STEP = 200;

function clampRecordMs(ms) {
  const n = Number(ms);
  if (!isFinite(n)) return RECORD_MS_DEFAULT;
  const stepped = Math.round(n / RECORD_MS_STEP) * RECORD_MS_STEP;
  return Math.min(RECORD_MS_MAX, Math.max(RECORD_MS_MIN, stepped));
}

function getRecordMs() {
  try {
    const saved = wx.getStorageSync(RECORD_MS_KEY);
    if (saved === "" || saved === undefined || saved === null) {
      return RECORD_MS_DEFAULT;
    }
    return clampRecordMs(saved);
  } catch (e) {
    return RECORD_MS_DEFAULT;
  }
}

function setRecordMs(ms) {
  const value = clampRecordMs(ms);
  try {
    wx.setStorageSync(RECORD_MS_KEY, value);
  } catch (e) {}
  return value;
}

module.exports = {
  RECORD_MS_DEFAULT,
  RECORD_MS_MIN,
  RECORD_MS_MAX,
  RECORD_MS_STEP,
  getRecordMs,
  setRecordMs,
};

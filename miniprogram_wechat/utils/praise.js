// 家长录制的「夸奖」音频，保存在小程序本机持久目录，离线可播
// 每次覆盖使用新文件名，避免 InnerAudioContext 对同路径缓存导致仍播旧音
const LEGACY_FILE_NAME = "praise.mp3";
const PATH_STORAGE_KEY = "zhiyizhi-praise-path-v1";

function fs() {
  return wx.getFileSystemManager();
}

function legacyPath() {
  return `${wx.env.USER_DATA_PATH}/${LEGACY_FILE_NAME}`;
}

function fileExists(path) {
  if (!path) return false;
  try {
    fs().accessSync(path);
    return true;
  } catch (e) {
    return false;
  }
}

function unlinkQuiet(path) {
  if (!path) return;
  try {
    fs().unlinkSync(path);
  } catch (e) {}
}

function readStoredPath() {
  try {
    const path = wx.getStorageSync(PATH_STORAGE_KEY);
    return typeof path === "string" && path ? path : "";
  } catch (e) {
    return "";
  }
}

function writeStoredPath(path) {
  if (path) wx.setStorageSync(PATH_STORAGE_KEY, path);
  else wx.removeStorageSync(PATH_STORAGE_KEY);
}

// 有自定义录音返回本地路径，否则 null（调用方回退到默认语音）
function getPraisePath() {
  const stored = readStoredPath();
  if (fileExists(stored)) return stored;

  // 兼容旧版固定文件名 praise.mp3
  const legacy = legacyPath();
  if (fileExists(legacy)) {
    writeStoredPath(legacy);
    return legacy;
  }

  if (stored) writeStoredPath("");
  return null;
}

function hasCustomPraise() {
  return !!getPraisePath();
}

function savePraise(tempFilePath) {
  const previous = getPraisePath();
  const nextPath = `${wx.env.USER_DATA_PATH}/praise_${Date.now()}.mp3`;

  return new Promise((resolve, reject) => {
    fs().saveFile({
      tempFilePath,
      filePath: nextPath,
      success(res) {
        const saved = (res && res.savedFilePath) || nextPath;
        writeStoredPath(saved);
        // 删旧文件；失败不影响新录音可用
        if (previous && previous !== saved) unlinkQuiet(previous);
        unlinkQuiet(legacyPath());
        resolve(res);
      },
      fail: reject,
    });
  });
}

function deletePraise() {
  const current = getPraisePath();
  unlinkQuiet(current);
  unlinkQuiet(legacyPath());
  writeStoredPath("");
}

function ensureRecordAuth() {
  return new Promise((resolve) => {
    wx.getSetting({
      success(setting) {
        if (setting.authSetting && setting.authSetting["scope.record"]) {
          resolve(true);
          return;
        }
        wx.authorize({
          scope: "scope.record",
          success() {
            resolve(true);
          },
          fail() {
            resolve(false);
          },
        });
      },
      fail() {
        resolve(false);
      },
    });
  });
}

module.exports = {
  hasCustomPraise,
  getPraisePath,
  savePraise,
  deletePraise,
  ensureRecordAuth,
};

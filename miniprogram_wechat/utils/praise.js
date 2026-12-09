// 家长录制的「夸奖」音频，保存在小程序本机持久目录，离线可播
const FILE_NAME = "praise.mp3";

function praisePath() {
  return `${wx.env.USER_DATA_PATH}/${FILE_NAME}`;
}

function fs() {
  return wx.getFileSystemManager();
}

function hasCustomPraise() {
  try {
    fs().accessSync(praisePath());
    return true;
  } catch (e) {
    return false;
  }
}

// 有自定义录音返回本地路径，否则 null（调用方回退到默认语音）
function getPraisePath() {
  return hasCustomPraise() ? praisePath() : null;
}

function savePraise(tempFilePath) {
  // 覆盖前先删旧文件，避免 saveFile 因已存在而失败
  try {
    fs().unlinkSync(praisePath());
  } catch (e) {}
  return new Promise((resolve, reject) => {
    fs().saveFile({
      tempFilePath,
      filePath: praisePath(),
      success: resolve,
      fail: reject,
    });
  });
}

function deletePraise() {
  try {
    fs().unlinkSync(praisePath());
  } catch (e) {}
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

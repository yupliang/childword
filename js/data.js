/** @typedef {{ id: string, en: string, zh: string }} Word */
/** @typedef {{ id: string, title: string, doneHint: string, words: Word[] }} Category */

/** @type {Category[]} */
export const categories = [
  {
    id: "body",
    title: "身体",
    doneHint: "都学会了",
    words: [
      { id: "head", en: "head", zh: "头" },
      { id: "eye", en: "eye", zh: "眼睛" },
      { id: "ear", en: "ear", zh: "耳朵" },
      { id: "nose", en: "nose", zh: "鼻子" },
      { id: "mouth", en: "mouth", zh: "嘴巴" },
      { id: "hand", en: "hand", zh: "手" },
      { id: "arm", en: "arm", zh: "胳膊" },
      { id: "leg", en: "leg", zh: "腿" },
      { id: "foot", en: "foot", zh: "脚" },
    ],
  },
  {
    id: "classroom",
    title: "教室",
    doneHint: "都学会了",
    words: [
      { id: "desk", en: "desk", zh: "桌子" },
      { id: "chair", en: "chair", zh: "椅子" },
      { id: "book", en: "book", zh: "书" },
      { id: "pencil", en: "pencil", zh: "铅笔" },
      { id: "bag", en: "bag", zh: "书包" },
    ],
  },
  {
    id: "colors",
    title: "颜色",
    doneHint: "都学会了",
    words: [
      { id: "red", en: "red", zh: "红色" },
      { id: "yellow", en: "yellow", zh: "黄色" },
      { id: "blue", en: "blue", zh: "蓝色" },
      { id: "green", en: "green", zh: "绿色" },
      { id: "white", en: "white", zh: "白色" },
      { id: "black", en: "black", zh: "黑色" },
    ],
  },
];

export const STORAGE_KEY = "zhiyizhi-learned-v1";

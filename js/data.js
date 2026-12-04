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
  {
    id: "animals",
    title: "动物",
    doneHint: "都学会了",
    words: [
      { id: "cat", en: "cat", zh: "猫" },
      { id: "dog", en: "dog", zh: "狗" },
      { id: "bird", en: "bird", zh: "鸟" },
      { id: "fish", en: "fish", zh: "鱼" },
      { id: "rabbit", en: "rabbit", zh: "兔子" },
      { id: "duck", en: "duck", zh: "鸭子" },
    ],
  },
  {
    id: "food",
    title: "食物",
    doneHint: "都学会了",
    words: [
      { id: "apple", en: "apple", zh: "苹果" },
      { id: "banana", en: "banana", zh: "香蕉" },
      { id: "bread", en: "bread", zh: "面包" },
      { id: "egg", en: "egg", zh: "鸡蛋" },
      { id: "milk", en: "milk", zh: "牛奶" },
      { id: "water", en: "water", zh: "水" },
    ],
  },
  {
    id: "family",
    title: "家人",
    doneHint: "都学会了",
    words: [
      { id: "mom", en: "mom", zh: "妈妈" },
      { id: "dad", en: "dad", zh: "爸爸" },
      { id: "baby", en: "baby", zh: "宝宝" },
      { id: "grandpa", en: "grandpa", zh: "爷爷" },
      { id: "grandma", en: "grandma", zh: "奶奶" },
    ],
  },
];

export const STORAGE_KEY = "zhiyizhi-learned-v1";

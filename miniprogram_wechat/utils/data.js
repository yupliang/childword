const categories = [
  {
    id: "body",
    title: "身体",
    doneHint: "都学会了",
    packageRoot: "packageBody",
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
    packageRoot: "packageClassroom",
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
    packageRoot: null,
    words: [
      { id: "red", en: "red", zh: "红色", color: "#e63946" },
      { id: "yellow", en: "yellow", zh: "黄色", color: "#f4d35e" },
      { id: "blue", en: "blue", zh: "蓝色", color: "#457b9d" },
      { id: "green", en: "green", zh: "绿色", color: "#2a9d8f" },
      { id: "white", en: "white", zh: "白色", color: "#ffffff" },
      { id: "black", en: "black", zh: "黑色", color: "#1d3557" },
    ],
  },
  {
    id: "animals",
    title: "动物",
    doneHint: "都学会了",
    packageRoot: "packageAnimals",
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
    packageRoot: "packageFood",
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
    packageRoot: "packageFamily",
    words: [
      { id: "mom", en: "mom", zh: "妈妈" },
      { id: "dad", en: "dad", zh: "爸爸" },
      { id: "baby", en: "baby", zh: "宝宝" },
      { id: "grandpa", en: "grandpa", zh: "爷爷" },
      { id: "grandma", en: "grandma", zh: "奶奶" },
    ],
  },
  {
    id: "jobs",
    title: "职业",
    doneHint: "都学会了",
    packageRoot: "packageJobs",
    words: [
      { id: "doctor", en: "doctor", zh: "医生" },
      { id: "teacher", en: "teacher", zh: "老师" },
      { id: "police", en: "police", zh: "警察" },
      { id: "firefighter", en: "firefighter", zh: "消防员" },
      { id: "chef", en: "chef", zh: "厨师" },
      { id: "driver", en: "driver", zh: "司机" },
    ],
  },
  {
    id: "transport",
    title: "交通",
    doneHint: "都学会了",
    packageRoot: "packageTransport",
    words: [
      { id: "car", en: "car", zh: "小汽车" },
      { id: "bus", en: "bus", zh: "公交车" },
      { id: "train", en: "train", zh: "火车" },
      { id: "plane", en: "plane", zh: "飞机" },
      { id: "bike", en: "bike", zh: "自行车" },
      { id: "ship", en: "ship", zh: "船" },
    ],
  },
  {
    id: "clothes",
    title: "衣服",
    doneHint: "都学会了",
    packageRoot: "packageClothes",
    words: [
      { id: "shirt", en: "shirt", zh: "衬衫" },
      { id: "pants", en: "pants", zh: "裤子" },
      { id: "dress", en: "dress", zh: "裙子" },
      { id: "hat", en: "hat", zh: "帽子" },
      { id: "shoes", en: "shoes", zh: "鞋子" },
      { id: "socks", en: "socks", zh: "袜子" },
    ],
  },
  {
    id: "weather",
    title: "天气",
    doneHint: "都学会了",
    packageRoot: "packageWeather",
    words: [
      { id: "sun", en: "sun", zh: "太阳" },
      { id: "rain", en: "rain", zh: "雨" },
      { id: "cloud", en: "cloud", zh: "云" },
      { id: "snow", en: "snow", zh: "雪" },
      { id: "wind", en: "wind", zh: "风" },
      { id: "rainbow", en: "rainbow", zh: "彩虹" },
    ],
  },
];

const STORAGE_KEY = "zhiyizhi-learned-v1";

function categoryById(id) {
  return categories.find((c) => c.id === id) || null;
}

module.exports = {
  categories,
  STORAGE_KEY,
  categoryById,
};

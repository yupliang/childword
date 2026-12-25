const { categories } = require("../../utils/data.js");
const storage = require("../../utils/storage.js");

const ROUTES = {
  fantasy: "/packageFantasy/pages/scene/scene",
  birds: "/packageBirds/pages/scene/scene",
  feelings: "/packageFeelings/pages/scene/scene",
  nature: "/packageNature/pages/scene/scene",
  toys: "/packageToys/pages/scene/scene",
  numbers: "/packageNumbers/pages/scene/scene",
  shapes: "/packageShapes/pages/scene/scene",
  insects: "/packageInsects/pages/scene/scene",
  sea: "/packageSea/pages/scene/scene",
  wild: "/packageWild/pages/scene/scene",
  farm: "/packageFarm/pages/scene/scene",
  body: "/packageBody/pages/scene/scene",
  classroom: "/packageClassroom/pages/scene/scene",
  colors: "/pages/colors/colors",
  animals: "/packageAnimals/pages/scene/scene",
  food: "/packageFood/pages/scene/scene",
  fruits: "/packageFruits/pages/scene/scene",
  family: "/packageFamily/pages/scene/scene",
  jobs: "/packageJobs/pages/scene/scene",
  transport: "/packageTransport/pages/scene/scene",
  clothes: "/packageClothes/pages/scene/scene",
  weather: "/packageWeather/pages/scene/scene",
  living_room: "/packageLivingRoom/pages/scene/scene",
  bedroom: "/packageBedroom/pages/scene/scene",
  kitchen: "/packageKitchen/pages/scene/scene",
  bathroom: "/packageBathroom/pages/scene/scene",
  myroom: "/packageMyRoom/pages/scene/scene",
  actions: "/packageActions/pages/scene/scene",
  balls: "/packageBalls/pages/scene/scene",
  vegetables: "/packageVegetables/pages/scene/scene",
  positions: "/packagePositions/pages/scene/scene",
};

Page({
  data: {
    categories: [],
    flowerCount: 0,
  },

  onShow() {
    this.refresh();
  },

  refresh() {
    // 升级前就已考完的分类，在这里补发小红花
    const flowers = storage.syncFlowers(categories);
    const list = categories.map((cat) => {
      const progress = storage.progressFor(cat.words);
      return {
        id: cat.id,
        title: cat.title,
        doneHint: cat.doneHint,
        icon: `/assets/icons/${cat.id}.png`,
        done: progress.done,
        total: progress.total,
        complete: progress.complete,
        flower: flowers.indexOf(cat.id) !== -1,
      };
    });
    this.setData({ categories: list, flowerCount: flowers.length });
  },

  onOpen(e) {
    const id = e.currentTarget.dataset.id;
    const url = ROUTES[id];
    if (!url) return;
    wx.navigateTo({ url });
  },

  onOpenSettings() {
    wx.navigateTo({ url: "/pages/settings/settings" });
  },

  onOpenPraise() {
    wx.navigateTo({ url: "/pages/praise/praise" });
  },
});

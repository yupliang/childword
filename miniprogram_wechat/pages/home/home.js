const { categories } = require("../../utils/data.js");
const storage = require("../../utils/storage.js");

const ROUTES = {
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
  },

  onShow() {
    this.refresh();
  },

  refresh() {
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
      };
    });
    this.setData({ categories: list });
  },

  onOpen(e) {
    const id = e.currentTarget.dataset.id;
    const url = ROUTES[id];
    if (!url) return;
    wx.navigateTo({ url });
  },

  onOpenPraise() {
    wx.navigateTo({ url: "/pages/praise/praise" });
  },
});

/* ============ 目的地清单与数据文件映射 ============ */
window.DESTINATIONS = [
  {
    id: "nanjing",
    name: "南京",
    pinyin: "nanjing",
    file: "nanjing.js",
    background: "assets/nanjing/nanjing-bg.webp",
    accent: "#ff7a9c",
    accentDeep: "#e3577d",
    accentSoft: "#ffe6ee",
    hints: [
      { label: "明孝陵", spotId: "mingxiaoling" },
      { label: "夫子庙", spotId: "fuzimiao" },
      { label: "南博", spotId: "njmuseum" }
    ]
  },
  {
    id: "xian",
    name: "西安",
    pinyin: "xian",
    file: "xian.js",
    background: "assets/xian/xian-bg.webp",
    accent: "#f2a33c",
    accentDeep: "#d98220",
    accentSoft: "#fff0d6",
    hints: [
      { label: "兵马俑", spotId: "bingmayong" },
      { label: "大雁塔", spotId: "dayanta" },
      { label: "明城墙", spotId: "chengqiang" }
    ]
  }
];

window.DEFAULT_DESTINATION = "nanjing";

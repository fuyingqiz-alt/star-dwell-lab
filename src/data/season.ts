import type { SabbatId } from "./wheel";
import image from "@/assets/craft-candle.jpg";

// The current seasonal feature. Replace this object to switch festivals; layouts read from it.
// Only list what is confirmed — dates, prices, places and giveaway rules stay out until they are.
export const season = {
  /** Which festival of the wheel (src/data/wheel.ts) is current; it is highlighted in the festival list. */
  sabbat: "yule" as SabbatId,
  eyebrow: "YULE",
  zh: "回归之光",
  en: "The Returning Light",
  subZh: "冬至庆典｜年度告别与新生",
  subEn: "Winter Solstice Celebration",
  introZh: "一年中最长的夜晚过后，光开始回归。以冬至为界，和过去的一年好好告别，为新的一年留出位置。",
  introEn: "After the longest night of the year, the light begins to return. Yule is a moment to close the year gently and make room for what comes next.",
  highlights: [
    { zh: "冬至草本手作", en: "Winter solstice botanical creations" },
    { zh: "节庆赠礼与互动活动", en: "Festive gifts and gatherings" },
    { zh: "冬至四季牌阵", en: "The Yule four-seasons tarot spread" },
    { zh: "年度运势占星咨询", en: "Annual astrology readings" },
    { zh: "节庆主题祈愿", en: "Seasonal blessings" },
  ],
  noteZh: "具体安排以预约沟通时的确认为准。",
  noteEn: "Arrangements are confirmed when you get in touch.",
  image,
  imageAltZh: "冬至主题的草药蜡烛与花草",
  imageAltEn: "A herbal candle with winter botanicals",
};

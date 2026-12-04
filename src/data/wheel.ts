// The Wheel of the Year: the eight solar festivals, in calendar order, plus the monthly moon rhythm.
// Dates are the festivals' approximate calendar dates, not event dates.
export type SabbatId = "yule" | "imbolc" | "ostara" | "beltane" | "litha" | "lammas" | "mabon" | "samhain";
export interface Sabbat { id: SabbatId; name: string; zh: string; en: string; kind: "solar" | "cross"; whenZh: string; whenEn: string; descZh: string; descEn: string }

export const sabbatKinds = {
  solar: { zh: "二分二至", en: "Solstice / equinox" },
  cross: { zh: "跨季节庆", en: "Cross-quarter festival" },
} as const;

export const sabbats: readonly Sabbat[] = [
  { id: "yule", name: "Yule", zh: "冬至", en: "Winter Solstice", kind: "solar", whenZh: "约 12 月 21–23 日", whenEn: "Around 21–23 December", descZh: "北半球白昼最短、黑夜最长的一天，象征「太阳重生」与光明回归。", descEn: "The shortest day and longest night in the northern hemisphere — the rebirth of the sun and the return of the light." },
  { id: "imbolc", name: "Imbolc", zh: "圣烛节", en: "Candlemas", kind: "cross", whenZh: "约 2 月初", whenEn: "Early February", descZh: "立春前后，象征冰雪渐融、大地苏醒与净化更新。", descEn: "Around the first stirrings of spring — thawing ice, the waking earth, cleansing and renewal." },
  { id: "ostara", name: "Ostara", zh: "春分", en: "Spring Equinox", kind: "solar", whenZh: "约 3 月 20–22 日", whenEn: "Around 20–22 March", descZh: "昼夜平分，阳性能量复苏、万物新生，象征春天的开始与希望。", descEn: "Day and night in balance; warmth returns and everything begins again — the start of spring and of hope." },
  { id: "beltane", name: "Beltane", zh: "五朔节", en: "May Day", kind: "cross", whenZh: "约 5 月初", whenEn: "Early May", descZh: "由春入夏，强调生命力、篝火与行动力推进。", descEn: "Spring turning to summer — vitality, bonfires and the push to act." },
  { id: "litha", name: "Litha", zh: "夏至", en: "Summer Solstice", kind: "solar", whenZh: "约 6 月 21–23 日", whenEn: "Around 21–23 June", descZh: "北半球一年中白昼最长的一天，象征光明与丰盛达到顶点。", descEn: "The longest day of the year in the northern hemisphere — light and abundance at their height." },
  { id: "lammas", name: "Lughnasadh / Lammas", zh: "收获节", en: "First Harvest", kind: "cross", whenZh: "约 8 月 1 日", whenEn: "Around 1 August", descZh: "夏至与秋分之间，庆祝谷物与果实收获，适合感恩与沉淀。", descEn: "Between midsummer and the autumn equinox — the harvest of grain and fruit, a time for gratitude and settling." },
  { id: "mabon", name: "Mabon", zh: "秋分", en: "Autumn Equinox", kind: "solar", whenZh: "约 9 月 21–23 日", whenEn: "Around 21–23 September", descZh: "昼夜再度平分，象征感恩收获与平衡过渡，迈向深秋。", descEn: "Day and night balanced once more — thanks for the harvest and a steady passage into late autumn." },
  { id: "samhain", name: "Samhain", zh: "萨温节", en: "Samhain", kind: "cross", whenZh: "约 10 月底至 11 月初", whenEn: "Late October to early November", descZh: "入冬与收成结束，也是现代万圣节的重要源头之一，侧重告别过去、缅怀先祖与迎接新周期。", descEn: "The end of the harvest and the turn into winter, one of the roots of modern Halloween — letting go of the past, remembering ancestors and welcoming a new cycle." },
];

export const moons = [
  { glyph: "○", zh: "新月", en: "New Moon", descZh: "每个月的起点。梳理这个月想开始的事，种下心意。", descEn: "The start of each month’s cycle — a moment to get clear on what you want to begin and set an intention." },
  { glyph: "●", zh: "满月", en: "Full Moon", descZh: "每个月的圆满时刻。回顾、感谢，放下不再需要的。", descEn: "The fullness of each month — a time to look back, give thanks and release what is no longer needed." },
] as const;

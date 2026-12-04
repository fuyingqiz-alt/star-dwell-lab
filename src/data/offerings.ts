import talismans from "@/assets/product-talismans.jpg";
import bottle from "@/assets/craft-witch-bottle.jpg";
import candle from "@/assets/craft-candle.jpg";

type Pair = { zh: string; en: string };

export const scenarios: readonly (Pair & { lineZh: string; lineEn: string; toZh: string; toEn: string; to: string })[] = [
  { zh: "事业发展与职业选择", en: "Career & work choices", lineZh: "换工作、转行，还是再等一等？", lineEn: "Change jobs, change fields, or wait a little longer?", toZh: "塔罗单项决策咨询", toEn: "Focused Decision Tarot Consultation", to: "/consultations" },
  { zh: "财富与商业经营", en: "Money & business", lineZh: "新项目、合作与经营的节奏怎么把握？", lineEn: "How to pace a new project, a partnership, a business?", toZh: "深度决策盘", toEn: "In-depth Decision Consultation", to: "/consultations" },
  { zh: "感情与人际关系", en: "Love & relationships", lineZh: "一段关系走到哪里了，接下来怎么相处？", lineEn: "Where does this relationship stand, and what comes next?", toZh: "塔罗单项决策咨询", toEn: "Focused Decision Tarot Consultation", to: "/consultations" },
  { zh: "人生转折与重要决策", en: "Turning points & big decisions", lineZh: "搬迁、创业、重新开始，什么时候行动？", lineEn: "Relocating, starting up, starting over — when to move?", toZh: "深度决策盘", toEn: "In-depth Decision Consultation", to: "/consultations" },
  { zh: "个人成长与自我认知", en: "Growth & self-understanding", lineZh: "想更了解自己的特质、天赋和方向。", lineEn: "Knowing your own nature, gifts and direction.", toZh: "深度本命盘", toEn: "Natal Chart Reading", to: "/consultations" },
  { zh: "家庭生活与个人边界", en: "Home, family & boundaries", lineZh: "乔迁、新居，或想让家更安定一些。", lineEn: "A new home, or simply a calmer one.", toZh: "家宅与守护仪式", toEn: "Home & Sanctuary rituals", to: "/rituals" },
];

export const ritualThemes: readonly (Pair & { descZh: string; descEn: string })[] = [
  { zh: "丰饶与事业", en: "Abundance & Growth", descZh: "适合事业发展、商业经营、新项目、财富规划与成长主题。", descEn: "For career development, business, new projects, financial planning and growth." },
  { zh: "机会与启程", en: "Opportunity & New Beginnings", descZh: "适合求职、创业、搬迁、重要选择及开启人生新阶段。", descEn: "For job seeking, starting a business, relocating, important choices and new chapters." },
  { zh: "魅力与善缘", en: "Radiance & Connection", descZh: "适合个人魅力、自我价值、人际关系、沟通表达及社交主题。", descEn: "For personal presence, self-worth, relationships, communication and social life." },
  { zh: "清净与新生", en: "Cleansing & Renewal", descZh: "适合生活整理、告别旧阶段、重新建立个人目标及迎接新的开始。", descEn: "For clearing space in life, closing a chapter, resetting goals and welcoming a fresh start." },
  { zh: "家宅与守护", en: "Home & Sanctuary", descZh: "适合乔迁、新居祝福、家庭生活与个人边界主题。", descEn: "For moving home, house blessings, family life and personal boundaries." },
  { zh: "个性化专项仪式", en: "Personalized Rituals", descZh: "根据你的具体愿望与实际需求，评估并设计适合的仪式方案。", descEn: "A ritual assessed and designed around your particular wish and circumstances." },
];

export const planets: readonly (Pair & { glyph: string; themeZh: string; themeEn: string })[] = [
  { glyph: "☉", zh: "太阳", en: "Sun", themeZh: "自信、荣耀、个人表达与创造力", themeEn: "Confidence, honour, self-expression and creativity" },
  { glyph: "☽", zh: "月亮", en: "Moon", themeZh: "安定、滋养、家庭与生活节奏", themeEn: "Steadiness, nourishment, home and daily rhythm" },
  { glyph: "☿", zh: "水星", en: "Mercury", themeZh: "沟通、学习、商业与表达", themeEn: "Communication, learning, commerce and expression" },
  { glyph: "♀", zh: "金星", en: "Venus", themeZh: "魅力、审美、善缘与自我价值", themeEn: "Charm, beauty, good connections and self-worth" },
  { glyph: "♂", zh: "火星", en: "Mars", themeZh: "勇气、行动、纪律与个人边界", themeEn: "Courage, action, discipline and boundaries" },
  { glyph: "♃", zh: "木星", en: "Jupiter", themeZh: "丰饶、机会、成长与事业拓展", themeEn: "Abundance, opportunity, growth and expansion" },
  { glyph: "♄", zh: "土星", en: "Saturn", themeZh: "秩序、责任、守成与长期发展", themeEn: "Order, responsibility, stewardship and the long view" },
];

export interface Series extends Pair { id: string; introZh: string; introEn: string; /** Omit when there is no photograph; a drawn star map is shown instead. */ image?: string; altZh: string; altEn: string; themesLabel?: Pair; themes?: readonly Pair[]; forms: readonly Pair[] }
export const apothecarySeries: readonly Series[] = [
  { id: "planetary", zh: "七曜秘作", en: "The Seven Planetary Arts", image: talismans, altZh: "七枚行星主题护符", altEn: "Seven planetary talismans",
    introZh: "以古典七曜为主题，将行星的文化象征融入个性化草本手作与仪式体验。", introEn: "Built around the seven classical planets, bringing their cultural symbolism into personalized botanical creations and ritual experiences.",
    forms: [{ zh: "草药祈愿瓶", en: "Herbal wish bottles" }, { zh: "草本祈愿袋", en: "Botanical wish pouches" }, { zh: "主题熏香", en: "Themed incense" }, { zh: "香氛油", en: "Fragrance oils" }, { zh: "空间香氛喷雾", en: "Room sprays" }, { zh: "草药蜡烛", en: "Herbal candles" }, { zh: "行星主题护符", en: "Planetary talismans" }, { zh: "个性化仪式组合", en: "Personalized ritual sets" }] },
  { id: "fixed-stars", zh: "恒星秘作", en: "Fixed Star Collection", altZh: "标注五颗恒星的星图", altEn: "A star map marking five fixed stars",
    introZh: "以古典恒星、旬星及天体象征为灵感，结合个性化需求与择时研究，设计具有专属意义的星辰主题手作。", introEn: "Inspired by the classical fixed stars, the decans and celestial symbolism, and shaped by your needs and careful timing — star-themed pieces with personal meaning.",
    themesLabel: { zh: "主题可包括", en: "Themes may include" },
    themes: [{ zh: "角宿一：智慧与学习", en: "Spica — wisdom and learning" }, { zh: "轩辕十四：荣誉与领导力", en: "Regulus — honour and leadership" }, { zh: "五车二：家庭与丰饶", en: "Capella — family and abundance" }, { zh: "天狼星：魅力与个人表达", en: "Sirius — presence and self-expression" }, { zh: "南河三：友谊与守护", en: "Procyon — friendship and protection" }],
    forms: [{ zh: "恒星主题护符", en: "Fixed star talismans" }, { zh: "个性化旬星护符", en: "Personalized decan talismans" }, { zh: "星辰主题饰品", en: "Star-themed jewellery" }, { zh: "恒星主题香氛", en: "Fixed star fragrances" }, { zh: "个性化择时手作", en: "Pieces made at chosen times" }] },
  { id: "sanctuary", zh: "守护秘作", en: "Sanctuary Collection", image: bottle, altZh: "花草祝福瓶", altEn: "A botanical blessing bottle",
    introZh: "以希腊神祇文化及不同民间灵性传统中的守护象征为设计灵感，围绕个人边界、家庭安定与空间祝福打造个性化手作。", introEn: "Drawing on guardian symbols from Hellenic culture and folk spiritual traditions — personalized pieces for boundaries, a settled home and blessed spaces.",
    forms: [{ zh: "家宅祝福瓶", en: "Home blessing bottles" }, { zh: "随身守护袋", en: "Pocket guardian pouches" }, { zh: "守护主题护符", en: "Guardian talismans" }, { zh: "玄关挂件", en: "Entryway hangings" }, { zh: "空间香氛", en: "Room fragrances" }, { zh: "个性化守护主题手作", en: "Personalized guardian pieces" }] },
  { id: "seasonal", zh: "节令限定", en: "Seasonal Collection", image: candle, altZh: "节令草药蜡烛", altEn: "A seasonal herbal candle",
    introZh: "围绕自然周期、季节变化及不同文化节庆，设计具有节日意义的手作、祈愿与仪式体验。", introEn: "Creations, blessings and ritual experiences that follow the natural cycles, the turning seasons and festivals across cultures.",
    themesLabel: { zh: "主题包括", en: "Themes include" },
    themes: [{ zh: "新月", en: "New Moon" }, { zh: "满月", en: "Full Moon" }, { zh: "春分", en: "Spring Equinox" }, { zh: "夏至", en: "Summer Solstice" }, { zh: "秋分", en: "Autumn Equinox" }, { zh: "冬至", en: "Winter Solstice / Yule" }, { zh: "萨温", en: "Samhain" }, { zh: "其他特色文化节庆", en: "Other cultural festivals" }],
    forms: [{ zh: "季节限定草药瓶", en: "Seasonal herbal bottles" }, { zh: "香氛", en: "Fragrances" }, { zh: "蜡烛", en: "Candles" }, { zh: "祈愿礼盒", en: "Blessing gift sets" }, { zh: "节庆体验", en: "Festive experiences" }] },
];

export const experienceTypes: readonly Pair[] = [
  { zh: "占星主题沙龙", en: "Astrology salons" },
  { zh: "塔罗互动体验", en: "Interactive tarot sessions" },
  { zh: "草本手作体验", en: "Botanical craft workshops" },
  { zh: "七曜主题活动", en: "Planetary-themed events" },
  { zh: "节庆仪式体验", en: "Seasonal ritual experiences" },
  { zh: "珠宝与占星跨界活动", en: "Jewellery × astrology collaborations" },
  { zh: "品牌及企业合作", en: "Brand and corporate partnerships" },
  { zh: "私人小型团体活动", en: "Private small-group gatherings" },
];

export const practices: readonly Pair[] = [
  { zh: "古典占星", en: "Classical Astrology" },
  { zh: "塔罗", en: "Tarot" },
  { zh: "希腊复兴实践", en: "Hellenic Practice" },
  { zh: "古典七曜", en: "Planetary Arts" },
  { zh: "恒星与旬星", en: "Fixed Stars & Decans" },
  { zh: "草本灵性技艺", en: "Botanical Arts" },
  { zh: "民间灵性传统", en: "Folk Spiritual Traditions" },
];

export const navItems: readonly (Pair & { to: string })[] = [
  { zh: "首页", en: "Home", to: "/" },
  { zh: "咨询服务", en: "Consultations", to: "/consultations" },
  { zh: "仪式与祈愿", en: "Rituals", to: "/rituals" },
  { zh: "星宅秘作", en: "Apothecary", to: "/apothecary" },
  { zh: "客户见证", en: "Testimonials", to: "/feedback" },
  { zh: "活动与沙龙", en: "Experiences", to: "/experiences" },
  { zh: "关于我", en: "About", to: "/about" },
];

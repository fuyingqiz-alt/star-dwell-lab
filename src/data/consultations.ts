export interface Consultation {
  id: string;
  title: string;
  en: string;
  /** Confirmed price in SGD. */
  price: number;
  /** Session length in minutes, as shown to clients (e.g. "20" or "45–60"). Omit when not confirmed. */
  minutes?: string;
  desc: string;
  descEn: string;
  fit: string;
  fitEn: string;
}

export const consultations: readonly Consultation[] = [
  { id: "decision", title: "塔罗单项决策咨询", en: "Focused Decision Tarot Consultation", price: 88, minutes: "15–20", desc: "用塔罗针对一个具体问题进行分析，帮你梳理当前情况、选择方向及行动思路。", descEn: "A Tarot reading focused on one specific question — where things stand, which direction to take, and how to move.", fit: "适合事业、感情、合作、职业选择及其他具体人生问题。", fitEn: "For career, relationships, partnerships, job choices and other specific questions." },
  { id: "rhythm", title: "个人节奏速读", en: "Personal Timing Reading", price: 99, minutes: "15", desc: "基于本命盘的快速占星，帮你理解当前阶段的个人节奏、发展方向及值得关注的行动时机。", descEn: "A quick astrology reading from your natal chart: the rhythm of your current chapter, where it is heading, and the timing worth watching.", fit: "适合希望快速梳理现阶段方向的人。", fitEn: "For a quick, clear read on where you are right now." },
  { id: "natal", title: "深度本命盘", en: "Natal Chart Reading", price: 188, desc: "深入探索个人特质、天赋优势、事业发展、财富模式、情感关系及人生方向。", descEn: "An in-depth exploration of your nature, gifts, career, relationship with money, love and life direction.", fit: "适合希望更全面认识自己的人。", fitEn: "For those who want to know themselves more fully." },
  { id: "annual", title: "年度运势", en: "Annual Astrology Reading", price: 188, desc: "了解未来一年的年度主题、季度发展节奏、关键月份及值得关注的人生方向。", descEn: "The themes of the year ahead, the rhythm of each quarter, key months and the areas of life worth your attention.", fit: "适合希望提前规划新一年的人。", fitEn: "For those who like to plan the year ahead." },
  { id: "deep-decision", title: "深度决策盘", en: "In-depth Decision Astrology Consultation", price: 399, minutes: "45–60", desc: "结合古典占星及相关时间分析技法，深入梳理重大人生决策、发展方向、关键行动窗口及潜在风险。", descEn: "Classical astrology and timing techniques applied to a major decision — direction, key windows for action and potential risks.", fit: "适合事业转型、创业、重要关系选择及其他重大人生规划。", fitEn: "For career changes, starting a business, important relationship choices and other major life plans." },
];

/** Extra time on the focused decision consultation; always agreed with the client first. */
export const extension = { price: 44, minutes: 10 } as const;
/** One short clarification on the same question is included within this many days. */
export const clarificationDays = 7;

export const bookLabel = { zh: "预约咨询", en: "Book a Consultation" } as const;

export function bookingLink(subject: string) {
  return `https://wa.me/6586806951?text=${encodeURIComponent(`你好美柒 Hannah，我想预约 / Hello Hannah, I'd like to enquire about：${subject}`)}`;
}

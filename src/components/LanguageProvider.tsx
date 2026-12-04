import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const seo = {
  zh: { title: "星宅所 Star Dwell Lab｜新加坡塔罗、占星咨询与灵性手作", description: "星宅所是位于新加坡的预约制私人灵性咨询与定制工作室，提供塔罗、古典占星、本命盘、年度运势、深度决策咨询、个性化仪式及草本灵性手作。" },
  en: { title: "Star Dwell Lab Singapore | Tarot, Astrology & Ritual Arts", description: "Star Dwell Lab is a Singapore-based private spiritual consultation and personalized creation studio offering Tarot, classical astrology, natal chart readings, annual forecasts, personalized rituals and botanical arts." },
};
const LanguageContext = createContext({ english: false, toggle: () => {}, t: (zh: string, _en: string) => zh });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [english, setEnglish] = useState(false);
  useEffect(() => {
    const meta = english ? seo.en : seo.zh;
    document.documentElement.lang = english ? "en" : "zh-Hans";
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [english]);
  return <LanguageContext.Provider value={{ english, toggle: () => setEnglish(value => !value), t: (zh, en) => (english ? en : zh) }}>{children}</LanguageContext.Provider>;
}
export const useLanguage = () => useContext(LanguageContext);

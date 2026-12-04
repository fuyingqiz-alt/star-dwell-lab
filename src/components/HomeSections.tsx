import { Link } from "react-router-dom";
import { ArrowUpRight, MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";
import StarPlate from "@/components/StarPlate";
import BookButton from "./BookButton";
import { scenarios, ritualThemes, apothecarySeries } from "@/data/offerings";
import altar from "@/assets/ritual-altar.jpg";

export function ScenarioSection() {
  const { t } = useLanguage();
  return <section id="scenarios" className="section-space border-y border-border bg-secondary/50 cosmos-band-alt overflow-hidden"><div className="star-dust" aria-hidden="true" /><div className="page-width relative">
    <div className="section-heading"><p className="eyebrow">WHERE YOU ARE</p><h2>{t("你正在面对什么？", "What are you facing right now?")}</h2><p className="text-muted-foreground mt-5">{t("从生活里的一件事开始，找到适合你的方式。", "Begin with one thing in your life, and find the approach that fits.")}</p></div>
    <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 border-t border-border">
      {scenarios.map(item => <li key={item.en} className="border-b border-border"><Link to={item.to} className="group block py-7">
        <h3 className="text-xl group-hover:text-primary transition-colors">{t(item.zh, item.en)}</h3>
        <p className="text-muted-foreground text-sm leading-7 mt-2">{t(item.lineZh, item.lineEn)}</p>
        <p className="text-primary text-sm mt-4 inline-flex items-center gap-1.5">{t(item.toZh, item.toEn)}<ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></p>
      </Link></li>)}
    </ul>
  </div></section>;
}

export function RitualsTeaser() {
  const { t } = useLanguage();
  return <section id="rituals" className="section-space border-t border-border bg-secondary/50 cosmos-band-alt overflow-hidden scroll-mt-20"><div className="star-dust" aria-hidden="true" /><div className="page-width relative grid md:grid-cols-2 gap-10 md:gap-16 items-center">
    <div>
      <p className="eyebrow">RITUALS & BLESSINGS</p><h2 className="section-title mt-4">{t("专项仪式与祈愿", "Personalized rituals & blessings")}</h2>
      <div className="celestial-divider mt-6 justify-start" aria-hidden="true"><MoonStar className="w-4 h-4 moon-ornament" /></div>
      <p className="text-foreground/85 leading-8 mt-6">{t("为人生的不同阶段设计的个性化仪式体验。预约制，内容与费用在沟通后确认。", "Ritual experiences designed for different chapters of life. By appointment; details and fees are confirmed after we talk.")}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">{ritualThemes.map(item => <li key={item.en} className="flex gap-2.5"><span className="text-primary" aria-hidden="true">✦</span>{t(item.zh, item.en)}</li>)}</ul>
      <div className="mt-8 flex flex-col sm:flex-row gap-3"><BookButton subject={t("仪式与祈愿", "Rituals & Blessings")} /><Button asChild variant="outline" size="lg" className="h-12"><Link to="/rituals">{t("了解六个仪式主题", "See the six ritual themes")}</Link></Button></div>
    </div>
    <div className="image-card aspect-[4/3]"><img src={altar} alt={t("烛光、花草与星盘布置的仪式桌面", "A ritual table with candlelight, botanicals and an astrolabe")} loading="lazy" className="w-full h-full object-cover" /></div>
  </div></section>;
}

export function ApothecaryTeaser() {
  const { english, t } = useLanguage();
  return <section id="workshop" className="section-space cosmos-band overflow-hidden scroll-mt-20"><div className="star-dust" aria-hidden="true" /><div className="page-width relative">
    <div className="section-heading"><p className="eyebrow">STAR DWELL APOTHECARY</p><h2>{t("星宅秘作", "Star Dwell Apothecary")}</h2><p className="text-muted-foreground mt-5 max-w-2xl leading-7">{t("以古典占星、恒星象征与草本技艺为灵感的个性化定制手作。", "Personalized creations inspired by classical astrology, celestial symbolism and botanical arts.")}</p></div>
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {apothecarySeries.map((series, index) => <Link key={series.id} to={`/apothecary#${series.id}`} className="group block">
        <div className="image-card aspect-[3/4]">{series.image ? <img src={series.image} alt={t(series.altZh, series.altEn)} loading="lazy" className="w-full h-full object-cover" /> : <StarPlate label={t(series.altZh, series.altEn)} />}</div>
        <p className="font-heading text-primary/70 text-xs mt-4">0{index + 1}</p>
        <h3 className="text-lg md:text-xl mt-1 group-hover:text-primary transition-colors">{t(series.zh, series.en)}</h3>
        {!english && <p lang="en" className="text-xs text-muted-foreground mt-1">{series.en}</p>}
      </Link>)}
    </div>
    <Button asChild variant="outline" size="lg" className="h-12 mt-10 w-full sm:w-auto"><Link to="/apothecary">{t("探索星宅秘作", "Explore Our Creations")}<ArrowUpRight /></Link></Button>
  </div></section>;
}

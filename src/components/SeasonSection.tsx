import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { season } from "@/data/season";
import { useLanguage } from "./LanguageProvider";
import BookButton from "./BookButton";

/** Current seasonal feature; all copy and the image come from the season data module. */
export default function SeasonSection() {
  const { english, t } = useLanguage();
  return <section id="season" className="section-space border-y border-border bg-secondary/50 cosmos-band-alt overflow-hidden scroll-mt-20"><div className="star-dust" aria-hidden="true" /><div className="page-width relative grid md:grid-cols-2 gap-10 md:gap-16 items-center">
    <div className="image-card aspect-[4/3] md:aspect-square"><img src={season.image} alt={t(season.imageAltZh, season.imageAltEn)} loading="lazy" className="w-full h-full object-cover" /></div>
    <div>
      <p className="eyebrow">{t("当季主题", "THIS SEASON")} · {season.eyebrow}</p>
      <h2 className="section-title mt-4">{t(season.zh, season.en)}</h2>
      <p className="font-display italic text-primary/80 text-lg mt-3">{english ? season.subEn : season.subZh}</p>
      <div className="gold-line w-24 my-7" />
      <p className="text-foreground/85 leading-8">{t(season.introZh, season.introEn)}</p>
      <ul className="mt-6 space-y-2.5 text-sm">{season.highlights.map(item => <li key={item.en} className="flex gap-3"><span className="text-primary" aria-hidden="true">✦</span>{t(item.zh, item.en)}</li>)}</ul>
      <p className="text-muted-foreground text-sm mt-6">{t(season.noteZh, season.noteEn)}</p>
      <div className="mt-7 flex flex-col sm:flex-row gap-3"><BookButton subject={`${season.eyebrow} · ${t(season.zh, season.en)}`} /><Button asChild variant="outline" size="lg" className="h-12"><Link to="/experiences#wheel">{t("八大庆典与新月满月", "The eight festivals & the moons")}</Link></Button></div>
    </div>
  </div></section>;
}

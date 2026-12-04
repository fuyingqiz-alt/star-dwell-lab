import { sabbats, sabbatKinds, moons } from "@/data/wheel";
import { season } from "@/data/season";
import { useLanguage } from "./LanguageProvider";
import BookButton from "./BookButton";

/** The eight solar festivals and the monthly moons; the festival named in the season module is marked as current. */
export default function WheelSection() {
  const { english, t } = useLanguage();
  return <section id="wheel" className="section-space border-b border-border scroll-mt-20"><div className="page-width">
    <div className="section-heading"><p className="eyebrow">WHEEL OF THE YEAR</p><h2>{t("八大太阳庆典", "The eight solar festivals")}</h2><p className="text-muted-foreground mt-5 max-w-2xl leading-7">{t("一年里的四个二分二至，加上四个季节转换的节点，构成完整的年轮。星宅所的节令手作、祈愿与活动，都跟着这个节奏走。", "Two solstices and two equinoxes, with four cross-quarter festivals between them, make up the wheel of the year. Our seasonal creations, blessings and gatherings follow this rhythm.")}</p></div>
    <ol className="border-t border-border">
      {sabbats.map(item => { const current = item.id === season.sabbat; return <li key={item.id} id={item.id} aria-current={current ? "true" : undefined} className="grid gap-x-12 gap-y-6 md:grid-cols-[minmax(0,24rem)_1fr] items-center py-10 md:py-12 border-b border-border scroll-mt-24">
        <div className="image-card aspect-[4/3]"><img src={item.image} alt={t(item.altZh, item.altEn)} loading="lazy" className="w-full h-full object-cover" /></div>
        <div>
          <p className="text-xs tracking-[0.15em] text-muted-foreground">{t(item.whenZh, item.whenEn)} · {t(sabbatKinds[item.kind].zh, sabbatKinds[item.kind].en)}</p>
          <h3 className="font-display text-3xl text-primary leading-tight mt-3">{item.name}{current && <span className="ml-3 font-sans text-xs tracking-[0.2em] border border-primary/50 rounded-full px-2.5 py-0.5 align-middle">{t("当季", "NOW")}</span>}</h3>
          <p className="text-lg mt-1.5">{item.name === item.en && english ? "" : `${t(item.zh, item.en)}｜`}{t(item.themeZh, item.themeEn)}</p>
          <p className="text-foreground/85 text-sm leading-7 mt-4 max-w-xl">{t(item.descZh, item.descEn)}</p>
          <h4 className="text-sm text-primary mt-5">{t("适合", "A good time for")}</h4>
          <ul className="mt-2.5 grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">{item.fits.map(fit => <li key={fit.en} className="flex gap-2.5"><span className="text-primary" aria-hidden="true">✦</span>{t(fit.zh, fit.en)}</li>)}</ul>
          <BookButton subject={`${item.name} · ${t(item.zh, item.en)}`} variant="link" className="px-0 h-11 mt-3" />
        </div>
      </li>; })}
    </ol>
    <div id="moon" className="mt-16 md:mt-20 scroll-mt-24">
      <p className="eyebrow">EVERY MONTH</p><h2 className="section-title mt-4">{t("每月新月与满月", "New moon & full moon, every month")}</h2>
      <div className="mt-8 grid md:grid-cols-2 gap-x-16 border-t border-border">
        {moons.map(moon => <div key={moon.en} className="py-7 border-b border-border flex gap-5"><span className="text-primary text-2xl leading-8 moon-ornament" aria-hidden="true">{moon.glyph}</span><div><h3 className="text-xl">{t(moon.zh, moon.en)}</h3><p className="text-muted-foreground text-sm leading-7 mt-2">{t(moon.descZh, moon.descEn)}</p></div></div>)}
      </div>
      <p className="text-muted-foreground text-sm leading-7 mt-6 max-w-2xl">{t("每个庆典与每月新月、满月的手作、祈愿和活动安排，以预约沟通时的确认为准。", "What is offered for each festival and each month’s new and full moon — creations, blessings or gatherings — is confirmed when you get in touch.")}</p>
      <BookButton subject={t("节令庆典与新月满月", "Seasonal festivals & moon cycles")} className="mt-7 w-full sm:w-auto" />
    </div>
  </div></section>;
}

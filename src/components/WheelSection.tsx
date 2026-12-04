import { sabbats, sabbatKinds, moons } from "@/data/wheel";
import { season } from "@/data/season";
import { useLanguage } from "./LanguageProvider";
import BookButton from "./BookButton";

/** The eight solar festivals and the monthly moons; the festival named in the season module is marked as current. */
export default function WheelSection() {
  const { t } = useLanguage();
  return <section id="wheel" className="section-space border-b border-border scroll-mt-20"><div className="page-width">
    <div className="section-heading"><p className="eyebrow">WHEEL OF THE YEAR</p><h2>{t("八大太阳庆典", "The eight solar festivals")}</h2><p className="text-muted-foreground mt-5 max-w-2xl leading-7">{t("一年里的四个二分二至，加上四个季节转换的节点，构成完整的年轮。星宅所的节令手作、祈愿与活动，都跟着这个节奏走。", "Two solstices and two equinoxes, with four cross-quarter festivals between them, make up the wheel of the year. Our seasonal creations, blessings and gatherings follow this rhythm.")}</p></div>
    <ol className="border-t border-border">
      {sabbats.map(item => { const current = item.id === season.sabbat; return <li key={item.id} aria-current={current ? "true" : undefined} className={`grid gap-x-10 gap-y-2 md:grid-cols-[17rem_1fr] py-7 border-b border-border ${current ? "md:-mx-6 md:px-6 bg-primary/5" : ""}`}>
        <div>
          <h3 className="font-display text-2xl text-primary leading-tight">{item.name}</h3>
          <p className="mt-1">{t(item.zh, item.en)}{current && <span className="ml-3 text-xs tracking-[0.2em] text-primary border border-primary/50 rounded-full px-2.5 py-0.5 align-middle">{t("当季", "NOW")}</span>}</p>
        </div>
        <div>
          <p className="text-xs tracking-[0.15em] text-muted-foreground">{t(item.whenZh, item.whenEn)} · {t(sabbatKinds[item.kind].zh, sabbatKinds[item.kind].en)}</p>
          <p className="text-foreground/85 text-sm leading-7 mt-2 max-w-2xl">{t(item.descZh, item.descEn)}</p>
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

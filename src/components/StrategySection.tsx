import { MoonStar } from "lucide-react";
import { consultations } from "@/data/consultations";
import { useLanguage } from "./LanguageProvider";
import BookButton from "./BookButton";

/** The consultation menu: one row per confirmed offering, read from the data module. */
export default function StrategySection({ heading = true }: { heading?: boolean }) {
  const { english, t } = useLanguage();
  return <section id="strategy" className="section-space bg-background cosmos-band overflow-hidden scroll-mt-20"><div className="star-dust" aria-hidden="true" /><div className="page-width relative">
    {heading && <div className="section-heading"><p className="eyebrow">CONSULTATIONS</p><h2>{t("塔罗与占星咨询", "Tarot & astrology consultations")}</h2><div className="celestial-divider mt-6 justify-start" aria-hidden="true"><MoonStar className="w-4 h-4 moon-ornament" /></div><p className="text-muted-foreground mt-5">{t("从眼前最在意的那个问题开始。所有咨询以语音进行，价格为新加坡元。", "Start with the question that matters most. All sessions are by voice call; prices in Singapore dollars.")}</p></div>}
    <ol className="border-t border-border">
      {consultations.map((service, index) => <li key={service.id} className="grid gap-5 md:grid-cols-[3rem_1fr_auto] md:gap-10 py-8 md:py-10 border-b border-border">
        <span className="font-heading text-primary/70 text-sm md:pt-2">0{index + 1}</span>
        <div className="max-w-xl">
          <h3 className="text-2xl leading-snug">{t(service.title, service.en)}</h3>
          {!english && <p lang="en" className="text-xs tracking-[0.18em] uppercase text-primary/70 mt-2">{service.en}</p>}
          <p className="text-foreground/85 text-sm leading-7 mt-4">{t(service.desc, service.descEn)}</p>
          <p className="text-muted-foreground text-sm leading-7 mt-1">{t(service.fit, service.fitEn)}</p>
        </div>
        <div className="flex flex-col gap-4 md:items-end md:min-w-[13rem]">
          <p className="flex items-baseline gap-3"><span className="font-heading text-4xl text-primary">S${service.price}</span>{service.minutes && <span className="text-sm text-muted-foreground">/ {service.minutes} {t("分钟", "min")}</span>}</p>
          <BookButton subject={t(service.title, service.en)} variant="outline" className="w-full md:w-auto" />
        </div>
      </li>)}
    </ol>
  </div></section>;
}

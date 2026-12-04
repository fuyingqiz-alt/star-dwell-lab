import PageShell from "@/components/PageShell";
import StarPlate from "@/components/StarPlate";
import BookButton from "@/components/BookButton";
import { useLanguage } from "@/components/LanguageProvider";
import { apothecarySeries, planets } from "@/data/offerings";

export default function Apothecary() {
  const { english, t } = useLanguage();
  return <PageShell eyebrow="STAR DWELL APOTHECARY" zh="星宅秘作" en="Star Dwell Apothecary" introZh="以古典占星、希腊神祇文化、恒星象征及草本技艺为灵感，将传统灵性实践与现代生活美学相结合，打造具有个人意义的定制手作与仪式体验。" introEn="Inspired by classical astrology, Hellenic traditions, celestial symbolism and botanical arts, Star Dwell Apothecary brings ancient wisdom into contemporary life through personalized creations.">
    {apothecarySeries.map((series, index) => <section key={series.id} id={series.id} className={`section-space border-b border-border scroll-mt-20 ${index % 2 ? "bg-secondary/50" : ""}`}><div className="page-width grid md:grid-cols-2 gap-10 md:gap-16 items-start">
      <div className={`image-card aspect-[4/3] md:aspect-[4/5] md:sticky md:top-28 ${index % 2 ? "md:order-2" : ""}`}>{series.image ? <img src={series.image} alt={t(series.altZh, series.altEn)} loading={index ? "lazy" : undefined} className="w-full h-full object-cover" /> : <StarPlate label={t(series.altZh, series.altEn)} />}</div>
      <div>
        <p className="font-heading text-primary/70 text-sm">0{index + 1}</p>
        <h2 className="section-title mt-2">{t(series.zh, series.en)}</h2>
        {!english && <p lang="en" className="font-display italic text-primary/80 text-lg mt-2">{series.en}</p>}
        <div className="gold-line w-24 my-7" />
        <p className="text-foreground/85 leading-8">{t(series.introZh, series.introEn)}</p>
        {series.id === "planetary" && <dl className="mt-8 border-t border-border">{planets.map(planet => <div key={planet.en} className="grid grid-cols-[2rem_5.5rem_1fr] gap-3 py-3.5 border-b border-border items-baseline text-sm">
          <span className="text-primary text-lg" aria-hidden="true">{planet.glyph}</span><dt>{t(planet.zh, planet.en)}</dt><dd className="text-muted-foreground leading-6">{t(planet.themeZh, planet.themeEn)}</dd>
        </div>)}</dl>}
        {series.themes && <><h3 className="footer-title mt-8">{t(series.themesLabel!.zh, series.themesLabel!.en)}</h3><ul className="mt-4 grid sm:grid-cols-2 gap-x-8 gap-y-2.5 text-sm">{series.themes.map(item => <li key={item.en} className="flex gap-2.5"><span className="text-primary" aria-hidden="true">✦</span>{t(item.zh, item.en)}</li>)}</ul></>}
        <h3 className="footer-title mt-8">{t(series.id === "seasonal" ? "可展示形式" : series.id === "planetary" ? "可定制产品形式" : "产品形式", series.id === "planetary" ? "Forms available to commission" : "Forms")}</h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-sm">{series.forms.map(item => <li key={item.en} className="border border-border rounded-full px-4 py-1.5 text-foreground/85">{t(item.zh, item.en)}</li>)}</ul>
        <BookButton subject={`${t("星宅秘作", "Apothecary")} · ${t(series.zh, series.en)}`} className="mt-9 w-full sm:w-auto" />
      </div>
    </div></section>)}
    <section className="section-space"><div className="page-width max-w-3xl">
      <p className="eyebrow">BY APPOINTMENT</p><h2 className="section-title mt-4">{t("定制说明", "How commissions work")}</h2>
      <p className="text-foreground/85 leading-8 mt-6">{t("星宅所采用预约制与个性化定制模式，根据您的个人需求、主题意图及适用场景，提供相应的草本手作、护符、香氛与仪式方案。", "Star Dwell Lab offers personalized, appointment-based creations and ritual experiences. Botanical creations, symbolic talismans, fragrances and rituals are tailored to individual intentions and needs.")}</p>
      <p className="text-muted-foreground text-sm leading-7 mt-4">{t("具体服务内容、材料选择、制作安排、产品供应情况及费用，将在沟通后确认。以上系列与主题为文化象征的展示，实际可提供的作品以预约沟通后的确认为准。", "Service details, materials, availability and pricing will be confirmed during consultation. The collections and themes shown here are cultural and symbolic; what can be made for you is confirmed when we talk.")}</p>
      <p className="text-muted-foreground text-sm leading-7 mt-4">{t("我们不以恐惧为理由推荐任何作品，也不承诺特定的现实结果。", "We never recommend a piece out of fear, and we do not promise specific real-world results.")}</p>
    </div></section>
  </PageShell>;
}

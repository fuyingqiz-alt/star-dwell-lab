import PageShell from "@/components/PageShell";
import BookButton from "@/components/BookButton";
import { useLanguage } from "@/components/LanguageProvider";
import { ritualThemes } from "@/data/offerings";
import altar from "@/assets/ritual-altar.jpg";

export default function Rituals() {
  const { english, t } = useLanguage();
  const steps = [t("预约沟通你的主题与愿望", "Get in touch about your theme and wish"), t("评估并设计适合的仪式方案", "A fitting ritual is assessed and designed"), t("确认服务内容、安排与费用", "Content, arrangement and fee are confirmed"), t("按约定进行仪式", "The ritual takes place as agreed")];
  return <PageShell eyebrow="RITUALS & BLESSINGS" zh="仪式与祈愿" en="Personalized Rituals & Blessings" introZh="星宅所结合古典占星、希腊神祇文化、行星与恒星象征，以及不同灵性传统的实践知识，为不同人生阶段与个人需求提供个性化仪式体验。" introEn="Star Dwell Lab draws on classical astrology, Hellenic culture, planetary and stellar symbolism and the practical knowledge of several spiritual traditions to offer personalized ritual experiences for different chapters of life.">
    <section className="section-space"><div className="page-width">
      <div className="image-card aspect-[16/9] md:aspect-[21/9] mb-12 md:mb-16"><img src={altar} alt={t("烛光、花草与星盘布置的仪式桌面", "A ritual table with candlelight, botanicals and an astrolabe")} className="w-full h-full object-cover" /></div>
      <p className="text-foreground/85 leading-8 max-w-2xl">{t("所有仪式均采用预约制，根据个人需求、适用主题及实际情况设计，具体服务内容与费用将在沟通后确认。", "Every ritual is by appointment and designed around your needs, the theme and your circumstances. Content and fees are confirmed after we talk.")}</p>
      <ol className="mt-12 grid md:grid-cols-2 gap-x-16 border-t border-border">
        {ritualThemes.map((theme, index) => <li key={theme.en} className="border-b border-border py-8 flex gap-6">
          <span className="font-heading text-primary/70 text-sm pt-1.5">0{index + 1}</span>
          <div className="flex-1">
            <h2 className="text-2xl">{t(theme.zh, theme.en)}</h2>
            {!english && <p lang="en" className="text-xs tracking-[0.18em] uppercase text-primary/70 mt-2">{theme.en}</p>}
            <p className="text-muted-foreground text-sm leading-7 mt-4">{t(theme.descZh, theme.descEn)}</p>
            <BookButton subject={`${t("仪式", "Ritual")} · ${t(theme.zh, theme.en)}`} variant="link" className="px-0 h-11 mt-2" />
          </div>
        </li>)}
      </ol>
    </div></section>
    <section className="section-space border-t border-border bg-secondary/50"><div className="page-width grid md:grid-cols-2 gap-12">
      <div><h2 className="section-title">{t("预约流程", "How it works")}</h2>
        <ol className="mt-6 space-y-4 text-sm">{steps.map((step, i) => <li key={step} className="flex gap-4"><span className="font-heading text-primary">0{i + 1}</span>{step}</li>)}</ol></div>
      <div><h2 className="section-title">{t("费用与说明", "Fees & notes")}</h2>
        <p className="text-muted-foreground text-sm leading-7 mt-6">{t("仪式不设固定价格，报价由实际仪式内容、材料、制作时间和个性化需求决定。", "Rituals have no fixed price. The quote depends on the content of the ritual, materials, preparation time and how it is personalized.")}</p>
        <p className="text-muted-foreground text-sm leading-7 mt-4">{t("仪式是一种承载心意的文化与灵性体验，不保证财运、感情复合、疾病康复、生意成交或其他现实结果。", "A ritual is a cultural and spiritual experience that holds an intention. It does not guarantee money, reconciliation, recovery from illness, business deals or any other real-world result.")}</p>
        <BookButton subject={t("仪式与祈愿", "Rituals & Blessings")} className="mt-8 w-full sm:w-auto" /></div>
    </div></section>
  </PageShell>;
}

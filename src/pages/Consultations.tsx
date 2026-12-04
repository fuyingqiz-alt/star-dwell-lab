import PageShell from "@/components/PageShell";
import StrategySection from "@/components/StrategySection";
import ProcessSection from "@/components/ProcessSection";
import FaqSection from "@/components/FaqSection";
import { useLanguage } from "@/components/LanguageProvider";
import { extension, clarificationDays } from "@/data/consultations";

export default function Consultations() {
  const { t } = useLanguage();
  const notes = [
    [t("语音交付", "Delivered by voice"), t("所有咨询以语音形式进行，不承诺提供文字报告。", "All consultations take place by voice. A written report is not part of the service.")],
    [t("延时", "Extra time"), t(`塔罗单项决策咨询延时为 S$${extension.price} / ${extension.minutes} 分钟，须提前取得你的同意。`, `Extra time on the Tarot decision consultation is S$${extension.price} per ${extension.minutes} minutes, always agreed with you first.`)],
    [t("咨询后澄清", "Follow-up"), t(`同一问题 ${clarificationDays} 天内提供一次简短澄清，新问题需要重新预约。`, `One short clarification on the same question within ${clarificationDays} days. New questions need a new booking.`)],
  ];
  return <PageShell eyebrow="CONSULTATIONS" zh="咨询服务" en="Consultations" introZh="以塔罗与古典占星，陪你梳理事业、关系与人生重要选择。所有价格为新加坡元（SGD）。" introEn="Tarot and classical astrology for career, relationships and the important choices in life. All prices are in Singapore dollars (SGD).">
    <StrategySection heading={false} />
    <section className="section-space border-t border-border bg-secondary/50"><div className="page-width">
      <h2 className="section-title">{t("预约须知", "Good to know")}</h2>
      <dl className="mt-8 grid md:grid-cols-3 gap-8">{notes.map(([title, body]) => <div key={title} className="border-t border-primary/40 pt-5"><dt className="footer-title">{title}</dt><dd className="text-muted-foreground text-sm leading-7 mt-3">{body}</dd></div>)}</dl>
    </div></section>
    <ProcessSection />
    <FaqSection />
  </PageShell>;
}

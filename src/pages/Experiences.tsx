import { ArrowUpRight } from "lucide-react";
import PageShell from "@/components/PageShell";
import BookButton from "@/components/BookButton";
import SeasonSection from "@/components/SeasonSection";
import WheelSection from "@/components/WheelSection";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/LanguageProvider";
import { bookingLink } from "@/data/consultations";
import { experienceTypes } from "@/data/offerings";

export default function Experiences() {
  const { t } = useLanguage();
  return <PageShell eyebrow="EXPERIENCES & EVENTS" zh="活动与沙龙" en="Experiences & Events" introZh="小规模的线下聚会与主题活动：一起看星盘、读牌、动手做草本手作，也欢迎品牌与企业合作。" introEn="Small in-person gatherings and themed events — reading charts and cards together, making botanical pieces by hand — and collaborations with brands and companies.">
    <SeasonSection />
    <WheelSection />
    <section className="section-space"><div className="page-width">
      <div className="section-heading"><p className="eyebrow">WHAT WE HOST</p><h2>{t("活动类型", "What we host")}</h2><p className="text-muted-foreground mt-5 max-w-2xl leading-7">{t("活动档期不固定，欢迎先联系了解近期安排，或提出你想要的私人团体与合作形式。", "Dates are arranged case by case. Get in touch to ask what is coming up, or to propose a private group or a collaboration.")}</p></div>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 border-t border-border">{experienceTypes.map((item, index) => <li key={item.en} className="border-b border-border py-6 flex gap-4"><span className="font-heading text-primary/70 text-sm pt-0.5">0{index + 1}</span><span className="text-lg leading-7">{t(item.zh, item.en)}</span></li>)}</ul>
      <div className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="border border-border bg-card rounded-sm p-7 md:p-9"><h3 className="text-xl">{t("个人参加", "Joining as an individual")}</h3><p className="text-muted-foreground text-sm leading-7 mt-3">{t("想参加沙龙、手作体验或节庆活动，先预约沟通近期安排。", "For salons, craft sessions and seasonal events, get in touch about what is coming up.")}</p><BookButton subject={t("活动与沙龙", "Experiences & Events")} className="mt-6 w-full sm:w-auto" /></div>
        <div className="border border-border bg-card rounded-sm p-7 md:p-9"><h3 className="text-xl">{t("品牌与企业合作", "Brands & companies")}</h3><p className="text-muted-foreground text-sm leading-7 mt-3">{t("跨界活动、品牌体验与企业活动，欢迎洽谈合作形式。", "Cross-over events, brand experiences and corporate gatherings — let’s talk about the format.")}</p><Button asChild variant="outline" size="lg" className="h-12 mt-6 w-full sm:w-auto"><a href={bookingLink(t("合作洽询", "Partnership enquiry"))} target="_blank" rel="noopener noreferrer">{t("合作洽询", "Partnership Enquiries")}<ArrowUpRight /></a></Button></div>
      </div>
    </div></section>
  </PageShell>;
}

import { MessageCircle, MessagesSquare, CalendarCheck, MoonStar } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  { icon: MessageCircle, zh: "联系美柒", en: "Reach out", descZh: "通过微信或 WhatsApp 联系美柒，简单说说你想聊的问题。", descEn: "Message Hannah on WeChat or WhatsApp and share the question on your mind." },
  { icon: MessagesSquare, zh: "确认项目", en: "Choose your session", descZh: "沟通你的情况，确认适合的咨询项目、所需资料与时间。", descEn: "Talk through your situation and confirm the right consultation, what to prepare, and the time." },
  { icon: CalendarCheck, zh: "语音咨询", en: "Your voice session", descZh: "按约定时间以语音进行咨询。", descEn: "Your consultation takes place by voice call at the agreed time." },
];

export default function ProcessSection() {
  const { english } = useLanguage();
  const { ref, visible } = useScrollReveal(0.05);
  return <section className="section-space bg-secondary/50 border-y border-border cosmos-band-alt overflow-hidden"><div className="star-dust" aria-hidden="true" /><div className="page-width relative">
    <div className="section-heading"><p className="eyebrow">HOW IT WORKS</p><h2>{english ? "How booking works" : "预约流程"}</h2><div className="celestial-divider mt-6 justify-start" aria-hidden="true"><MoonStar className="w-4 h-4 moon-ornament" /></div></div>
    <div ref={ref} className={`grid md:grid-cols-3 gap-5 reveal ${visible ? "is-visible" : ""}`}>
      {steps.map((step, index) => <article key={step.en} className="service-card border border-border bg-card rounded-sm p-7 md:p-8">
        <div className="flex justify-between items-center mb-8"><step.icon className="w-7 h-7 text-primary" /><span className="font-heading text-primary/70 text-sm">0{index + 1}</span></div>
        <h3 className="text-xl font-medium">{english ? step.en : step.zh}</h3>
        <p className="text-muted-foreground text-sm leading-7 mt-4">{english ? step.descEn : step.descZh}</p>
      </article>)}
    </div>
  </div></section>;
}

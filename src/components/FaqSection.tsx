import { MoonStar } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useLanguage } from "./LanguageProvider";
import { extension, clarificationDays } from "@/data/consultations";

const faqs = [
  { qZh: "咨询前需要准备什么？", qEn: "What should I prepare before a session?", aZh: "个人节奏速读、深度本命盘、年度运势与深度决策盘需要准确的出生日期、时间和地点；塔罗单项决策咨询只需要带着你的具体问题来。", aEn: "For the timing reading, natal chart, annual reading and in-depth decision consultation, bring your exact birth date, time and place. For the Tarot decision consultation, just bring your question." },
  { qZh: "咨询是怎么进行的？", qEn: "How does a consultation take place?", aZh: "咨询以语音形式进行，不承诺提供文字报告。预约后通过微信或 WhatsApp 确认具体时间。", aEn: "Consultations are delivered by voice; a written report is not part of the service. After booking, we confirm the time on WeChat or WhatsApp." },
  { qZh: "时间不够可以延长吗？", qEn: "Can I extend the session?", aZh: `塔罗单项决策咨询可以延时，S$${extension.price} / ${extension.minutes} 分钟，会先征得你的同意再继续。`, aEn: `The Tarot decision consultation can be extended at S$${extension.price} per ${extension.minutes} minutes, and only with your agreement beforehand.` },
  { qZh: "咨询后还有疑问怎么办？", qEn: "What if I have a follow-up question?", aZh: `同一个问题在 ${clarificationDays} 天内可以有一次简短澄清；新的问题需要重新预约。`, aEn: `One short clarification on the same question is included within ${clarificationDays} days. A new question needs a new booking.` },
  { qZh: "咨询内容会保密吗？", qEn: "Is what I share kept confidential?", aZh: "严格保密。你分享的一切只用于本次咨询，不会对外透露。", aEn: "Strictly confidential. Everything you share stays within the session." },
  { qZh: "咨询能保证结果吗？", qEn: "Do you guarantee outcomes?", aZh: "不能。咨询提供的是梳理与思考的方向，决定权始终在你手里；它不替代医疗、法律或财务等专业意见。", aEn: "No. A consultation offers perspective and a clearer way to think; the decision is always yours. It does not replace medical, legal or financial advice." },
];

export default function FaqSection() {
  const { english } = useLanguage();
  return <section className="section-space cosmos-band overflow-hidden"><div className="star-dust" aria-hidden="true" /><div className="page-width relative max-w-3xl">
    <div className="section-heading"><p className="eyebrow">FAQ</p><h2>{english ? "Common questions" : "常见问题"}</h2><div className="celestial-divider mt-6 justify-start" aria-hidden="true"><MoonStar className="w-4 h-4 moon-ornament" /></div></div>
    <Accordion type="single" collapsible className="w-full">
      {faqs.map((faq, index) => <AccordionItem key={faq.qEn} value={`faq-${index}`} className="border-border">
        <AccordionTrigger className="text-left text-base md:text-lg font-medium hover:text-primary">{english ? faq.qEn : faq.qZh}</AccordionTrigger>
        <AccordionContent className="text-muted-foreground leading-7">{english ? faq.aEn : faq.aZh}</AccordionContent>
      </AccordionItem>)}
    </Accordion>
  </div></section>;
}

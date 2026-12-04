import { Link } from "react-router-dom";
import { ArrowUpRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";
import ImageZoom from "./ImageZoom";
import { testimonials, publicTestimonials, type Testimonial } from "@/data/testimonials";

export function FeedbackCard({ item }: { item: Testimonial }) {
  return <article className="feedback-card border border-border bg-card p-6 md:p-8 rounded-sm">
    <Quote className="w-5 h-5 text-primary mb-4" />
    <blockquote className="whitespace-pre-line leading-8 text-base">{item.quote}</blockquote>
    <p className="text-sm text-muted-foreground mt-6">{item.service}</p>
    {item.screenshot && <ImageZoom src={item.screenshot} label="客户反馈截图 / Client feedback screenshot" className="mt-5 w-full max-h-60" />}
  </article>;
}
export default function FeedbackSection() {
  const { t } = useLanguage();
  const items = publicTestimonials(testimonials).filter(item => item.featured);
  if (!items.length) return null;
  return <section id="testimonials" className="section-space cosmos-band overflow-hidden"><div className="star-dust" aria-hidden="true" /><div className="page-width relative">
    <div className="section-heading"><p className="eyebrow">CLIENT TESTIMONIALS</p><h2>{t("真实客户见证", "Client testimonials")}</h2><p className="text-muted-foreground mt-5">{t("经客户许可分享，保留原话，隐去个人信息。", "Shared with permission, in the clients’ own words, with personal details removed.")}</p></div>
    <div className="grid md:grid-cols-3 gap-6">{items.map(item => <FeedbackCard item={item} key={item.id} />)}</div>
    <Button asChild variant="outline" size="lg" className="mt-10 h-12 w-full sm:w-auto"><Link to="/feedback">{t("查看全部客户见证", "Read all testimonials")}<ArrowUpRight /></Link></Button>
  </div></section>;
}

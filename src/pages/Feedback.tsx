import PageShell from "@/components/PageShell";
import BookButton from "@/components/BookButton";
import { useLanguage } from "@/components/LanguageProvider";
import { testimonials, publicTestimonials, visibleFeedbackTopics, topicOf } from "@/data/testimonials";
import { FeedbackCard } from "@/components/FeedbackSection";

export default function Feedback() {
  const { t } = useLanguage();
  const items = publicTestimonials(testimonials);
  const topics = visibleFeedbackTopics(testimonials);
  return <PageShell eyebrow="CLIENT TESTIMONIALS" zh="客户见证" en="Client Testimonials" introZh="经客户许可分享，隐去个人信息，保留真实原话与聊天截图。以下为个人体验，不代表对结果的承诺。" introEn="Shared with permission, with personal details removed, in the clients’ own words and original screenshots. These are personal experiences, not a promise of results.">
    {topics.length > 1 && <nav aria-label={t("见证分类", "Topics")} className="border-b border-border"><ul className="page-width flex gap-x-7 gap-y-1 flex-wrap py-3 text-sm">{topics.map(topic => <li key={topic.id}><a className="footer-link" href={`#${topic.id}`}>{t(topic.title, topic.en)}</a></li>)}</ul></nav>}
    {topics.map(topic => { const list = items.filter(item => topicOf(item) === topic.id); return <section key={topic.id} id={topic.id} className="section-space border-b border-border scroll-mt-20"><div className="page-width">
      <div className="section-heading flex items-baseline justify-between gap-4"><h2>{t(topic.title, topic.en)}</h2><span className="font-heading text-primary/70 text-sm">{String(list.length).padStart(2, "0")}</span></div>
      <div className="grid md:grid-cols-2 gap-6 items-start">{list.map(item => <FeedbackCard key={item.id} item={item} />)}</div>
    </div></section>; })}
    <section className="section-space text-center"><div className="page-width max-w-2xl">
      <h2 className="section-title">{t("从你的问题开始。", "Begin with your own question.")}</h2>
      <BookButton subject="咨询预约 / Consultation" className="mt-8 w-full sm:w-auto" />
    </div></section>
  </PageShell>;
}

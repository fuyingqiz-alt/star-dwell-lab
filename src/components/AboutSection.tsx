import portrait from "@/assets/hannah-portrait.jpg";
import { useLanguage } from "./LanguageProvider";
import SocialIcon from "./SocialIcon";
import { visibleSocialLinks } from "@/data/social";
import { practices } from "@/data/offerings";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function AboutSection({ page = false }: { page?: boolean }) {
  const { t } = useLanguage();
  const { ref, visible } = useScrollReveal(0.05);
  const Title = page ? "h1" : "h2";
  return <section id="about" className={`section-space cosmos-band-alt overflow-hidden scroll-mt-20 ${page ? "pt-32 md:pt-40" : ""}`}><div className="star-dust" aria-hidden="true" /><div ref={ref} className={`page-width relative grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-20 items-start reveal ${visible ? "is-visible" : ""}`}>
    <div className="portrait-frame max-w-sm w-full mx-auto relative md:sticky md:top-28"><img src={portrait} alt={t("星宅所创始人 美柒 Hannah", "Hannah, founder of Star Dwell Lab")} loading="lazy" className="w-full aspect-[4/5] object-cover object-top" /></div>
    <div><p className="eyebrow mb-5">ABOUT HANNAH</p><Title className="section-title">{t("关于我", "About Hannah")}</Title><p className="font-heading text-3xl text-primary mt-6">美柒 Hannah</p>
      <p className="text-muted-foreground text-sm leading-7 mt-2">{t("星宅所创始人｜塔罗与占星咨询师｜灵性仪式与草本手作实践者", "Founder of Star Dwell Lab · Tarot & Astrology Consultant · Ritual & Botanical Arts Practitioner")}</p>
      <div className="gold-line w-24 my-7" />
      <p className="text-foreground/90 leading-8">{t("我致力于将塔罗、古典占星与现代生活相结合，帮助你在事业、关系及人生重要选择中获得更清晰的思考方向。", "I bring Tarot and classical astrology into modern life, helping you think more clearly about career, relationships and the important choices in front of you.")}</p>
      <p className="text-foreground/90 leading-8 mt-4">{t("同时，通过对希腊神祇文化、古典七曜、恒星象征及草本灵性技艺的持续学习与实践，研发具有个人意义的仪式与定制手作。", "Alongside this, through ongoing study and practice of Hellenic culture, the seven classical planets, fixed star symbolism and botanical arts, I develop rituals and personalized creations that carry personal meaning.")}</p>
      <p className="text-muted-foreground text-sm leading-7 mt-5">{t("第二代传承，二十二载研习积淀。", "Second-generation lineage, with twenty-two years of dedicated study.")}</p>
      <h3 className="footer-title mt-10">{t("专业实践体系", "Areas of practice")}</h3>
      <ul className="mt-4 grid sm:grid-cols-2 gap-x-8 border-t border-border text-sm">{practices.map(item => <li key={item.en} className="flex gap-3 py-3 border-b border-border"><span className="text-primary" aria-hidden="true">✦</span>{t(item.zh, item.en)}</li>)}</ul>
      {visibleSocialLinks("personal").map(item => <a key={item.id} href={item.url} target="_blank" rel="noopener noreferrer" className="footer-link mt-6 text-sm"><SocialIcon id={item.id} />{t(`${item.name} · 美柒的个人分享`, `${item.name} · Hannah’s personal notes`)}</a>)}
    </div>
  </div></section>;
}

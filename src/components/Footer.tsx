import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { bookingLink, bookLabel } from "@/data/consultations";
import { visibleSocialLinks } from "@/data/social";
import { navItems } from "@/data/offerings";
import { useLanguage } from "./LanguageProvider";
import SocialIcon from "./SocialIcon";

export default function Footer() {
  const { t } = useLanguage();
  const social = [...visibleSocialLinks("brand"), ...visibleSocialLinks("personal")];
  return <footer className="border-t border-border py-12">
    <div className="page-width grid gap-10 sm:grid-cols-3">
      <div><h2 className="footer-title">{t(bookLabel.zh, bookLabel.en)}</h2>
        <ul className="mt-4 space-y-1 text-sm">
          <li><a className="footer-link" href="#contact"><MessageCircle className="w-4 h-4" />{t("微信（扫码添加）", "WeChat (scan QR)")}</a></li>
          <li><a className="footer-link" href={bookingLink("咨询预约 / Consultation")} target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" />WhatsApp</a></li>
        </ul></div>
      {social.length > 0 && <div><h2 className="footer-title">{t("关注星宅所", "Follow Star Dwell Lab")}</h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-x-4 text-sm">{social.map(item => <li key={item.id}><a className="footer-link" href={item.url} target="_blank" rel="noopener noreferrer"><SocialIcon id={item.id} />{item.name}</a></li>)}</ul></div>}
      <nav aria-label={t("页脚导航", "Footer")}><h2 className="footer-title">{t("浏览", "Explore")}</h2>
        <ul className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-x-4 text-sm">{navItems.map(item => <li key={item.to}><Link className="footer-link" to={item.to}>{t(item.zh, item.en)}</Link></li>)}</ul></nav>
    </div>
    <div className="page-width mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
      <p className="font-heading text-primary text-sm tracking-widest">STAR DWELL LAB · 星宅所</p>
      <p className="mt-2 tracking-[0.2em]">TAROT × ASTROLOGY × CLARITY</p>
      <p className="mt-4 max-w-2xl mx-auto leading-6">{t("咨询、仪式与手作为个人探索与文化体验，不保证任何特定结果，也不替代医疗、法律或财务等专业意见。", "Consultations, rituals and creations are offered for personal reflection and cultural experience. No specific outcome is guaranteed, and nothing here replaces medical, legal or financial advice.")}</p>
      <p className="mt-4">© 2026 STAR DWELL LAB · star-dwell-lab.com</p>
    </div>
  </footer>;
}

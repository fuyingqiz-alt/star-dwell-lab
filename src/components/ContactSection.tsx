import wechatQr from "@/assets/wechat-qr.jpg";
import whatsappQr from "@/assets/whatsapp-qr.jpg";
import { MessageCircle } from "lucide-react";
import { visibleSocialLinks } from "@/data/social";
import { useLanguage } from "./LanguageProvider";
import ImageZoom from "./ImageZoom";
import BookButton from "./BookButton";
import SocialIcon from "./SocialIcon";

export default function ContactSection() {
  const { t } = useLanguage();
  const social = [...visibleSocialLinks("brand"), ...visibleSocialLinks("personal")];
  return <section id="contact" className="section-space border-t border-border bg-secondary/50 cosmos-band overflow-hidden scroll-mt-20"><div className="star-dust" aria-hidden="true" /><div className="page-width relative grid lg:grid-cols-[1fr_1fr] gap-12 items-center">
    <div><p className="eyebrow mb-5">BY APPOINTMENT</p><h2 className="section-title">{t("预约咨询", "Book a Consultation")}</h2><p className="text-muted-foreground leading-7 mt-6">{t("星宅所采用预约制。通过微信或 WhatsApp 联系美柒，说说你想了解的咨询、仪式或手作，沟通后确认内容、时间与费用。", "Star Dwell Lab works by appointment. Message Hannah on WeChat or WhatsApp about the consultation, ritual or creation you have in mind; details, timing and fees are confirmed once we have talked.")}</p>
      <BookButton subject="咨询预约 / Consultation" className="mt-8 w-full sm:w-auto" />
      <p className="text-primary mt-5 text-sm flex items-center gap-2"><MessageCircle className="w-4 h-4" />WhatsApp +65 8680 6951 <span className="text-muted-foreground">{t("新加坡", "Singapore")}</span></p>
      {social.length > 0 && <ul className="mt-6 flex flex-wrap gap-x-6 text-sm">{social.map(item => <li key={item.id}><a className="footer-link" href={item.url} target="_blank" rel="noopener noreferrer"><SocialIcon id={item.id} />{item.name}</a></li>)}</ul>}
    </div>
    <div className="grid grid-cols-2 gap-4 md:gap-8">
      {[{ src: wechatQr, title: "微信", en: "WeChat" }, { src: whatsappQr, title: "WhatsApp", en: "WhatsApp" }].map(item => <div key={item.en} className="text-center min-w-0"><div className="qr-surface p-3 md:p-4 rounded-sm"><ImageZoom src={item.src} label={`${item.en} 二维码 / QR code`} className="w-full aspect-square" /></div><p className="text-sm mt-4">{t(item.title, item.en)}</p><p className="text-muted-foreground text-xs mt-1">{t("扫码联系美柒", "Scan to connect")}</p></div>)}
    </div>
  </div></section>;
}

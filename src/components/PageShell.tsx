import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import ContactSection from "./ContactSection";
import { useLanguage } from "./LanguageProvider";

export default function PageShell({ eyebrow, zh, en, introZh, introEn, children }: { eyebrow: string; zh: string; en: string; introZh: string; introEn: string; children: ReactNode }) {
  const { english, t } = useLanguage();
  return <><Header /><main className="pt-20">
    <section className="cosmos-band overflow-hidden border-b border-border"><div className="star-dust" aria-hidden="true" /><div className="page-width relative py-14 md:py-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{t(zh, en)}</h1>
      {!english && <p lang="en" className="font-display italic text-primary/80 text-lg mt-3">{en}</p>}
      <div className="gold-line w-24 my-7" />
      <p className="text-foreground/85 leading-8 max-w-2xl">{t(introZh, introEn)}</p>
    </div></section>
    {children}
    <ContactSection />
  </main><Footer /></>;
}

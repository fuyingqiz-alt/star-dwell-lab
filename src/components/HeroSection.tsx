import { Link } from "react-router-dom";
import { ArrowUpRight, MoonStar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";
import StarChart from "./StarChart";
import BookButton from "./BookButton";

const sparkles = [
  ["✦", "text-xs left-[30%] top-[8%]", "3.4s"], ["☽", "text-2xl left-[4%] top-[44%]", "1.8s"], ["✧", "sparkle-violet text-sm left-[38%] top-[86%]", "0.3s"],
  ["✦", "text-lg right-[6%] top-[36%]", "2.4s"], ["✦", "sparkle-violet text-xs right-[16%] top-[10%]", "1s"], ["✦", "text-xl left-[8%] top-[20%]", "0s"],
  ["☾", "sparkle-violet text-lg right-[10%] top-[72%]", "0.6s"], ["✧", "text-base right-[24%] top-[18%]", "2.8s"],
];

export default function HeroSection() {
  const { english, t } = useLanguage();
  return <section className="hero-section relative overflow-hidden flex items-center">
    <div className="hero-glow absolute inset-0" />
    <StarChart />
    <div className="hero-shade absolute inset-0" />
    {sparkles.map(([glyph, cls, delay]) => <span key={cls} className={`sparkle ${cls}`} style={{ animationDelay: delay }} aria-hidden="true">{glyph}</span>)}
    <div className="page-width relative z-10 py-14 md:py-20">
      <p className="eyebrow mb-8 animate-fade-up flex items-center gap-4">
        <span className="inline-block w-10 h-px bg-primary/60" aria-hidden="true" />
        TAROT × ASTROLOGY × CLARITY
      </p>
      {english
        ? <h1 className="hero-title animate-fade-up font-display"><span className="block text-foreground">Find Clarity.</span><span className="block text-gradient-gold mt-2">Discover Your Own Rhythm.</span></h1>
        : <h1 className="hero-title animate-fade-up">
          <span className="block text-foreground">看清方向，</span>
          <span className="block text-gradient-gold mt-2">找到属于你的节奏。</span>
          <span lang="en" className="block mt-5 font-display italic font-normal text-foreground/80 text-[0.42em] tracking-[0.06em] leading-snug">Find Clarity. Discover Your Own Rhythm.</span>
        </h1>}
      <p className="hero-copy mt-8 max-w-xl animate-fade-up-delay-1">{t("以塔罗与占星探索人生方向，以个性化仪式与草本手作承载愿望，让古老智慧融入现代生活。", "Through Tarot and Astrology, explore your direction in life. Through personalized rituals and botanical creations, bring ancient wisdom into modern living.")}</p>
      <p className="mt-6 flex items-center gap-2.5 text-primary text-sm tracking-[0.2em] animate-fade-up-delay-2">
        <MoonStar className="w-4 h-4 shrink-0" aria-hidden="true" />
        {t("星宅所 · 新加坡 · 预约制私人工作室", "Star Dwell Lab · Singapore · By appointment")}
      </p>
      <div className="mt-10 flex flex-col sm:flex-row gap-3 animate-fade-up-delay-3">
        <BookButton subject="咨询预约 / Consultation" className="btn-glow" />
        <Button asChild variant="outline" size="lg" className="h-12"><Link to="/apothecary">{t("探索星宅秘作", "Explore Our Creations")}<ArrowUpRight /></Link></Button>
      </div>
    </div>
  </section>;
}

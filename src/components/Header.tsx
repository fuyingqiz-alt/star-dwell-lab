import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "./LanguageProvider";
import { navItems } from "@/data/offerings";
import { bookLabel } from "@/data/consultations";
import logo from "@/assets/star-dwell-logo.jpg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { english, toggle, t } = useLanguage();
  const location = useLocation();
  useEffect(() => { setMenuOpen(false); }, [location]);
  useEffect(() => { if (!menuOpen) return; const close = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); }; window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [menuOpen]);
  const current = (to: string) => location.pathname === to;
  return <header className="site-header fixed inset-x-0 top-0 z-40 bg-background/95 backdrop-blur-md border-b border-border">
    <div className="page-width flex items-center justify-between gap-2 h-20">
      <Link to="/" className="brand-lockup shrink-0" aria-label={t("星宅所 Star Dwell Lab 首页", "Star Dwell Lab home")}><img src={logo} alt="" className="w-11 h-11 md:w-14 md:h-14 rounded-full object-cover" /><span className="flex flex-col"><span className="font-heading text-sm md:text-lg text-primary tracking-[0.14em] md:tracking-widest whitespace-nowrap">STAR DWELL LAB</span><span className="text-xs md:text-sm text-primary/80 tracking-[0.4em]">星宅所</span></span></Link>
      <nav aria-label={t("主导航", "Main")} className="hidden xl:flex items-center gap-6">{navItems.map(item => <Link className={`nav-link text-sm whitespace-nowrap ${current(item.to) ? "text-primary" : ""}`} aria-current={current(item.to) ? "page" : undefined} key={item.to} to={item.to}>{t(item.zh, item.en)}</Link>)}</nav>
      <div className="flex items-center gap-1.5 md:gap-3">
        <Button variant="ghost" size="sm" onClick={toggle} aria-label={english ? "切换中文" : "Switch to English"} className="hidden sm:inline-flex text-muted-foreground px-2">{english ? "中" : "EN"}</Button>
        <Button asChild size="sm" className="px-3 sm:px-4"><a href="#contact"><span className="sm:hidden">{t("预约", "Book")}</span><span className="hidden sm:inline">{t(bookLabel.zh, bookLabel.en)}</span><ArrowUpRight className="hidden sm:block" /></a></Button>
        <Button size="icon" variant="ghost" className="xl:hidden" aria-label={menuOpen ? t("关闭菜单", "Close menu") : t("打开菜单", "Open menu")} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {menuOpen && <nav id="mobile-navigation" aria-label={t("手机导航", "Mobile")} className="xl:hidden border-t border-border bg-background px-6 py-4 flex flex-col max-h-[calc(100dvh-5rem)] overflow-y-auto">
      {navItems.map(item => <Link key={item.to} className={`py-3.5 border-b border-border text-base ${current(item.to) ? "text-primary" : ""}`} to={item.to} onClick={() => setMenuOpen(false)}>{t(item.zh, item.en)}</Link>)}
      <Button asChild className="mt-5 h-12"><a href="#contact" onClick={() => setMenuOpen(false)}>{t(bookLabel.zh, bookLabel.en)}<ArrowUpRight /></a></Button>
      <Button variant="ghost" onClick={toggle} className="mt-2 text-muted-foreground">{english ? "切换中文" : "Switch to English"}</Button>
    </nav>}
  </header>;
}

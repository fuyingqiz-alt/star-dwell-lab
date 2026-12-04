import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { visibleSocialLinks, type SocialLink } from "@/data/social";
import { consultations, extension, clarificationDays, bookLabel } from "@/data/consultations";
import { sabbats, moons } from "@/data/wheel";
import { testimonials, publicTestimonials, visibleFeedbackTopics, topicOf } from "@/data/testimonials";

const price = (id: string) => consultations.find(c => c.id === id);
const sources = (dir: string): string[] => readdirSync(dir).flatMap(name => { const path = join(dir, name); return statSync(path).isDirectory() ? sources(path) : /\.(tsx?|css|html)$/.test(name) && !path.includes("/test/") ? [path] : []; });
const siteText = [...sources("src"), "index.html"].map(path => readFileSync(path, "utf8")).join("\n");

describe("rules", () => {
  it("hides platforms without a real link", () => {
    const items: SocialLink[] = [{ id: "instagram", name: "Instagram", url: "", group: "brand" }, { id: "tiktok", name: "TikTok", url: "https://tiktok.com/@x", group: "brand" }];
    expect(visibleSocialLinks("brand", items).map(i => i.id)).toEqual(["tiktok"]);
  });
  it("prices the Tarot decision consultation at S$88 for 15–20 minutes", () => {
    expect(price("decision")).toMatchObject({ price: 88, minutes: "15–20" });
    expect(price("decision")?.title).toContain("塔罗");
  });
  it("prices the quick natal timing reading at S$99 for 15 minutes", () => {
    expect(price("rhythm")).toMatchObject({ price: 99, minutes: "15" });
  });
  it("prices the natal chart and the annual reading at S$188 each", () => {
    expect(price("natal")?.price).toBe(188);
    expect(price("annual")?.price).toBe(188);
  });
  it("does not tie the annual reading to a year", () => {
    expect(siteText).not.toMatch(/20\d\d\s*年度|20\d\d Annual|20\d\d annual/);
  });
  it("prices the in-depth decision consultation at S$399 for 45–60 minutes", () => {
    expect(price("deep-decision")).toMatchObject({ price: 399, minutes: "45–60" });
  });
  it("offers exactly the five confirmed consultations, with no S$60 reading", () => {
    expect(consultations.map(c => c.price)).toEqual([88, 99, 188, 188, 399]);
    expect(siteText).not.toMatch(/S\$\s?60\b/);
  });
  it("charges S$44 per 10 minutes for extra time and includes one clarification within 7 days", () => {
    expect(extension).toEqual({ price: 44, minutes: 10 });
    expect(clarificationDays).toBe(7);
  });
  it("labels the booking button 预约咨询 / Book a Consultation", () => {
    expect(bookLabel).toEqual({ zh: "预约咨询", en: "Book a Consultation" });
  });
  it("never shows a coming-soon or register-interest state", () => {
    expect(siteText).not.toMatch(/筹备中|Coming Soon|即将上线|登记意向|Register Your Interest|敬请期待/i);
  });
  it("no longer offers the business retainer or tarot courses", () => {
    expect(siteText).not.toMatch(/陪跑|Retainer Model|塔罗基础课程/);
  });
  it("keeps all 40 client testimonials and files each under a visible topic", () => {
    const items = publicTestimonials(testimonials);
    expect(items).toHaveLength(40);
    const shown = visibleFeedbackTopics(testimonials).map(t => t.id);
    expect(shown).toEqual(["career", "natal", "annual", "love", "craft"]);
    expect(items.every(item => shown.includes(topicOf(item)))).toBe(true);
  });
  it("lists the eight solar festivals in calendar order, four solar points and four cross-quarter days", () => {
    expect(sabbats.map(s => s.id)).toEqual(["yule", "imbolc", "ostara", "beltane", "litha", "lammas", "mabon", "samhain"]);
    expect(sabbats.filter(s => s.kind === "solar").map(s => s.zh)).toEqual(["冬至", "春分", "夏至", "秋分"]);
    expect(sabbats.filter(s => s.kind === "cross")).toHaveLength(4);
    expect(moons.map(m => m.zh)).toEqual(["新月", "满月"]);
    expect(sabbats.every(s => s.image && s.themeZh && s.themeEn && s.fits.length > 0)).toBe(true);
  });
  it("shows the brand links the owner provided, with tracking params stripped", () => {
    expect(visibleSocialLinks("brand").map(i => i.url)).toEqual([
      "https://www.instagram.com/stardwelllab/",
      "https://www.tiktok.com/@_miracle809",
      "https://www.facebook.com/share/1A2ce173z4",
      "https://www.youtube.com/channel/UCRAMrW_4vqbQjQTuvioC32g",
    ]);
  });
  it("shows 小红书 under the personal group", () => {
    expect(visibleSocialLinks("personal").map(i => i.url)).toEqual(["https://xhslink.cn/o/KUSzr4vsU4"]);
  });
});

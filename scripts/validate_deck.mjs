#!/usr/bin/env node
/**
 * validate_deck.mjs — ppt-studio deck 靜態校驗器(零依賴,Node 18+)
 *
 * 用法: node scripts/validate_deck.mjs path/to/index.html
 * 退出碼: 0 = 無 error(可有 warning) / 1 = 有 error
 *
 * 檢查項對應 references/checklist.md 的 P0/P1。
 */
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";

const REGISTERED_LAYOUTS = new Set([
  "L01","L02","L03","L04","L05","L06","L07",
  "L08","L09","L10","L11","L12","L13","L14",
]);
const THEMES = new Set(["light","dark","hero-light","hero-dark"]);
// JS 動態掛載或偽類狀態,不要求在 <style> 內以 .class 形式出現
const CLASS_WHITELIST = new Set(["active","overview","low-power","debug-grid"]);

const file = process.argv[2];
if (!file) { console.error("用法: node validate_deck.mjs path/to/index.html"); process.exit(1); }
const html = readFileSync(file, "utf8");
const baseDir = dirname(file);

const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

/* ── 拆 style 與 slides(先去掉 HTML 註解,避免說明文字裡的 <section> 被當成頁面)── */
const styleBlocks = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join("\n");
const htmlNoComments = html.replace(/<!--[\s\S]*?-->/g, "");
const slideMatches = [...htmlNoComments.matchAll(/<section\s+class="slide[^"]*"[^>]*>[\s\S]*?<\/section>/g)];
if (slideMatches.length === 0) err("找不到任何 <section class=\"slide\">");

const slides = slideMatches.map((m, i) => {
  const tag = m[0].match(/<section[^>]*>/)[0];
  return {
    idx: i + 1,
    raw: m[0],
    layout: (tag.match(/data-layout="([^"]*)"/) || [])[1],
    theme: (tag.match(/data-theme="([^"]*)"/) || [])[1],
  };
});

/* ── P0-1 佔位符 ── */
const placeholders = (html.match(/\[必填\]/g) || []).length;
if (placeholders > 0) err(`殘留 ${placeholders} 處「[必填]」佔位符`);

/* ── P0-2 版式登記 ── */
for (const s of slides) {
  if (!s.layout) err(`第 ${s.idx} 頁缺 data-layout`);
  else if (!REGISTERED_LAYOUTS.has(s.layout)) {
    if (s.layout === "X-custom") warn(`第 ${s.idx} 頁使用實驗版式 X-custom(需使用者明確同意)`);
    else err(`第 ${s.idx} 頁 data-layout="${s.layout}" 不在登記表 L01–L14`);
  }
}

/* ── P0-3 主題節奏 ── */
for (const s of slides) {
  if (!s.theme) err(`第 ${s.idx} 頁缺 data-theme`);
  else if (!THEMES.has(s.theme)) err(`第 ${s.idx} 頁 data-theme="${s.theme}" 非法(light|dark|hero-light|hero-dark)`);
}
/* hero 頁自帶裝飾與尺度變化,視為節奏斷點;只有「完全相同的非 hero theme」才累計 */
let run = 1;
for (let i = 1; i < slides.length; i++) {
  const isHero = (t) => (t || "").startsWith("hero-");
  run = (!isHero(slides[i].theme) && slides[i].theme === slides[i - 1].theme) ? run + 1 : 1;
  if (run === 3) warn(`第 ${slides[i].idx} 頁起連續 3 頁同色底(${slides[i].theme})——視覺疲勞,建議重排節奏`);
  if (run === 4) err(`連續 ${run} 頁同色底,主題節奏斷裂(至第 ${slides[i].idx} 頁)`);
}
if (slides.length >= 8) {
  const themes = slides.map(s => s.theme);
  if (!themes.includes("hero-dark")) err("8 頁以上的 deck 必須至少 1 頁 hero-dark");
  if (!themes.includes("hero-light")) warn("8 頁以上的 deck 建議至少 1 頁 hero-light");
}

/* ── P1-1 版式多樣性 ── */
const layoutCounts = {};
for (const s of slides) layoutCounts[s.layout] = (layoutCounts[s.layout] || 0) + 1;
const distinct = Object.keys(layoutCounts).length;
if (slides.length >= 8 && distinct < 6) warn(`${slides.length} 頁只用了 ${distinct} 種版式(建議 ≥6)`);
for (let i = 2; i < slides.length; i++) {
  if (slides[i].layout && slides[i].layout === slides[i-1].layout && slides[i].layout === slides[i-2].layout)
    warn(`第 ${slides[i-1].idx}–${slides[i].idx+0} 頁連續 3 頁同版式 ${slides[i].layout}`);
}

/* ── P0-5 emoji ── */
const emojiRe = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{26FF}\u{2B00}-\u{2BFF}\u{FE0F}]/u;
slides.forEach(s => { if (emojiRe.test(s.raw)) err(`第 ${s.idx} 頁含 emoji(用文字符號或內嵌 SVG 取代)`); });

/* ── P0-6 inline 字號下限 ── */
slides.forEach(s => {
  for (const m of s.raw.matchAll(/font-size:\s*(\d+(?:\.\d+)?)px/g)) {
    const px = parseFloat(m[1]);
    if (px < 12) err(`第 ${s.idx} 頁 inline font-size:${px}px 低於絕對下限 12px`);
    else if (px < 15) warn(`第 ${s.idx} 頁 inline font-size:${px}px(僅 meta/kicker 類允許 12–14px,請確認)`);
  }
});

/* ── P0-7 inline hex 顏色 ── */
slides.forEach(s => {
  for (const m of s.raw.matchAll(/style="[^"]*(#[0-9a-fA-F]{3,8})\b[^"]*"/g)) {
    err(`第 ${s.idx} 頁 inline 手寫顏色 ${m[1]}(一律走 var(--accent) 等 token)`);
  }
});

/* ── P0-8 類名真相源 ── */
const defined = new Set();
for (const m of styleBlocks.matchAll(/\.([a-zA-Z][\w-]*)/g)) defined.add(m[1]);
const used = new Set();
for (const s of slides)
  for (const m of s.raw.matchAll(/class="([^"]+)"/g))
    m[1].trim().split(/\s+/).forEach(c => used.add(c));
for (const c of used) {
  if (c === "slide") continue;
  if (CLASS_WHITELIST.has(c)) continue;
  if (!defined.has(c)) err(`class "${c}" 在模板 <style> 中未定義(瀏覽器會 fallback 成無樣式)`);
}

/* ── SVG 內禁 <text> ── */
slides.forEach(s => {
  if (/<svg[\s\S]*?<text[\s>]/.test(s.raw)) err(`第 ${s.idx} 頁 SVG 內含 <text>(標籤一律走 HTML)`);
});

/* ── 圖片存在性 ── */
slides.forEach(s => {
  for (const m of s.raw.matchAll(/src="((?!https?:|data:)[^"]+)"/g)) {
    if (!existsSync(join(baseDir, m[1]))) err(`第 ${s.idx} 頁圖片不存在: ${m[1]}`);
  }
});

/* ── P1-2 accent 卡數量 ── */
slides.forEach(s => {
  const n = (s.raw.match(/card--accent/g) || []).length;
  if (n > 1) warn(`第 ${s.idx} 頁有 ${n} 張 card--accent(強調卡每頁最多 1 張)`);
  const fills = ["card--fill","card--line","card--ink"].filter(k => s.raw.includes(k));
  if (fills.length > 1) warn(`第 ${s.idx} 頁混用卡片填充(${fills.join(" + ")}),同組應統一`);
});

/* ── 報告 ── */
const pad = (n) => String(n).padStart(2, "0");
console.log(`\ndeck 校驗:${file}(共 ${slides.length} 頁)`);
console.log(`版式分布:${slides.map(s => s.layout || "??").join(" → ")}`);
console.log(`主題節奏:${slides.map(s => (s.theme || "??").replace("hero-","H")).join(" → ")}\n`);
if (errors.length) { console.log(`✖ ${errors.length} error`); errors.forEach(e => console.log(`  E ${e}`)); }
if (warnings.length) { console.log(`⚠ ${warnings.length} warning`); warnings.forEach(w => console.log(`  W ${w}`)); }
if (!errors.length && !warnings.length) console.log("✓ 全部通過");
process.exit(errors.length ? 1 : 0);

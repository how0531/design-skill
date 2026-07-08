#!/usr/bin/env node
/**
 * shoot_deck.mjs — 逐頁截圖 + 像素級溢出偵測(視覺 QA)
 *
 * 用法:
 *   node scripts/shoot_deck.mjs path/to/index.html            # 截圖到 <deck 目錄>/review/
 *   node scripts/shoot_deck.mjs path/to/index.html --check    # 截圖 + 溢出偵測(有溢出退出碼 1)
 *
 * 需求: npm i playwright(瀏覽器用系統 chromium;若已設 PLAYWRIGHT_BROWSERS_PATH 直接可用)
 * 截好的 review/slide-NN.png 必須逐張用眼睛看——代碼只能證明結構,不能證明版式舒服。
 */
import { mkdirSync } from "node:fs";
import { resolve, dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

const file = process.argv[2];
const doCheck = process.argv.includes("--check");
if (!file) { console.error("用法: node shoot_deck.mjs path/to/index.html [--check]"); process.exit(1); }

let chromium;
try { ({ chromium } = await import("playwright")); }
catch {
  try { // 也接受安裝在「當前工作目錄」的 playwright(npm i playwright)
    const { createRequire } = await import("node:module");
    ({ chromium } = createRequire(join(process.cwd(), "package.json"))("playwright"));
  } catch {
    console.error("缺 playwright:請先在專案目錄 `npm i playwright`(瀏覽器可用系統 chromium)");
    process.exit(1);
  }
}

const abs = resolve(file);
const outDir = join(dirname(abs), "review");
mkdirSync(outDir, { recursive: true });

const launchOpts = { };
if (process.env.CHROMIUM_PATH) launchOpts.executablePath = process.env.CHROMIUM_PATH;
const browser = await chromium.launch(launchOpts);
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.emulateMedia({ reducedMotion: "reduce" });   // 模板遵守 prefers-reduced-motion → 直接呈現最終態
await page.goto(pathToFileURL(abs).href);
await page.evaluate(() => document.fonts.ready);        // webfont 未就緒就截圖會留下重繪色斑
await page.waitForTimeout(200);
const total = await page.evaluate(() => document.querySelectorAll(".slide").length);

const overflows = [];
for (let i = 1; i <= total; i++) {
  if (i > 1) await page.keyboard.press("ArrowRight");   // 走真實導航路徑,HUD 頁碼/進度條同步更新
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await page.waitForTimeout(80);

  if (doCheck) {
    const bad = await page.evaluate(() => {
      const vw = innerWidth, vh = innerHeight, out = [];
      const slide = document.querySelector(".slide.active");
      if (!slide) return out;
      // 1) 容器本身有沒有被撐出捲動
      if (slide.scrollHeight > slide.clientHeight + 2) out.push(`容器縱向溢出 ${slide.scrollHeight - slide.clientHeight}px`);
      if (slide.scrollWidth > slide.clientWidth + 2) out.push(`容器橫向溢出 ${slide.scrollWidth - slide.clientWidth}px`);
      // 2) 個別元素有沒有越過安全邊界(底部 97vh 是導航 HUD 區)
      slide.querySelectorAll("*").forEach((el) => {
        if (!el.offsetParent && getComputedStyle(el).position !== "fixed") return;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return;
        const tag = el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/)[0] : "");
        if (r.bottom > vh * 0.97 + 1) out.push(`${tag} 底部越界(${Math.round(r.bottom)} > ${Math.round(vh * 0.97)})`);
        if (r.right > vw + 1) out.push(`${tag} 右側越界 ${Math.round(r.right - vw)}px`);
        if (r.left < -1) out.push(`${tag} 左側越界`);
      });
      return [...new Set(out)].slice(0, 6);
    });
    if (bad.length) overflows.push({ page: i, issues: bad });
  }

  const name = `slide-${String(i).padStart(2, "0")}.png`;
  await page.screenshot({ path: join(outDir, name) });
  process.stdout.write(`\r截圖 ${i}/${total}`);
}
await browser.close();
console.log(`\n✓ ${total} 張截圖已存到 ${outDir}/`);

if (doCheck) {
  if (overflows.length) {
    console.log(`\n✖ ${overflows.length} 頁存在溢出:`);
    for (const o of overflows) {
      console.log(`  第 ${o.page} 頁:`);
      o.issues.forEach((x) => console.log(`    - ${x}`));
    }
    console.log("\n處理順序見 references/design-rules.md §6(刪文案 → 拆頁 → 調幾何 → 有界降字)");
    process.exit(1);
  }
  console.log("✓ 溢出偵測全部通過");
}

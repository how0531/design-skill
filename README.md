# design-skill · PPT Studio

一個給 AI Agent(Claude Code / Codex 等)用的**簡報製作 skill**:
生成單檔 HTML 橫向翻頁簡報,內建鎖定美學系統與自動化視覺 QA,可選匯出 PPTX/PDF。

> 深度分析四個開源 PPT skill(codex-ppt-skill / guizang-ppt-skill / ppt-master /
> NanoBanana-PPT-Skills)後蒸餾整併而成,分析與取捨見 [docs/skill-analysis.md](docs/skill-analysis.md)。

## 特性

- **單檔 HTML 交付**:瀏覽器直接開,鍵盤/滾輪/觸控翻頁、ESC 總覽、入場動效、
  `B` 低功耗模式、`G` 12 欄網格檢查、hash 深連結;零建置、零伺服器。
- **5 套鎖定主題**(`data-palette` 一鍵切換):硯墨(衬線編輯部)/ 瑞士(克萊因藍網格)/
  曜石(深色科技)/ 青瓷(冷白靛藍)/ 赭土(暖陶手感)。不接受自訂 hex——保護美學比給自由更重要。
- **14 種登記版式**(L01–L14):封面/幕封/Statement/Data Hero/數據卡片/左文右圖/圖片網格/
  時間線/流程/對比/矩陣/長條圖/大引用/收束,全部是可直接貼的骨架。
- **雙軌節奏規劃**:theme rhythm(深淺底交替)× 密度 rhythm(anchor/dense/breathing),
  從結構上消滅「每頁都是卡片格」的 AI 味。
- **自動化 QA**:
  - `validate_deck.mjs` 零依賴靜態校驗(版式登記/節奏/類名真相源/字號下限/inline hex/emoji…)
  - `shoot_deck.mjs` Playwright 逐頁截圖 + **像素級溢出偵測**(容器捲動 + 元素越界 + 導航安全區)
- **匯出**:列印即 PDF(內建 @page);`export_pptx.py` 截圖組裝 PPTX(含演講者備註)。

## 安裝

```bash
# Claude Code
git clone https://github.com/how0531/design-skill ~/.claude/skills/ppt-studio
```

腳本依賴(僅 QA/匯出需要,生成本身零依賴):

```bash
npm i playwright          # shoot_deck.mjs(可用系統 chromium)
pip install python-pptx   # export_pptx.py(可選)
```

## 使用

對 Agent 說「幫我做一份 ○○ 的簡報」即可觸發。工作流(詳見 [SKILL.md](SKILL.md)):

```
需求澄清 → 藍圖表(⛔ 確認) → 樣張 2 頁(⛔ 確認) → 全量生成
→ validate + 截圖溢出偵測 迴圈 → 交付 HTML(可選 PPTX/PDF/演講稿)
```

## 專案結構

```
SKILL.md                  編排契約(工作流 + 閘門 + 載入順序)
assets/template.html      種子模板(設計系統 + 翻頁引擎 + 列印 CSS)
references/               themes / layouts / design-rules / image-prompts / checklist
scripts/                  validate_deck.mjs / shoot_deck.mjs / export_pptx.py
docs/skill-analysis.md    四個上游 skill 的深度分析與架構取捨
```

## 致謝

架構理念蒸餾自
[ningzimu/codex-ppt-skill](https://github.com/ningzimu/codex-ppt-skill)、
[op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)、
[hugohe3/ppt-master](https://github.com/hugohe3/ppt-master)、
[op7418/NanoBanana-PPT-Skills](https://github.com/op7418/NanoBanana-PPT-Skills)。
本倉庫所有程式碼與文件為原創實作。

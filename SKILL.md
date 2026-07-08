---
name: ppt-studio
description: 生成單檔 HTML 橫向翻頁簡報(網頁 PPT),內建 5 套鎖定主題(硯墨/瑞士/曜石/青瓷/赭土)、14 種登記版式、自動校驗與截圖溢出偵測,可選匯出 PPTX/PDF 與 AI 配圖。當使用者要「做 PPT」「做簡報」「presentation」「slides」「網頁 PPT」「deck」「發布會簡報」或提到 ppt-studio 時使用。
---

# PPT Studio

生成一份**單檔 HTML** 的橫向翻頁簡報:鍵盤/滾輪/觸控翻頁、ESC 總覽、入場動效、
低功耗模式、列印即 PDF。主交付物是 HTML(文本,可讀可改可驗證);
PPTX 是可選的分發格式(逐頁截圖組裝)。

**適合**:演講、發布會、demo day、行業分享、課程講座。
**不適合**:大表格數據作業、需要多人即時協作編輯的文件型簡報(請用常規 PPT 工具)。

## 硬約束(最高優先)

1. **模板是唯一類名真相源**——寫任何 slide 前先讀 `assets/template.html` 的 `<style>`;缺類在模板補,不發明新類名。
2. **版式只能從登記表選**(`references/layouts.md` L01–L14),每頁必寫 `data-layout`。
3. **主題只能 5 選 1**(`references/themes.md`),不接受自訂 hex;一份 deck 一套主題。
4. **藍圖先行**:全量生成前必須完成藍圖表(頁碼→版式→theme→密度→圖片槽位)並經使用者確認;**每寫 3 頁回讀一次藍圖表**,防止長 deck 生成漂移。
5. **樣張閘門**:藍圖確認後先做 2 頁代表頁(1 hero + 1 dense)給使用者看,通過才全量生成。
6. **以檔案為證據**:校驗通過的標準是 `validate_deck.mjs` 退出碼 0 與 `shoot_deck.mjs --check` 無溢出,不是聊天裡自稱完成。
7. 交付前必須**逐張看截圖**——代碼只能證明結構存在,不能證明版式舒服。

## 工作流

### Step 1 · 需求澄清(動手前必做)

使用者已給完整大綱與素材 → 直接進 Step 2。只有模糊主題 → 問清這 6 件事
(在支援結構化提問的環境用選項式提問;否則對話裡一次最多問 3 個最關鍵的):

| # | 問題 | 為什麼 |
|---|------|--------|
| 1 | 受眾與場合? | 決定語言深度與正式度 |
| 2 | 時長? | 15min≈10 頁 / 30min≈18 頁 / 45min≈25 頁 |
| 3 | 有沒有原始素材?(文檔/數據/舊 PPT/連結) | 有素材基於素材,沒素材幫搭骨架 |
| 4 | 有沒有圖片截圖?怎麼處理? | 決定圖文版式與圖片槽位 |
| 5 | 主題五選一?(可依內容推薦) | 見 `references/themes.md` 選擇指南 |
| 6 | 硬約束?(必含數據/禁用內容) | 避免返工 |

沒大綱時用敘事弧搭:**鉤子(1) → 定調(1-2) → 主體(3-6) → 轉折(1) → 收束(1-2)**。

### Step 2 · 藍圖表(⛔ 確認閘門)

輸出一張藍圖表給使用者確認,存成 `blueprint.md` 與 deck 同目錄:

```markdown
| 頁 | 內容一句話 | data-layout | data-theme | 密度 | 圖片槽位 |
|---|---|---|---|---|---|
| 1 | 開場鉤子 | L01 | hero-dark | anchor | — |
| 2 | 行業現狀三數據 | L05 | light | dense | — |
| 3 | 關鍵轉折的故事 | L06 | light | breathing | 03-scene.jpg 16:10 |
| … | | | | | |
```

規劃時同時滿足:主題節奏規則(`design-rules.md` §3)、密度節奏規則(§4)、
版式多樣性(≥8 頁需 ≥6 種版式)。**等使用者確認或修改後才動手。**

### Step 3 · 建檔與樣張(⛔ 確認閘門)

```bash
mkdir -p 專案/xxx/ppt/images
cp <SKILL_ROOT>/assets/template.html 專案/xxx/ppt/index.html
```

1. 改 `<html data-palette="...">` 為選定主題;`grep '\[必填\]'` 把標題等佔位符全換掉。
2. 讀模板 `<style>` 確認類名詞彙(硬約束 1)。
3. **先只做 2 頁樣張**(1 個 hero 頁 + 1 個 dense 內容頁),跑
   `node <SKILL_ROOT>/scripts/shoot_deck.mjs index.html` 截圖給使用者看。
4. 使用者對氣質/密度點頭後才進 Step 4;要求換主題就回 Step 2 改藍圖。

### Step 4 · 全量生成

按藍圖表逐頁寫,每頁:

1. 回讀藍圖表該行(每寫 3 頁完整回讀一次藍圖表——抗上下文漂移)。
2. 從 `layouts.md` 貼對應骨架,改文案與圖片路徑;`data-anim` 交給自動 stagger。
3. 遵守 `design-rules.md`:字級字重階梯(§1)、中文標題分檔(§2)、圖片紀律(§5)。
4. 文案塞不下 → §6 有界降級(刪文案→拆頁→調幾何→最後才降字),**不准壓字號硬塞**。

圖片:命名 `{頁號}-{語義}.{ext}` 放 `images/`;需要 AI 配圖時讀
`references/image-prompts.md`(後端無關;沒有生圖能力就用佔位底色並告知使用者)。

### Step 5 · 校驗迴圈(全過才算完成)

```bash
node <SKILL_ROOT>/scripts/validate_deck.mjs 專案/xxx/ppt/index.html
node <SKILL_ROOT>/scripts/shoot_deck.mjs 專案/xxx/ppt/index.html --check
```

1. validator 有 error → 修完重跑;warning 逐條判斷。
2. 溢出偵測列出頁碼 → 按 §6 降級序列修。
3. **逐張看 `review/slide-NN.png`**,對照 `references/checklist.md` 的 P0/P1;
   看的重點:大標字重、標題與內容間距、圖片對齊、有沒有東西貼到底部導航區。
4. 修完再跑,直到兩支腳本都乾淨。

### Step 6 · 交付與可選匯出

- 主交付:`index.html`(瀏覽器直接開,`open index.html`,不需伺服器)+ `review/` 截圖。
- **PDF**:瀏覽器列印 → 存 PDF(模板內建 @page,每頁一張)。
- **PPTX**(可選):`python3 <SKILL_ROOT>/scripts/export_pptx.py review/ -o deck.pptx --notes notes.md`
  (整頁圖式,適合分發;要可編輯簡報請說明 HTML 才是源檔)。
- **演講稿**(可選):寫 `notes.md`,以 `## Slide N` 分段;口吻寫給人講,不寫給人讀——
  短句、有停頓、每頁最後一行給「注意點:」提醒節奏或互動。
- 迭代:90% 調整是改 inline style(字號/高度/間距)或換版式骨架。

## 參考文件載入順序(按需,不要全量讀)

| 時機 | 讀 |
|---|---|
| 開工 | 本檔 |
| Step 1 選主題 | `references/themes.md` |
| Step 2 排藍圖 | `references/design-rules.md`(§3 §4 節奏規則) |
| Step 3 動手前 | `assets/template.html` 的 `<style>` |
| Step 4 逐頁寫 | `references/layouts.md`(只看用到的版式) |
| 需要配圖 | `references/image-prompts.md` |
| Step 5 自檢 | `references/checklist.md` |

## 資源導覽

```
design-skill/
├── SKILL.md                    ← 你正在讀(編排契約)
├── assets/template.html        ← 種子模板:5 主題 × 完整類名系統 × 翻頁引擎 × 列印 CSS
├── references/
│   ├── themes.md               ← 5 套鎖定主題與選擇指南
│   ├── layouts.md              ← L01–L14 版式登記表(可直接貼的骨架)
│   ├── design-rules.md         ← 字級/節奏/圖片/溢出的成文法
│   ├── image-prompts.md        ← AI 配圖 Brief 範式(後端無關,可選)
│   └── checklist.md            ← P0–P2 檢查清單(現象/根因/做法/自檢)
├── scripts/
│   ├── validate_deck.mjs       ← 靜態校驗(零依賴 Node)
│   ├── shoot_deck.mjs          ← 逐頁截圖 + 像素級溢出偵測(需 playwright)
│   └── export_pptx.py          ← 截圖 → PPTX(需 python-pptx)
└── docs/skill-analysis.md      ← 四個上游 skill 的分析與本架構的取捨
```

## 設計哲學

1. **保護美學比給自由更重要**——主題、版式、字級都是鎖定選單,不是開放參數。
2. **結構優於裝飾**——資訊層級靠字號×字重×留白,不靠陰影漸層。
3. **節奏是第一設計資產**——theme rhythm + 密度 rhythm 雙軌規劃,消滅「每頁都是卡片格」。
4. **驗證用腳本,審美用眼睛**——能自動化的交給 validator/溢出偵測,不能自動化的強制截圖人看。
5. **HTML 是源檔**——文本可 diff、可 grep、可校驗;PPTX/PDF 只是匯出物。

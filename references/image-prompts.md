# 配圖提示詞參考（image-prompts）

本文件定義單檔 HTML 橫向 deck 的配圖工作流：何時配圖、配什麼類型、用什麼比例、prompt 怎麼寫。

**兩個前提，先讀再動手：**

1. **配圖是可選增強，不是必要條件。** 沒有生圖能力（或生成品質不佳）時，直接省略圖片：deck 的 `.frame` 容器在沒有 `<img>` 時會自動顯示佔位底色，版面依然成立。寧缺毋濫——一張風格跑偏的圖比沒有圖更傷整體氣質。
2. **後端無關。** 本文的 prompt 範式適用於任何影像模型（GPT-Image、Gemini / Nano Banana、Midjourney、Stable Diffusion 等），不假設特定 API 或參數語法。比例、negative 等約束一律寫進 prompt 正文；若模型另有原生比例參數，兩邊都設。

---

## 一、圖片槽位與比例（固定值，不得自創）

**先選槽位，再生圖。** 圖片必須生成為槽位的目標比例並鋪滿容器，不要先生一張圖再找地方塞。

| 比例 | 模板 class | 典型用途 |
|------|-----------|---------|
| 21:9 | `.r-21x9` | 全寬主視覺、章節開場橫幅 |
| 16:9 | `.r-16x9` | 通用大圖、資訊圖、流程圖 |
| 16:10 | `.r-16x10` | 左文右圖版式的主圖 |
| 4:3 | `.r-4x3` | 左文右圖（圖偏方正時）、對比圖單側 |
| 3:2 | `.r-3x2` | 圖文混排小插圖、多圖網格單元 |
| 1:1 | `.r-1x1` | 頭像、圖標格、正方形示意 |

硬規則：

- **同一頁或同一組的多張圖必須用同一比例**，且元素縮放、邊距密度、線條粗細一致。禁止一格 16:9 旁邊擺一格 4:3。
- 21:9 超寬圖的核心主體要落在**中央約 70% 的安全區**，人臉、關鍵節點、圖內文字不得貼邊——兩側可能被裁或被文字覆疊。
- 主視覺類圖片要預留可覆疊標題的負空間（通常是畫面上方或左側 1/3 留淡、留空）。
- 圖片是嵌進 deck 的**素材**，不是一張完整 slide：圖內嚴禁出現頁碼、頁眉頁腳、標題欄、logo、署名、浮水印、裝飾外框等任何「簡報外殼」。

---

## 二、主題對齊（deck 的 5 套鎖定主題）

配圖風格必須跟隨 deck 當前主題的氣質，不是自由發揮。每套主題有各自的「圖片風格語彙」與「accent 使用方式」：

| 主題 | 版面氣質 | 配圖方向 | accent 行為 |
|------|---------|---------|------------|
| **ink 硯墨** | 衬線編輯風、暖紙底、墨黑 | 人文紀實攝影 / 墨線插畫 | 赭紅只做小面積點睛（印章感），畫面主體維持墨色與紙色 |
| **alpine 瑞士** | 無衬線、純白底 | 幾何抽象 / 極簡資訊圖 | 克萊因藍 `#1D39C4` 是唯一彩色，其餘黑白灰 |
| **noir 曜石** | 深色科技、近黑底 | 電影級 3D / 霓虹線框 | 電光青做光源與描邊，暗部佔畫面 70% 以上 |
| **porcelain 青瓷** | 冷白底、清透 | 清爽等距插畫 / 數據視覺 | 靛藍做主色系，輔以大量冷白負空間 |
| **terra 赭土** | 暖陶底、手感 | 手繪質感 / 顆粒插畫 | 燒赭做主暖色，配土色系，帶紙紋與顆粒 |

跨主題通用禁令（寫進每條 prompt 的 negative）：不要 SaaS 模板感、不要假 logo、不要浮水印、不要與主題無關的彩虹漸變、不要滿版塞細節不留呼吸空間。

---

## 三、圖片類型決策表

先問「這一頁的圖要**做什麼工**」，再選類型與比例：

| 類型 | 適用場景 | 建議比例 |
|------|---------|---------|
| **主視覺** | 封面、章節開場，定調氣氛，不承載資訊 | 21:9 或 16:9 |
| **資訊圖** | 解釋一個概念、架構、分類體系 | 16:9 或 16:10 |
| **流程圖** | A→B→C 的步驟、pipeline、時間線 | 16:9（橫向流動） |
| **對比圖** | before/after、新舊模式、雙方案對照 | 16:9，左右分屏 |
| **場景照片** | 提供真實世界錨點、情緒與現場感 | 16:10、4:3 或 3:2 |
| **裝飾插圖** | 填補圖文混排的視覺節奏，弱資訊 | 3:2 或 1:1 |
| **截圖再設計** | 把真實 UI / 代碼 / 工作區重繪成統一風格素材 | 16:10 |

判斷順序：資訊密度高的內容（流程、對比、架構）**優先考慮直接用 HTML/CSS 排**，只有當手排不划算或需要氛圍統一時才生圖。場景照片和主視覺才是生圖的主戰場。

真實截圖若必須保真，不要交給生圖模型重繪——放進對應比例的 frame 用 contain 模式呈現，接受留白；只有截圖比例嚴重失控、且內容允許重繪時才走「截圖再設計」。

---

## 四、結構化 Prompt Brief 範式

每張圖的 prompt 從同一個固定欄位模板展開，保證同一份 deck 的圖片來自同一套視覺決策：

```text
subject:      畫面主體是什麼（一個明確的名詞短語 + 一兩個關鍵細節）
composition:  構圖與留白（主體位置、負空間留給誰、視角、密度）
style:        風格語彙（媒介 + 流派 + 質感，來自第二節的主題配圖方向）
palette:      配色行為（底色、主色、accent 何時出現、出現多大面積）
typography:   圖內文字規則（預設「no text」；若必須帶字，見第六節）
aspect:       目標槽位比例（寫進 prompt 正文，如 "wide 21:9 composition"）
negative:     禁止清單（通用禁令 + 主題特定禁項）
```

各欄位一句話說明：

- **subject** 決定圖「畫什麼」，越具體越穩；避免抽象堆詞（"innovation, future, technology"）。
- **composition** 決定圖「怎麼擺」，這是槽位紀律的落點：主體居中偏移、留白方位、安全區。
- **style** 只從當前主題的配圖方向取詞，不混搭流派。
- **palette** 描述的是**行為**不是色票羅列：底色是什麼、accent 允許佔多少、什麼元素才能用 accent。
- **typography** 預設無字；帶字時規定語言、字數、字級（見第六節）。
- **aspect** 與 HTML 槽位一一對應；模型有原生比例參數時同步設定。
- **negative** 永遠包含：`no page number, no header/footer, no logo, no watermark, no signature, no decorative border`。

實作上可以把 Brief 寫成一段連貫英文 prompt（多數模型對自然語句反應更好），欄位順序即行文順序。

---

## 五、主題 × 類型基礎 prompt

以下是每套主題最常用組合的基礎範例。使用時替換 `[...]`，並依槽位改比例句。

### ink 硯墨

**場景照片（16:10 / 4:3 / 3:2）**

```text
Documentary editorial photograph of [subject], natural light, muted warm tones,
subtle film grain, quiet human presence, generous negative space on warm paper-like
background. Restrained, literary mood. [16:10] horizontal composition, subject
centered with breathing room. No text, no logo, no watermark, no staged stock-photo
look, no decorative border.
```

**墨線插畫（3:2 / 1:1 裝飾插圖）**

```text
Minimal Chinese ink-line illustration of [subject], expressive brush strokes in
deep ink black on warm rice-paper background, one small vermilion-red seal-like
accent, vast empty space. [3:2] horizontal composition. No text, no color other
than ink black, paper cream and one red accent, no watermark, no border.
```

### alpine 瑞士

**主視覺（21:9 / 16:9）**

```text
Abstract geometric composition in Swiss International Style: flat rectangles,
circles and hairline rules on pure white, black and grey only plus one bold
Klein blue #1D39C4 accent shape, strict grid, asymmetric layout, large negative
space. Ultra-wide [21:9] composition, key shapes within the central 70% safe zone.
No text, no gradient, no shadow, no 3D, no rounded corners, no border.
```

**資訊圖 / 流程圖（16:9）**

```text
Minimal Swiss-style infographic explaining [concept / step A → step B → step C]:
flat right-angled modules, 1px hairline connectors, numbered nodes, black white
grey with a single Klein blue #1D39C4 accent, generous whitespace. Short labels
in [deck language], max 6 words each, large and sharp. [16:9] horizontal flow.
No gradient, no 3D, no cartoon, no SaaS dashboard look, no watermark, no border.
```

### noir 曜石

**主視覺（21:9 / 16:9）**

```text
Cinematic 3D render of [abstract object / subject] floating in near-black void,
volumetric light, electric cyan rim lighting and glow as the only color, polished
dark surfaces, film-grade depth of field, dark areas covering most of the frame.
Ultra-wide [21:9], subject in the central 70% safe zone, upper third kept dark
and empty for title overlay. No text, no logo, no rainbow neon, no busy sci-fi
UI clutter, no watermark, no border.
```

**資訊圖 / 系統關係圖（16:9）**

```text
Dark-mode wireframe diagram of [system / relationship], thin electric-cyan lines
and nodes on near-black background, subtle glow, clean layout with generous
spacing. Short labels in [deck language], few and large. [16:9] horizontal.
No gradient background, no photorealism, no extra colors, no watermark, no border.
```

### porcelain 青瓷

**等距插畫（16:10 / 4:3）**

```text
Clean isometric illustration of [scene / workflow], soft indigo-blue palette on
cool porcelain-white background, simple geometric volumes, light and airy, large
margins around the scene. [16:10] horizontal composition, medium visual density.
No text, no dark shadows, no clutter, no cartoon faces, no watermark, no border.
```

**數據視覺（16:9）**

```text
Elegant abstract data visualization of [metric / trend], thin indigo lines, dot
grids and one large highlighted figure area, cool white background, crisp and
calm. Numbers rendered large and sharp; other labels in [deck language], minimal.
[16:9] horizontal. No 3D charts, no neon glow, no gradient fills, no watermark,
no border.
```

### terra 赭土

**手繪插圖（3:2 / 16:10）**

```text
Hand-drawn textured illustration of [subject], burnt-sienna and earthy clay
tones on warm terracotta paper background, visible grain and rough pencil or
gouache texture, warm and organic, loose but confident shapes, ample margins.
[3:2] horizontal composition. No text, no digital gradients, no glossy 3D,
no watermark, no border.
```

**對比圖（16:9）**

```text
Hand-crafted split comparison illustration: left side shows [old way], right
side shows [new way], divided by a rough hand-drawn line, earthy palette with
burnt-sienna accents on warm paper texture, grainy texture throughout, matching
density on both sides. Short labels in [deck language], large. [16:9] horizontal.
No photorealism, no glossy rendering, no watermark, no border.
```

### 組圖追加句（任意主題）

同一組多張圖時，每條 prompt 末尾追加：

```text
This is one of a matched set: keep identical aspect ratio, palette, margins,
line weight, texture density and visual scale as the other images in the set.
```

---

## 六、文字穩定性規則（圖內文字）

生圖模型對文字的可靠度遠低於對圖形，這一節是止損規則：

1. **首選：圖不帶字。** 說明文字由 HTML 的 caption / 標籤承載——HTML 文字永遠銳利、可改、可搜尋，生成文字三者皆無。prompt 預設寫 `no text`。
2. **必須帶字時，語言跟隨 deck 語言。** 中文 deck 圖內用中文，英文 deck 用英文，不得混用；在 prompt 中明確寫出目標語言。
3. **字要少而大。** 圖內文字總量控制在 5 個以內的短標籤，每個標籤 2-6 個字/詞；prompt 中明確要求 "few large labels" 並禁止小字（"no small print, no dense caption text"）。
4. **避免要求文字做任何複雜行為。** 不要讓文字彎曲、透視、環繞物體或疊在複雜紋理上——平放在乾淨底色上最穩。
5. **生成後必檢。** 逐字檢查亂碼、錯字、缺筆畫、重複字母；中文尤其容易出偽漢字。任何一個字壞掉就整張重生，或改為無字版本 + HTML caption。
6. **數字比文字穩。** 數據大字類視覺優先只放數字，含義說明放 HTML。

---

## 七、命名與落位規範

- 所有生成圖片放入 deck 同層的 `images/` 資料夾。
- 檔名格式：`{頁號}-{語義}.{ext}`，例如 `03-hero.png`、`07-pipeline.png`、`12-before-after.webp`。頁號補零兩位，語義用小寫英文短詞。
- 同一組圖用同一語義詞根加序號：`09-evidence-1.png`、`09-evidence-2.png`、`09-evidence-3.png`，且**比例、密度、邊距完全一致**（見第一節）。
- HTML 引用時，`<img>` 放進帶對應比例 class 的 `.frame` 容器（如 `.frame.r-16x10`），預設鋪滿裁切；只有不可裁切的保真素材（原始截圖、完整圖表）才用 contain 模式。
- 換圖重生時沿用原檔名覆蓋，避免 HTML 引用失效與孤兒檔案堆積。

## 八、最後檢查清單

出圖後、嵌入前逐項確認：

- [ ] 比例與槽位 class 一致，主體在安全區內
- [ ] 風格詞彙屬於當前主題，accent 顏色與面積符合主題行為
- [ ] 同組圖片比例、密度、邊距統一
- [ ] 圖內無頁碼、外框、logo、浮水印等簡報外殼
- [ ] 圖內文字（若有）語言正確、無亂碼、少而大；否則改無字版
- [ ] 檔名符合 `{頁號}-{語義}.{ext}`，已放入 `images/`
- [ ] 若任何一項無法達標且無法重生：撤下圖片，讓 `.frame` 佔位底色接手

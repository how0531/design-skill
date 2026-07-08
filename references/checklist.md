# 交付前檢查清單(P0–P2)

每條都是「現象 → 根因 → 做法 → 自檢」。P0 全過才能交付。
自動化部分先跑:

```bash
node scripts/validate_deck.mjs path/to/index.html     # 靜態校驗
node scripts/shoot_deck.mjs path/to/index.html --check # 截圖 + 溢出偵測
```

---

## P0(違反 = 不能交付)

### P0-1 佔位符殘留
- **現象**:瀏覽器 Tab 顯示「[必填] Deck 標題」;頁腳出現「[必填] 講者」。
- **根因**:拷貝模板後沒有全面替換。
- **做法**:填完內容立即全域替換。
- **自檢**:`grep -c '\[必填\]' index.html` 必須為 0。

### P0-2 未登記版式 / 缺 data-layout
- **現象**:某頁結構是臨時發明的,和全 deck 氣質脫節。
- **根因**:沒查 layouts.md 就手寫。
- **做法**:改回 L01–L14;真要實驗需使用者同意並標 `X-custom`。
- **自檢**:validator 自動攔。

### P0-3 主題節奏斷裂
- **現象**:連續 4 頁白底,看到第 3 頁眼睛疲了。
- **根因**:沒先規劃 theme rhythm 就逐頁寫。
- **做法**:回藍圖表重排 `data-theme`,按 design-rules.md §3。
- **自檢**:validator 攔「連續 ≥3 同 theme」與「8 頁以上缺 hero」。

### P0-4 內容溢出 / 碰到導航區
- **現象**:截圖裡最後一行字被切掉,或圖說壓到右下角頁碼。
- **根因**:文案太多、圖片 `align-self:end`、或大字只寫 vw 沒寫 vh。
- **做法**:按 design-rules.md §6 的有界降級序列處理。
- **自檢**:`shoot_deck.mjs --check` 列出溢出頁碼。

### P0-5 emoji 當圖標
- **現象**:卡片標題前一個 🚀,整頁廉價感。
- **根因**:偷懶。
- **做法**:刪掉,或用文字符號(× → ↑ ◦)/內嵌單色 SVG。
- **自檢**:validator 掃 emoji 區段字元。

### P0-6 字號低於下限
- **現象**:投影後最後一排觀眾看不清說明字。
- **根因**:為塞內容把字壓到 12/13px。
- **做法**:刪文案或拆頁;下限見 design-rules.md §1。
- **自檢**:validator 掃 inline `font-size` < 15px(meta/kicker 豁免至 12px)。

### P0-7 自訂 hex / 第二個彩色
- **現象**:某頁突然出現一個藍色按鈕,而 deck accent 是赭紅。
- **根因**:inline style 手寫顏色。
- **做法**:一律走 `var(--accent)` 等 token;顏色需求回 themes.md 選主題。
- **自檢**:`grep -oE 'style="[^"]*#[0-9a-fA-F]{3,6}' index.html` 逐個確認(validator 會列出)。

### P0-8 發明類名
- **現象**:某 class 在 `<style>` 沒定義,瀏覽器 fallback 成無樣式,整頁崩。
- **根因**:寫 slide 前沒讀模板 `<style>`。
- **做法**:模板是唯一類名真相源;缺類在模板 `<style>` 補,不 inline 重寫整套。
- **自檢**:validator 比對 slide 用到的 class 是否都在 `<style>` 出現。

## P1(強烈建議修)

### P1-1 版式單一
- 連續 3 頁同 L 編號、或 8 頁 deck 只用 4 種版式 → 回選版決策表重配。validator 會警告。

### P1-2 卡片填充混搭
- 同組卡片一張 `card--line` 一張 `card--fill`;或兩張 `card--accent`。
- 同組統一;accent 卡全頁最多一張。

### P1-3 密度節奏缺失
- 三頁連續 dense(卡片格→圖表→卡片格)。中間插 anchor/breathing 頁。

### P1-4 圖片比例混用
- 同一網格 21:9 和 4:3 混排,邊緣參差。同組統一 + `.img-grid` 固定高度。

### P1-5 標題與內容擁擠
- 章節標題貼著卡片頂。`header` 加 `.headroom`,不要手寫 margin。

### P1-6 動效通貨膨脹
- 每個元素都 `data-anim` 導致頁面「抖進來」。每頁 3–6 個動效元素為宜,靜態元素是背景板。

## P2(錦上添花)

- 頁腳資訊一致(短標+頁碼 HUD 已自動,不要在內容裡再寫頁碼)。
- 深連結可用:`index.html#5` 直達第 5 頁(交接與 review 好用)。
- 低功耗模式驗一次:按 `B` 後所有內容立即完整可讀。
- 列印驗一次:Cmd/Ctrl+P 預覽,每頁一張、無截斷,即為 PDF 匯出品質。

---

## 最終自檢(交付前逐項勾)

- [ ] `validate_deck.mjs` 0 error
- [ ] `shoot_deck.mjs --check` 0 溢出,且逐張截圖**用眼睛看過**(代碼只能證明結構存在,不能證明版式舒服)
- [ ] `grep '\[必填\]'` 為空
- [ ] 主題節奏表與實際 `data-theme` 一致
- [ ] 版式 ≥6 種(8 頁 deck)
- [ ] 所有圖片就位、同組同比例、無破圖
- [ ] 演講者試翻一遍:鍵盤/滾輪/觸控/ESC 總覽都正常

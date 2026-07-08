# 版式登記表(L01–L14)

正文頁**只能使用本表登記的版式**,每個 `<section class="slide">` 必須寫 `data-layout="Lxx"`。
沒有 `data-layout` 或使用未登記編號,`scripts/validate_deck.mjs` 會擋下。
不要臨時發明新結構;真的需要實驗版式時,必須經使用者明確同意,並標 `data-layout="X-custom"`。

## 選版決策表

| 內容形狀 | 用 |
|---|---|
| 開場 | L01 封面 |
| 章節切換 | L02 幕封 |
| 一句核心論點 / 金句 | L03 Statement / L13 大引用 |
| 一個震撼數字 | L04 Data Hero |
| 3–4 個 KPI | L05 數據卡片 |
| 概念 + 配圖 / 故事 | L06 左文右圖 |
| 多張截圖 / 照片實證 | L07 圖片網格 |
| 年代 / 里程碑 | L08 時間線 |
| 步驟 / 工作流 | L09 流程 |
| 舊 vs 新 / A vs B | L10 對比 |
| 4–6 個等權概念 | L11 概念矩陣 |
| 排名 / 量值比較 | L12 長條圖 |
| 收尾 / CTA | L14 收束 |

**版式多樣性硬規則**:8 頁 deck 至少 6 個不同 L 編號;12 頁以上至少 8 個。不允許連續 3 頁同一版式。

---

## L01 · 封面(hero-dark / hero-light)

```html
<section class="slide" data-layout="L01" data-theme="hero-dark">
  <div class="row" style="justify-content:space-between">
    <span class="t-kicker">系列 · 2026</span><span class="t-meta">@作者</span>
  </div>
  <div class="center">
    <p class="t-kicker headroom" data-anim>場合 / 引言</p>
    <h1 class="t-hero" data-anim>主標題<br><span class="em">關鍵詞</span>收尾</h1>
    <p class="t-sub" data-anim style="margin-top:var(--s4)">一句副標:給誰聽、為何值得。</p>
  </div>
  <footer class="slide__footer"><span>活動 · 日期</span><span>講者</span></footer>
</section>
```

## L02 · 章節幕封(hero,與封面同款氣質、更克制)

```html
<section class="slide" data-layout="L02" data-theme="hero-light">
  <div class="center">
    <p class="t-kicker headroom" data-anim>Chapter 02</p>
    <h2 class="t-statement" data-anim>章節名</h2>
    <hr class="rule-accent" data-anim style="margin-top:var(--s5)">
  </div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L03 · Statement(整頁一句話)

```html
<section class="slide" data-layout="L03" data-theme="dark">
  <div class="center">
    <h2 class="t-statement" data-anim>把最鋒利的<br>那句話<span class="em">放大</span></h2>
    <p class="t-meta" data-anim style="margin-top:var(--s5)">補一行出處或限定條件</p>
  </div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L04 · Data Hero(單一巨型數字)

```html
<section class="slide" data-layout="L04" data-theme="light">
  <header class="headroom"><p class="t-kicker">The Number</p></header>
  <div class="center">
    <div class="t-num" data-anim>63<span class="em">%</span></div>
    <p class="t-sub" data-anim style="margin-top:var(--s4);max-width:30ch">數字在說什麼,一句講完。</p>
    <p class="t-meta" data-anim>來源 · 年份 · 口徑</p>
  </div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L05 · 數據卡片(3–4 KPI)

```html
<section class="slide" data-layout="L05" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Section · 02</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="cols-3">
    <div class="card card--fill" data-anim><div class="stat">
      <span class="stat__value">87<small>%</small></span>
      <span class="stat__label">指標</span><span class="stat__note">來源</span>
    </div></div>
    <div class="card card--fill" data-anim><div class="stat">…</div></div>
    <div class="card card--accent" data-anim><div class="stat">…(強調卡只允許一張)</div></div>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L06 · 左文右圖(概念 + 視覺)

```html
<section class="slide" data-layout="L06" data-theme="light">
  <div class="grid" style="flex:1;align-items:center">
    <div class="span-5 stack-lg">
      <p class="t-kicker" data-anim>Context</p>
      <h2 class="t-title" data-anim>標題</h2>
      <p class="t-lead" data-anim>兩到三句正文,別塞滿。</p>
      <div class="callout" data-anim><p class="t-body">一句要人記住的話</p><p class="t-meta">— 出處</p></div>
    </div>
    <div class="span-7">
      <figure data-anim="scale">
        <div class="frame r-16x10"><img src="images/03-scene.jpg" alt=""></div>
        <figcaption class="caption">圖說 · 來源</figcaption>
      </figure>
    </div>
  </div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L07 · 圖片網格(3 或 6 格;固定高度,不用 aspect-ratio)

```html
<section class="slide" data-layout="L07" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Evidence</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="img-grid">
    <figure data-anim><div class="frame"><img src="images/05-a.jpg" alt=""></div><figcaption class="caption">說明 A</figcaption></figure>
    <figure data-anim><div class="frame"><img src="images/05-b.jpg" alt=""></div><figcaption class="caption">說明 B</figcaption></figure>
    <figure data-anim><div class="frame"><img src="images/05-c.jpg" alt=""></div><figcaption class="caption">說明 C</figcaption></figure>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L08 · 時間線(4–6 節點)

```html
<section class="slide" data-layout="L08" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Timeline</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="timeline">
    <div class="tl-node" data-anim><span class="tl-node__when">2019</span><span class="tl-node__title">事件</span><p class="t-small">一句補充</p></div>
    <div class="tl-node" data-anim>…</div>
    <div class="tl-node" data-anim>…</div>
    <div class="tl-node" data-anim>…</div>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L09 · 流程(3–5 步)

```html
<section class="slide" data-layout="L09" data-theme="dark">
  <header class="headroom">
    <p class="t-kicker">How it works</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="steps">
    <div class="step" data-anim><span class="step__title">步驟名</span><p class="t-small">做什麼、產出什麼</p></div>
    <div class="step" data-anim>…</div>
    <div class="step" data-anim>…</div>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L10 · 對比(Before / After)

```html
<section class="slide" data-layout="L10" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Old way / New way</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="compare">
    <div class="compare__side" data-anim>
      <span class="badge">Before</span>
      <ul class="list"><li>舊做法一</li><li>舊做法二</li><li>舊做法三</li></ul>
    </div>
    <div class="compare__rule"></div>
    <div class="compare__side" data-anim>
      <span class="badge badge--accent">After</span>
      <ul class="list"><li>新做法一</li><li>新做法二</li><li>新做法三</li></ul>
    </div>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L11 · 概念矩陣(4–6 張等權卡)

```html
<section class="slide" data-layout="L11" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Principles</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="fill"><div class="cols-3">
    <div class="card card--line" data-anim><p class="t-kicker">01</p><p class="step__title">概念名</p><p class="t-small">一兩句定義</p></div>
    <div class="card card--line" data-anim>…</div>
    <div class="card card--line" data-anim>…</div>
    <div class="card card--line" data-anim>…</div>
    <div class="card card--line" data-anim>…</div>
    <div class="card card--line" data-anim>…</div>
  </div></div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L12 · 長條圖(排名 / 量值,5–8 列)

```html
<section class="slide" data-layout="L12" data-theme="light">
  <header class="headroom">
    <p class="t-kicker">Benchmark</p>
    <h2 class="t-title">標題</h2>
  </header>
  <div class="bars" style="flex:1;justify-content:center">
    <div class="bar" data-anim><span class="bar__label">項目 A</span><div class="bar__track"><div class="bar__fill" style="--w:92%"></div></div><span class="bar__value">92</span></div>
    <div class="bar bar--muted" data-anim><span class="bar__label">項目 B</span><div class="bar__track"><div class="bar__fill" style="--w:71%"></div></div><span class="bar__value">71</span></div>
    <div class="bar bar--muted" data-anim>…</div>
  </div>
  <p class="t-meta">來源 · 口徑</p>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```
> 只把要強調的一列用預設 accent,其餘加 `bar--muted`。

## L13 · 大引用(衬線金句)

```html
<section class="slide" data-layout="L13" data-theme="hero-light">
  <div class="center">
    <p class="t-quote" data-anim>「引用的那句話,<br>本身就要值得一整頁。」</p>
    <p class="t-meta" data-anim style="margin-top:var(--s5)">— 姓名 · 身分 · 年份</p>
  </div>
  <footer class="slide__footer"><span>Deck 短標</span><span></span></footer>
</section>
```

## L14 · 收束(takeaway / CTA / Q&A)

```html
<section class="slide" data-layout="L14" data-theme="hero-dark">
  <div class="center">
    <p class="t-kicker headroom" data-anim>Takeaway</p>
    <h2 class="t-hero" data-anim>留下<span class="em">一句話</span>,<br>不是一頁清單</h2>
    <div class="row" data-anim style="margin-top:var(--s6)">
      <span class="badge">@聯絡方式</span><span class="t-meta">slides / repo 連結</span>
    </div>
  </div>
  <footer class="slide__footer"><span>Thanks</span><span>Q&amp;A</span></footer>
</section>
```

---

## 通用注意

- 每頁都保留 `.slide__footer`;內容需要貼底時最後一個元素加 `.nav-safe`,不要手寫 `bottom:2vh`。
- `data-anim` 不需要手動排延遲,JS 會自動 stagger;要自訂節奏才寫 `style="--d:.16s"`。
- 章節級標題(`header.headroom`)與主內容之間不要再塞第二層標題。
- 同頁卡片只用一種填充(`card--fill` / `card--line` 擇一),強調卡 `card--accent` 全頁最多一張。

#!/usr/bin/env python3
"""export_pptx.py — 把 shoot_deck.mjs 產出的逐頁截圖組裝成 16:9 PPTX。

用法:
    python3 scripts/export_pptx.py path/to/review/ -o deck.pptx [--notes notes.md]

- review/ 內的 slide-NN.png 依檔名排序,每張鋪滿一頁(不可編輯,適合分發/存檔;
  需要可編輯簡報時,HTML 版才是主交付物)。
- --notes 指向演講稿 Markdown,以「## Slide N」為段落切分,寫進各頁演講者備註。
- PDF 匯出不走這裡:直接在瀏覽器對 index.html 列印(模板已內建 @page 1280×720)。

依賴: pip install python-pptx
"""
import argparse
import re
import sys
from pathlib import Path


def parse_notes(path: Path) -> dict[int, str]:
    notes: dict[int, str] = {}
    if not path or not path.exists():
        return notes
    current, buf = None, []
    for line in path.read_text(encoding="utf-8").splitlines():
        m = re.match(r"^##\s*Slide\s+(\d+)", line, re.IGNORECASE)
        if m:
            if current is not None:
                notes[current] = "\n".join(buf).strip()
            current, buf = int(m.group(1)), []
        elif current is not None:
            buf.append(line)
    if current is not None:
        notes[current] = "\n".join(buf).strip()
    return notes


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("review_dir", help="含 slide-NN.png 的目錄(shoot_deck.mjs 產出)")
    ap.add_argument("-o", "--output", default="deck.pptx")
    ap.add_argument("--notes", help="演講稿 Markdown(## Slide N 分段)")
    args = ap.parse_args()

    try:
        from pptx import Presentation
        from pptx.util import Inches
    except ImportError:
        print("缺 python-pptx:請先 `pip install python-pptx`", file=sys.stderr)
        return 1

    review = Path(args.review_dir)
    images = sorted(review.glob("slide-*.png"))
    if not images:
        print(f"{review} 內找不到 slide-*.png(先跑 shoot_deck.mjs)", file=sys.stderr)
        return 1

    notes = parse_notes(Path(args.notes)) if args.notes else {}

    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    for i, img in enumerate(images, start=1):
        slide = prs.slides.add_slide(blank)
        slide.shapes.add_picture(str(img), 0, 0, width=prs.slide_width, height=prs.slide_height)
        if i in notes and notes[i]:
            slide.notes_slide.notes_text_frame.text = notes[i]

    out = Path(args.output)
    prs.save(out)
    filled = sum(1 for i in range(1, len(images) + 1) if notes.get(i))
    print(f"✓ {out}({len(images)} 頁,{filled} 頁含演講者備註)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

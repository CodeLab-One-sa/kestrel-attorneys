"""Find the Google Font that matches lettering in the approved logo.

Crop a single line of the logo's lettering to a black-on-white PNG (one band of
text, tight to the letters). The script splits it into glyphs, renders each
character in every candidate font, and ranks fonts by mean per-glyph overlap
(IoU). Periods are ignored. Kestrel: Castoro won the wordmark, Red Hat Display
won the sub line, out of about 50 candidates at 3 weights.

Usage: python3 score_fonts.py <text-band.png> "KESTREL" "fonts/*.ttf"
Then render the top 3 at the logo's tracking next to the original and pick by eye.
"""
import glob, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont


def glyphs(path):
    a = np.array(Image.open(path).convert("L")) < 128
    cols = a.any(0); out = []; x = 0
    while x < len(cols):
        if cols[x]:
            s = x
            while x < len(cols) and cols[x]: x += 1
            g = a[:, s:x]; ys = np.where(g.any(1))[0]; out.append(g[ys.min():ys.max() + 1])
        x += 1
    return out


def render(font, ch, size=300):
    im = Image.new("L", (size * 2, size * 2), 0); d = ImageDraw.Draw(im); d.text((size // 3, size // 3), ch, font=font, fill=255)
    a = np.array(im) > 127; ys, xs = np.where(a); return a[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def iou(t, c, H=120):
    def sc(g):
        h, w = g.shape; W = max(1, round(w * H / h))
        return np.array(Image.fromarray((g * 255).astype(np.uint8)).resize((W, H), Image.BILINEAR)) > 127
    A, B = sc(t), sc(c); W = max(A.shape[1], B.shape[1])
    def pad(g):
        z = np.zeros((H, W), bool); o = (W - g.shape[1]) // 2; z[:, o:o + g.shape[1]] = g; return z
    A, B = pad(A), pad(B); return (A & B).sum() / max(1, (A | B).sum())


def score(path, text, fonts):
    tg = glyphs(path); chars = [c for c in text if c != " "]
    if len(tg) != len(chars):
        sys.exit(f"found {len(tg)} glyphs but text has {len(chars)} characters: crop tighter or check the text")
    res = []
    for f in fonts:
        try: F = ImageFont.truetype(f, 300)
        except Exception: continue
        s = [iou(t, render(F, c)) for t, c in zip(tg, chars) if c != "."]
        res.append((float(np.mean(s)), os.path.basename(f)))
    return sorted(res, reverse=True)


if __name__ == "__main__":
    img, text, pattern = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "fonts/*.ttf"
    for s, f in score(img, text, sorted(glob.glob(pattern)))[:14]:
        print(f"{s:.3f} {f}")

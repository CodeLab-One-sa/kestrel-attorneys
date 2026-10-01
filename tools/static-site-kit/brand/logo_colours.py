"""Sample the real brand colours from the approved logo files, then check text contrast.

  python3 logo_colours.py sample <logo.png> [more.png ...]
      Prints the dominant non-background colours (k-means on the opaque, non-near-white pixels)
      and the background colour of each file. Use the medians of the matching clusters as tokens.
  python3 logo_colours.py contrast "#B59257" "#17120C"
      WCAG contrast ratio. Body text needs 4.5:1, large text and UI parts 3:1.
      Check every text/background pair before a token goes into tailwind.config.ts,
      and derive a darker or lighter shade of the brand colour where a pair fails
      (Kestrel: gold-deep #7A5C2A for gold text on cream).
"""
import sys
import numpy as np
from PIL import Image


def hexc(c): return "#%02X%02X%02X" % tuple(int(round(v)) for v in c)


def lum(h):
    c = [int(h.lstrip("#")[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contrast(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True)
    return (la + 0.05) / (lb + 0.05)


def sample(path, k=5):
    im = Image.open(path).convert("RGBA"); a = np.asarray(im).reshape(-1, 4).astype(float)
    corners = np.asarray(im)[[0, 0, -1, -1], [0, -1, 0, -1], :3].astype(float)
    bg = np.median(corners, 0)
    px = a[a[:, 3] > 200][:, :3]
    px = px[np.abs(px - bg).sum(1) > 60]  # drop background and its anti-aliasing
    if len(px) > 60000: px = px[np.random.default_rng(0).choice(len(px), 60000, replace=False)]
    cent = px[np.random.default_rng(1).choice(len(px), k, replace=False)]
    for _ in range(25):
        lab = np.argmin(((px[:, None] - cent[None]) ** 2).sum(2), 1)
        cent = np.array([np.median(px[lab == i], 0) if (lab == i).any() else cent[i] for i in range(k)])
    counts = np.bincount(lab, minlength=k)
    print(f"{path}: background {hexc(bg)}")
    for i in np.argsort(-counts):
        print(f"   {hexc(cent[i])}  {counts[i] / len(px) * 100:5.1f}% of ink")


if __name__ == "__main__":
    cmd, *rest = sys.argv[1:]
    if cmd == "sample":
        for p in rest: sample(p)
    else:
        r = contrast(rest[0], rest[1])
        print(f"{rest[0]} on {rest[1]}: {r:.2f}:1  " + ("AA body text" if r >= 4.5 else "large text / UI only" if r >= 3 else "FAIL"))

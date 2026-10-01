"""Generate metric-matched fallback @font-face rules so text does not jump when web fonts load (CLS 0).

For each web font, one fallback face per platform font (Windows, Apple, Android,
Linux), with size-adjust matching average text width and ascent/descent/line-gap
overrides matching the web font's vertical metrics.

Needs the web font TTFs and metric stand-ins for the platform fonts:
  Arimo = Arial/Helvetica metrics, Tinos = Times New Roman/Times metrics,
  Roboto, Noto Serif (all via get_font.sh), DejaVu from /usr/share/fonts.

Usage:
  python3 fallback_fonts.py <Prefix> --sans RedHatDisplay-400.ttf --serif Castoro-400.ttf [--fonts fonts/] > app/fallback-fonts.css
Then in app/layout.tsx, for each next/font/google font:
  adjustFontFallback: false,
  fallback: ["<Prefix> Sans Fallback Arial", "<Prefix> Sans Fallback Helvetica", "<Prefix> Sans Fallback Roboto",
             "<Prefix> Sans Fallback DejaVu Sans", "system-ui", "sans-serif"]
  (serif: Times New Roman, Times, Noto Serif, DejaVu Serif, "Georgia", "serif")
and import "./fallback-fonts.css" before "./globals.css".
"""
import argparse, os
from fontTools.ttLib import TTFont

SAMPLE = ("Clear advice for the decisions that shape your business. We help owner-run businesses and "
          "families across Gauteng. You will know what we think, what it will cost, and what happens next. "
          "SERVICES ABOUT PRICING CONTACT")
DV = "/usr/share/fonts/truetype/dejavu/"


def width(path):
    f = TTFont(path); cmap = f.getBestCmap(); hm = f["hmtx"]; upm = f["head"].unitsPerEm
    return sum(hm[cmap[ord(c)]][0] for c in SAMPLE if ord(c) in cmap) / upm, f


def metrics(f):
    upm = f["head"].unitsPerEm; hh = f["hhea"]; os2 = f["OS/2"]
    if os2.fsSelection & (1 << 7):  # USE_TYPO_METRICS
        return os2.sTypoAscender / upm, -os2.sTypoDescender / upm, os2.sTypoLineGap / upm
    return hh.ascent / upm, -hh.descent / upm, hh.lineGap / upm


ap = argparse.ArgumentParser()
ap.add_argument("prefix"); ap.add_argument("--sans"); ap.add_argument("--serif"); ap.add_argument("--fonts", default="fonts/")
a = ap.parse_args()
F = lambda n: os.path.join(a.fonts, n)
pairs = {}
if a.sans:
    pairs["sans"] = (a.sans, [("Arial", F("Arimo-400.ttf")), ("Helvetica", F("Arimo-400.ttf")), ("Roboto", F("Roboto-400.ttf")), ("DejaVu Sans", DV + "DejaVuSans.ttf")])
if a.serif:
    pairs["serif"] = (a.serif, [("Times New Roman", F("Tinos-400.ttf")), ("Times", F("Tinos-400.ttf")), ("Noto Serif", F("NotoSerif-400.ttf")), ("DejaVu Serif", DV + "DejaVuSerif.ttf")])

print("/* Metric-matched fallbacks so text does not jump when the web fonts arrive (layout shift).\n"
      "   Each face targets a font that ships on a major platform: Windows, Apple, Android, Linux.\n"
      "   Values computed from the font files: size-adjust matches average text width,\n"
      "   the overrides match the web fonts' vertical metrics. */")
for kind, (target, fbs) in pairs.items():
    tw, tf = width(target); ta, td, tl = metrics(tf)
    for local, path in fbs:
        try:
            fw, _ = width(path)
        except Exception as e:
            print(f"/* skipped {local}: {e} */"); continue
        sa = tw / fw
        fam = f"{a.prefix} {kind.title()} Fallback {local}"
        print(f'@font-face {{ font-family: "{fam}"; src: local("{local}"); size-adjust: {sa*100:.2f}%; '
              f"ascent-override: {ta/sa*100:.2f}%; descent-override: {td/sa*100:.2f}%; line-gap-override: {tl/sa*100:.2f}%; }}")

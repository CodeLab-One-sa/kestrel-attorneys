"""Stock photography: fetch from Pexels, pick from a contact sheet, crop and grade to the brand, save WebP.

Images are always downloaded and committed to the repo (public/images/), never hotlinked.

  python3 stock.py fetch <id> [<id> ...] [--w 1920]
      Downloads https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg into ./raw/.
      Find ids with web search ("pexels <subject> photo") and the Pexels page URLs.
      Some ids return a tiny broken file (21 bytes): the script flags them.
  python3 stock.py sheet [raw/*.jpg]
      Writes sheet.png: labelled thumbnails, 5 per row, to choose from by eye.
  python3 stock.py scene <src> <out.webp> --ratio 16/9 --width 1920 [--focus 0.5,0.5] [--sat 0.35] [--bright 0.9] [--warm 0.16,0.10,0.04]
      Crop to the ratio around the focus point, desaturate, add a warm cast toward the
      brand palette, resize, save WebP q78. Kestrel hero: --sat 0.30 --bright 0.85.
  python3 stock.py portrait <src> <out.webp> --dark "#17120C" --light "#F5EBDB" [--focus 0.5,0.3] [--keep 0.28]
      Head and shoulders 4:5 crop at 480x600, brand duotone (dark to light), keeping a
      little natural colour for skin. Same treatment for every person so the team reads as one set.
"""
import argparse, glob, os, sys, urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageEnhance


def rgb(h): return np.array([int(h.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4)]) / 255


def crop(im, r, focus=(0.5, 0.5)):
    w, h = im.size
    if w / h > r:
        nw = int(h * r); x = int((w - nw) * focus[0]); return im.crop((x, 0, x + nw, h))
    nh = int(w / r); y = int((h - nh) * focus[1]); return im.crop((0, y, w, y + nh))


def grade(im, sat=0.35, warm=(0.16, 0.10, 0.04), bright=0.9):
    im = ImageEnhance.Color(im).enhance(sat)
    a = np.asarray(im).astype(float) / 255
    tint = np.array([1 + warm[0], 1 + warm[1] * 0.6, 1 - warm[2] * 3])
    return Image.fromarray((np.clip(a * tint * bright, 0, 1) * 255).astype(np.uint8))


def duo(im, dark, light, keep=0.28, gamma=1.12, ceiling=0.86):
    a = np.asarray(im).astype(float) / 255
    lum = np.clip((a @ [0.2126, 0.7152, 0.0722])[..., None], 0, 1) ** gamma * ceiling
    d = dark + (light - dark) * lum
    out = d * (1 - keep) + a * ceiling * keep
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))


def pair(s): return tuple(float(x) for x in s.split(","))
def ratio(s): a, b = s.split("/"); return float(a) / float(b)


cmd = sys.argv[1] if len(sys.argv) > 1 else ""
ap = argparse.ArgumentParser()
if cmd == "fetch":
    ap.add_argument("cmd"); ap.add_argument("ids", nargs="+"); ap.add_argument("--w", default="1920")
    a = ap.parse_args(); os.makedirs("raw", exist_ok=True)
    for i in a.ids:
        out = f"raw/{i}.jpg"
        urllib.request.urlretrieve(f"https://images.pexels.com/photos/{i}/pexels-photo-{i}.jpeg?auto=compress&cs=tinysrgb&w={a.w}", out)
        n = os.path.getsize(out); print(out, n, "BROKEN, pick another" if n < 5000 else "")
elif cmd == "sheet":
    files = sys.argv[2:] or sorted(glob.glob("raw/*.jpg"))
    T, cols = 300, 5
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * T, rows * (T + 24)), "white"); d = ImageDraw.Draw(sheet)
    for n, f in enumerate(files):
        try: im = Image.open(f).convert("RGB")
        except Exception: continue
        im.thumbnail((T, T)); x, y = (n % cols) * T, (n // cols) * (T + 24)
        sheet.paste(im, (x, y)); d.text((x + 4, y + T + 4), os.path.basename(f), fill="black")
    sheet.save("sheet.png"); print("wrote sheet.png")
elif cmd == "scene":
    ap.add_argument("cmd"); ap.add_argument("src"); ap.add_argument("out")
    ap.add_argument("--ratio", type=ratio, default="16/9"); ap.add_argument("--width", type=int, default=1920)
    ap.add_argument("--focus", type=pair, default="0.5,0.5"); ap.add_argument("--sat", type=float, default=0.35)
    ap.add_argument("--bright", type=float, default=0.9); ap.add_argument("--warm", type=pair, default="0.16,0.10,0.04")
    a = ap.parse_args()
    im = crop(Image.open(a.src).convert("RGB"), a.ratio, a.focus)
    im = grade(im, a.sat, a.warm, a.bright)
    im = im.resize((a.width, int(a.width / a.ratio)), Image.LANCZOS)
    im.save(a.out, "WEBP", quality=78, method=6); print(a.out, im.size, os.path.getsize(a.out))
elif cmd == "portrait":
    ap.add_argument("cmd"); ap.add_argument("src"); ap.add_argument("out")
    ap.add_argument("--dark", required=True); ap.add_argument("--light", required=True)
    ap.add_argument("--focus", type=pair, default="0.5,0.3"); ap.add_argument("--keep", type=float, default=0.28)
    a = ap.parse_args()
    im = crop(Image.open(a.src).convert("RGB"), 4 / 5, a.focus).resize((480, 600), Image.LANCZOS)
    im = duo(im, rgb(a.dark), rgb(a.light), a.keep)
    im.save(a.out, "WEBP", quality=80, method=6); print(a.out, im.size, os.path.getsize(a.out))
else:
    print(__doc__)

"""First-pass vector trace of the logo symbol, to rebuild the ChatGPT raster logo as clean SVG.

Isolates pixels of the symbol colour, upscales 4x, thresholds, traces contours
(outer shapes and holes) and simplifies them to straight-edged polygons. It
writes trace.svg and overlay.png (trace drawn over the original) and prints
the IoU against the raster so you can see how close it is.

This is a starting point. For a geometric mark, then hand-tune the left half
of each polygon in a symbol.py and mirror it, so the mark is exactly
symmetrical (see example-kestrel/symbol.py), and re-check the IoU.

Usage: python3 vectorise.py <logo.png> "#B59257" [tolerance=60] [epsilon=1.5]
Needs: pip install --break-system-packages opencv-python-headless
"""
import sys
import cv2
import numpy as np

path, colour = sys.argv[1], sys.argv[2]
tol = float(sys.argv[3]) if len(sys.argv) > 3 else 60
eps = float(sys.argv[4]) if len(sys.argv) > 4 else 1.5
target = np.array([int(colour.lstrip("#")[i:i + 2], 16) for i in (4, 2, 0)], float)  # BGR

img = cv2.imread(path, cv2.IMREAD_UNCHANGED)
bgr = img[:, :, :3].astype(float)
mask = (np.abs(bgr - target).sum(2) < tol).astype(np.uint8) * 255
ys, xs = np.where(mask > 0)
if not len(xs): sys.exit("no pixels of that colour: check the hex or raise the tolerance")
x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
crop = mask[y0:y1, x0:x1]
big = cv2.resize(crop, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)
_, big = cv2.threshold(big, 127, 255, cv2.THRESH_BINARY)
contours, hier = cv2.findContours(big, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
paths = []
for c in contours:
    if cv2.contourArea(c) < 40: continue
    p = cv2.approxPolyDP(c, eps * 4, True).reshape(-1, 2) / 4
    paths.append("M" + " L".join(f"{x:.2f} {y:.2f}" for x, y in p) + "Z")
w, h = x1 - x0, y1 - y0
svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}"><path fill="{colour}" fill-rule="evenodd" d="{"".join(paths)}"/></svg>'
open("trace.svg", "w").write(svg)

# IoU check: rasterise the trace and compare with the mask
r = np.zeros((h * 4, w * 4), np.uint8)
for i, c in enumerate(contours):  # outer shapes filled, holes (those with a parent) cut out
    if cv2.contourArea(c) >= 40:
        cv2.fillPoly(r, [cv2.approxPolyDP(c, eps * 4, True)], 0 if hier[0][i][3] >= 0 else 255)
r = cv2.resize(r, (w, h), interpolation=cv2.INTER_AREA) > 127
m = crop > 127
print(f"shapes: {len(paths)}  IoU vs original: {(r & m).sum() / max(1, (r | m).sum()):.3f}  (aim for 0.97+)")
ov = img[y0:y1, x0:x1, :3].copy()
ov[r & ~m] = (0, 0, 255); ov[m & ~r] = (255, 0, 0)
cv2.imwrite("overlay.png", ov)
print("wrote trace.svg and overlay.png (red = trace only, blue = original only)")

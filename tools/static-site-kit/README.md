# CodeLab One static site kit

Tools for the CodeLab One static website procedure (skill: `codelabone-static-site-build`).
Kestrel Attorneys Inc. (this repo) is the reference build: copy its scaffold, then use these tools.

Get them in any session:

```bash
git clone --depth 1 https://github.com/CodeLab-One-sa/kestrel-attorneys /tmp/kestrel-ref
cp -r /tmp/kestrel-ref/tools/static-site-kit ./kit   # into your scratch folder, not the new site repo
pip install --break-system-packages playwright opencv-python-headless fonttools brotli cairosvg numpy pillow
```

| Folder | Tool | What it does |
|---|---|---|
| brand | `logo_colours.py sample / contrast` | Sample brand colours from the approved logo files; WCAG contrast for every text pair |
| brand | `vectorise.py` | First-pass SVG trace of the logo symbol with an IoU score and overlay |
| brand | `get_font.sh` | Download a Google Font weight as TTF |
| brand | `score_fonts.py` | Rank candidate fonts against the logo lettering, glyph by glyph |
| brand | `fallback_fonts.py` | Metric-matched fallback `@font-face` rules for CLS 0 |
| brand | `example-kestrel/` | The Kestrel symbol polygons (`symbol.py`), lockup generator with outlined lettering (`gen.py`), and `BRAND.md` |
| images | `stock.py fetch / sheet / scene / portrait` | Pexels download, contact sheet, brand grading, portrait duotone, WebP output |
| qa | `qa.py` | Every sitemap page at desktop and mobile: status, console errors, failed requests, dashes, sideways scroll, broken internal links, 404 |
| qa | `resp.py` | 14 viewports: overflow, clipped text, tap targets, tiny text, header overlap, mobile menu |
| qa | `cls.py` | Layout shift with web fonts delayed 900ms |
| qa | `lighthouse.sh` | Lighthouse scores plus LCP, CLS, TBT |
| qa | `dashscan.py` | The no long dashes rule, across source and copy |
| qa | `livecheck.py` | After deploy: every live sitemap page, assets and 404 |
| deploy | `vercel.py create / upload / link / gitdeploy / wait` | Vercel REST (the CLI fails through the session proxy) |

Tokens are never stored here: `export VERCEL_TOKEN=...` from the project instructions.

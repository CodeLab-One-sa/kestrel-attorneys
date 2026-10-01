"""Responsive pass across 14 viewports for every sitemap page.

Flags: elements running off the right edge, clipped text, tap targets under
24px, text under 11px, overlapping header items, sideways page scroll, and the
same checks with the mobile menu open (below 1024px).

Tap targets: links styled with .hit / .hit-sm get credit for their ::after
overlay (+12/+24px and +8/+14px), see the skill's tap target pattern.

Usage:
  python3 resp.py [BASE] [--menu "header button[aria-controls=mobile-nav]"] [--shots 390,1024]
"""
import argparse, asyncio, os
from playwright.async_api import async_playwright
from pages import pages

ap = argparse.ArgumentParser()
ap.add_argument("base", nargs="?", default="http://localhost:3100")
ap.add_argument("--menu", default="header button[aria-controls=mobile-nav]")
ap.add_argument("--shots", default="", help="comma separated widths to screenshot into ./resp-shots/")
ap.add_argument("--extra", nargs="*", default=["/does-not-exist"])
args = ap.parse_args()
BASE = args.base.rstrip("/")
PAGES = pages(BASE, args.extra)
WIDTHS = [320, 360, 390, 414, 600, 667, 768, 820, 844, 1024, 1180, 1280, 1440, 1920]
HEIGHTS = {667: 375, 844: 390}  # landscape phones
SHOT_WIDTHS = {int(x) for x in args.shots.split(",") if x}
CHROME = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome"

CHECK = r"""() => {
  const vw = document.documentElement.clientWidth, out = {overflow: [], clipped: [], smallTap: [], tinyText: [], headerOverlap: []};
  const desc = e => (e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 3).join('.') : '') + ' "' + (e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 40) + '"');
  const visible = e => { const s = getComputedStyle(e); const r = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0; };
  for (const e of document.querySelectorAll('body *')) {
    if (!visible(e)) continue;
    const r = e.getBoundingClientRect();
    if (r.right > vw + 1 && !e.closest('[aria-hidden="true"]')) {
      let a = e.parentElement, clipped = false;
      while (a && a !== document.body) { const s = getComputedStyle(a); if (s.overflowX !== 'visible') { clipped = true; break; } a = a.parentElement; }
      if (!clipped) out.overflow.push(desc(e) + ' right=' + Math.round(r.right));
    }
    const s = getComputedStyle(e);
    if (['P','H1','H2','H3','A','SPAN','LI','DD','DT','BUTTON','LABEL','TD','TH'].includes(e.tagName) && e.children.length === 0 && e.scrollWidth > e.clientWidth + 1 && s.overflowX !== 'visible')
      out.clipped.push(desc(e));
    if (e.children.length === 0 && e.innerText && e.innerText.trim() && parseFloat(s.fontSize) < 11)
      out.tinyText.push(desc(e) + ' ' + s.fontSize);
  }
  for (const e of document.querySelectorAll('a, button, input, textarea, select, summary, [role=button]')) {
    if (!visible(e)) continue;
    const r = e.getBoundingClientRect();
    const ex = e.classList.contains('hit') ? [12, 24] : e.classList.contains('hit-sm') ? [8, 14] : [0, 0];
    const inline = getComputedStyle(e).display === 'inline' && e.closest('p, li, dd') && !ex[1];
    if (!inline && (r.height + ex[1] < 24 || r.width + ex[0] < 24)) out.smallTap.push(desc(e) + ` ${Math.round(r.width)}x${Math.round(r.height)}`);
  }
  const hdr = document.querySelector('header');
  if (hdr) {
    const kids = [...hdr.querySelectorAll('a, nav > *, button, [aria-label=Language]')].filter(visible).map(e => [e, e.getBoundingClientRect()]);
    for (let i = 0; i < kids.length; i++) for (let j = i + 1; j < kids.length; j++) {
      const [a, ra] = kids[i], [b, rb] = kids[j];
      if (a.contains(b) || b.contains(a)) continue;
      if (ra.left < rb.right - 1 && rb.left < ra.right - 1 && ra.top < rb.bottom - 1 && rb.top < ra.bottom - 1) out.headerOverlap.push(desc(a) + ' X ' + desc(b));
    }
  }
  out.docWidth = document.documentElement.scrollWidth; out.vw = vw;
  return out;
}"""


async def main():
    if SHOT_WIDTHS:
        os.makedirs("resp-shots", exist_ok=True)
    agg = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None)
        for w in WIDTHS:
            ctx = await b.new_context(viewport={"width": w, "height": HEIGHTS.get(w, 900 if w >= 768 else 800)})
            pg = await ctx.new_page()
            for path in PAGES:
                await pg.goto(BASE + path, wait_until="networkidle")
                await pg.evaluate("document.fonts.ready")
                r = await pg.evaluate(CHECK)
                for k in ["overflow", "clipped", "smallTap", "tinyText", "headerOverlap"]:
                    for item in r[k]:
                        agg.setdefault((k, item), set()).add(w)
                if r["docWidth"] > r["vw"]:
                    agg.setdefault(("pageScrollsSideways", path), set()).add(w)
                if w in SHOT_WIDTHS:
                    H = await pg.evaluate("document.body.scrollHeight")
                    for y in range(0, H, 600):
                        await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(40)
                    await pg.wait_for_load_state("networkidle"); await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(150)
                    slug = path.strip("/").replace("/", "_") or "home"
                    await pg.screenshot(path=f"resp-shots/{w}_{slug}.png", full_page=True)
            if w < 1024:  # mobile menu open state
                await pg.goto(BASE + "/", wait_until="networkidle")
                btn = await pg.query_selector(args.menu)
                if btn and await btn.is_visible():
                    await btn.click()
                    r = await pg.evaluate(CHECK)
                    for item in r["overflow"] + r["headerOverlap"]:
                        agg.setdefault(("menuOpen", item), set()).add(w)
                    if w in SHOT_WIDTHS:
                        await pg.screenshot(path=f"resp-shots/{w}_menu.png")
                else:
                    agg.setdefault(("menuButtonMissing", args.menu), set()).add(w)
            await ctx.close()
        await b.close()
    by = {}
    for (k, item), ws in sorted(agg.items()):
        by.setdefault(k, []).append((item, sorted(ws)))
    print(f"pages: {len(PAGES)}  widths: {len(WIDTHS)}")
    for k, items in by.items():
        print(f"\n== {k} ({len(items)})")
        for item, ws in items[:40]:
            print("  ", item[:150], ws)
    if not by:
        print("no issues")


asyncio.run(main())

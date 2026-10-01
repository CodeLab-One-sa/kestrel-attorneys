"""Page QA at desktop (1440x900) and mobile (390x844) for every sitemap page.

Checks per page: HTTP status, console errors, failed requests (4xx/5xx), long
dashes in the HTML or visible text, sideways scroll. Then follows every
internal link found on desktop and reports broken ones. Saves full-page
screenshots to ./qa-shots/.

Usage:
  python3 qa.py [BASE] [extra paths...]
  python3 qa.py http://localhost:3100 "/book?area=family&urgency=soon"
The 404 check (/does-not-exist) is always added and must return 404.
"""
import asyncio, json, os, re, sys
from playwright.async_api import async_playwright
from pages import pages

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "http://localhost:3100"
NOPE = "/does-not-exist"
PAGES = pages(BASE, sys.argv[2:] + [NOPE])
DASH = re.compile("[\u2012\u2013\u2014\u2015\u2212]|&[mn]dash;|&#821[12];")
CHROME = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome"


async def main():
    os.makedirs("qa-shots", exist_ok=True)
    report, links = {}, set()
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None)
        for name, w, h in [("d", 1440, 900), ("m", 390, 844)]:
            for path in PAGES:
                pg = await b.new_page(viewport={"width": w, "height": h})
                errs, bad = [], []
                pg.on("console", lambda m, e=errs: e.append(m.text) if m.type == "error" else None)
                pg.on("response", lambda r, bd=bad: bd.append((r.status, r.url)) if r.status >= 400 and NOPE not in r.url else None)
                resp = await pg.goto(BASE + path, wait_until="networkidle")
                H = await pg.evaluate("document.body.scrollHeight")
                for y in range(0, H, 700):  # scroll so lazy images load before the screenshot
                    await pg.evaluate(f"window.scrollTo(0,{y})"); await pg.wait_for_timeout(60)
                await pg.wait_for_load_state("networkidle")
                await pg.evaluate("window.scrollTo(0,0)"); await pg.wait_for_timeout(200)
                html = await pg.content()
                text = await pg.evaluate("document.body.innerText")
                dashes = DASH.findall(html) + DASH.findall(text)
                overflow = await pg.evaluate("document.documentElement.scrollWidth > window.innerWidth")
                if name == "d":
                    for href in await pg.eval_on_selector_all("a[href^='/']", "els => els.map(e => e.getAttribute('href'))"):
                        links.add(href.split("#")[0] or "/")
                slug = re.sub(r"[^a-z0-9]+", "_", path.lower()).strip("_") or "home"
                await pg.screenshot(path=f"qa-shots/{name}_{slug}.png", full_page=True)
                report[f"{name} {path}"] = {"status": resp.status, "console": errs, "bad": bad, "dashes": dashes, "overflowX": overflow}
                await pg.close()
        pg = await b.new_page()
        broken = []
        for l in sorted(links):
            r = await pg.goto(BASE + l)
            if r.status >= 400:
                broken.append((l, r.status))
        await b.close()
    for k, v in report.items():  # the 404 page logs its own 404 to the console, which is expected
        if k.endswith(NOPE):
            v["console"] = [c for c in v["console"] if "404" not in c]
    issues = {k: v for k, v in report.items()
              if v["console"] or v["bad"] or v["dashes"] or v["overflowX"] or (v["status"] >= 400 and not k.endswith(NOPE))}
    print("pages checked:", len(report))
    print("internal links checked:", len(links), "broken:", broken)
    print("issues:", json.dumps(issues, indent=1) if issues else "none")
    nope = report[f"d {NOPE}"]["status"]
    print("404 page status:", nope, "OK" if nope == 404 else "FAIL: must be 404")


asyncio.run(main())

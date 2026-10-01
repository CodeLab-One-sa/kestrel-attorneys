"""Layout shift from late web fonts.

Delays every .woff2 by 900ms (a slow mobile connection) and measures CLS three
times each at mobile 412x823 and desktop 1440x900. Target: 0.000 everywhere.
If it is above 0, the metric-matched fallback fonts are missing or wrong
(see brand/fallback_fonts.py).

Usage: python3 cls.py [URL]   (default http://localhost:3100/)
"""
import asyncio, os, sys
from playwright.async_api import async_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100/"
CHROME = "/opt/pw-browsers/chromium-1194/chrome-linux/chrome"
JS = """() => new Promise(res => {
  let cls = 0;
  new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) cls += e.value; }).observe({type: 'layout-shift', buffered: true});
  setTimeout(() => res(cls), 2500);
})"""


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None)
        for w, h, label in [(412, 823, "mobile"), (1440, 900, "desktop")]:
            vals = []
            for _ in range(3):
                ctx = await b.new_context(viewport={"width": w, "height": h})
                pg = await ctx.new_page()

                async def delay(route):
                    await asyncio.sleep(0.9)
                    await route.continue_()
                await pg.route("**/*.woff2", delay)
                await pg.goto(URL, wait_until="domcontentloaded")
                vals.append(await pg.evaluate(JS))
                await ctx.close()
            print(label, "CLS with fonts delayed 900ms:", [round(v, 3) for v in vals])
        await b.close()


asyncio.run(main())

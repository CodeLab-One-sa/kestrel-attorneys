"""Live verification after every deploy.

For every <loc> in the live sitemap: status 200, a <title>, one <h1>, a
canonical equal to the URL, title 30 to 65 characters, description 70 to
165 characters, an og:image, valid JSON-LD, and zero long dashes.
Then the fixed assets (OG image, robots, favicon, any extra paths you pass)
and the 404 check.

Usage: python3 livecheck.py https://kestrel-attorneys.vercel.app [/kestrel-logo-stacked.svg ...]
"""
import html, json, re, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser

BASE = sys.argv[1].rstrip("/")
ASSETS = ["/opengraph-image", "/robots.txt", "/sitemap.xml", "/favicon.svg"] + sys.argv[2:]
DASH = re.compile("[\u2012\u2013\u2014\u2015\u2212]")


def fetch(url, tries=4):
    for a in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (CodeLabOne live check)"})
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status, r.headers.get("content-type", ""), r.read()
        except urllib.error.HTTPError as e:
            return e.code, e.headers.get("content-type", ""), b""
        except Exception:
            time.sleep(2 * (a + 1))
    return 0, "", b""


class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.title = ""; self.desc = ""; self.h1 = 0; self.canon = None; self.og = False; self.ld = []; self._in = None; self.text = []; self._skip = 0
    def handle_starttag(self, t, a):
        a = dict(a)
        if t == "title": self._in = "title"
        if t == "h1": self.h1 += 1
        if t == "link" and (a.get("rel") or "") == "canonical": self.canon = a.get("href")
        if t == "meta" and a.get("property") == "og:image": self.og = True
        if t == "meta" and a.get("name") == "description": self.desc = a.get("content") or ""
        if t == "script" and a.get("type") == "application/ld+json": self._in = "ld"
        elif t in ("script", "style"): self._skip += 1
    def handle_endtag(self, t):
        if t == "title" or (t == "script" and self._in == "ld"): self._in = None
        elif t in ("script", "style") and self._skip: self._skip -= 1
    def handle_data(self, d):
        if self._in == "title": self.title += d
        elif self._in == "ld": self.ld.append(d)
        elif not self._skip: self.text.append(d)


def check(url):
    st, ct, body = fetch(url)
    issues = []
    if st != 200:
        return url, [f"status {st}"]
    p = P(); p.feed(body.decode("utf-8", "replace"))
    title = html.unescape(p.title.strip())
    if not title: issues.append("no title")
    elif not 30 <= len(title) <= 65: issues.append(f"title {len(title)} chars (aim 30 to 65)")
    if not 70 <= len(p.desc) <= 165: issues.append(f"description {len(p.desc)} chars (aim 70 to 165)")
    if p.h1 != 1: issues.append(f"{p.h1} h1")
    if (p.canon or "").rstrip("/") != url.rstrip("/"): issues.append(f"canonical {p.canon}")
    if not p.og: issues.append("no og:image")
    for blob in p.ld:
        try: json.loads(blob)
        except Exception: issues.append("invalid JSON-LD")
    d = len(DASH.findall(" ".join(p.text))) + len(DASH.findall(title))
    if d: issues.append(f"{d} dashes")
    return url, issues


st, _, sm = fetch(BASE + "/sitemap.xml")
urls = re.findall(r"<loc>(.*?)</loc>", sm.decode("utf-8", "replace"))
with ThreadPoolExecutor(8) as ex:
    res = list(ex.map(check, urls))
bad = [(u, i) for u, i in res if i]
print(f"sitemap pages: {len(urls)}  with issues: {len(bad)}")
for u, i in bad:
    print("  ", u, i)
for a in ASSETS:
    s, ct, b = fetch(BASE + a)
    print(f"asset {a}: {s} {ct.split(';')[0]} {len(b)} bytes" + ("" if s == 200 and b else "  FAIL"))
s, _, _ = fetch(BASE + "/does-not-exist")
print("404 check:", s, "OK" if s == 404 else "FAIL")

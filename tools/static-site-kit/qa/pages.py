"""Shared helper: the list of pages to test comes from the site's own sitemap.

Every QA script reads /sitemap.xml from the server under test, keeps the path
of each <loc>, and adds any extra paths passed in (query-string variants, the
404 check). So a page added to the sitemap is tested automatically, and a page
missing from the sitemap shows up as a gap.
"""
import re
import urllib.request
from urllib.parse import urlparse


def sitemap_paths(base: str) -> list[str]:
    with urllib.request.urlopen(base.rstrip("/") + "/sitemap.xml", timeout=60) as r:
        xml = r.read().decode("utf-8", "replace")
    paths = []
    for loc in re.findall(r"<loc>(.*?)</loc>", xml):
        p = urlparse(loc.strip()).path or "/"
        if p not in paths:
            paths.append(p)
    return paths


def pages(base: str, extra: list[str] | None = None) -> list[str]:
    out = sitemap_paths(base)
    for e in extra or []:
        if e not in out:
            out.append(e)
    return out

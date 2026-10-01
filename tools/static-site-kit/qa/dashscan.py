"""Hard rule check: no em or en dashes anywhere, and no spaced hyphens used as dashes in copy.

Scans source, copy, SVG, Markdown and JSON in the given folder (default: current).
Exit code 1 if anything is found, so it can gate a commit.
Also run it on any text you are about to send Ethan (commit messages, prompts, plans).

Usage: python3 dashscan.py [folder]
"""
import glob, os, re, sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
DASH = re.compile("[\u2012\u2013\u2014\u2015\u2212]|&[mn]dash;|&#821[12];")
SPACED = re.compile(r"[A-Za-z0-9,.)] - [A-Za-z0-9(]")
EXT = (".ts", ".tsx", ".js", ".mjs", ".css", ".md", ".mdx", ".svg", ".json", ".txt", ".html", ".py")
SKIP = ("node_modules", ".next", ".git", ".vercel", "package-lock.json")
COPY_DIRS = ("lib", "app", "components", "content", "src")

hits, spaced = [], []
for f in glob.glob(os.path.join(ROOT, "**/*"), recursive=True):
    rel = os.path.relpath(f, ROOT)
    if any(part in SKIP for part in rel.split(os.sep)) or not f.endswith(EXT) or os.path.isdir(f):
        continue
    text = open(f, encoding="utf-8", errors="ignore").read()
    for i, line in enumerate(text.splitlines(), 1):
        for m in DASH.finditer(line):
            hits.append(f"{rel}:{i}: {m.group()!r} {line.strip()[:90]}")
        if rel.startswith(COPY_DIRS) and SPACED.search(line):
            spaced.append(f"{rel}:{i}: {line.strip()[:90]}")

print(f"long dashes: {len(hits)}")
for h in hits[:60]:
    print("  ", h)
print(f"spaced hyphens in copy (check each, a range like 9 - 5 is fine, a dash is not): {len(spaced)}")
for s in spaced[:60]:
    print("  ", s)
sys.exit(1 if hits else 0)

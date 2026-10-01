#!/bin/bash
# Lighthouse on mobile (default) or desktop, printing the four category scores plus LCP, CLS and TBT.
# Targets: performance 90+ on mobile, 100 for accessibility, best practices and SEO, CLS 0.
# Usage: lighthouse.sh <url> [desktop]
# Run the home page 3 times and the 3 or 4 heaviest pages once each, locally and again live.
URL="$1"; FF="${2:-mobile}"
OUT=$(mktemp --suffix=.json)
EXTRA=""; [ "$FF" = "desktop" ] && EXTRA="--preset=desktop"
CHROME_PATH=/opt/pw-browsers/chromium-1194/chrome-linux/chrome npx --yes lighthouse@12 "$URL" --quiet \
  --chrome-flags="--headless=new --no-sandbox" --output=json --output-path="$OUT" $EXTRA >/dev/null 2>&1
python3 - "$OUT" "$URL" "$FF" <<'EOF'
import json, sys
d = json.load(open(sys.argv[1])); c = d["categories"]; a = d["audits"]
s = " ".join(f"{k[:4]}={round((v['score'] or 0)*100)}" for k, v in c.items())
print(f"{sys.argv[3]:7} {sys.argv[2]}  {s}  LCP={a['largest-contentful-paint']['displayValue']} CLS={a['cumulative-layout-shift']['displayValue']} TBT={a['total-blocking-time']['displayValue']}")
EOF
rm -f "$OUT"

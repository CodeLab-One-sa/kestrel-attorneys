#!/bin/bash
# Download one Google Font weight as a .ttf (the old user agent makes Google serve TTF, not WOFF2).
# Usage: get_font.sh "Red Hat Display" 400     -> RedHatDisplay-400.ttf
# Batch: for w in 300 400 500; do for f in "Inter" "DM Sans" "Jost"; do ./get_font.sh "$f" $w; done; done
fam="$1"; w="$2"; slug=$(echo "$fam" | tr -d ' ')
url=$(curl -s -A "Mozilla/4.0" "https://fonts.googleapis.com/css2?family=${fam// /+}:wght@$w" | grep -o "https://fonts.gstatic.com[^)]*" | head -1)
[ -n "$url" ] && curl -s -o "${slug}-${w}.ttf" "$url" && echo "ok $slug $w" || echo "MISS $fam $w"

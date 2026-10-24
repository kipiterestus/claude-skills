#!/bin/bash
# Safe-zone audit: renders the composition at 1/4 scale and lists every text that leaves the
# YouTube Shorts safe box (src/safe.ts) for 10+ frames. Exit code 1 if anything is found.
# usage: bash scripts/safe-audit.sh <CompositionId>
comp=${1:?composition id}
out=$(npx remotion render "$comp" out/_audit.mp4 --scale=0.25 --muted --log=verbose --concurrency=1 2>&1)
hits=$(echo "$out" | grep -o 'Tab [0-9]*, src/SafeZone.tsx:[0-9]* .*SAFE-ZONE.*' | sed 's/^.*SAFE-ZONE/SAFE-ZONE/; s/\x1b\[[0-9;]*m//g' | sort -u)
rm -f out/_audit.mp4
if [ -n "$hits" ]; then echo "$hits"; echo "FAIL: $(echo "$hits" | wc -l) element(s) outside the Shorts safe area"; exit 1; fi
echo "PASS: all text inside the Shorts safe area"

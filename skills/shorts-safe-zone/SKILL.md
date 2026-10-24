---
name: shorts-safe-zone
description: Keep every text, number and key graphic of a 9:16 Remotion video inside the YouTube Shorts / Reels / TikTok safe area (away from the app's top bar, right-hand action buttons and bottom title/channel block), and prove it with a render-time audit. Use whenever you build or render a vertical short, or when the user says text is cut off, covered by the UI, "taşıyor", "ekrandan çıkıyor", or asks for safe zones.
---

# Shorts safe zone (1080 × 1920)

The Shorts player draws its own UI on top of the video:

| Zone | Covered by | Keep information out of |
|---|---|---|
| Top | status bar, Shorts header, search/camera icons | `y < 280` |
| Right | like / dislike / comments / share / remix column | `x > 900` |
| Bottom | title, channel + subscribe, music, nav bar | `y > 1440` |
| Left | edge margin | `x < 60` |

So the **safe box is x 60–900, y 280–1440** (840 × 1160). Its horizontal centre is **480, not 540**. Centred text must use `left: 60, right: 180`, not `left/right: 0`.

Photos, video and backgrounds may bleed full-frame. Only information has to stay inside: headlines, numbers, labels, captions, map labels, chart values and the main subject of a crash zoom.

## Setup (Remotion)
1. Copy `templates/safe.ts` and `templates/SafeZone.tsx` into `src/`.
2. Use the constants. Do not hard-code edges:
   - `safeRow` for full-width centred text blocks.
   - `SAFE_CX` for anything centred.
   - `CAPTION_TOP` (1250) for captions, so they sit in the lowest band above the bottom UI.
3. Clamp the shared components to the box:
   - **Headline, date, stamp:** `top = max(SAFE.y0, top)` plus `safeRow`.
   - **Tag:** clamp its centre into the box.
   - **Lower third:** start at `SAFE.x0 + 30`.
   - **Watermark:** drift only inside the box, and mark it `data-safe-ignore`.
4. Auto-fit single-line text so long strings shrink instead of overflowing:
   - **Stamp:** `size = min(size, (840 - 60) / (len × 0.6 + 0.8))` plus `whiteSpace: nowrap`.
   - **Typewriter dates:** `size = min(size, (840 - 40) / (len × 0.62 + 0.6))`.
5. Add `<SafeGuide />` and `<SafeAudit />` as the last layers of the composition:
   - `SafeGuide` tints the UI zones red in Studio only. It is never drawn in a render.
   - `SafeAudit` measures every visible text element each frame and logs `SAFE-ZONE …` when one stays outside the box for 10+ frames. The 10-frame threshold stops entrance overshoots from triggering it.

## Verify before delivering
- `bash scripts/safe-audit.sh <CompositionId>` renders at 1/4 scale and lists every offending text.
  - Exit code 1 means fix the scene and run again.
  - Ship only on `PASS`.
- `bash scripts/stills.sh <Comp> <prefix> f1 f2 …` builds a contact sheet with the UI zones tinted. Use it to check non-text graphics: pins, chart tops, the subject of a zoom.

## Placement habits
- **Headlines:** start at y ≥ 280. Hook text at frame 0 usually sits at y 290–520.
- **Big numbers and charts:** keep them in y 300–1200. Leave 1250–1440 for captions.
- **Map pins:** keep the camera keyframes so the pinned place lands left of x 900. Use `side="top"` or `side="left"` labels near the right edge.
- **Crash zooms and Ken Burns:** pick `transformOrigin` so the subject ends inside the box.

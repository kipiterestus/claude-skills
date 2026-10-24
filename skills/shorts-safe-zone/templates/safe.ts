// YouTube Shorts safe area for a 1080×1920 frame.
// Outside it the app draws its own UI: status bar + search/camera icons at the top, the
// like/comment/share/remix column on the right, and title, channel, subscribe, music and the
// nav bar at the bottom. Every text, number, label and key graphic must sit inside SAFE.
// Photos and backgrounds may bleed full-frame; only information has to stay inside.
export const SAFE = {
  x0: 60, // left margin
  x1: 900, // right edge: the action-button column starts here
  y0: 280, // top: status bar + Shorts header
  y1: 1440, // bottom: title / channel / description / nav bar
} as const;

export const SAFE_W = SAFE.x1 - SAFE.x0; // 840
export const SAFE_H = SAFE.y1 - SAFE.y0; // 1160
// Horizontal centre of the safe box (not 540: the right column is wider than the left margin)
export const SAFE_CX = (SAFE.x0 + SAFE.x1) / 2; // 480
export const SAFE_CY = (SAFE.y0 + SAFE.y1) / 2; // 860

// Style for a full-width centred text block that stays inside the safe columns
export const safeRow = { left: SAFE.x0, right: 1080 - SAFE.x1 } as const;

// Captions: the lowest band of the safe box, above the bottom UI
export const CAPTION_TOP = 1250;

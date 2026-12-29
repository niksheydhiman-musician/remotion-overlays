export const VIDEO_CONFIG = {
  width: 1080,
  height: 1920,
  fps: 30,
} as const;

/**
 * Pixel margins that keep graphics clear of YouTube Shorts,
 * Instagram Reels, and TikTok system/engagement overlays.
 */
export const SAFE_ZONES = {
  top: 180,
  bottom: 340,
  left: 64,
  right: 140,
} as const;

export const SAFE_CONTENT_WIDTH =
  VIDEO_CONFIG.width - SAFE_ZONES.left - SAFE_ZONES.right;

export const SAFE_CONTENT_HEIGHT =
  VIDEO_CONFIG.height - SAFE_ZONES.top - SAFE_ZONES.bottom;

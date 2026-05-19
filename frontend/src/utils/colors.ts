/**
 * WCAG color utilities for chat widget
 * Based on chat-widget-config/src/theme/widgetColors.ts
 */

export type RGB = { r: number; g: number; b: number };

/**
 * Converts hex or rgba to RGB
 */
export function hexOrRgbaToRgb(input: string): RGB {
  // Handle hex colors (#RGB or #RRGGBB)
  const hexMatch = /^#?([a-f\d])([a-f\d])([a-f\d])$/i.exec(input);
  if (hexMatch) {
    return {
      r: parseInt(hexMatch[1] + hexMatch[1], 16),
      g: parseInt(hexMatch[2] + hexMatch[2], 16),
      b: parseInt(hexMatch[3] + hexMatch[3], 16),
    };
  }

  const hexMatch6 = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(input);
  if (hexMatch6) {
    return {
      r: parseInt(hexMatch6[1], 16),
      g: parseInt(hexMatch6[2], 16),
      b: parseInt(hexMatch6[3], 16),
    };
  }

  // Handle rgb() or rgba()
  const rgbMatch = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*[\d.]+)?\)/i.exec(input);
  if (rgbMatch) {
    return {
      r: parseInt(rgbMatch[1], 10),
      g: parseInt(rgbMatch[2], 10),
      b: parseInt(rgbMatch[3], 10),
    };
  }

  // Fallback
  return { r: 0, g: 0, b: 0 };
}

/**
 * Converts RGB to hex
 */
export function rgbToHex(rgb: RGB): string {
  return `#${[rgb.r, rgb.g, rgb.b]
    .map((x) => {
      const hex = x.toString(16);
      return hex.length === 1 ? "0" + hex : hex;
    })
    .join("")}`;
}

/**
 * RGB to HSL conversion
 */
function rgbToHsl(rgb: RGB): { h: number; s: number; l: number } {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h: h * 360, s, l };
}

/**
 * HSL to RGB conversion
 */
function hslToRgb(hsl: { h: number; s: number; l: number }): RGB {
  const h = hsl.h / 360;
  const s = hsl.s;
  const l = hsl.l;

  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1 / 3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1 / 3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255),
  };
}

/**
 * Calculates relative luminance per WCAG 2.1
 */
export function relativeLuminance(rgb: RGB): number {
  const [rs, gs, bs] = [rgb.r, rgb.g, rgb.b].map((c) => {
    const val = c / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculates contrast ratio between two colors (WCAG formula)
 */
export function contrastRatio(fg: string, bg: string): number {
  const fgRgb = hexOrRgbaToRgb(fg);
  const bgRgb = hexOrRgbaToRgb(bg);

  const fgLum = relativeLuminance(fgRgb);
  const bgLum = relativeLuminance(bgRgb);

  const lighter = Math.max(fgLum, bgLum);
  const darker = Math.min(fgLum, bgLum);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Darkens a color by percentage using HSL
 */
export function darken(color: string, amountPct: number): string {
  const rgb = hexOrRgbaToRgb(color);
  const hsl = rgbToHsl(rgb);

  // For very light colors, use color mixing approach
  if (hsl.l > 0.75 && amountPct > 15) {
    const darkHsl = { h: hsl.h, s: Math.min(1, hsl.s + 0.2), l: 0.3 };
    const darkRgb = hslToRgb(darkHsl);

    const mixRatio = Math.min(1, amountPct / 100);
    const mixedRgb = {
      r: Math.round(rgb.r * (1 - mixRatio) + darkRgb.r * mixRatio),
      g: Math.round(rgb.g * (1 - mixRatio) + darkRgb.g * mixRatio),
      b: Math.round(rgb.b * (1 - mixRatio) + darkRgb.b * mixRatio),
    };
    return rgbToHex(mixedRgb);
  }

  // Standard HSL darkening
  const newL = Math.max(0, hsl.l - amountPct / 100);
  const newRgb = hslToRgb({ h: hsl.h, s: hsl.s, l: newL });
  return rgbToHex(newRgb);
}

/**
 * Ensures minimum contrast by darkening if needed
 */
export function ensureMinContrast(
  color: string,
  bg: string,
  min: number,
  maxDarkenPct: number = 40
): { color: string; achieved: number; appliedDarkenPct: number } {
  let currentColor = color;
  let appliedDarkenPct = 0;
  let currentRatio = contrastRatio(currentColor, bg);

  if (currentRatio >= min) {
    return { color: currentColor, achieved: currentRatio, appliedDarkenPct: 0 };
  }

  const step = 1;
  while (currentRatio < min && appliedDarkenPct < maxDarkenPct) {
    appliedDarkenPct += step;
    currentColor = darken(color, appliedDarkenPct);
    currentRatio = contrastRatio(currentColor, bg);
  }

  return {
    color: currentColor,
    achieved: currentRatio,
    appliedDarkenPct,
  };
}

/**
 * Picks white or black text color for optimal contrast
 */
export function pickTextColor(
  bg: string,
  light: string = "#FFFFFF",
  dark: string = "#000000",
  min: number = 4.5
): "#FFFFFF" | "#000000" {
  const lightRatio = contrastRatio(light, bg);
  const darkRatio = contrastRatio(dark, bg);

  const lightPasses = lightRatio >= min;
  const darkPasses = darkRatio >= min;

  if (lightPasses && !darkPasses) return "#FFFFFF";
  if (darkPasses && !lightPasses) return "#000000";

  return lightRatio > darkRatio ? "#FFFFFF" : "#000000";
}

/**
 * Fallback interactive blue when brand color can't meet contrast
 */
const INTERACTIVE_BLUE = "#3578E5";

/**
 * Gets interactive color (button, focus states) with WCAG compliance
 */
export function getInteractiveColor(brandColor: string, surfaceBg: string = "#FFFFFF"): string {
  const result = ensureMinContrast(brandColor, surfaceBg, 3, 40);

  if (result.achieved < 3) {
    return INTERACTIVE_BLUE;
  }

  return result.color;
}

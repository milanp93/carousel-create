export interface Theme {
  bg: string;
  fg: string;
  muted: string;
  accent: string;
  accentSecondary: string;
  surface: string;
  border: string;
  onAccent: string;
}

// BezimeniIT brand palette (from bezimeniit.com + reference slides)
export const BRAND = {
  lime: "#CADD57",
  lavender: "#B08BDF",
  dark: "#000000",
  light: "#FEFEFA",
  mutedLight: "#677279",
  mutedDark: "#9CA3AF",
  divider: "#DCD9D9",
} as const;

export const themes: Record<"light" | "dark", Theme> = {
  light: {
    bg: BRAND.light,
    fg: BRAND.dark,
    muted: BRAND.mutedLight,
    accent: BRAND.lime,
    accentSecondary: BRAND.lavender,
    surface: "#FFFFFF",
    border: BRAND.divider,
    onAccent: BRAND.dark,
  },
  dark: {
    bg: BRAND.dark,
    fg: "#FFFFFF",
    muted: "#9CA3AF",
    accent: BRAND.lime,
    accentSecondary: BRAND.lavender,
    surface: "#0B0B0D",
    border: "#1F2937",
    onAccent: BRAND.dark,
  },
};

export function themeFor(style: "light" | "dark", brandColor: string): Theme {
  return { ...themes[style], accent: brandColor };
}

// Bebas Neue = the signature display face (all-caps, condensed) — used for every headline.
export const FONT_DISPLAY =
  '"Bebas Neue", "Oswald", "Impact", "Arial Narrow", sans-serif';
export const FONT_HEADING =
  '"Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
export const FONT_BODY =
  '"Open Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
export const FONT_STACK = FONT_BODY;

export const WIDTH = 1080;
export const HEIGHT = 1350;

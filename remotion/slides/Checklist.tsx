import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import type { Theme } from "../theme";

export const Checklist: React.FC<{
  theme: Theme;
  heading?: string;
  items: string[];
  variant: "check" | "x";
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, heading, items, variant, slideNumber, totalSlides }) => {
  const markColor = variant === "check" ? theme.accent : "#EF4444";
  const mark = variant === "check" ? "✓" : "✕";
  const lines = items.map((it) => `__${mark}__  ${it}`);
  const full = heading ? [heading, ...lines].join("\n") : lines.join("\n");
  const stanzaTheme = variant === "check" ? theme : { ...theme, accent: markColor };

  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <Stanza theme={stanzaTheme} text={full} gap={22} />
    </Frame>
  );
};

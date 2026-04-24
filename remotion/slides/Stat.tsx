import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import { FONT_DISPLAY, type Theme } from "../theme";

export const Stat: React.FC<{
  theme: Theme;
  value: string;
  label: string;
  sublabel?: string;
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, value, label, sublabel, slideNumber, totalSlides }) => {
  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 280,
            lineHeight: 0.92,
            color: theme.onAccent,
            backgroundColor: theme.accent,
            padding: "12px 48px 4px",
            letterSpacing: 2,
          }}
        >
          {value.toUpperCase()}
        </div>
        <Stanza theme={theme} text={sublabel ? `${label}\n__${sublabel}__` : label} />
      </div>
    </Frame>
  );
};

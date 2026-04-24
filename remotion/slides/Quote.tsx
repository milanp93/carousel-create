import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import { FONT_BODY, type Theme } from "../theme";

export const Quote: React.FC<{
  theme: Theme;
  quoteText: string;
  attribution: string;
  role?: string;
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, quoteText, attribution, role, slideNumber, totalSlides }) => {
  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <Stanza theme={theme} text={quoteText} />
      <div
        style={{
          marginTop: 44,
          fontFamily: FONT_BODY,
          color: theme.muted,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: 3, color: theme.fg }}>
          — {attribution.toUpperCase()}
        </div>
        {role && (
          <div
            style={{
              fontSize: 20,
              marginTop: 8,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            {role}
          </div>
        )}
      </div>
    </Frame>
  );
};

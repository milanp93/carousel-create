import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import { FONT_BODY, type Theme } from "../theme";

export const Cta: React.FC<{
  theme: Theme;
  ctaText: string;
  ctaSubtext?: string;
  handle?: string;
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, ctaText, ctaSubtext, handle, slideNumber, totalSlides }) => {
  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <Stanza theme={theme} text={ctaText} />
      {ctaSubtext && (
        <div
          style={{
            marginTop: 42,
            fontFamily: FONT_BODY,
            fontSize: 30,
            fontWeight: 600,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: theme.muted,
            maxWidth: 820,
            lineHeight: 1.4,
            textAlign: "center",
          }}
        >
          {ctaSubtext}
        </div>
      )}
      {handle && (
        <div
          style={{
            position: "absolute",
            bottom: 118,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: FONT_BODY,
            fontSize: 26,
            fontWeight: 800,
            letterSpacing: 3,
            color: theme.accent,
          }}
        >
          {handle}
        </div>
      )}
    </Frame>
  );
};

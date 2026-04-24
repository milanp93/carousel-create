import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import { FONT_BODY, type Theme } from "../theme";

export const Cover: React.FC<{
  theme: Theme;
  hookText: string;
  topicLabel: string;
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, hookText, topicLabel, slideNumber, totalSlides }) => {
  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 24,
          fontWeight: 700,
          letterSpacing: 6,
          textTransform: "uppercase",
          color: theme.accent,
          marginBottom: 28,
        }}
      >
        {topicLabel}
      </div>
      <Stanza theme={theme} text={hookText} />
    </Frame>
  );
};

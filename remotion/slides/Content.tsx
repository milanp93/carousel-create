import React from "react";
import { Frame } from "../Frame";
import { Stanza } from "../Stanza";
import type { Theme } from "../theme";

export const Content: React.FC<{
  theme: Theme;
  heading: string;
  body: string;
  bulletPoints?: string[];
  slideNumber?: number;
  totalSlides?: number;
}> = ({ theme, heading, body, bulletPoints, slideNumber, totalSlides }) => {
  const lines: string[] = [];
  if (heading) lines.push(heading);
  if (body) {
    for (const seg of body.split(/\n+/)) {
      const s = seg.trim();
      if (s) lines.push(s);
    }
  }
  if (bulletPoints) for (const pt of bulletPoints) lines.push(pt);
  return (
    <Frame theme={theme} slideNumber={slideNumber} totalSlides={totalSlides}>
      <Stanza theme={theme} text={lines.join("\n")} />
    </Frame>
  );
};

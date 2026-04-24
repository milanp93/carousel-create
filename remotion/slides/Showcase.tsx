import React from "react";
import { OffthreadVideo, staticFile } from "remotion";
import { Frame } from "../Frame";
import { RichText } from "../RichText";
import type { Theme } from "../theme";

export const Showcase: React.FC<{
  theme: Theme;
  heading: string;
  body: string;
  mediaSource: string;
  mediaStartTime?: number;
  stepNumber?: number;
  handle?: string;
}> = ({ theme, heading, body, mediaSource, mediaStartTime, stepNumber, handle }) => {
  const src = mediaSource.startsWith("http") ? mediaSource : staticFile(mediaSource);
  return (
    <Frame theme={theme}>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        <OffthreadVideo
          src={src}
          startFrom={mediaStartTime ? Math.round(mediaStartTime * 30) : 0}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div
        style={{
          padding: 72,
          backgroundColor: theme.surface,
          borderTop: `2px solid ${theme.border}`,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {stepNumber !== undefined && (
          <div
            style={{
              fontSize: 28,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: theme.accent,
              fontWeight: 700,
            }}
          >
            Step {stepNumber}
          </div>
        )}
        <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, color: theme.fg }}>
          <RichText text={heading} boldColor={theme.accent} />
        </div>
        <div style={{ fontSize: 32, lineHeight: 1.3, color: theme.muted }}>
          <RichText text={body} boldColor={theme.fg} boldWeight={700} />
        </div>
        {handle && (
          <div style={{ marginTop: 8, fontSize: 24, color: theme.accent, fontWeight: 700 }}>
            {handle}
          </div>
        )}
      </div>
    </Frame>
  );
};

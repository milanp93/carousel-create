import React from "react";
import { staticFile, Img } from "remotion";
import type { Theme } from "./theme";

export const BrandMark: React.FC<{
  theme: Theme;
  size?: number;
}> = ({ theme, size = 56 }) => {
  // logo.svg already contains both logo + wordmark, so we render it directly
  // with a subtle tint via filter when backgrounds demand it.
  const invert = theme.bg === "#0B0B0D" ? "invert(1) brightness(1.1)" : "none";
  return (
    <Img
      src={staticFile("logo.svg")}
      style={{
        height: size,
        width: "auto",
        filter: invert,
      }}
    />
  );
};

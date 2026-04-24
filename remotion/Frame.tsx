import React from "react";
import { AbsoluteFill, staticFile, Img } from "remotion";
import { FONT_DISPLAY, FONT_BODY, type Theme, BRAND } from "./theme";
import "./fonts";

export interface FrameProps {
  theme: Theme;
  children: React.ReactNode;
  slideNumber?: number;
  totalSlides?: number;
  showBrand?: boolean;
}

// Canvas constants (kept in sync with theme.ts)
const W = 1080;
const H = 1350;
const MARGIN = 110;

export const Frame: React.FC<FrameProps> = ({
  theme,
  children,
  slideNumber,
  totalSlides,
  showBrand = true,
}) => {
  const isDark = theme.bg === BRAND.dark || theme.bg === "#000000";
  const logoFilter = isDark ? "brightness(0) invert(1)" : "none";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        color: theme.fg,
        fontFamily: FONT_BODY,
      }}
    >
      {/* Top-left quote + rail */}
      <QuoteCorner
        position="top-left"
        lavender={BRAND.lavender}
        rail={theme.fg}
      />
      {/* Bottom-right quote + rail */}
      <QuoteCorner
        position="bottom-right"
        lavender={BRAND.lavender}
        rail={theme.fg}
      />

      {/* Slide counter, top-right, small + subtle */}
      {slideNumber !== undefined && totalSlides !== undefined && (
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 60,
            fontFamily: FONT_BODY,
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: 4,
            color: theme.muted,
          }}
        >
          {String(slideNumber).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
        </div>
      )}

      {/* Content area — centered, fills space between the two quote rails */}
      <AbsoluteFill
        style={{
          padding: `${MARGIN + 90}px ${MARGIN}px ${MARGIN + 160}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Brand mark bottom-center */}
      {showBrand && (
        <div
          style={{
            position: "absolute",
            bottom: 44,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Img
            src={staticFile("logo.svg")}
            style={{ height: 52, filter: logoFilter }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};

const QuoteCorner: React.FC<{
  position: "top-left" | "bottom-right";
  lavender: string;
  rail: string;
}> = ({ position, lavender, rail }) => {
  const isTop = position === "top-left";
  const railWidth = 780;
  return (
    <div
      style={{
        position: "absolute",
        top: isTop ? MARGIN : undefined,
        bottom: isTop ? undefined : MARGIN,
        left: isTop ? MARGIN : undefined,
        right: isTop ? undefined : MARGIN,
        display: "flex",
        flexDirection: isTop ? "row" : "row-reverse",
        alignItems: "center",
        gap: 20,
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 180,
          lineHeight: 0.7,
          color: lavender,
          transform: isTop ? "translateY(20px)" : "translateY(-18px) scaleX(-1)",
          fontWeight: 400,
        }}
      >
        “
      </div>
      <div
        style={{
          height: 4,
          width: railWidth,
          backgroundColor: rail,
          borderRadius: 2,
        }}
      />
    </div>
  );
};

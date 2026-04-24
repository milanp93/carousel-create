import React from "react";
import { FONT_DISPLAY, type Theme } from "./theme";

// Fit font size to number of lines × length.
// Measured empirically for 1080-wide, 860-inner, Bebas Neue.
function fitLineSize(lineCount: number, longest: number): number {
  // Longer lines need smaller font.
  let size = 108;
  if (longest > 14) size = 96;
  if (longest > 18) size = 82;
  if (longest > 24) size = 68;
  if (longest > 32) size = 58;

  // Too many lines → shrink more.
  if (lineCount >= 6) size *= 0.82;
  else if (lineCount === 5) size *= 0.9;
  else if (lineCount <= 3 && longest <= 14) size *= 1.08;

  return Math.round(size);
}

export const Stanza: React.FC<{
  theme: Theme;
  /**
   * Lines are split on newline. Each line can contain:
   *  - **phrase** → lime highlight block behind phrase
   *  - __phrase__ → phrase rendered in lime color
   */
  text: string;
  forceUpper?: boolean;
  gap?: number;
}> = ({ theme, text, forceUpper = true, gap = 18 }) => {
  const rawLines = text.split("\n").map((l) => l.trim()).filter(Boolean);
  const lines = forceUpper ? rawLines.map((l) => l.toUpperCase()) : rawLines;
  const longest = Math.max(...lines.map((l) => l.replace(/\*\*|__/g, "").length));
  const size = fitLineSize(lines.length, longest);

  return (
    <div
      style={{
        fontFamily: FONT_DISPLAY,
        color: theme.fg,
        fontSize: size,
        lineHeight: 1.08,
        letterSpacing: 0.5,
        display: "flex",
        flexDirection: "column",
        gap,
        alignItems: "center",
      }}
    >
      {lines.map((line, i) => (
        <StanzaLine key={i} text={line} theme={theme} />
      ))}
    </div>
  );
};

const StanzaLine: React.FC<{ text: string; theme: Theme }> = ({ text, theme }) => {
  const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__)/g).filter(Boolean);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexWrap: "wrap",
        gap: 14,
      }}
    >
      {parts.map((p, i) => {
        if (p.startsWith("**") && p.endsWith("**")) {
          return (
            <span
              key={i}
              style={{
                backgroundColor: theme.accent,
                color: theme.onAccent,
                padding: "4px 22px 2px",
                display: "inline-block",
                lineHeight: 1.08,
              }}
            >
              {p.slice(2, -2)}
            </span>
          );
        }
        if (p.startsWith("__") && p.endsWith("__")) {
          return (
            <span key={i} style={{ color: theme.accent }}>
              {p.slice(2, -2)}
            </span>
          );
        }
        return <span key={i}>{p}</span>;
      })}
    </div>
  );
};

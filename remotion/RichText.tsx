import React from "react";

// Renders text with **bold** segments highlighted.
export const RichText: React.FC<{
  text: string;
  boldColor?: string;
  boldWeight?: number;
}> = ({ text, boldColor, boldWeight = 800 }) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <span
              key={i}
              style={{ fontWeight: boldWeight, color: boldColor ?? "inherit" }}
            >
              {part.slice(2, -2)}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
};

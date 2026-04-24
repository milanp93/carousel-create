import React from "react";
import type { Slide } from "../src/schema";
import { themeFor } from "./theme";
import { Cover } from "./slides/Cover";
import { Content } from "./slides/Content";
import { Checklist } from "./slides/Checklist";
import { Stat } from "./slides/Stat";
import { Quote } from "./slides/Quote";
import { Cta } from "./slides/Cta";
import { Showcase } from "./slides/Showcase";

export interface SlideRouterProps {
  slide: Slide;
  brandColor: string;
  backgroundStyle: "light" | "dark";
  slideNumber?: number;
  totalSlides?: number;
}

export const SlideRouter: React.FC<SlideRouterProps> = ({
  slide,
  brandColor,
  backgroundStyle,
  slideNumber,
  totalSlides,
}) => {
  const theme = themeFor(backgroundStyle, brandColor);
  switch (slide.type) {
    case "cover":
      return (
        <Cover
          theme={theme}
          hookText={slide.hookText}
          topicLabel={slide.topicLabel}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "content":
      return (
        <Content
          theme={theme}
          heading={slide.heading}
          body={slide.body}
          bulletPoints={slide.bulletPoints}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "checklist":
      return (
        <Checklist
          theme={theme}
          heading={slide.heading}
          items={slide.items}
          variant={slide.variant}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "stat":
      return (
        <Stat
          theme={theme}
          value={slide.value}
          label={slide.label}
          sublabel={slide.sublabel}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "quote":
      return (
        <Quote
          theme={theme}
          quoteText={slide.quoteText}
          attribution={slide.attribution}
          role={slide.role}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "cta":
      return (
        <Cta
          theme={theme}
          ctaText={slide.ctaText}
          ctaSubtext={slide.ctaSubtext}
          handle={slide.handle}
          slideNumber={slideNumber}
          totalSlides={totalSlides}
        />
      );
    case "showcase":
      return (
        <Showcase
          theme={theme}
          heading={slide.heading}
          body={slide.body}
          mediaSource={slide.mediaSource}
          mediaStartTime={slide.mediaStartTime}
          stepNumber={slide.stepNumber}
          handle={slide.handle}
        />
      );
  }
};

import React from "react";
import { Composition, Series } from "remotion";
import { registerRoot } from "remotion";
import { WIDTH, HEIGHT } from "./theme";
import { SlideRouter } from "./SlideRouter";
import type { Carousel, Slide } from "../src/schema";

// Single-slide composition used for programmatic still rendering.
// Props are passed in via renderStill({ inputProps }).
const SlideComposition: React.FC<{
  slide: Slide;
  brandColor: string;
  backgroundStyle: "light" | "dark";
  slideNumber?: number;
  totalSlides?: number;
}> = (props) => <SlideRouter {...props} />;

const defaultSlide: Slide = {
  type: "cover",
  hookText: "Most MVPs die\nbefore **one line**\nof code is written.",
  topicLabel: "MVP Playbook",
};

// Preview composition showing all slides in sequence (for remotion studio).
const sample: Carousel = {
  name: "sample",
  brandColor: "#CADD57",
  backgroundStyle: "dark",
  slides: [
    defaultSlide,
    {
      type: "content",
      heading: "The **MVP trap**",
      body: "Founders hear MVP\nand think cheap v1.\nSo they build too little\nor __too much__.",
    },
    {
      type: "checklist",
      heading: "**Cut** these from v1",
      items: ["Admin layers", "Edge cases", "Messaging", "Dashboards"],
      variant: "x",
    },
    {
      type: "stat",
      value: "8 WEEKS",
      label: "From scope to **shipped** MVP",
      sublabel: "Fixed price. Fixed scope.",
    },
    {
      type: "cta",
      ctaText: "Comment **MVP**\nfor the free\n__8-week playbook__",
      ctaSubtext: "No pitch. Just the scope sheet we use.",
      handle: "@bezimeniit",
    },
  ],
};

const CarouselPreview: React.FC<{ carousel: Carousel }> = ({ carousel }) => (
  <Series>
    {carousel.slides.map((slide, i) => (
      <Series.Sequence key={i} durationInFrames={60}>
        <SlideRouter
          slide={slide}
          brandColor={carousel.brandColor}
          backgroundStyle={carousel.backgroundStyle}
          slideNumber={i + 1}
          totalSlides={carousel.slides.length}
        />
      </Series.Sequence>
    ))}
  </Series>
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Slide"
        component={SlideComposition}
        durationInFrames={1}
        fps={30}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{
          slide: defaultSlide,
          brandColor: "#CADD57",
          backgroundStyle: "dark" as const,
          slideNumber: 1,
          totalSlides: 7,
        }}
      />
      <Composition
        id="CarouselPreview"
        component={CarouselPreview}
        durationInFrames={sample.slides.length * 60}
        fps={30}
        width={WIDTH}
        height={HEIGHT}
        defaultProps={{ carousel: sample }}
      />
    </>
  );
};

registerRoot(RemotionRoot);

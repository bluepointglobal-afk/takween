import React from "react";
import { Composition, staticFile } from "remotion";
import { Film } from "./Film";
import { BRAND, FPS, MASTER, TEASER } from "./timeline";

// the tagline face: put the brand's woff2 in public/fonts/tagline-font.woff2
const fonts = `@font-face { font-family: "${BRAND.taglineFont}"; font-style: italic; font-weight: 400 800;
  src: url(${staticFile("fonts/tagline-font.woff2")}) format("woff2"); }
  @font-face { font-family: "Jost"; font-weight: 100 900; src: url(${staticFile("fonts/jost.woff2")}) format("woff2"); }`;

// Authored at 1920×1080 / 1080×1920. The 4K master renders "Master" with --scale=2.
export const Root: React.FC = () => (
  <>
    <style>{fonts}</style>
    <Composition id="Master" component={Film} defaultProps={{ cut: MASTER }} fps={FPS} width={1920} height={1080} durationInFrames={MASTER.duration * FPS} />
    <Composition id="Vertical" component={Film} defaultProps={{ cut: MASTER }} fps={FPS} width={1080} height={1920} durationInFrames={MASTER.duration * FPS} />
    <Composition id="Teaser" component={Film} defaultProps={{ cut: TEASER }} fps={FPS} width={1920} height={1080} durationInFrames={TEASER.duration * FPS} />
    <Composition id="TeaserVertical" component={Film} defaultProps={{ cut: TEASER }} fps={FPS} width={1080} height={1920} durationInFrames={TEASER.duration * FPS} />
  </>
);

import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, Clip, Cue, Cut, FPS, VO_LEN } from "./timeline";

const ease = Easing.bezier(0.33, 0, 0.2, 1);
const ramp = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

// ── picture ──────────────────────────────────────────────────────────────────
const Shot: React.FC<{ c: Clip; portrait: boolean }> = ({ c, portrait }) => {
  const f = useCurrentFrame(); // local to the Sequence
  const t = f / FPS, len = c.to - c.from;
  const opacity = c.fade ? ramp(t, 0, c.fade) : 1;
  const scale = 1 + (c.push ?? 0.015) * ramp(t, 0, len);
  return (
    <AbsoluteFill style={{ opacity }}>
      {/\.(png|jpe?g)$/.test(c.src) ? (
        <Img src={staticFile(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover",
          objectPosition: `${(portrait ? c.focusX ?? 0.5 : 0.5) * 100}% 50%`, transform: `scale(${scale})`,
          filter: "contrast(1.05) saturate(1.06) brightness(1.01)" }} />
      ) : <OffthreadVideo
        src={staticFile(c.src)}
        startFrom={Math.round(c.srcStart * FPS)}
        playbackRate={c.rate ?? 1}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${(portrait ? c.focusX ?? 0.5 : 0.5) * 100}% 50%`,
                 transform: `scale(${scale})`, filter: "contrast(1.05) saturate(1.06) brightness(1.01)" }}
      />}
    </AbsoluteFill>
  );
};

// warm light that blooms over the dissolves between reality and imagination
const Bloom: React.FC<{ len: number }> = ({ len }) => {
  const t = useCurrentFrame() / FPS;
  const a = interpolate(t, [0, len * 0.5, len], [0, 0.55, 0], { extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity: a, mixBlendMode: "screen",
    background: "radial-gradient(ellipse at 50% 55%, rgba(255,226,170,0.95) 0%, rgba(255,196,120,0.45) 35%, rgba(0,0,0,0) 70%)" }} />;
};

// the grade: warm lift in the shadows, gentle vignette, moving film grain
const Grade: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,190,120,0.06), rgba(40,60,120,0.06))", mixBlendMode: "soft-light" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,8,20,0.42) 100%)" }} />
      <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

// ── the end card: the company's OFFICIAL logo file (never generated) + tagline
const EndCard: React.FC<{ cut: Cut; portrait: boolean }> = ({ cut, portrait }) => {
  const t = useCurrentFrame() / FPS + cut.endCard.at; // absolute film time
  const { at, logoAt, taglineAt } = cut.endCard;
  const veil = ramp(t, at, at + 1.4);
  const logo = ramp(t, logoAt, logoAt + 1.3);
  const tag = ramp(t, taglineAt, taglineAt + 1.2);
  const out = ramp(t, cut.duration - 0.7, cut.duration, 1, 0);
  const w = portrait ? 820 : 760;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ opacity: veil, backdropFilter: `blur(${veil * 14}px)`,
        background: `radial-gradient(ellipse at 50% 45%, ${BRAND.veil[0]} 0%, ${BRAND.veil[1]} 55%, ${BRAND.veil[2]} 100%)` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: portrait ? 64 : 46 }}>
        <Img src={staticFile(BRAND.logo)}
          style={{ width: w, opacity: logo, transform: `translateY(${(1 - logo) * 16}px) scale(${0.97 + 0.03 * logo})`, filter: `blur(${(1 - logo) * 6}px)` }} />
        <div style={{ fontFamily: BRAND.taglineFont, fontStyle: "italic", fontWeight: 500, fontSize: portrait ? 72 : 64, color: BRAND.taglineColor,
          letterSpacing: `${0.02 + (1 - tag) * 0.08}em`, opacity: tag, transform: `translateY(${(1 - tag) * 10}px)` }}>
          {BRAND.tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// small gold proof line (Jost caps), lower third
const Caption: React.FC<{ text: string; len: number; portrait: boolean }> = ({ text, len, portrait }) => {
  const t = useCurrentFrame() / FPS;
  const a = Math.min(ramp(t, 0, 0.6), ramp(t, len - 0.6, len, 1, 0));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: portrait ? 360 : 110 }}>
      <div style={{ fontFamily: "Jost", fontWeight: 500, fontSize: portrait ? 30 : 30, letterSpacing: `${0.28 - 0.06 * a}em`,
        color: "#E5B94E", opacity: a, textAlign: "center", maxWidth: portrait ? 900 : 1600, lineHeight: 1.6,
        textShadow: "0 2px 18px rgba(0,0,0,0.7)" }}>{text}</div>
    </AbsoluteFill>
  );
};

// the METRAS watermark: every frame, every cut, above everything
const Watermark: React.FC<{ portrait: boolean }> = ({ portrait }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-end", padding: portrait ? "0 56px 120px 0" : "0 64px 52px 0", pointerEvents: "none" }}>
    <div style={{ fontFamily: "Jost", fontWeight: 600, fontSize: portrait ? 34 : 30, letterSpacing: "0.32em", color: "rgba(255,255,255,0.38)",
      textShadow: "0 1px 6px rgba(0,0,0,0.35)" }}>{BRAND.watermark}</div>
  </AbsoluteFill>
);

// ── sound ────────────────────────────────────────────────────────────────────
const s2f = (s: number) => Math.round(s * FPS);
const cueLen = (c: Cue) => { const l = c.dur ?? VO_LEN[c.src]; if (l == null && c.src.includes("music")) throw new Error(`music cue needs dur: ${c.src}`); return l ?? 8; };

const Sound: React.FC<{ c: Cue; duck?: (t: number) => number }> = ({ c, duck }) => {
  const len = cueLen(c);
  return (
    <Sequence from={s2f(c.at)} durationInFrames={s2f(len) + 1} layout="none">
      <Audio src={staticFile(c.src)} startFrom={s2f(c.srcStart ?? 0)}
        volume={(f) => {
          const t = f / FPS;
          const fi = c.fadeIn ? ramp(t, 0, c.fadeIn) : 1;
          const fo = c.fadeOut ? ramp(t, len - c.fadeOut, len, 1, 0) : 1;
          return c.gain * fi * fo * (duck ? duck(c.at + t) : 1);
        }} />
    </Sequence>
  );
};

export const Film: React.FC<{ cut: Cut }> = ({ cut }) => {
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  // the score dips under the narrator (−4 dB) with soft ramps
  const duck = (t: number) => {
    let d = 1;
    for (const v of cut.vo) {
      const a = v.at - 0.25, b = v.at + cueLen(v) + 0.35;
      d = Math.min(d, interpolate(t, [a - 0.3, a, b, b + 0.5], [1, 0.62, 0.62, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
    }
    return d;
  };
  return (
    <AbsoluteFill style={{ background: "black" }}>
      {/* scale the 1920-wide design to whatever the output size is (4K = ×2) */}
      <AbsoluteFill>
        {cut.clips.map((c, i) => (
          <Sequence key={i} from={s2f(c.from)} durationInFrames={s2f(c.to - c.from)}>
            <Shot c={c} portrait={portrait} />
            {c.bloom && c.fade ? <Bloom len={c.fade * 2.2} /> : null}
          </Sequence>
        ))}
        <Grade />
        {(cut.captions ?? []).map((c, i) => (
          <Sequence key={`c${i}`} from={s2f(c.from)} durationInFrames={s2f(c.to - c.from)}>
            <Caption text={c.text} len={c.to - c.from} portrait={portrait} />
          </Sequence>
        ))}
        <Sequence from={s2f(cut.endCard.at)}>
          <EndCard cut={cut} portrait={portrait} />
        </Sequence>
        {/* fade up from black */}
        <AbsoluteFill style={{ background: "black", opacity: interpolate(useCurrentFrame(), [0, 18], [1, 0], { extrapolateRight: "clamp" }) }} />
        <Watermark portrait={portrait} />
      </AbsoluteFill>
      {cut.music.map((c, i) => <Sound key={`m${i}`} c={c} duck={duck} />)}
      {cut.sfx.map((c, i) => <Sound key={`s${i}`} c={c} />)}
      {cut.vo.map((c, i) => <Sound key={`v${i}`} c={c} />)}
    </AbsoluteFill>
  );
};

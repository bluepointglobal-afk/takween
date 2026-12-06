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
      {c.src === "dashboard" ? <Dashboard /> : /\.(png|jpe?g)$/.test(c.src) ? (
        <Img src={staticFile(c.src)} style={{ width: "100%", height: "100%", objectFit: "cover",
          objectPosition: `${(portrait ? c.focusX ?? 0.5 : 0.5) * 100}% 50%`, transform: `scale(${scale})`,
          filter: "contrast(1.03) saturate(1.0)" }} />
      ) : <OffthreadVideo
        src={staticFile(c.src)}
        startFrom={Math.round(c.srcStart * FPS)}
        playbackRate={c.rate ?? 1}
        muted
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${(portrait ? c.focusX ?? 0.5 : 0.5) * 100}% 50%`,
                 transform: `scale(${scale})`, filter: "contrast(1.03) saturate(1.0)" }}
      />}
    </AbsoluteFill>
  );
};

// 3B: the crowd-flow dashboard, drawn for real (no AI text): dots stream along routes to the gates, one gate turns amber
const Dashboard: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const R: number[][] = [
    [-50, 820, 400, 700, 700, 640, 960, 560], [1970, 860, 1500, 760, 1200, 640, 960, 560], [960, 1130, 940, 900, 980, 700, 960, 560],
    [-50, 260, 400, 330, 700, 430, 960, 560], [1970, 220, 1500, 330, 1250, 450, 960, 560],
  ];
  const bez = (c: number[], u: number) => {
    const m = 1 - u, a = m * m * m, b = 3 * m * m * u, d = 3 * m * u * u, e = u * u * u;
    return [a * c[0] + b * c[2] + d * c[4] + e * c[6], a * c[1] + b * c[3] + d * c[5] + e * c[7]];
  };
  const routes = [
    "M -50 820 C 400 700, 700 640, 960 560", "M 1970 860 C 1500 760, 1200 640, 960 560", "M 960 1130 C 940 900, 980 700, 960 560",
    "M -50 260 C 400 330, 700 430, 960 560", "M 1970 220 C 1500 330, 1250 450, 960 560",
  ];
  const gates = [[520, 720], [1400, 730], [955, 860], [470, 360], [1450, 350]];
  const amber = ramp(t, 0.7, 1.2);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  const push = 1 + 0.04 * ramp(t, 0, 2.4);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #0b1f2a 0%, #050d12 80%)", transform: `scale(${push})` }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        {Array.from({ length: 25 }).map((_, i) => <line key={`v${i}`} x1={i * 80} y1={0} x2={i * 80} y2={1080} stroke="#0f2b38" strokeWidth={1} />)}
        {Array.from({ length: 14 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 80} x2={1920} y2={i * 80} stroke="#0f2b38" strokeWidth={1} />)}
        {routes.map((d, i) => <path key={i} id={`r${i}`} d={d} fill="none" stroke="#1d5466" strokeWidth={10} strokeLinecap="round" opacity={0.7} />)}
        {R.map((r, i) => Array.from({ length: 14 }).map((_, j) => {
          const u = (j / 14 + t * (i === 2 ? 0.16 : 0.22)) % 1;
          const [x, y] = bez(r, u);
          return <circle key={`${i}-${j}`} cx={x} cy={y} r={i === 2 ? 7 : 5}
            fill={i === 2 ? `rgba(245,${Math.round(200 - 60 * amber)},${Math.round(180 - 150 * amber)},0.95)` : "#5fd3e6"} />;
        }))}
        <circle cx={960} cy={560} r={46} fill="#0b2a36" stroke="#5fd3e6" strokeWidth={3} />
        {gates.map(([x, y], i) => i === 2
          ? <g key={i}><circle cx={x} cy={y} r={34 + 26 * amber * pulse} fill="none" stroke="#F2A93B" strokeWidth={4} opacity={amber * (1 - 0.6 * pulse)} />
              <circle cx={x} cy={y} r={26} fill={amber > 0.5 ? "#F2A93B" : "#1d5466"} stroke="#F2A93B" strokeWidth={3} opacity={0.4 + 0.6 * amber} /></g>
          : <circle key={i} cx={x} cy={y} r={22} fill="#0b2a36" stroke="#5fd3e6" strokeWidth={3} />)}
      </svg>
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
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(10,8,20,0.42) 100%)" }} />
      <svg width="100%" height="100%" style={{ position: "absolute", opacity: 0.07, mixBlendMode: "overlay" }}>
        <filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

// ── the end card: the OFFICIAL logo (never generated), revealed right-to-left by a light sweep, then the tagline
const EndCard: React.FC<{ cut: Cut; portrait: boolean }> = ({ cut, portrait }) => {
  const t = useCurrentFrame() / FPS + cut.endCard.at; // absolute film time
  const { at, logoAt, taglineAt } = cut.endCard;
  const veil = ramp(t, at, at + 1.0);
  const sweep = ramp(t, logoAt, logoAt + 1.6);            // 0 → 1: the reveal edge travels right → left
  const settle = ramp(t, logoAt + 1.2, logoAt + 2.4);     // glow calms, logo settles
  const tag = ramp(t, taglineAt, taglineAt + 1.2);
  const out = ramp(t, cut.duration - 0.8, cut.duration, 1, 0);
  const w = portrait ? 820 : 760;
  const edge = (1 - sweep) * 100;                          // % hidden from the left
  const glow = (1 - settle) * 26 + 6;
  const ar = cut.lang === "ar";
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <AbsoluteFill style={{ opacity: veil, backdropFilter: `blur(${veil * 14}px)`,
        background: `radial-gradient(ellipse at 50% 45%, ${BRAND.veil[0]} 0%, ${BRAND.veil[1]} 55%, ${BRAND.veil[2]} 100%)` }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: portrait ? 64 : 46 }}>
        <div style={{ position: "relative", width: w }}>
          <Img src={staticFile(BRAND.logo)}
            style={{ width: w, display: "block", clipPath: `inset(0 0 0 ${edge}%)`, transform: `scale(${1.05 - 0.05 * settle})`,
                     filter: `drop-shadow(0 0 ${glow}px rgba(132,194,37,${0.55 - 0.35 * settle}))` }} />
          {/* the light edge */}
          <div style={{ position: "absolute", top: "-12%", bottom: "-12%", left: `${edge}%`, width: 6, marginLeft: -3,
            opacity: sweep > 0 && sweep < 1 ? 1 : 0,
            background: "linear-gradient(180deg, rgba(255,255,255,0), rgba(220,255,170,0.95), rgba(255,255,255,0))",
            boxShadow: "0 0 30px 10px rgba(132,194,37,0.55)" }} />
        </div>
        <div dir={ar ? "rtl" : "ltr"} style={{ fontFamily: ar ? "Tajawal" : BRAND.taglineFont, fontStyle: ar ? "normal" : "italic",
          fontWeight: ar ? 700 : 500, fontSize: portrait ? (ar ? 66 : 72) : (ar ? 56 : 60), color: BRAND.taglineColor,
          letterSpacing: ar ? 0 : `${0.02 + (1 - tag) * 0.1}em`, opacity: tag, transform: `translateY(${(1 - tag) * 12}px)`, textAlign: "center" }}>
          {cut.tagline ?? BRAND.tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// small gold proof line (Jost caps), lower third
const Caption: React.FC<{ text: string; len: number; portrait: boolean; ar?: boolean }> = ({ text, len, portrait, ar }) => {
  const t = useCurrentFrame() / FPS;
  const a = Math.min(ramp(t, 0, 0.6), ramp(t, len - 0.6, len, 1, 0));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: portrait ? 360 : 110 }}>
      <div dir={ar ? "rtl" : "ltr"} style={{ fontFamily: ar ? "Tajawal" : "Jost", fontWeight: ar ? 700 : 500, fontSize: portrait ? (ar ? 29 : 28) : (ar ? 32 : 26),
        letterSpacing: ar ? 0 : `${0.2 - 0.04 * a}em`, wordSpacing: ar ? "0.1em" : undefined,
        color: "#E5B94E", opacity: a, textAlign: "center", maxWidth: portrait ? (ar ? 1010 : 900) : 1820, lineHeight: 1.6,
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
            <Caption text={c.text} len={c.to - c.from} portrait={portrait} ar={cut.lang === "ar"} />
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

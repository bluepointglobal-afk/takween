// Takween — "The Invisible Layer" (40 s). The whole film in seconds: change a number, re-render, all stays in sync.
export const FPS = 24;

// ── brand (from the Takween site: gold #CA8A04 / #E5B94E on warm black #0A0A08, Cormorant Garamond + Jost)
export const BRAND = {
  logo: "brand/logo-gold.png",             // the OFFICIAL file (img/takween-logo-gold.png, cropped)
  tagline: "Infrastructure Intelligence.",
  taglineFont: "Cormorant Garamond",
  taglineColor: "#F5F0E8",
  veil: ["rgba(26,25,21,0.92)", "rgba(15,14,11,0.97)", "rgba(10,10,8,1)"],
  watermark: "METRAS",                     // burned into every frame of every cut
};

export type Clip = {
  src: string; from: number; to: number; srcStart: number;
  rate?: number; fade?: number; bloom?: boolean; focusX?: number; push?: number;
};
export type Cue = { src: string; at: number; gain: number; dur?: number; srcStart?: number; fadeIn?: number; fadeOut?: number };
export type Caption = { text: string; from: number; to: number };
export type Cut = { duration: number; clips: Clip[]; vo: Cue[]; sfx: Cue[]; music: Cue[]; captions?: Caption[];
                    endCard: { at: number; logoAt: number; taglineAt: number } };

const F = (n: string) => `assets/footage/${n}.mp4`;
const V = (n: number) => `assets/audio/vo/${String(n).padStart(2, "0")}.mp3`;
const S = (n: string) => `assets/audio/sfx/${n}.mp3`;
const MUSIC = "assets/audio/music.mp3";

export const VO_LEN: Record<string, number> = {
  [V(1)]: 2.51, [V(2)]: 1.85, [V(3)]: 4.31, [V(4)]: 3.11, [V(5)]: 3.58, [V(6)]: 3.19, [V(7)]: 1.1, [V(8)]: 1.85,
};

const PROOF = "53M+ VISITORS  ·  PARIS 2024  ·  QATAR 2022  ·  HARAMAIN";

export const MASTER: Cut = {
  duration: 40,
  clips: [
    { src: F("s1"), from: 0, to: 6.2, srcStart: 0, rate: 0.8, focusX: 0.5, push: 0.03 },              // Spark: the plaza
    { src: F("s2"), from: 5.8, to: 11.2, srcStart: 0, rate: 0.9, fade: 0.4, focusX: 0.78 },           // Sense: the sensor
    { src: F("s3"), from: 10.8, to: 17.0, srcStart: 0, rate: 0.8, fade: 0.4, focusX: 0.72, push: 0.03 }, // Command
    { src: F("s4"), from: 16.6, to: 22.8, srcStart: 0, rate: 0.8, fade: 0.4, focusX: 0.5 },           // Power
    { src: F("s5"), from: 22.4, to: 28.6, srcStart: 0, rate: 0.8, fade: 0.4, focusX: 0.6 },           // Serve
    { src: F("s6"), from: 28.2, to: 36.6, srcStart: 0, rate: 0.6, fade: 0.5, bloom: true, focusX: 0.4, push: 0.04 }, // Proof
  ],
  vo: [1.0, 6.8, 11.8, 17.8, 23.6, 29.6, 36.6, 37.8].map((at, i) => ({ src: V(i + 1), at, gain: 1.45 })),
  sfx: [
    { src: S("ambience-crowd"), at: 0, dur: 8, gain: 0.45, fadeIn: 0.8, fadeOut: 1.5 },
    { src: S("sensor-tick"), at: 7.2, dur: 2, gain: 0.5 },
    { src: S("sensor-tick"), at: 8.6, dur: 2, gain: 0.4 },
    { src: S("room-hum"), at: 10.8, dur: 6.4, gain: 0.35, fadeIn: 0.5, fadeOut: 0.8 },
    { src: S("servers"), at: 16.6, dur: 6.4, gain: 0.35, fadeIn: 0.5, fadeOut: 0.8 },
    { src: S("robot-glide"), at: 22.4, dur: 5, gain: 0.35, fadeIn: 0.4, fadeOut: 1 },
    { src: S("logo-hit"), at: 35.4, dur: 3, gain: 0.6 },
  ],
  music: [{ src: MUSIC, at: 0, dur: 40, gain: 0.55, fadeIn: 0.3, fadeOut: 1.5 }],
  captions: [{ text: PROOF, from: 31.0, to: 35.0 }],
  endCard: { at: 35.0, logoAt: 35.6, taglineAt: 37.6 },
};

// 15 s teaser: plaza → command → proof → reveal
export const TEASER: Cut = {
  duration: 15,
  clips: [
    { src: F("s1"), from: 0, to: 4.0, srcStart: 0.5, rate: 0.9, push: 0.03 },
    { src: F("s3"), from: 3.6, to: 7.4, srcStart: 0.5, rate: 0.9, fade: 0.4, focusX: 0.72 },
    { src: F("s6"), from: 7.0, to: 11.6, srcStart: 0.5, rate: 0.9, fade: 0.4, bloom: true, focusX: 0.4, push: 0.04 },
  ],
  vo: [{ src: V(1), at: 0.6, gain: 1.45 }, { src: V(6), at: 7.4, gain: 1.45 }, { src: V(7), at: 11.8, gain: 1.45 }, { src: V(8), at: 12.9, gain: 1.45 }],
  sfx: [{ src: S("logo-hit"), at: 10.8, dur: 3, gain: 0.6 }],
  music: [
    { src: MUSIC, at: 0, srcStart: 23.0, dur: 11.0, gain: 0.55, fadeIn: 0.3, fadeOut: 0.6 },
    { src: MUSIC, at: 10.6, srcStart: 35.0, dur: 4.4, gain: 0.55, fadeIn: 0.1, fadeOut: 1.2 },
  ],
  captions: [{ text: PROOF, from: 8.2, to: 10.8 }],
  endCard: { at: 10.4, logoAt: 11.0, taglineAt: 12.6 },
};

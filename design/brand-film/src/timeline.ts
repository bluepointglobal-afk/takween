// Takween — "The Invisible Layer" (40 s). The whole film in seconds: change a number, re-render, all stays in sync.
export const FPS = 24;

// ── brand (from the Takween site: gold #CA8A04 / #E5B94E on warm black #0A0A08, Cormorant Garamond + Jost)
export const BRAND = {
  logo: "brand/logo-green.png",            // the OFFICIAL logo (img/takween-logo-gold.png) recoloured to the green brand version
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
  [V(1)]: 2.87, [V(2)]: 3.19, [V(3)]: 1.85, [V(4)]: 4.31, [V(5)]: 3.11, [V(6)]: 2.82, [V(7)]: 3.6, [V(8)]: 1.1, [V(9)]: 1.85,
};

const K = (n: string) => `assets/keyframes/${n}.png`;
const PROOF = "53M+ VISITORS  ·  PARIS 2024  ·  QATAR 2022  ·  HARAMAIN";

// A Saudi family's day, and the father's work at Takween keeping the city flowing.
export const MASTER: Cut = {
  duration: 42,
  clips: [
    { src: F("b1"), from: 0, to: 5.6, srcStart: 0, rate: 0.9, focusX: 0.42, push: 0.03 },             // breakfast at home
    { src: F("s1"), from: 5.2, to: 10.8, srcStart: 0, rate: 0.9, fade: 0.4, focusX: 0.5 },            // the city's plaza
    { src: K("k2"), from: 10.4, to: 14.8, srcStart: 0, fade: 0.4, focusX: 0.7, push: 0.07 },          // crowd + sensor (still)
    { src: F("c1"), from: 14.4, to: 20.2, srcStart: 0, rate: 0.87, fade: 0.4, focusX: 0.45 },         // father at the operations room
    { src: F("d1"), from: 19.8, to: 25.4, srcStart: 0, rate: 0.9, fade: 0.4, focusX: 0.8 },           // father in the data centre
    { src: F("m1"), from: 25.0, to: 30.6, srcStart: 0, rate: 0.9, fade: 0.4, focusX: 0.55 },          // family on the metro
    { src: F("e1"), from: 30.2, to: 37.4, srcStart: 0, rate: 0.7, fade: 0.5, bloom: true, focusX: 0.5, push: 0.04 }, // evening boulevard
  ],
  vo: [0.8, 6.2, 11.4, 15.0, 20.8, 26.2, 31.2, 38.0, 39.2].map((at, i) => ({ src: V(i + 1), at, gain: 1.45 })),
  sfx: [
    { src: S("home-morning"), at: 0, dur: 5.8, gain: 0.4, fadeIn: 0.6, fadeOut: 0.8 },
    { src: S("ambience-crowd"), at: 5.2, dur: 9.6, gain: 0.4, fadeIn: 0.6, fadeOut: 1.0 },
    { src: S("sensor-tick"), at: 11.0, dur: 2, gain: 0.5 },
    { src: S("sensor-tick"), at: 12.4, dur: 2, gain: 0.4 },
    { src: S("room-hum"), at: 14.4, dur: 5.8, gain: 0.35, fadeIn: 0.5, fadeOut: 0.8 },
    { src: S("servers"), at: 19.8, dur: 5.6, gain: 0.35, fadeIn: 0.5, fadeOut: 0.8 },
    { src: S("metro"), at: 25.0, dur: 5.6, gain: 0.4, fadeIn: 0.4, fadeOut: 0.8 },
    { src: S("boulevard"), at: 30.2, dur: 7.2, gain: 0.4, fadeIn: 0.6, fadeOut: 1.2 },
    { src: S("logo-hit"), at: 36.8, dur: 3, gain: 0.6 },
  ],
  // the score's final hit sits at 35 s; start it at 1.6 s so the hit lands on the reveal (36.6 s)
  music: [{ src: MUSIC, at: 1.6, dur: 40, gain: 0.55, fadeIn: 0.3, fadeOut: 1.5 }],
  captions: [{ text: PROOF, from: 33.0, to: 36.8 }],
  endCard: { at: 36.6, logoAt: 37.2, taglineAt: 39.2 },
};

// 15 s teaser: breakfast → boulevard → reveal
export const TEASER: Cut = {
  duration: 15,
  clips: [
    { src: F("b1"), from: 0, to: 5.0, srcStart: 0, rate: 0.9, focusX: 0.42, push: 0.03 },
    { src: F("e1"), from: 4.6, to: 11.2, srcStart: 0, rate: 0.75, fade: 0.5, bloom: true, focusX: 0.5, push: 0.04 },
  ],
  vo: [{ src: V(1), at: 0.6, gain: 1.45 }, { src: V(7), at: 5.6, gain: 1.45 }, { src: V(8), at: 11.6, gain: 1.45 }, { src: V(9), at: 12.8, gain: 1.45 }],
  sfx: [{ src: S("home-morning"), at: 0, dur: 5, gain: 0.4, fadeOut: 0.6 }, { src: S("boulevard"), at: 4.6, dur: 6.6, gain: 0.4, fadeIn: 0.5, fadeOut: 1 },
        { src: S("logo-hit"), at: 10.8, dur: 3, gain: 0.6 }],
  music: [
    { src: MUSIC, at: 0, srcStart: 23.0, dur: 11.0, gain: 0.55, fadeIn: 0.3, fadeOut: 0.6 },
    { src: MUSIC, at: 10.6, srcStart: 35.0, dur: 4.4, gain: 0.55, fadeIn: 0.1, fadeOut: 1.2 },
  ],
  captions: [{ text: PROOF, from: 8.0, to: 10.8 }],
  endCard: { at: 10.4, logoAt: 11.0, taglineAt: 12.6 },
};

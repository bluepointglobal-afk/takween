// The whole film in seconds. Picture, voice and sound hang off these tables: change a number, re-render, all stays in sync.
// EXAMPLE values are the NoorStudio cut; replace them with the new company's beats.
export const FPS = 24;

// ── brand (from the company's brand guide) ───────────────────────────────────
export const BRAND = {
  logo: "brand/logo-white.png",            // public/brand/… the OFFICIAL file, light version for a dark veil
  tagline: "Where wonder begins.",
  taglineFont: "Lora",                     // brand serif/display face, declared in Root.tsx
  taglineColor: "#F4EBDD",
  veil: ["rgba(26,48,120,0.88)", "rgba(14,33,91,0.95)", "rgba(8,18,52,0.98)"], // brand primary, centre → edge
};

export type Clip = {
  src: string; from: number; to: number; srcStart: number;
  rate?: number;    // <1 = gentle slow motion (stretch a shot to fill a beat)
  fade?: number;    // dissolve-in; ≤0.3 between shots of the same set, 0.6–0.7 between worlds
  bloom?: boolean;  // warm light bloom over the dissolve (reality ↔ imagination)
  focusX?: number;  // 9:16 crop centre, 0..1
  push?: number;    // extra slow push-in over the clip
};
// dur is REQUIRED for music and for any file longer than you want to hear (missing → VO_LEN → 8 s fallback)
export type Cue = { src: string; at: number; gain: number; dur?: number; srcStart?: number; fadeIn?: number; fadeOut?: number };
export type Cut = { duration: number; clips: Clip[]; vo: Cue[]; sfx: Cue[]; music: Cue[]; endCard: { at: number; logoAt: number; taglineAt: number } };

const F = (n: string) => `assets/footage/${n}.mp4`;
const V = (n: number) => `assets/audio/vo/${String(n).padStart(2, "0")}.mp3`;
const S = (n: string) => `assets/audio/sfx/${n}.mp3`;
const MUSIC = "assets/audio/music.mp3";

// VO line lengths (ffprobe), used for score ducking: `ffprobe -v error -show_entries format=duration -of csv=p=0 f.mp3`
export const VO_LEN: Record<string, number> = {
  [V(1)]: 2.22, [V(2)]: 2.95, [V(3)]: 2.22, [V(4)]: 1.49, [V(5)]: 1.67, [V(6)]: 2.4, [V(7)]: 1.57, [V(8)]: 1.67,
};

export const MASTER: Cut = {
  duration: 45,
  clips: [
    { src: F("s1"), from: 0, to: 7.4, srcStart: 0.2, focusX: 0.42, push: 0.03 },                 // Spark
    { src: F("s2"), from: 6.8, to: 15.2, srcStart: 0, rate: 0.95, fade: 0.3, focusX: 0.55 },      // Bond
    { src: F("s3"), from: 14.5, to: 21.4, srcStart: 0.4, fade: 0.7, bloom: true, focusX: 0.5 },   // Lift (into the object)
    { src: F("s4"), from: 20.8, to: 27.3, srcStart: 0.6, fade: 0.6, focusX: 0.62, push: 0.03 },   // Lift (peak wonder)
    { src: F("s5"), from: 26.7, to: 32.3, srcStart: 2.3, fade: 0.6, bloom: true, focusX: 0.4 },   // Return
    { src: F("s6"), from: 31.8, to: 36.5, srcStart: 1.2, fade: 0.3, focusX: 0.45 },               // Return (witness)
    { src: F("s7"), from: 36.0, to: 45, srcStart: 0, rate: 0.88, fade: 0.45, focusX: 0.47, push: 0.04 }, // Reveal
  ],
  vo: [1.6, 9.0, 16.3, 21.7, 24.0, 29.4, 41.0, 42.6].map((at, i) => ({ src: V(i + 1), at, gain: 1.45 })),
  sfx: [
    { src: S("ambience-1"), at: 0, dur: 15.4, gain: 0.5, fadeIn: 0.8, fadeOut: 1.2 },
    { src: S("action-1"), at: 2.4, gain: 0.35 },
    { src: S("whoosh-in"), at: 14.2, gain: 0.55 },
    { src: S("ambience-2"), at: 15.0, dur: 6.6, gain: 0.45, fadeIn: 0.8, fadeOut: 0.8 },
    { src: S("logo-sparkle"), at: 40.95, gain: 0.5 },
  ],
  music: [{ src: MUSIC, at: 0, dur: 45, gain: 0.55, fadeIn: 0.3, fadeOut: 1.2 }],
  endCard: { at: 40.2, logoAt: 40.8, taglineAt: 42.5 },
};

// 15 s teaser: Spark → Bond → Lift → Reveal, the first VO line, the brand line and tagline
export const TEASER: Cut = {
  duration: 15,
  clips: [
    { src: F("s1"), from: 0, to: 3.2, srcStart: 1.6, focusX: 0.42, push: 0.03 },
    { src: F("s2"), from: 2.8, to: 5.6, srcStart: 2.2, fade: 0.3, focusX: 0.55 },
    { src: F("s3"), from: 5.2, to: 8.6, srcStart: 1.2, fade: 0.5, bloom: true, focusX: 0.5 },
    { src: F("s4"), from: 8.2, to: 11.3, srcStart: 1.0, fade: 0.5, focusX: 0.62, push: 0.03 },
    { src: F("s7"), from: 10.9, to: 15, srcStart: 1.0, rate: 0.9, fade: 0.5, bloom: true, focusX: 0.47, push: 0.04 },
  ],
  vo: [{ src: V(1), at: 0.5, gain: 1.45 }, { src: V(3), at: 5.7, gain: 1.45 }, { src: V(7), at: 12.0, gain: 1.45 }, { src: V(8), at: 13.3, gain: 1.45 }],
  sfx: [{ src: S("logo-sparkle"), at: 11.95, gain: 0.5 }],
  music: [ // the build, then jump to the score's final hit for the reveal
    { src: MUSIC, at: 0, srcStart: 9.0, dur: 11.5, gain: 0.55, fadeIn: 0.3, fadeOut: 0.6 },
    { src: MUSIC, at: 10.9, srcStart: 35.6, dur: 4.1, gain: 0.55, fadeIn: 0.2, fadeOut: 1.2 },
  ],
  endCard: { at: 11.3, logoAt: 11.9, taglineAt: 13.3 },
};

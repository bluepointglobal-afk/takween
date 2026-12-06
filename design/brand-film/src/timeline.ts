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
export type Cut = { lang?: "en" | "ar"; tagline?: string; duration: number; clips: Clip[]; vo: Cue[]; sfx: Cue[]; music: Cue[]; captions?: Caption[];
                    endCard: { at: number; logoAt: number; taglineAt: number } };

const F = (n: string) => `assets/footage/v2/${n}.mp4`;
const V = (n: number) => `assets/audio/v2/vo-en-grant/${String(n).padStart(2, "0")}.mp3`;   // Grant (deep British)
const VA = (n: number) => `assets/audio/v2/vo-ar-majed/${String(n).padStart(2, "0")}.mp3`;  // Majed (Saudi dialect)
const S = (n: string) => `assets/audio/v2/sfx/${n}.mp3`;
const MUSIC = "assets/audio/v2/music.mp3";

const len = (f: (n: number) => string, l: number[]) => l.map((x, i) => [f(i + 1), x] as const);
export const VO_LEN: Record<string, number> = Object.fromEntries([
  ...len(V, [1.71, 2.65, 2.91, 1.53, 3.03, 2.15, 2.69, 2.55, 2.91, 2.43, 2.21, 3.09]),
  ...len(VA, [1.93, 2.59, 3.69, 1.49, 3.09, 2.89, 2.11, 2.73, 2.39, 2.29, 2.13, 0.77, 2.93])]);

const PROOF = "40M+ VISITORS  ·  300+ ENTRANCES  ·  PARIS 2024  ·  QATAR 2022";
const SERVICES = "ICT NETWORKS  ·  CROWD INTELLIGENCE  ·  DATA CENTRE SERVICES  ·  COMMAND & CONTROL";

// v2: purpose-led film. Fajr at home → pilgrims → watching over them → the service → return home → logo
export const MASTER: Cut = {
  duration: 54,
  clips: [
    { src: F("1A"), from: 0, to: 4.2, srcStart: 0, rate: 0.95, focusX: 0.4, push: 0.02 },
    { src: F("1B"), from: 3.9, to: 7.6, srcStart: 0.1, fade: 0.3, focusX: 0.55 },
    { src: F("1C"), from: 7.3, to: 11.0, srcStart: 0.1, fade: 0.3, focusX: 0.45 },
    { src: F("2A"), from: 10.7, to: 14.6, srcStart: 0, fade: 0.5, bloom: true, focusX: 0.5 },
    { src: F("2B"), from: 14.3, to: 18.0, srcStart: 0.1, fade: 0.3, focusX: 0.2 },
    { src: F("3A"), from: 17.7, to: 21.4, srcStart: 0.1, fade: 0.3, focusX: 0.6 },
    { src: "dashboard", from: 21.1, to: 23.4, srcStart: 0, fade: 0.2 },
    { src: F("3C"), from: 23.1, to: 26.9, srcStart: 0, fade: 0.2, focusX: 0.6 },
    { src: F("4A"), from: 26.6, to: 30.3, srcStart: 0.1, fade: 0.3, focusX: 0.65 },
    { src: F("4A2"), from: 30.0, to: 32.6, srcStart: 0.6, fade: 0.2, focusX: 0.6 },
    { src: F("4C"), from: 32.3, to: 36.2, srcStart: 0, fade: 0.3, focusX: 0.45 },
    { src: F("4D"), from: 35.9, to: 39.8, srcStart: 0, fade: 0.3, focusX: 0.65 },
    { src: F("5A"), from: 39.5, to: 43.2, srcStart: 0.1, fade: 0.5, bloom: true, focusX: 0.35 },
    { src: F("5B"), from: 42.9, to: 47.2, srcStart: 0, rate: 0.92, fade: 0.4, focusX: 0.45 },
  ],
  // English: no spoken "Takween" — the logo reveal says it; the last line lands with the tagline
  vo: [0.8, 4.4, 11.0, 14.9, 17.9, 22.8, 27.0, 32.4, 36.2, 39.8, 43.6, 49.4].map((at, i) => ({ src: V(i + 1), at, gain: 1.4 })),
  sfx: [
    { src: S("dawn-room"), at: 0, dur: 6, gain: 0.35, fadeIn: 1.0, fadeOut: 1.5 },
    { src: S("lamp-click"), at: 1.0, dur: 1, gain: 0.5 },
    { src: S("coffee-pour"), at: 3.9, dur: 3.7, gain: 0.55, fadeIn: 0.15, fadeOut: 0.4 },
    { src: S("blanket"), at: 7.6, dur: 3, gain: 0.45, fadeOut: 0.6 },
    { src: S("marble-steps"), at: 10.7, dur: 7.3, gain: 0.5, fadeIn: 0.5, fadeOut: 0.8 },
    { src: S("crowd-murmur"), at: 11.5, dur: 6, gain: 0.25, fadeIn: 1, fadeOut: 1 },
    { src: S("control-room"), at: 17.7, dur: 9.2, gain: 0.3, fadeIn: 0.4, fadeOut: 0.6 },
    { src: S("radio"), at: 23.6, dur: 3, gain: 0.45 },
    { src: S("corridor"), at: 26.6, dur: 6, gain: 0.35, fadeIn: 0.4, fadeOut: 0.6 },
    { src: S("fibre-click"), at: 31.0, dur: 1, gain: 0.6 },
    { src: S("servers"), at: 32.3, dur: 6, gain: 0.3, fadeIn: 0.4, fadeOut: 0.8 },
    { src: S("golden"), at: 39.5, dur: 4, gain: 0.35, fadeIn: 0.6, fadeOut: 0.8 },
    { src: S("door-kids"), at: 42.9, dur: 4.5, gain: 0.45, fadeIn: 0.1, fadeOut: 1 },
    { src: S("logo-swell"), at: 47.0, dur: 4, gain: 0.5 },
  ],
  music: [{ src: MUSIC, at: 0, dur: 52.5, gain: 0.5, fadeIn: 1.0, fadeOut: 2.0 }],
  captions: [{ text: PROOF, from: 32.6, to: 35.9 }, { text: SERVICES, from: 36.2, to: 39.6 }],
  endCard: { at: 46.8, logoAt: 47.4, taglineAt: 49.6 },
};

// Arabic cut: same picture and sound, Majed's Saudi-dialect VO, «تكوين» spoken as the logo sweeps in
export const MASTER_AR: Cut = {
  ...MASTER, lang: "ar", tagline: "ذكاء البنية التحتية",
  vo: [0.8, 4.4, 11.0, 14.9, 17.9, 22.8, 27.0, 32.4, 36.2, 39.8, 43.6, 47.8, 49.4].map((at, i) => ({ src: VA(i + 1), at, gain: 1.4 })),
  captions: [{ text: "+40 مليون زائر  ·  +300 مدخل  ·  باريس 2024  ·  قطر 2022", from: 32.6, to: 35.9 },
             { text: "شبكات الاتصالات  ·  ذكاء الحشود  ·  خدمات مراكز البيانات  ·  القيادة والتحكم", from: 36.2, to: 39.6 }],
};

// 20 s teaser: Fajr → pilgrims → watching → return → logo
export const TEASER: Cut = {
  duration: 20,
  clips: [
    { src: F("1B"), from: 0, to: 3.6, srcStart: 0.2 },
    { src: F("2A"), from: 3.3, to: 7.0, srcStart: 0, fade: 0.4, bloom: true },
    { src: F("3C"), from: 6.7, to: 10.3, srcStart: 0, fade: 0.3, focusX: 0.6 },
    { src: F("5B"), from: 10.0, to: 14.2, srcStart: 0, fade: 0.4, focusX: 0.45 },
  ],
  vo: [{ src: V(3), at: 3.5, gain: 1.4 }, { src: V(11), at: 10.6, gain: 1.4 }, { src: V(12), at: 16.0, gain: 1.4 }],
  sfx: [{ src: S("coffee-pour"), at: 0, dur: 3.6, gain: 0.5, fadeOut: 0.4 }, { src: S("logo-swell"), at: 14.0, dur: 4, gain: 0.5 }],
  music: [{ src: MUSIC, at: 0, srcStart: 30.0, dur: 20, gain: 0.5, fadeIn: 0.5, fadeOut: 1.5 }],
  captions: [],
  endCard: { at: 13.8, logoAt: 14.4, taglineAt: 16.0 },
};

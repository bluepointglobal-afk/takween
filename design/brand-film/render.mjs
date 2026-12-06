// Render the deliverables from the Remotion project, then set loudness (-16 LUFS / -1.5 dBTP) with FFmpeg.
//   node render.mjs --draft Master   half size, ~2 min: ALWAYS review this first
//   node render.mjs                  1080p deliverables (Master, Vertical, Teaser, TeaserVertical)
//   node render.mjs --4k Master      3840×2160 master (~40 min; only when asked)
//   node render.mjs --audio-only     re-mix sound into the existing videos (minutes, no picture render)
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";

const args = process.argv.slice(2);
const draft = args.includes("--draft"), k4 = args.includes("--4k"), audioOnly = args.includes("--audio-only");
const only = args.filter((a) => !a.startsWith("--"));
mkdirSync("out", { recursive: true });
const sh = (cmd, a) => { const r = spawnSync(cmd, a, { stdio: "inherit" }); if (r.status) throw new Error(`${cmd} ${a[0]} failed`); };

const JOBS = [
  { id: "Master", file: k4 ? "brand-film-4k-16x9.mp4" : "brand-film-1080p-16x9.mp4", scale: k4 ? 2 : 1, crf: k4 ? 18 : 18, cut: "Master" },
  { id: "Vertical", file: "brand-film-1080x1920-9x16.mp4", scale: 1, crf: 20, cut: "Master" },
  { id: "MasterAR", file: "brand-film-ar-1080p-16x9.mp4", scale: 1, crf: 18, cut: "MasterAR" },
  { id: "VerticalAR", file: "brand-film-ar-1080x1920-9x16.mp4", scale: 1, crf: 20, cut: "MasterAR" },
  { id: "Teaser", file: "brand-film-teaser-15s-16x9.mp4", scale: 1, crf: 20, cut: "Teaser" },
  { id: "TeaserVertical", file: "brand-film-teaser-15s-9x16.mp4", scale: 1, crf: 20, cut: "Teaser" },
].filter((j) => !only.length || only.includes(j.id));

const LOUD = ["-af", "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000", "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart"];

if (audioOnly) {
  for (const cut of new Set(JOBS.map((j) => j.cut))) sh("npx", ["remotion", "render", "src/index.ts", cut, `out/.audio-${cut}.wav`, "--codec=wav", "--log=error"]);
  for (const j of JOBS) {
    const f = `out/${j.file}`;
    if (!existsSync(f)) { console.log("skip (not rendered yet)", f); continue; }
    sh("ffmpeg", ["-y", "-loglevel", "error", "-i", f, "-i", `out/.audio-${j.cut}.wav`, "-map", "0:v", "-map", "1:a", "-c:v", "copy", ...LOUD, "-shortest", "out/.tmp.mp4"]);
    renameSync("out/.tmp.mp4", f); console.log("remixed", f);
  }
  for (const cut of new Set(JOBS.map((j) => j.cut))) rmSync(`out/.audio-${cut}.wav`, { force: true });
  process.exit(0);
}

for (const j of JOBS) {
  const raw = `out/.raw-${j.id}.mp4`;
  sh("npx", ["remotion", "render", "src/index.ts", j.id, raw, "--codec=h264", `--crf=${j.crf}`, `--scale=${draft ? 0.5 : j.scale}`,
             "--audio-codec=aac", "--audio-bitrate=320k", "--log=error"]);
  const dst = draft ? `out/draft-${j.file}` : `out/${j.file}`;
  sh("ffmpeg", ["-y", "-loglevel", "error", "-i", raw, "-c:v", "copy", ...LOUD, dst]);
  rmSync(raw);
  console.log("→", dst);
}

---
name: cinematic-brand-film
description: Produce a short cinematic brand film (15–60 s) for any company from AI-generated moving footage, edited in Remotion with voiceover, score, sound design and the company's real logo. Use when asked for a brand film, brand reveal, manifesto film, emotional launch video or "Apple/Pixar-style" short with real-looking people. Covers story structure, character-consistent generation, the cost gates, the edit, the mix and all deliverable cuts (16:9, 9:16, teaser).
---

# Cinematic brand film

A proven recipe (first used for NoorStudio's "Where Wonder Begins") for a 45 s emotional brand film:
photoreal AI footage with consistent characters, edited and mixed in code so every change re-renders.
It is a film about **why the company exists**, not an ad: no features, no prices, no calls to action.

```
BRIEF → STORY (6–8 beats) → REFERENCES → KEYFRAMES → [review] → SHOTS → [review] → SOUND → EDIT → RENDER
            ▲ cheap, minutes                     ▲ $0.10–0.50          ▲ the expensive step     ▲ free, local
```

## 0. Rules that are not optional

**Read `reference/learnings.md` first.** It lists the lessons from the Takween film: the order of the gates,
local casting, no invented real architecture, motion physics, voices, the bilingual cut.

1. **Quote before you spend. Every paid call.** Before any image/video/music generation, tell the user the
   model, the tier, the count and the estimated cost in their currency, and wait for a yes. Never pick the top
   tier on your own. A first pass is a *draft*: cheapest model that proves the idea, 720p, 5 s shots.
   Upgrade only shots the user has seen and approved. (See `reference/costs.md` and `gen/generate.py --dry-run`.)
2. **Review gates.** Show the reference sheet and a contact sheet of keyframes before generating any video.
   Show a half-size draft render before any 4K render. 4K renders take ~40 min; never start one unasked.
3. **The logo is never generated.** Use the company's official file (prefer SVG; PNG ≥ 2× its on-screen size).
   Ask for it if it is not in the repo. Read the brand guide for colours, type, and rules (e.g. "one gold star").
4. **Listen to the whole mix before delivering.** Every sound cue needs an explicit length (`dur`), or it stops
   early (the template now throws for music without one). Check the score level across the full timeline.
5. **Say the brand name right.** Transcribe every VO line (speech-to-text) and compare; respell phonetically if
   needed (NoorStudio → "Nuur Studio", since "Noor" was read as "Nor"). Do the same for non-English scripts:
   full diacritics, pause-form endings (e.g. Arabic sukun at waqf).
6. **Be honest about resolution.** Most video models output ≤1080p. A "4K master" is 4K type/logo/grain
   over upscaled footage; vertical cuts crop 16:9 (~1.8× upscale). Say so in the delivery note.
7. Secrets: API keys go through the environment's credential mechanism (proxy-injected), never in code or chat.
   Downloads come from the provider's CDN host (Replicate: `replicate.delivery`); allow it in the network policy.

## 1. Brief → story

Ask (or infer from the request) only what changes the film: company + what it makes possible, audience,
emotion to leave, length, languages, must-avoid themes (religion, politics, specific places), and the tagline.
Then write the film as **beats** in a table: time · picture · camera · VO · sound. The structure that worked:

| Act | Time (45 s) | Purpose | Example (NoorStudio) |
|---|---|---|---|
| Spark | 0–7 | one human, one small curious act; innocence | child traces a star on a rainy window |
| Bond | 7–15 | a second person; connection; the "tool" appears naturally | parent opens a storybook beside her |
| Lift | 15–27 | the world opens up: **magical realism**, entered *through* the object | camera dives into the page → real forest → flying whale |
| Return | 27–36 | back to reality, changed; the person now *creates* | the sky folds into her crayon drawing; parent watches |
| Reveal | 36–45 | warm wide closing image → official logo → tagline | sunlight, she shows the drawing → lockup → "Where wonder begins." |

VO: 6–8 short lines, ≤ 8 words each, poetic not salesy, one line per beat; the brand name and tagline last.
Leave 1–2 s of picture without words after each emotional beat.

Fill `template/gen/brief.py` with the characters, look, keyframes, shots, VO, music plan and sound effects.

## 2. References first (consistency)

Generate before anything else, each as one image (prompts in `reference/prompting.md`):
- **Character sheet**: every recurring person, front + 3/4 + close-up, plain background, exact clothing words.
- **Environment plate**: the main set, empty.
- **Hero object** (the book, the product…) if it appears in several shots.

Every keyframe is generated *from* these images (image-to-image with up to ~3 refs) and repeats the same
clothing words. If a person should be alone in a shot, say "only X appears; no adults in frame"; models
otherwise add everyone from the sheet. Keep rejected frames in `assets/keyframes/rejected/`.

## 3. Keyframes → shots

- One keyframe per shot = the shot's first frame (image-to-video). Describe *motion*, not the image again:
  camera move + one or two believable actions + a micro-expression ("a small smile appears").
- **Transitions between worlds** use first-frame + last-frame interpolation (e.g. book page → real forest;
  sky → crayon drawing). This makes the "seamless reality ↔ imagination" moments happen in camera.
- Generate shots without model audio (cheaper, and you design sound anyway).
- Negative prompt: text, subtitles, watermark, logo, distorted hands, morphing faces, flicker, talking.
- Look at a contact sheet of every clip (`ffmpeg -vf fps=0.75,scale=480:-1,tile=6x1`) before editing.

## 4. Sound

- **VO**: a warm, unhurried narrator (ElevenLabs `eleven_multilingual_v2`, speed ≈ 0.9, stability ≈ 0.55),
  one file per line with previous/next text for natural prosody. Verify with speech-to-text (rule 5).
- **Score**: ask what the film should *feel* like. "Promotional" means an energetic build: pulse → drums at
  the Bond beat → peak during Lift → groove under Return → a big hit on the closing shot → resolve under
  the logo. A quiet piano score reads as "no music". Use a composition plan whose sections match the beats.
- **Sound design**: one ambience per world (rain, forest, ocean, room tone) + spot effects on actions (glass
  squeak, page turn, giggle, whoosh into the page, crayon, sparkle on the logo). 10–12 effects is plenty.
- **Mix**: music ducks ~4 dB under each VO line; VO gain ≈ 1.45; final loudness −16 LUFS / −1.5 dBTP.

## 5. Edit (Remotion, `template/src`)

`timeline.ts` is the whole film: clips (from/to/srcStart/rate/fade/bloom/focusX/push), VO cues, SFX cues,
music cues (with `dur`!), and the end card. `Film.tsx` renders it: dissolves (≤0.3 s between two shots of the
same set, 0.6–0.7 s with a warm light **bloom** between reality and imagination), slow push-ins, a gentle grade
(contrast/saturation, warm soft-light wash, vignette, moving grain), the end card (blurred brand-colour veil →
logo eases in → tagline in the brand serif → fade out), and ducked audio. Portrait compositions reuse the same
cut and reframe each clip with `focusX`.

## 6. Render & deliver

```
node render.mjs --draft Master     # half size, ~2 min: review this first
node render.mjs Master Vertical Teaser TeaserVertical   # 1080p deliverables
node render.mjs --4k Master        # only when asked; ~40 min
```
Only the audio changed? Render audio only (`npx remotion render … --codec=wav`) and mux it into the existing
videos with `-c:v copy`: minutes instead of a full render. Files over 100 MB cannot go to GitHub: keep the
4K master local or use LFS, and say so. Deliver: 16:9 master, 9:16, 15 s teaser (16:9 + 9:16), source,
every asset (refs, keyframes, footage, VO, music, SFX) with a `.json` beside each generated file (model,
prediction id, prompt), and a README with the shot table and the honest resolution note.

## Files

- `template/` — copy to `design/brand-film/`, `npm install`, then fill `gen/brief.py` (story, people, prompts, VO, score, SFX)
  and `src/timeline.ts` (BRAND + the cut). `gen/generate.py` quotes before spending; `render.mjs` has --draft / --4k / --audio-only.
  Steps: `template/README.md`. Full worked example: `design/brand-film/` (NoorStudio).
- `reference/learnings.md` — lessons from the Takween film (EN and Saudi Arabic): read before starting.
- `reference/prompting.md` — prompt patterns for refs, keyframes, motion, music, SFX.
- `reference/costs.md` — tiers, approximate prices, the draft→final ladder.

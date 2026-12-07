# Learnings: read before every new film

These lessons come from the Takween film (a Saudi service provider; 54 s; English and Saudi-dialect versions).
The finished project is a worked example: `design/brand-film/`. Copy its `src/` rather than the bare template:
it already has the logo sweep, the motion-graphics dashboard, the Arabic cut and the captions.

Each rule below cost money or time when it was missed.

## 1. Process: the order that saves money

1. **Script first, approved in writing.** Nothing paid starts before the narration and the shot list are signed off.
2. **Stills before video, every time.** Generate keyframes, show them as one contact sheet, and wait for
   "approved" on each shot by ID (1A, 1B…). Making video before the client had seen the stills was the biggest waste.
3. **Quote every paid batch.** Give the model, the count, the unit price and the total, then wait for a yes.
   Regenerate only the shots that were rejected, never the whole set.
4. **One fixed shot ID per shot** (1A…5B) across the script, the stills, the footage files, the timeline and
   the feedback. The client can then say "2A and 4A are wrong" and you know exactly what to redo.
5. **Send a progress line during long steps.** Renders take about 4 minutes per 1080p cut. Silence reads as
   "nothing is happening".
6. **Background jobs need a long timeout.** One render job held four cuts and was killed at 10 minutes. Use a
   timeout of an hour, or render one cut per job, and send each file as it finishes.

## 2. Story and script

- **Purpose before product.** The client wanted "what the technology delivers to people's lives", not
  "every step, counted". Open on people and close on people. The technology is the reason they are at peace.
- **Get the company's role exactly right.** Takween *monitors pilgrim flow for the authorities*. It does not
  guide visitors. It *supports and operates* data centres; it does not build them. It does no power or cooling.
  Write a one-line "what they do / what they don't" note and check every line of the VO against it.
- **Cover the whole service line, briefly.** The first purpose-led script was praised, but the client wanted
  the other services too (ICT networks, data centres, command and control). One line each plus one on-screen
  caption is enough.
- **One human thread.** The engineer is the same man as the father. His unseen work lets other fathers pray
  in peace, and he comes home to his own children. That gave the film its heart.
- **Proof figures go on screen, not in the voice.** Show figures like 40M+ visitors or Paris 2024 as small
  gold captions under the footage.

## 3. People and culture: the local audience is the judge

- **Cast the market.** A Saudi company means Saudi people: men in white thobes with white or red-checked
  shemaghs, women in black abayas. Write it into *every* prompt. A Western-looking crowd made the client angry.
- **No invented sacred or real architecture.** A model "dreams up" the Haram. The client saw spaces that do
  not exist ("very concerning"). For a real holy or landmark site, use one of these:
  (a) architecture-free framing: feet on marble, a pilgrim's face against bokeh, sensors with a blurred crowd,
  a service corridor;
  (b) licensed real footage or photos, if the client provides them.
  Never generate arches, minarets or gates of a real place.
- **No robots or sci-fi** unless asked. "Realistic" means documentary: real rooms, real light, real faces.
- **Religious respect.** Do not show the Kaaba. Keep a respectful distance and use calm sound (no electronic beeps).

## 4. Character consistency

- Make one reference image of each recurring person (`assets/refs/father.png`, a face crop) and pass it to
  *every* still that person appears in. For a person in a new setting, also pass the best previous still
  (e.g. 3A) so his clothes match.
- Check faces side by side on one contact sheet before any video.

## 5. Stills that look real, not "AI"

- Model: **google/nano-banana-pro at 2K (~$0.15)** for keyframes; nano-banana ($0.04) for quick tests.
- **Write each prompt like a cinematographer's brief:** shot size, lens (24 / 35 / 50 / 85 / 100 mm macro),
  camera height and angle, *motivated* light (window, lamp, screen, sun; never "everywhere"), the hour (Fajr
  blue, golden hour, sodium night), and depth of field ("background soft bokeh").
- Example the client asked for: Fajr, dim blue window light, the father waking in a corner of the room; an
  extreme close-up of coffee being poured, with the room blurred behind.
- Add "natural skin texture, documentary realism, film grain". Remove "epic", "majestic" and "futuristic":
  they push the image toward an AI look.
- **No text in generated images.** Screens and dashboards are made in the edit as motion graphics (see §7).

## 6. Video: physics and motion

- Model: **google/veo-3.1-fast, 4 s, 720p, `generate_audio:false` (~$0.40)** was the best realism for the
  price. Kling 2.5 Turbo Pro is cheaper but softer and more "AI".
- **One simple action per shot.** "He pours coffee" works. "The father pours, the daughter laughs and the
  mother passes bread" breaks: a cake appeared from nowhere in a child's hand. Small hands and objects are the
  weakest point.
- **Avoid fiddly hand work** on desks and keyboards; it looks wrong. Use a point at a screen, a nod or a walk.
- **Always send a negative prompt:**
  `objects appearing, objects disappearing, extra people appearing, morphing faces, distorted hands, extra fingers,
  text, subtitles, logos, watermark, flicker, fast motion, cartoon, buildings appearing, arches, minarets`.
- **Make crowds move.** A static blurred crowd reads as a photo. Ask for people walking through the frame.
- Describe a slow, deliberate camera move in every shot (push-in, lateral dolly, rack focus).
- Retry on E004 "service unavailable"; it is temporary. Keep each prediction ID: a killed local job can
  still be downloaded by its ID.

## 7. Edit (Remotion)

- **Shots of 3–4 s** with crossfades of 0.2–0.5 s give rhythm. Use a bloom transition only at an act change.
- **Grade neutral.** The warm wash was removed. Use `contrast(1.03)` and let each shot's light carry the mood.
- **Dashboards are motion graphics**, not AI images: an SVG map with dots moving along Bézier paths (not SVG
  `animateMotion`, which is unreliable when rendering), and one gate turning amber.
- **The logo reveal:** a right-to-left light sweep (`clip-path` plus a glowing edge), a short settle, then the
  tagline. Recolour the official file if the brand uses a different colour; never generate a logo.
- **Watermark** (e.g. METRAS) is a component above everything, on every frame of every cut.
- **Captions:** one line only. Check that they fit in 9:16 as well as 16:9, and make them smaller if they wrap.
- **Vertical cut:** set `focusX` per shot so the person stays in the 9:16 crop.

## 8. Voice

- **Audition voices before the full read.** Send 2–3 samples of the same line and let the client pick by name.
  Generic voices were called "robotic" and "rubbish". The client chose:
  - English: **Grant**, deep British (`cnq6HZP9Mrjsf97pVK6b`). Use eleven_multilingual_v2 with stability 0.5,
    similarity 0.8, style 0.25 and speed 0.9.
  - Saudi dialect: **Majed Saudi** (`oJCdZCYaJobw2GlrIQm5`). Use eleven_v3 with `language_code:"ar"`.
- **Record the whole script in one take**, then cut it into lines. That gives a consistent tone, unlike
  separate line-by-line calls. In English, separate lines with `<break time="1.6s"/>`; in v3 use "... ...".
- **Cut using speech-to-text word timestamps** (scribe_v1, `timestamps_granularity=word`). Count the words in
  each script line and slice. Silence detection fails when a line has a pause inside it.
- **Check the brand name and dialect by transcript.** In English, the client preferred not to say the brand
  at all: the logo says it. In Arabic, «تكوين» is spoken as the logo appears.
- **Arabic script:** write it in the dialect, fully vowelled, and have a native speaker check it. The first
  dialect script was "extremely poor" (wrong vowels). Flag words the voice changes (Majed read «كذا» as «كدا»).
- Use the `mp3_44100_128` output format; 192 kbps returns 403 on this plan.

## 9. Sound

- **Synchronise each effect to its action** at the frame where it happens (the pour starts when the coffee
  leaves the dallah). The client noticed a coffee sound that was out of sync.
- **No gimmick sounds.** Sensor beeps over the Haram felt "awkward"; use footsteps and a crowd murmur instead.
- The score ducks under the voice (0.62). Music needs an explicit `dur`. Loudness: −16 LUFS, −1.5 dBTP.

## 10. Bilingual delivery

- Make one picture edit with two `Cut` objects (`MASTER`, `MASTER_AR`) that share clips, effects and music.
  Only these change: the VO, the captions, `tagline` and `lang`.
- For Arabic text: use a real Arabic font (Tajawal, from the `@fontsource/tajawal` npm package, because
  Google Fonts URLs are blocked), `dir="rtl"` and *no letter-spacing*, since it breaks Arabic letter joining.
- Deliver 4 files: EN and AR, each in 16:9 and 9:16, about 54 s, all with the watermark.

## 11. Stock footage and access

- Pexels, Unsplash and Wikimedia all need keys or limit the request rate. Ask for keys at the start if the client
  wants real footage of real places. Unsplash needs `Authorization: Client-ID <key>`, which a bearer-token form
  cannot store. If no key is available, use the architecture-free framing from §3.

## 12. Budget reference (this film)

| Item | Model | Unit price |
|---|---|---|
| Keyframe | nano-banana-pro 2K | $0.15 |
| Test still | nano-banana | $0.04 |
| Shot (4 s) | Veo 3.1 Fast 720p | ~$0.40 |
| Shot (5 s), cheaper | Kling 2.5 Turbo Pro | ~$0.35 |
| VO, music, SFX | ElevenLabs plan | included |
| Edit and render | local Remotion | free |

For a 13-shot film, a typical clean pass is ~$2 of stills plus ~$5.20 of video. Redos are what cost money,
so follow the gates in §1.

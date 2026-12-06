# Prompt patterns

## Shared look (append to every image prompt)
`Photorealistic cinematic film still, shot on ARRI Alexa with a 50mm lens, soft natural light, gentle film
grain, warm intimate premium colour grade, natural skin texture, no text, no logos, no religious symbols.`

## Character sheet
`Character reference sheet on a plain warm grey background. Left half: <PERSON A: age, hair, skin, eyes,
exact clothing with colours and materials>, shown full body front view, three-quarter view and a
head-and-shoulders close-up with <expression>. Right half: <PERSON B …>. Even soft studio light. <LOOK>`
Keep the clothing words identical everywhere afterwards (they are the consistency anchor).

## Environment plate
`Environment plate, no people: <the set: furniture, light sources, weather outside, props that later matter>.
Calm, timeless, no cultural markers. <LOOK>`

## Keyframe (image-to-image with refs)
`Keep <PERSON> exactly as in the character reference sheet: same face, hair and clothes (<clothing words>).
[Only <PERSON> appears; she is alone, no adults in frame.] Same <set> as the room reference: <3–5 set items>.
<Shot size + angle>: <who does what, where>. <Light: key + practical>. <Emotion>. <LOOK>`

## Motion (image-to-video)
Describe what moves, not what is there: `<camera move: slow push-in / slow arc / crane up / locked-off with a
very slow push>. <one or two natural actions>; <a micro-expression>. <ambient motion: rain runs down the glass>.`
Append: `Photorealistic cinematic footage, natural believable human motion and subtle facial expressions,
shallow depth of field, gentle film grain, warm premium colour grade, smooth slow camera. No text, no
subtitles, no logos.`
Negative: `text, subtitles, watermark, logo, distorted hands, extra fingers, morphing faces, flicker,
cartoon, fast motion, talking`

## Transition (first + last frame)
`The camera slowly dives down into <object>; <it> deepens, gains real depth, light and texture, and seamlessly
becomes <the other world>. Magical, continuous, dreamlike move.`
Return: `<the dream world> slowly softens and folds into <the real-world artefact: crayon lines on paper> as
the camera eases down, arriving back in <the real set> where <action>. Seamless, gentle, continuous.`

## Score (ElevenLabs music composition plan)
Global: genre + mood + instruments + bpm + key + "instrumental", negatives "vocals, singing, sad, dark".
One section per beat, durations summing to the film length, e.g. for promotional energy:
Spark 7 s "piano ostinato alone, ticking pulse" · Build 8 s "kick enters, plucks, claps" · Lift 6 s "big drums,
full strings, riser into a hit" · Peak 6 s "anthem, glockenspiel hook" · Create 9 s "groove, lighter, builds" ·
Reveal 9 s "final big hit at the start, triumphant chord, clean ending".

## Sound effects
One sentence each, with perspective and texture: `steady gentle rain on a window pane heard from inside a
quiet cosy room, soft patter, no thunder` · `a single thick hardcover page slowly turned, close and intimate`
· `soft magical airy whoosh with rising sparkling shimmer` · `delicate single magical sparkle chime, soft reverb tail`.

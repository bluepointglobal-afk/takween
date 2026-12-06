"""THE ONLY FILE TO EDIT PER COMPANY: who is in the film, what each shot shows, what is said and heard.
   Example values are the NoorStudio film ("Where Wonder Begins"); replace them."""

LOOK = ("Photorealistic cinematic film still, shot on ARRI Alexa with a 50mm lens, soft natural light, gentle film grain, "
        "warm intimate premium colour grade, natural skin texture, no text, no logos, no religious symbols.")

# Characters: exact, repeatable wording. These words are the consistency anchor in every later prompt.
CHARACTERS = {
    "girl": ("a 6-year-old girl with shoulder-length soft curly chestnut-brown hair, warm light-olive skin, big curious brown eyes, "
             "wearing a mustard-yellow chunky knit cardigan over a cream cotton shirt and navy corduroy trousers"),
    "mother": ("her mother, about 34, warm light-olive skin, dark brown hair loosely tied in a low bun with a few loose strands, kind eyes, "
               "wearing an oatmeal-coloured soft knit sweater and dark trousers"),
}

# References (generated first, text-to-image). name -> prompt
REFS = {
    "characters": (f"Character reference sheet on a plain warm grey background. Left half: {CHARACTERS['girl']}, shown full body front "
                   f"view, three-quarter view and a head-and-shoulders close-up with a gentle curious smile. Right half: {CHARACTERS['mother']}, "
                   f"shown full body front view and a head-and-shoulders close-up with a warm smile. Even soft studio light. {LOOK}"),
    "room": ("Environment plate, no people: a cosy family reading nook on a rainy afternoon. A deep cushioned window seat in a large old "
             "wooden-framed window, raindrops streaming down the glass, soft grey-blue daylight, a warm brass reading lamp, cream knit "
             f"blanket, a low wooden table with paper and a tin of crayons, bookshelves, plants. Calm, timeless, no cultural markers. {LOOK}"),
    "object": ("A large, beautiful hardcover children's storybook lying open on a cream knit blanket; the spread is a hand-painted watercolour "
               f"of an enchanted forest, a calm ocean under stars and a gentle whale flying in the sky. No text on the pages. {LOOK}"),
}

KEEP = "Keep everyone exactly as in the character reference sheet: same faces, hair and clothes. "
ALONE = "Only the girl appears; she is alone, no adults in frame. "   # say it, or the sheet's adults appear too
SET = "Same reading nook as the room reference: window seat, wooden window, rain on glass, brass lamp, bookshelves. "

# Keyframes: name -> (reference names, prompt). One per shot = the shot's first (or last) frame.
KEYFRAMES = {
    "k1": (["characters", "room"], KEEP + ALONE + SET + "Medium close-up, 3/4 profile: the girl kneels on the window seat, tracing a "
           "little star on the misted, rain-streaked glass with one fingertip. Wonder in her eyes. " + LOOK),
    "k2": (["characters", "room", "object"], KEEP + SET + "Medium two-shot: the mother sits beside the girl, the storybook open across "
           "both their laps; the girl leans in, delighted; the mother looks at her with a soft smile. " + LOOK),
    "k3a": (["object", "characters"], "Extreme close-up into the open storybook: the watercolour forest fills the frame, the girl's "
            "fingertip (mustard knit cuff) at the page edge. " + LOOK),
    "k3b": (["characters", "object"], KEEP + ALONE + "The storybook forest, now real: towering ancient trees, mossy path, shafts of gold "
            "light, glowing fireflies; the girl small on the path, seen from behind, looking up in awe. " + LOOK),
    # … k4 (peak wonder), k5a (creating), k5b (witness), k6 (closing image with negative space in the upper third)
}

# Shots: name -> (first keyframe, last keyframe or None, motion prompt). Transitions between worlds use first+last.
SHOTS = {
    "s1": ("k1", None, "Slow gentle push-in. The girl slowly traces a star on the misted glass; raindrops run down; a small curious smile appears."),
    "s2": ("k2", None, "Slow arc. The mother turns a page; the girl gasps softly with delight and points; the mother laughs quietly."),
    "s3": ("k3a", "k3b", "The camera slowly dives into the watercolour page; the painted forest gains real depth, light and texture and "
           "seamlessly becomes a real enchanted forest where the girl stands. Magical, continuous, dreamlike move."),
}

# Voiceover: one line per beat, brand name and tagline last. Spell the brand phonetically if TTS mispronounces it.
VO = ["The world begins with a question.", "And sometimes, the answer begins with a story.", "A story can take us anywhere.",
      "Beyond what we see.", "Beyond what we know.", "And into everything we could become.",
      "Nuur Studio.",            # NoorStudio: "Noor" was read as "Nor"; verify with speech-to-text
      "Where wonder begins."]
VOICE = {"id": "JBFqnCBsd6RMkjVDRZzb", "model": "eleven_multilingual_v2",   # George: warm, unhurried narrator
         "settings": {"stability": 0.55, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": 0.9}}

# Score: one section per beat; durations sum to the film length (ms).
MUSIC = {
    "positive_global_styles": ["uplifting cinematic pop", "inspiring brand anthem", "energetic", "optimistic", "piano ostinato",
                               "bright plucks", "glockenspiel", "big warm strings", "punchy modern drums", "claps", "120 bpm", "instrumental"],
    "negative_global_styles": ["vocals", "singing", "sad", "dark", "aggressive", "distortion", "lo-fi"],
    "sections": [("Spark", 7000, ["piano ostinato alone", "ticking pulse", "anticipation"]),
                 ("Build", 8000, ["kick on every beat enters", "plucks and claps", "rising"]),
                 ("Lift off", 6000, ["big drums", "full strings", "riser into a powerful hit"]),
                 ("Peak", 6000, ["full energy anthem", "glockenspiel hook", "euphoric"]),
                 ("Create", 9000, ["groove continues, lighter", "builds again at the end"]),
                 ("Reveal", 9000, ["final big hit at the start", "triumphant warm chord", "clean ending, short tail"])],
}

# Sound effects: name -> (seconds ≤ 22, prompt)
SFX = {
    "ambience-1": (22, "steady gentle rain on a window pane heard from inside a quiet cosy room, soft patter, no thunder"),
    "action-1": (2.5, "a fingertip slowly squeaking and sliding on misted wet window glass, close up, soft"),
    "whoosh-in": (3.0, "soft magical airy whoosh with rising sparkling shimmer, like being pulled gently into a dream"),
    "ambience-2": (8, "enchanted forest ambience, soft wind through tall trees, gentle birdsong, tiny magical twinkles"),
    "logo-sparkle": (2.5, "delicate single magical sparkle chime, elegant, soft, gentle reverb tail"),
}

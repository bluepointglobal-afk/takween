"""Takween — "The Invisible Layer" (40 s). See ../SCRIPT.md for the approved beat table.
   Budget cap: $3 on Replicate (1 ref + 6 keyframes on nano-banana-pro, 6 × 5 s on seedance-1-lite 720p)."""

SAUDI = ("Saudi people in traditional dress: men in white thobes with white or red-and-white checked shemaghs, "
         "women in elegant black abayas with black hijabs")

LOOK = ("Photorealistic cinematic film still, shot on ARRI Alexa with anamorphic lens, shallow depth of field, gentle film grain, "
        "premium colour grade of deep warm blacks and rich gold highlights with cool blue-teal accents, natural skin texture, "
        "no text, no readable writing, no logos, no watermarks, no religious symbols.")

CHARACTERS = {
    "engineer": ("a Saudi operations engineer in his early 30s, short neat black beard, short dark hair, warm brown skin, calm focused eyes, "
                 "wearing a charcoal-grey technical jacket over a crisp white collared shirt, a slim black lanyard with a small gold ID card"),
}

REFS = {
    "characters": (f"Character reference sheet on a plain dark warm grey background: {CHARACTERS['engineer']}, shown full body front view, "
                   f"three-quarter view and a head-and-shoulders close-up with a calm, confident half-smile. Even soft studio light. {LOOK}"),
}

KEEP = f"Keep the man exactly as in the character reference sheet: same face, beard, hair and clothes ({CHARACTERS['engineer']}). "

KEYFRAMES = {
    "k1": ([], "High aerial view at blue-hour dawn over a vast modern stone plaza in a Saudi city, framed by elegant sandstone colonnades and "
               "palm trees; thousands of tiny " + SAUDI + " flow across it like a river, warm golden lamp light "
               "glowing along the walkways, first light on the horizon. Epic, calm, majestic. " + LOOK),
    "k2": ([], "Extreme macro close-up: a small sleek matte-black sensor device mounted on a warm sandstone pillar, one tiny glowing gold LED; "
               "behind it, completely out of focus, a dense crowd of " + SAUDI + " walking across a Saudi plaza in soft golden dawn light, bokeh. " + LOOK),
    "k3": (["characters"], KEEP + "Only this man appears. Medium close-up, three-quarter profile: he sits in a dark modern command centre, his "
               "face lit warm gold by a large curved video wall of abstract glowing crowd-flow heat maps and flowing particle lines (no "
               "readable text or numbers). He leans slightly forward, calm and focused. Dark room, gold and teal glow. " + LOOK),
    "k4": (["characters"], KEEP + "Only this man appears. Wide symmetrical shot down a long hyperscale data-centre cold aisle: endless black "
               "server racks with tiny blue LEDs on both sides, a thin warm gold light strip along the ceiling, polished floor reflections; "
               "the man walks away from camera down the centre of the aisle. " + LOOK),
    "k5": ([], "Low-angle tracking shot in a luxurious modern Riyadh hotel lobby with warm marble, brass details and soft gold light: a sleek "
               "white autonomous service robot with a small tray gliding across the floor; in the soft background a Saudi couple, the man in a white thobe and red-and-white "
               "shemagh and the woman in an elegant black abaya with a black hijab, smile as it passes. Premium hospitality, calm, futuristic. " + LOOK),
    "k6": (["characters"], KEEP + "Only this man appears. Dusk, wide shot: he stands on a high modern rooftop terrace with a glass railing, "
               "seen in three-quarter profile, looking out over the Riyadh skyline with illuminated modern skyscrapers and city lights "
               "glowing gold below, deep blue sky with the last orange glow on the horizon. A small proud smile. " + LOOK),
}

SHOTS = {
    # kept: s1 (plaza, Kling, done). s2 (western crowd), s3/s4 (other engineer) rejected → assets/footage/rejected/
    "s1": ("k1", None, "Slow descending drone push forward over the plaza; the crowd keeps flowing steadily; dawn light slowly brightens."),
    "b1": ("f1", None, "Gentle slow push-in. The father pours Arabic coffee and smiles; the daughter laughs; the mother passes bread to the son; morning sunlight drifts."),
    "c1": ("k3", None, "Handheld documentary feel, slight slow push-in. He points at the monitor, then turns and smiles to a colleague off-screen; maps update on the video wall."),
    "d1": ("k4", None, "Slow steady dolly alongside him as he checks the rack, glances at his laptop and nods with quiet satisfaction; small status lights blink."),
    "m1": ("f2", None, "Smooth tracking shot: the train doors slide open and the family walks calmly on board, the son holding his father's hand; passengers move smoothly around them."),
    "e1": ("f3", None, "Slow following crane shot from behind: the children run ahead laughing, the parents walk hand in hand; fountains dance; city lights shimmer on the skyline."),
}

# Voiceover: one line per beat, brand name and tagline last.
VO = ["Every morning, a family begins its day.",
      "A city of millions, moving as one.",
      "Every step, counted.",
      "Every flow, understood — before it becomes a risk.",
      "Powered by infrastructure that never sleeps.",
      "So every journey home is a simple one.",
      "Built in the Kingdom, for the families who make it thrive.",
      "Tackween.",   # respelled: "Takween" was heard as "Takwin", "Tak-ween" as "Tuck Wayne"; "Tackween" → "Takween"
      "Infrastructure intelligence."]
VOICE = {"id": "JBFqnCBsd6RMkjVDRZzb", "model": "eleven_multilingual_v2",
         "settings": {"stability": 0.55, "similarity_boost": 0.8, "style": 0.25, "use_speaker_boost": True, "speed": 0.9}}

MUSIC = {
    "positive_global_styles": ["modern cinematic", "epic yet restrained", "confident", "inspiring", "deep synth pulse", "warm strings",
                               "big cinematic drums", "subtle Middle Eastern oud texture", "100 bpm", "instrumental"],
    "negative_global_styles": ["vocals", "singing", "sad", "cheesy", "lo-fi", "distortion"],
    "sections": [("Dawn", 6000, ["deep synth pulse alone", "airy pad", "anticipation"]),
                 ("Sense", 5000, ["ticking pulse", "light plucks", "rising"]),
                 ("Command", 6000, ["strings enter", "kick drum enters", "building"]),
                 ("Power", 6000, ["full drums", "driving rhythm", "momentum"]),
                 ("Serve", 6000, ["groove continues", "oud motif", "elegant"]),
                 ("Proof", 6000, ["full peak", "soaring strings", "riser into a powerful hit"]),
                 ("Reveal", 5000, ["one deep cinematic hit at the start", "warm resolving chord", "clean ending"])],
}

SFX = {
    "ambience-crowd": (8, "distant large crowd murmur in a vast open plaza at dawn, soft wind, calm"),
    "sensor-tick": (2, "a single soft high-tech electronic blip with a tiny shimmer, clean and precise"),
    "room-hum": (8, "low hum of a dark high-tech control room, faint electronic beeps, calm"),
    "servers": (8, "steady hum of server racks in a data centre with cooling fans, footsteps on a hard floor"),
    "home-morning": (6, "a warm family breakfast at home in the morning: cups clinking softly, coffee being poured, children giggling, distant birds"),
    "metro": (6, "a modern metro station: a smooth electric train arriving, soft door chime and doors sliding open, gentle footsteps and murmur"),
    "boulevard": (8, "a lively evening city boulevard: fountains splashing, children laughing, families chatting, warm and joyful, soft distant traffic"),
    "logo-hit": (3, "one deep cinematic impact boom followed by a delicate golden shimmer, long elegant reverb tail"),
}

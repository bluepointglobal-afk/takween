"""VO, score and SFX on ElevenLabs (the user's plan). Cached per file. VO lines are checked with speech-to-text."""
import json, re, subprocess, urllib.request
from pathlib import Path

A = Path("assets/audio")
H = {"xi-api-key": "proxy-injected"}   # the network proxy injects the real key

def eleven(path, endpoint, body):
    path = Path(path); path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists(): return path
    req = urllib.request.Request(f"https://api.elevenlabs.io{endpoint}", data=json.dumps(body).encode(),
                                 headers={**H, "Content-Type": "application/json", "Accept": "audio/mpeg"})
    with urllib.request.urlopen(req, timeout=300) as r: path.write_bytes(r.read())
    print("generated", path); return path

def heard(mp3):
    out = subprocess.run(["curl", "-s", "-H", f"xi-api-key: {H['xi-api-key']}", "-F", "model_id=scribe_v1", "-F", f"file=@{mp3}",
                          "https://api.elevenlabs.io/v1/speech-to-text"], capture_output=True, text=True).stdout
    return json.loads(out).get("text", "")

def make_sound(brief, approve=False):
    jobs = [f"VO: {len(brief.VO)} lines", "score: 1 music generation", f"SFX: {len(brief.SFX)} effects"]
    print("ElevenLabs (on the user's plan):", "; ".join(jobs))
    if not approve: return print("Nothing spent. Re-run with --yes once the user approves.")
    v = brief.VOICE
    for i, line in enumerate(brief.VO):   # sequential: plans allow only a few concurrent requests
        eleven(A / "vo" / f"{i + 1:02d}.mp3", f"/v1/text-to-speech/{v['id']}?output_format=mp3_44100_128",
               {"text": line, "model_id": v["model"], "voice_settings": v["settings"],
                "previous_text": " ".join(brief.VO[:i]) or None, "next_text": " ".join(brief.VO[i + 1:]) or None})
    M = brief.MUSIC
    plan = {"positive_global_styles": M["positive_global_styles"], "negative_global_styles": M["negative_global_styles"],
            "sections": [{"section_name": n, "positive_local_styles": s, "negative_local_styles": [], "duration_ms": ms, "lines": []}
                         for n, ms, s in M["sections"]]}
    eleven(A / "music.mp3", "/v1/music?output_format=mp3_44100_128", {"composition_plan": plan, "model_id": "music_v1"})
    for n, (secs, p) in brief.SFX.items():
        eleven(A / "sfx" / f"{n}.mp3", "/v1/sound-generation?output_format=mp3_44100_128",
               {"text": p, "duration_seconds": min(secs, 22), "prompt_influence": 0.5})
    print("\nVO check (speech-to-text) and lengths for src/timeline.ts VO_LEN:")
    norm = lambda s: re.sub(r"[^a-z ]", "", s.lower()).split()
    for i, line in enumerate(brief.VO):
        f = A / "vo" / f"{i + 1:02d}.mp3"
        dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)], capture_output=True, text=True).stdout.strip()
        h = heard(f)
        flag = "" if norm(h) == norm(line) else "   <-- CHECK (respell phonetically if a name is wrong)"
        print(f"  {i + 1:02d} {float(dur):.2f}s  said: {h!r}{flag}")

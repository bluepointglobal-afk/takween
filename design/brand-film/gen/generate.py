"""Generate the film's assets from gen/brief.py, ALWAYS quoting the cost first.

  python3 gen/generate.py refs                  # prints the plan + estimated cost, spends nothing
  python3 gen/generate.py refs --yes            # runs it (after the user said yes to the quote)
  python3 gen/generate.py keyframes --yes       # contact sheet -> out/contact-keyframes.jpg
  python3 gen/generate.py shots --tier draft --yes [s1 s3]   # draft = cheap 720p short shots (default)
  python3 gen/generate.py shots --tier final --yes s3        # final = top quality, only approved shots
  python3 gen/generate.py sound --yes           # VO + score + SFX on ElevenLabs (user's plan)

Every output is cached (re-running skips existing files) and gets a .json beside it (model, prediction id, prompt).
Keys come from the environment's proxy (api.replicate.com, api.elevenlabs.io); allow replicate.delivery for downloads."""
import argparse, json, os, subprocess, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
os.chdir(ROOT); sys.path.insert(0, str(ROOT / "gen"))
import brief
from replicate import run, data_uri

# Verify prices on the model pages before quoting; these are Dec 2026 figures (see reference/costs.md).
TIERS = {
    # Takween $3 cap (approved): nano-banana stills + Kling 2.5 Turbo Pro image-to-video (≈ $0.07/s, approx.)
    "draft": {"image": ("google/nano-banana", 0.04, {"aspect_ratio": "16:9", "output_format": "png"}),
              "video": ("kwaivgi/kling-v2.5-turbo-pro", 0.07, {"duration": 5})},
    "final": {"image": ("google/nano-banana-pro", 0.15, {"resolution": "2K", "aspect_ratio": "16:9", "output_format": "png"}),
              "video": ("google/veo-3.1", 0.20, {"resolution": "1080p", "duration": 8})},
}
NEG = "text, subtitles, watermark, logo, distorted hands, extra fingers, morphing faces, flicker, cartoon, fast motion, talking"
MOTION = (" Photorealistic cinematic footage, natural believable human motion and subtle facial expressions, shallow depth of field, "
          "gentle film grain, warm premium colour grade, smooth slow camera. No text, no subtitles, no logos.")

def todo(items, path):  # skip what already exists: cached outputs cost nothing
    return [k for k in items if not Path(path(k)).exists()]

def quote(lines, total):
    for l in lines: print("  ", l)
    print(f"\nEstimated total: ${total:.2f}")

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("step", choices=["refs", "keyframes", "shots", "sound"])
    ap.add_argument("names", nargs="*")
    ap.add_argument("--tier", choices=list(TIERS), default="draft")
    ap.add_argument("--yes", action="store_true", help="the user approved the quoted cost")
    a = ap.parse_args()
    T = TIERS[a.tier]
    pick = lambda d: [k for k in d if not a.names or k in a.names]

    if a.step == "refs":
        model, price, extra = T["image"]
        names = todo(pick(brief.REFS), lambda k: f"assets/refs/{k}.png")
        quote([f"{k}: {model}" for k in names], price * len(names))
        if not a.yes: return print("\nNothing spent. Re-run with --yes once the user approves.")
        for k in names: run(model, {"prompt": brief.REFS[k], **extra}, f"assets/refs/{k}.png")

    elif a.step == "keyframes":
        model, price, extra = T["image"]
        names = todo(pick(brief.KEYFRAMES), lambda k: f"assets/keyframes/{k}.png")
        quote([f"{k}: {model} with refs {brief.KEYFRAMES[k][0]}" for k in names], price * len(names))
        if not a.yes: return print("\nNothing spent. Re-run with --yes once the user approves.")
        def go(k):
            refs, prompt = brief.KEYFRAMES[k]
            return run(model, {"prompt": prompt, "image_input": [data_uri(f"assets/refs/{r}.png") for r in refs], **extra}, f"assets/keyframes/{k}.png")
        with ThreadPoolExecutor(2) as ex: list(ex.map(go, names))
        frames = sorted(Path("assets/keyframes").glob("*.png"))
        if frames:
            Path("out").mkdir(exist_ok=True)
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", *sum([["-i", str(f)] for f in frames], []), "-filter_complex",
                            "".join(f"[{i}]scale=640:-1[v{i}];" for i in range(len(frames))) + "".join(f"[v{i}]" for i in range(len(frames)))
                            + f"xstack=inputs={len(frames)}:layout=" + "|".join(f"{(i%3)*640}_{(i//3)*360}" for i in range(len(frames)))
                            if len(frames) > 1 else "[0]scale=640:-1", "out/contact-keyframes.jpg"])
            print("contact sheet → out/contact-keyframes.jpg (show it to the user before any video)")

    elif a.step == "shots":
        model, price, extra = T["video"]
        names = todo(pick(brief.SHOTS), lambda k: f"assets/footage/{k}.mp4")
        quote([f"{k}: {model} {extra.get('resolution','')} {extra['duration']}s" + (" (first+last frame)" if brief.SHOTS[k][1] else "") for k in names],
              price * extra["duration"] * len(names))
        if not a.yes: return print("\nNothing spent. Re-run with --yes once the user approves.")
        def go(k):
            first, last, prompt = brief.SHOTS[k]
            img = data_uri(f"assets/keyframes/{first}.png")
            if "kling" in model:
                inp = {"prompt": prompt + MOTION, "start_image": img, "aspect_ratio": "16:9", "negative_prompt": NEG, **extra}
                if last: inp["end_image"] = data_uri(f"assets/keyframes/{last}.png")
            else:
                inp = {"prompt": prompt + MOTION, "image": img, "aspect_ratio": "16:9", "generate_audio": False, "negative_prompt": NEG, **extra}
                if last: inp["last_frame"] = data_uri(f"assets/keyframes/{last}.png")
            try: return run(model, inp, f"assets/footage/{k}.mp4", poll=10)
            except Exception as e: print("FAILED", k, e)
        with ThreadPoolExecutor(2) as ex: list(ex.map(go, names))  # ≤2 at once: new accounts hit 429 otherwise

    elif a.step == "sound":
        from sound import make_sound
        make_sound(brief, approve=a.yes)

if __name__ == "__main__":
    main()

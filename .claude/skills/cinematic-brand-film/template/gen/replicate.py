"""Tiny Replicate client used by the brand-film pipeline (token injected by the network proxy).
   run(model, input, out_path) -> creates a prediction, waits, downloads the first output. Cached: skips if out_path exists."""
import base64, json, mimetypes, os, sys, time, urllib.request

API = "https://api.replicate.com/v1"
HDR = {"Authorization": "Bearer proxy-injected", "Content-Type": "application/json", "User-Agent": "brand-film/1.0"}

def _req(url, data=None, method=None, tries=8):
    body = json.dumps(data).encode() if data is not None else None
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=body, headers=HDR, method=method), timeout=180) as f:
                return json.load(f)
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1: raise
            wait = int(e.headers.get("Retry-After") or 0) or 10 * (i + 1)
            print(f"  429, retry in {wait}s", flush=True); time.sleep(wait)

def data_uri(path):
    mime = mimetypes.guess_type(path)[0] or "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(open(path, "rb").read()).decode()

def run(model, inp, out_path, poll=5):
    if os.path.exists(out_path):
        print("cached", out_path); return out_path
    p = _req(f"{API}/models/{model}/predictions", {"input": inp})
    print(model, p["id"], flush=True)
    while p["status"] not in ("succeeded", "failed", "canceled"):
        time.sleep(poll)
        p = _req(p["urls"]["get"])
    if p["status"] != "succeeded":
        raise RuntimeError(f"{model} {p['status']}: {p.get('error')}")
    url = p["output"][0] if isinstance(p["output"], list) else p["output"]
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "brand-film/1.0"}), timeout=300) as f, open(out_path, "wb") as o:
        o.write(f.read())
    json.dump({"model": model, "id": p["id"], "input": {k: (v if not str(v).startswith("data:") else "<file>") for k, v in inp.items()} | ({"image_input": "<files>"} if "image_input" in inp else {}), "metrics": p.get("metrics")},
              open(out_path + ".json", "w"), indent=1, default=str)
    print("saved", out_path, p.get("metrics"), flush=True)
    return out_path

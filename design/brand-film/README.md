# Brand film template

```bash
cp -r .claude/skills/cinematic-brand-film/template design/brand-film && cd design/brand-film
npm install
# official logo (light version) → public/brand/logo-white.png ; brand tagline font → public/fonts/tagline-font.woff2
# edit gen/brief.py (people, set, keyframes, shots, VO, score, SFX) and src/timeline.ts (BRAND + the cut)
python3 gen/generate.py refs              # quote → user says yes → add --yes
python3 gen/generate.py keyframes --yes   # → out/contact-keyframes.jpg, review
python3 gen/generate.py shots --yes       # draft tier by default
python3 gen/generate.py sound --yes       # prints VO lengths + speech-to-text check
node render.mjs --draft Master            # review, then: node render.mjs
```
Network: credentials for api.replicate.com and api.elevenlabs.io via the environment; allow replicate.delivery.
Rename the shot files in `timeline.ts` (`F("s1")`) to match `brief.SHOTS`, and paste the VO lengths into `VO_LEN`.

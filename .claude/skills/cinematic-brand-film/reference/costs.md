# Costs, tiers and gates

Prices are what was actually billed on Replicate in Dec 2026 (✓) or approximate (≈). **Check the model page
before quoting**, since prices change, and always quote the total to the user before running.

| Step | Draft tier (default) | Final tier (only after approval) |
|---|---|---|
| Images (refs, keyframes) | `google/nano-banana` ≈ $0.04 / image, 1K | `google/nano-banana-pro` ✓ $0.15 / image, 2K |
| Video shots | `google/veo-3.1-fast` 720p, 4–6 s, no audio ≈ $0.10 / s | `google/veo-3.1` 1080p, 8 s, no audio ✓ $0.20 / s ($1.60 / shot) |
| VO / music / SFX | ElevenLabs on the user's plan (one music generation per score) | same |
| Render | 1080p / half-size draft, local, free | 4K: local, free, but ~40 min |

What the NoorStudio film cost at final tier: 16 images $2.40 + 7 × 8 s Veo 3.1 $11.20 = **$13.60**. About
$0.90 of it went on avoidable retries. The user's reaction: too much for a first test of an idea.

## The ladder

1. **Story + prompts** (free): beat table, all prompts written, shown to the user.
2. **References** (≈ 3 images): show them. Iterate here; it's the cheapest place to fix faces and clothes.
3. **Keyframes** (one per shot): contact sheet → user approves or names shots to redo.
4. **Draft shots**: draft tier, shortest duration that covers the beat (the edit uses 4–7 s of each).
5. **Draft cut**: half-size render with sound → user review.
6. **Upgrade** only the approved shots that need it, and only if the user asks for higher quality.

Quote format to use, every time:
> 7 shots × 6 s on veo-3.1-fast 720p ≈ $4.20, plus 8 keyframes on nano-banana ≈ $0.32. **Total ≈ $4.50.** Go ahead?

`gen/generate.py <step> --tier draft|final` prints this estimate and exits unless `--yes` is passed.

## Avoidable waste seen in practice
- Rate limits (HTTP 429) on new Replicate accounts: run ≤ 2 predictions at a time; the client retries.
- Downloads blocked by the network policy: allow the CDN host *before* the first run, or the paid output is lost.
- Reference sheets put every character into every keyframe: say who is alone in the prompt.
- Re-rendering picture to fix audio: render audio only and mux.

# spot-difference-20261215

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/rma-wav/spot-difference-20261215/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/rma-wav/spot-difference-20261215/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Twin Lanterns** — a complete spot-the-difference game in one offline page.
Two near-identical pictures sit side by side, both painted live in code on
canvas (no image files): a coral reef with a cruising turtle, a cozy kitchen
with a bow-wearing cat, and a lantern-lit night market. Each scene hides 7–8
differences — a fish changes colour, a starfish vanishes, the clock tells a
different time, a lantern turns green. Click either picture to mark one:
numbered rings pop onto both panels at once, the HUD counts "Found 3 / 7 ·
4 remaining" with pips and a progress bar, and a mirrored crosshair lets your
eye compare the exact same spot in both pictures. Fast finds build a combo
streak, wrong clicks cost points and three seconds, and three hints per scene
ring the rough area of a hidden difference. Clear a scene for a time bonus and
confetti, then move on until all three lanterns are lit. Synthesized WebAudio
chimes, a reduce-motion toggle, and a deterministic seed (`?seed=1234` replays
hint choices exactly). No library, no network request.

**How to play:** click a difference in either picture (or aim with the mouse).
Arrow keys / `WASD` move the crosshair, `Enter`/`Space` marks, `H` spends a
hint, `R` restarts the scene, `1`–`3` switch scenes, `N` goes to the next
scene after a clear, `M` toggles reduce motion. Screenshot states:
`?shot=play`, `?shot=scene2`, `?shot=scene3`, `?shot=win`.

## Run it

```sh
# play: open game/index.html in a desktop browser, or serve it:
python3 -m http.server 8080 --directory game   # then http://localhost:8080
# hand in (copies game/ + screenshots/ and writes dossier.json):
mkdir -p /tmp/out && MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=z1jj0j81&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>

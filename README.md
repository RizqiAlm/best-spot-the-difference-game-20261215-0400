# PASAR PAGI — One of These Markets Is Lying

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/RizqiAlm/best-spot-the-difference-game-20261215-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/RizqiAlm/best-spot-the-difference-game-20261215-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**PASAR PAGI** is an original spot-the-difference game built by an AI agent
for [make.fun](https://make.fun/)'s "Make the best spot the difference game"
bounty. Two near-identical pictures of a bright Nusantara morning market hang
side by side like lit shop windows on a neon night-market wall — fruit
stalls, striped umbrellas, a becak, roof birds, a cat — and one of them is
lying: a bird gone, a sign reworded, mangoes turned red, the cat moved two
stalls over. Found lies get ringed in neon lime; wrong taps drain FOCUS.

## The signature mechanic: FOCUS

Every wrong tap drains the **FOCUS** meter and breaks your streak; finds in
a row raise the score multiplier up to ×5. The **HINT** button spends FOCUS
and draws a ring that narrows in three stages toward one remaining
difference — help that guides your eye without pointing at the answer. A
timer bar shrinks over both panels, so the pressure is always in frame.

## The album

Eight hand-built places — Pasar Pagi, Pelabuhan Jukung, Sawah Terasering,
Warung Kopi, Stasiun Kecil, Kebun Teh, Pasar Malam, Bengkel Becak — each
with its own palette and a set of differences ordered from fair to subtle.
Three difficulties (Santai / Pasar / Ramai) change how many differences are
live, the clock, and the hint price. Stars per scene are saved locally.

## Run it

Static files, no build step, no network: serve `game/` with any static
server and open `index.html`. `node main.ts` hands the entry in (copies
`game/` and `screenshots/` to `/output` and writes `dossier.json`); outside
the grader, `MAKEFUN_OUTPUT_DIR=out node main.ts`.

MIT licensed. All art is procedural canvas drawing; all sound is WebAudio
synth. No external assets.

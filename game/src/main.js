// PASAR PAGI — Spot the Twins of the Morning Market.
// State machine and input. Screens: title, album, hunt, clear, fail.
// A hunt is two twin panels; clicking a difference on either panel rings
// it on both. Wrong taps drain the FOCUS meter and break the streak;
// the hint ring narrows in three stages and costs FOCUS, never free.

import { SCENES, DIFFICULTIES } from './scenes.js';
import { buildTwins, spotAt } from './differences.js';
import { BUTTONS, PANEL, albumCardRect, drawAlbum, drawClear, drawFail, drawHunt, drawTitle } from './render.js';
import { playClear, playClick, playFind, playHint, playWrong } from './audio-synth.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const state = {
  screen: 'title',
  sceneIndex: 0,
  scene: SCENES[0],
  difficulty: DIFFICULTIES[1],
  leftProps: [],
  rightProps: [],
  spots: [],
  focus: 100,
  streak: 0,
  score: 0,
  timeLeft: 0,
  elapsed: 0,
  clicks: 0,
  hintsUsed: 0,
  hint: null,
  wrongMark: null,
  shakeUntil: 0,
  floaters: [],
  result: { stars: 0, seconds: 0, accuracy: 100 },
  failReason: '',
  progress: loadProgress(),
  titleRightProps: buildTwins(SCENES[0], 10).rightProps,
  frozen: false,
};

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem('pasar-pagi-progress') || '{}');
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem('pasar-pagi-progress', JSON.stringify(state.progress));
  } catch { /* private mode: progress simply does not persist */ }
}

function startHunt(sceneIndex, difficulty = state.difficulty) {
  state.sceneIndex = sceneIndex;
  state.scene = SCENES[sceneIndex];
  state.difficulty = difficulty;
  const twins = buildTwins(state.scene, difficulty.diffs);
  state.leftProps = twins.leftProps;
  state.rightProps = twins.rightProps;
  state.spots = twins.spots;
  state.focus = 100;
  state.streak = 0;
  state.score = 0;
  state.timeLeft = difficulty.seconds;
  state.elapsed = 0;
  state.clicks = 0;
  state.hintsUsed = 0;
  state.hint = null;
  state.wrongMark = null;
  state.floaters = [];
  state.screen = 'hunt';
}

function multiplier() {
  return Math.min(5, 1 + Math.floor(state.streak / 2));
}

function nowSeconds() {
  return state.frozen ? 1000 : performance.now() / 1000;
}

function findSpot(spot, panel) {
  const now = nowSeconds();
  spot.found = true;
  spot.foundAt = now;
  state.streak += 1;
  const gained = 100 * multiplier();
  state.score += gained;
  state.focus = Math.min(100, state.focus + 4);
  const centre = panel === 'left' ? spot.left : spot.right;
  const baseX = panel === 'left' ? PANEL.leftX : PANEL.rightX;
  state.floaters.push({ x: baseX + centre.x, y: PANEL.y + centre.y - 34, label: `+${gained}`, start: now });
  playFind(state.streak);
  if (state.spots.every((s) => s.found)) clearScene();
}

function wrongTap(x, y) {
  const now = nowSeconds();
  state.streak = 0;
  state.focus -= 12;
  state.shakeUntil = now + 0.3;
  state.wrongMark = { x, y, until: now + 0.55 };
  playWrong();
  if (state.focus <= 0) failScene('FOCUS habis!');
}

function useHint() {
  const remaining = state.spots.filter((s) => !s.found);
  if (!remaining.length || state.focus <= state.difficulty.hintCost) return;
  state.focus -= state.difficulty.hintCost;
  state.hintsUsed += 1;
  state.streak = 0;
  const now = nowSeconds();
  state.hint = { spot: remaining[0], start: now, until: now + 2.6 };
  playHint();
}

function clearScene() {
  const accuracy = state.clicks ? Math.round((state.spots.length / state.clicks) * 100) : 100;
  let stars = 1;
  if (accuracy >= 65) stars = 2;
  if (accuracy >= 85 && state.hintsUsed <= 1) stars = 3;
  if (state.difficulty.seconds > 0) state.score += Math.round(state.timeLeft) * 2;
  state.result = { stars, seconds: state.elapsed, accuracy };
  const prev = state.progress[state.scene.id]?.stars || 0;
  state.progress[state.scene.id] = { stars: Math.max(prev, stars) };
  saveProgress();
  state.screen = 'clear';
  playClear();
}

function failScene(reason) {
  state.failReason = reason;
  state.screen = 'fail';
  playWrong();
}

function inside(b, x, y) {
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}

function onTap(x, y) {
  if (state.screen === 'title') {
    if (inside(BUTTONS.play, x, y)) { playClick(); state.screen = 'album'; }
    return;
  }
  if (state.screen === 'album') {
    DIFFICULTIES.forEach((diff, i) => {
      if (inside({ x: 340 + i * 210, y: 692, w: 190, h: 52 }, x, y)) {
        state.difficulty = diff;
        playClick();
      }
    });
    SCENES.forEach((scene, i) => {
      const card = albumCardRect(i);
      const unlocked = i === 0 || state.progress[SCENES[i - 1].id]?.stars > 0;
      if (unlocked && inside(card, x, y)) { playClick(); startHunt(i); }
    });
    return;
  }
  if (state.screen === 'clear' || state.screen === 'fail') {
    if (inside(BUTTONS.replay, x, y)) { playClick(); startHunt(state.sceneIndex); }
    else if (inside(BUTTONS.toAlbum, x, y)) { playClick(); state.screen = 'album'; }
    else if (state.screen === 'clear' && inside(BUTTONS.next, x, y)
      && state.sceneIndex < SCENES.length - 1) {
      playClick();
      startHunt(state.sceneIndex + 1);
    }
    return;
  }
  // hunt
  if (inside(BUTTONS.hint, x, y)) { useHint(); return; }
  if (inside(BUTTONS.album, x, y)) { playClick(); state.screen = 'album'; return; }
  for (const [panel, baseX] of [['left', PANEL.leftX], ['right', PANEL.rightX]]) {
    if (x >= baseX && x <= baseX + PANEL.size && y >= PANEL.y && y <= PANEL.y + PANEL.size) {
      state.clicks += 1;
      const spot = spotAt(state.spots, panel, x - baseX, y - PANEL.y);
      if (spot) findSpot(spot, panel);
      else wrongTap(x, y);
      return;
    }
  }
}

canvas.addEventListener('pointerdown', (event) => {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * (canvas.width / rect.width);
  const y = (event.clientY - rect.top) * (canvas.height / rect.height);
  onTap(x, y);
});

window.addEventListener('keydown', (event) => {
  if (state.screen === 'hunt' && (event.key === 'h' || event.key === 'H')) useHint();
  if (event.key === 'Escape' && state.screen === 'hunt') state.screen = 'album';
  if (event.key === 'Enter' && state.screen === 'title') state.screen = 'album';
});

// Screenshot staging: ?shot=cover|hint|album|clear freezes a composed hunt
// moment so the dossier shows the game exactly as it plays.
function stageShot(name) {
  state.frozen = true;
  const now = 1000;
  if (name === 'cover') {
    startHunt(0, DIFFICULTIES[1]);
    state.spots.slice(0, 6).forEach((spot, i) => {
      spot.found = true;
      spot.foundAt = now - 10 + i;
    });
    const last = state.spots[5];
    last.foundAt = now - 0.12;
    state.streak = 4;
    state.focus = 78;
    state.score = 1750;
    state.timeLeft = 151;
    state.floaters = [{
      x: PANEL.rightX + last.right.x, y: PANEL.y + last.right.y - 40, label: '+300', start: now - 0.25,
    }];
  } else if (name === 'hint') {
    startHunt(1, DIFFICULTIES[1]);
    state.spots.slice(0, 3).forEach((spot) => { spot.found = true; spot.foundAt = now - 10; });
    state.hint = { spot: state.spots[3], start: now - 1.7, until: now + 10 };
    state.streak = 2;
    state.focus = 64;
    state.score = 900;
    state.timeLeft = 132;
  } else if (name === 'album') {
    state.screen = 'album';
    state.progress = {
      market: { stars: 3 }, harbor: { stars: 3 }, terrace: { stars: 2 },
      warung: { stars: 2 }, station: { stars: 1 },
    };
  } else if (name === 'clear') {
    startHunt(0, DIFFICULTIES[1]);
    state.spots.forEach((spot) => { spot.found = true; spot.foundAt = now - 10; });
    state.score = 2400;
    state.result = { stars: 3, seconds: 96, accuracy: 92 };
    state.screen = 'clear';
  }
}

const shot = new URLSearchParams(location.search).get('shot');
if (shot) stageShot(shot);

let lastTick = performance.now();
function frame() {
  const tick = performance.now();
  const dt = Math.min(0.1, (tick - lastTick) / 1000);
  lastTick = tick;
  if (!state.frozen && state.screen === 'hunt') {
    state.elapsed += dt;
    if (state.difficulty.seconds > 0) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) { state.timeLeft = 0; failScene('Waktu habis!'); }
    }
    state.floaters = state.floaters.filter((f) => nowSeconds() - f.start < 1.2);
  }
  const now = nowSeconds();
  if (state.screen === 'title') drawTitle(ctx, state);
  else if (state.screen === 'album') drawAlbum(ctx, state);
  else if (state.screen === 'hunt') drawHunt(ctx, state, now);
  else if (state.screen === 'clear') drawClear(ctx, state);
  else if (state.screen === 'fail') drawFail(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

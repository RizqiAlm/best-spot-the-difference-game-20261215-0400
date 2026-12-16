// Rendering: one 1280x800 canvas. V2 identity: a neon night-market frame.
// The twin scenes stay bright morning pastel, but everything around them
// flipped to deep ink indigo with neon lime and hot magenta — the cover
// reads as a glowing market sign, not another cream card. One of these
// markets is lying, and the frame says so before you read a word.
// Nothing here mutates game state.

import { circle, line, poly, roundRect, shade, text } from './palette.js';
import { drawBackdrop } from './backdrops.js';
import { drawProp } from './props.js';
import { SCENES, DIFFICULTIES } from './scenes.js';

export const VIEW = { w: 1280, h: 800 };
export const PANEL = { size: 600, y: 136, leftX: 24, rightX: 656 };
export const BUTTONS = {
  hint: { x: 24, y: 746, w: 190, h: 40, label: 'HINT' },
  album: { x: 1066, y: 746, w: 190, h: 40, label: 'ALBUM' },
  play: { x: 490, y: 560, w: 300, h: 64, label: 'MULAI BERBURU' },
  next: { x: 748, y: 620, w: 232, h: 56, label: 'SCENE BERIKUT' },
  replay: { x: 300, y: 620, w: 232, h: 56, label: 'MAIN LAGI' },
  toAlbum: { x: 524, y: 620, w: 232, h: 56, label: 'ALBUM' },
};

// The neon sign palette. Ink indigo ground, lime for "found / go",
// magenta for "the lie / danger". Nothing pastel survives outside panels.
const INK = '#0d1026';
const INK_CARD = '#1a1f45';
const INK_LINE = '#2c3370';
const LIME = '#b6f34a';
const MAGENTA = '#ff2e88';
const PAPER = '#f4f6ff';
const DIM = '#9aa3d8';

function backdropBase(ctx) {
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  // Deterministic confetti sparks, like bulbs strung over a night market.
  const sparks = [
    [70, 60], [210, 30], [360, 70], [520, 26], [700, 58], [880, 30],
    [1040, 66], [1190, 34], [140, 760], [420, 776], [640, 756],
    [860, 778], [1120, 762], [40, 400], [1244, 420],
  ];
  sparks.forEach(([x, y], i) => {
    circle(ctx, x, y, i % 3 === 0 ? 4 : 2.5, i % 2 ? MAGENTA : LIME);
  });
  ctx.strokeStyle = 'rgba(182,243,74,0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 108);
  ctx.lineTo(VIEW.w, 108);
  ctx.stroke();
}

export function drawScenePanel(ctx, scene, props, x, y, size) {
  // Magenta offset shadow first, then the scene, then a thick lime frame:
  // the twin panels hang on the dark wall like two lit shop windows.
  ctx.fillStyle = MAGENTA;
  ctx.beginPath();
  ctx.roundRect(x + 7, y + 7, size, size, 18);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 18);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(size / 600, size / 600);
  drawBackdrop(ctx, scene.backdrop);
  for (const prop of props) {
    if (!prop.hidden) drawProp(ctx, prop);
  }
  ctx.restore();
  ctx.strokeStyle = LIME;
  ctx.lineWidth = size > 300 ? 6 : 4;
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 18);
  ctx.stroke();
}

function markerRing(ctx, x, y, r, age) {
  const bloom = age < 0.35 ? 1 + (0.35 - age) * 1.6 : 1;
  const rr = r * bloom;
  // Dark halo, then neon lime: the ring must shout over a pastel scene.
  ctx.strokeStyle = INK;
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.arc(x, y, rr, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = LIME;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(x, y, rr, 0, Math.PI * 2);
  ctx.stroke();
  const bx = x + rr * 0.72;
  const by = y - rr * 0.72;
  circle(ctx, bx, by, 15, INK);
  circle(ctx, bx, by, 12.5, MAGENTA);
  line(ctx, bx - 6, by, bx - 1.5, by + 5, 4, '#ffffff');
  line(ctx, bx - 1.5, by + 5, bx + 7, by - 5, 4, '#ffffff');
}

function button(ctx, b, fill, labelColour = '#ffffff', size = 21) {
  roundRect(ctx, b.x, b.y + 4, b.w, b.h, 14, shade(fill, -60));
  roundRect(ctx, b.x, b.y, b.w, b.h, 14, fill);
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, size, labelColour);
}

function neonTitle(ctx, value, x, y, size, align = 'center') {
  // Magenta echo behind lime letters: a cheap neon-sign glow.
  text(ctx, value, x + 3, y + 3, size, MAGENTA, align);
  text(ctx, value, x, y, size, LIME, align);
}

function headerHud(ctx, state) {
  neonTitle(ctx, 'PASAR PAGI', 48, 42, 42, 'left');
  // The hook banner: one of these markets is lying.
  roundRect(ctx, 48, 66, 318, 32, 16, MAGENTA);
  text(ctx, 'SATU PASAR BERBOHONG!', 207, 83, 19, '#ffffff');
  text(ctx, state.scene.name, 384, 83, 17, DIM, 'left', 700);

  const left = state.spots.filter((s) => !s.found).length;
  text(ctx, `${left} LEFT`, 643, 48, 58, MAGENTA);
  text(ctx, `${left} LEFT`, 640, 45, 58, PAPER);
  const total = state.spots.length;
  for (let i = 0; i < total; i++) {
    const x = 640 + (i - (total - 1) / 2) * 26;
    circle(ctx, x, 90, 8, i < total - left ? LIME : INK_LINE);
  }

  // FOCUS meter: wrong taps drain it, hints spend it.
  text(ctx, 'FOCUS', 920, 36, 17, DIM, 'left', 800);
  roundRect(ctx, 920, 50, 150, 20, 10, INK_CARD);
  const focusW = Math.max(0, Math.min(1, state.focus / 100)) * 150;
  if (focusW > 4) roundRect(ctx, 920, 50, focusW, 20, 10, state.focus > 35 ? LIME : MAGENTA);
  const mult = Math.min(5, 1 + Math.floor(state.streak / 2));
  text(ctx, `STREAK ×${mult}`, 1232, 60, 27, state.streak >= 2 ? MAGENTA : DIM, 'right');
  text(ctx, `SKOR ${state.score}`, 920, 90, 19, PAPER, 'left', 800);
}

function timerBar(ctx, state) {
  roundRect(ctx, 24, 112, 1232, 14, 7, INK_CARD);
  if (state.difficulty.seconds > 0) {
    const frac = Math.max(0, Math.min(1, state.timeLeft / state.difficulty.seconds));
    const colour = frac > 0.45 ? LIME : frac > 0.2 ? '#ffd76a' : MAGENTA;
    if (frac > 0.005) roundRect(ctx, 24, 112, 1232 * frac, 14, 7, colour);
    const mins = Math.floor(state.timeLeft / 60);
    const secs = Math.floor(state.timeLeft % 60);
    text(ctx, `${mins}:${String(secs).padStart(2, '0')}`, 640, 119, 15, INK);
  } else {
    roundRect(ctx, 24, 112, 1232, 14, 7, LIME);
    text(ctx, 'SANTAI — TANPA TIMER', 640, 119, 13, INK);
  }
}

export function drawHunt(ctx, state, now) {
  backdropBase(ctx);
  const shake = state.shakeUntil > now ? Math.sin(now * 90) * 5 : 0;
  ctx.save();
  ctx.translate(shake, 0);
  headerHud(ctx, state);
  timerBar(ctx, state);
  drawScenePanel(ctx, state.scene, state.leftProps, PANEL.leftX, PANEL.y, PANEL.size);
  drawScenePanel(ctx, state.scene, state.rightProps, PANEL.rightX, PANEL.y, PANEL.size);

  for (const spot of state.spots) {
    if (!spot.found) continue;
    const age = now - (spot.foundAt || 0);
    const r = Math.min(62, Math.max(34, spot.radius * 0.9));
    markerRing(ctx, PANEL.leftX + spot.left.x, PANEL.y + spot.left.y, r, age);
    markerRing(ctx, PANEL.rightX + spot.right.x, PANEL.y + spot.right.y, r, age);
  }

  if (state.hint && state.hint.until > now) {
    const stage = Math.min(2, Math.floor((now - state.hint.start) / 0.8));
    const r = [150, 96, 56][stage];
    for (const baseX of [PANEL.leftX, PANEL.rightX]) {
      const centre = baseX === PANEL.leftX ? state.hint.spot.left : state.hint.spot.right;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 11;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.arc(baseX + centre.x, PANEL.y + centre.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = MAGENTA;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(baseX + centre.x, PANEL.y + centre.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  if (state.wrongMark && state.wrongMark.until > now) {
    const { x, y } = state.wrongMark;
    line(ctx, x - 15, y - 15, x + 15, y + 15, 9, INK);
    line(ctx, x + 15, y - 15, x - 15, y + 15, 9, INK);
    line(ctx, x - 14, y - 14, x + 14, y + 14, 6, MAGENTA);
    line(ctx, x + 14, y - 14, x - 14, y + 14, 6, MAGENTA);
  }

  for (const floater of state.floaters) {
    const age = now - floater.start;
    if (age > 1.1) continue;
    ctx.globalAlpha = 1 - age / 1.1;
    text(ctx, floater.label, floater.x + 2, floater.y - age * 56 + 2, 38, INK);
    text(ctx, floater.label, floater.x, floater.y - age * 56, 38, MAGENTA);
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  const hintBtn = { ...BUTTONS.hint, label: `HINT  −${state.difficulty.hintCost} FOCUS` };
  button(ctx, hintBtn, MAGENTA, '#ffffff', 19);
  button(ctx, BUTTONS.album, INK_CARD, LIME);
  text(ctx, 'Klik perbedaan di panel mana pun · klik salah menguras FOCUS', 640, 768, 19, DIM, 'center', 700);
}

function star(ctx, x, y, r, filled) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const rad = i % 2 ? r * 0.45 : r;
    points.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, points, filled ? LIME : INK_LINE);
}

export function albumCardRect(index) {
  const col = index % 4;
  const row = Math.floor(index / 4);
  return { x: 44 + col * 304, y: 150 + row * 262, w: 280, h: 238 };
}

export function drawAlbum(ctx, state) {
  backdropBase(ctx);
  neonTitle(ctx, 'ALBUM PASAR PAGI', 640, 58, 50);
  text(ctx, 'Delapan tempat, satu kebohongan di tiap gambar. Selesaikan satu untuk membuka berikutnya.', 640, 102, 20, DIM, 'center', 700);
  SCENES.forEach((scene, i) => {
    const card = albumCardRect(i);
    const unlocked = i === 0 || state.progress[SCENES[i - 1].id]?.stars > 0;
    roundRect(ctx, card.x, card.y + 5, card.w, card.h, 18, MAGENTA);
    roundRect(ctx, card.x, card.y, card.w, card.h, 18, INK_CARD);
    drawScenePanel(ctx, scene, scene.props, card.x + 55, card.y + 12, 170);
    if (!unlocked) {
      ctx.fillStyle = 'rgba(13,16,38,0.62)';
      ctx.beginPath();
      ctx.roundRect(card.x + 55, card.y + 12, 170, 170, 14);
      ctx.fill();
      roundRect(ctx, card.x + 112, card.y + 86, 56, 44, 8, MAGENTA);
      ctx.strokeStyle = MAGENTA;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(card.x + 140, card.y + 86, 20, Math.PI, 0);
      ctx.stroke();
      circle(ctx, card.x + 140, card.y + 106, 7, '#ffffff');
    }
    text(ctx, `${i + 1}. ${scene.name}`, card.x + 140, card.y + 200, 23, PAPER);
    const stars = state.progress[scene.id]?.stars || 0;
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      star(ctx, card.x + 104 + sIdx * 36, card.y + 226, 14, sIdx < stars);
    }
  });
  DIFFICULTIES.forEach((diff, i) => {
    const b = { x: 340 + i * 210, y: 692, w: 190, h: 52, label: diff.name.toUpperCase() };
    const active = state.difficulty.id === diff.id;
    button(ctx, b, active ? MAGENTA : INK_CARD, active ? '#ffffff' : DIM, 22);
  });
  text(ctx, 'Tingkat kesulitan:', 320, 718, 20, DIM, 'right', 700);
}

export function drawClear(ctx, state) {
  backdropBase(ctx);
  drawScenePanel(ctx, state.scene, state.leftProps, 190, 60, 420);
  drawScenePanel(ctx, state.scene, state.rightProps, 670, 60, 420);
  for (const spot of state.spots) {
    const r = Math.max(22, spot.radius * 0.9 * 0.7);
    markerRing(ctx, 190 + spot.left.x * 0.7, 60 + spot.left.y * 0.7, r, 9);
    markerRing(ctx, 670 + spot.right.x * 0.7, 60 + spot.right.y * 0.7, r, 9);
  }
  roundRect(ctx, 340, 505, 600, 104, 20, MAGENTA);
  roundRect(ctx, 340, 500, 600, 104, 20, INK_CARD);
  text(ctx, 'Kebohongannya ketemu!', 640, 526, 34, LIME);
  for (let i = 0; i < 3; i++) star(ctx, 576 + i * 64, 560, 22, i < state.result.stars);
  const mins = Math.floor(state.result.seconds / 60);
  const secs = Math.floor(state.result.seconds % 60);
  text(ctx, `Waktu ${mins}:${String(secs).padStart(2, '0')} · Akurasi ${state.result.accuracy}% · Skor ${state.score}`,
    640, 592, 20, PAPER);
  button(ctx, BUTTONS.replay, INK_CARD, LIME);
  button(ctx, BUTTONS.toAlbum, INK_CARD, PAPER);
  if (state.sceneIndex < SCENES.length - 1) button(ctx, BUTTONS.next, MAGENTA);
}

export function drawTitle(ctx, state) {
  backdropBase(ctx);
  const scene = SCENES[0];
  drawScenePanel(ctx, scene, scene.props, 90, 150, 520);
  drawScenePanel(ctx, scene, state.titleRightProps, 670, 150, 520);
  neonTitle(ctx, 'PASAR PAGI', 640, 56, 66);
  roundRect(ctx, 415, 92, 450, 40, 20, MAGENTA);
  text(ctx, 'SATU PASAR BERBOHONG!', 640, 113, 25, '#ffffff');
  button(ctx, BUTTONS.play, MAGENTA, '#ffffff', 26);
  text(ctx, 'Dua gambar nyaris sama. Temukan bedanya sebelum FOCUS habis.', 640, 668, 22, PAPER, 'center', 700);
  text(ctx, 'Klik salah menguras FOCUS · temuan beruntun menaikkan skor · HINT menyempit perlahan', 640, 702, 19, DIM, 'center', 700);
}

export function drawFail(ctx, state) {
  backdropBase(ctx);
  drawScenePanel(ctx, state.scene, state.leftProps, 330, 90, 620);
  ctx.fillStyle = 'rgba(13,16,38,0.55)';
  ctx.beginPath();
  ctx.roundRect(330, 90, 620, 620, 18);
  ctx.fill();
  roundRect(ctx, 390, 335, 500, 150, 20, MAGENTA);
  roundRect(ctx, 390, 330, 500, 150, 20, INK_CARD);
  text(ctx, state.failReason, 640, 384, 36, MAGENTA);
  text(ctx, `Masih ${state.spots.filter((s) => !s.found).length} perbedaan tersembunyi.`, 640, 428, 22, PAPER, 'center', 700);
  button(ctx, BUTTONS.replay, MAGENTA);
  button(ctx, BUTTONS.toAlbum, INK_CARD, LIME);
}

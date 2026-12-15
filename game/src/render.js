// Rendering: one 1280x800 canvas. The hunt screen is the cover moment —
// two big twin panels, a counter you can read across the room, the timer
// bar, the FOCUS meter and the streak. Album and clear screens prove the
// set around it. Nothing here mutates game state.

import { circle, ellipse, line, poly, roundRect, shade, text } from './palette.js';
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

function backdropBase(ctx) {
  ctx.fillStyle = '#fdf3da';
  ctx.fillRect(0, 0, VIEW.w, VIEW.h);
  ctx.fillStyle = '#f7e3b8';
  for (let x = 0; x < VIEW.w; x += 64) ctx.fillRect(x, 0, 32, VIEW.h);
}

export function drawScenePanel(ctx, scene, props, x, y, size) {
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
  ctx.strokeStyle = 'rgba(90,60,30,0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(x, y, size, size, 18);
  ctx.stroke();
}

function markerRing(ctx, x, y, r, age) {
  const bloom = age < 0.35 ? 1 + (0.35 - age) * 1.6 : 1;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.arc(x, y, r * bloom, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#e4572e';
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.arc(x, y, r * bloom, 0, Math.PI * 2);
  ctx.stroke();
  circle(ctx, x + r * 0.72 * bloom, y - r * 0.72 * bloom, 13, '#2a9d8f');
  line(ctx, x + r * 0.72 * bloom - 6, y - r * 0.72 * bloom, x + r * 0.72 * bloom - 1.5, y - r * 0.72 * bloom + 5, 3.5, '#ffffff');
  line(ctx, x + r * 0.72 * bloom - 1.5, y - r * 0.72 * bloom + 5, x + r * 0.72 * bloom + 7, y - r * 0.72 * bloom - 5, 3.5, '#ffffff');
}

function button(ctx, b, fill, labelColour = '#ffffff', size = 21) {
  roundRect(ctx, b.x, b.y + 4, b.w, b.h, 14, shade(fill, -45));
  roundRect(ctx, b.x, b.y, b.w, b.h, 14, fill);
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, size, labelColour);
}

function headerHud(ctx, state) {
  roundRect(ctx, 24, 16, 1232, 88, 18, '#ffffff');
  text(ctx, 'PASAR PAGI', 48, 48, 34, '#c0392b', 'left');
  text(ctx, `${state.scene.name} · ${state.difficulty.name}`, 48, 80, 19, '#8a6a45', 'left', 700);

  const left = state.spots.filter((s) => !s.found).length;
  text(ctx, `${left} LEFT`, 640, 50, 52, '#264653');
  const total = state.spots.length;
  for (let i = 0; i < total; i++) {
    const x = 640 + (i - (total - 1) / 2) * 26;
    circle(ctx, x, 88, 8, i < total - left ? '#2a9d8f' : '#e3d5b8');
  }

  // FOCUS meter: wrong taps drain it, hints spend it.
  text(ctx, 'FOCUS', 920, 38, 17, '#8a6a45', 'left', 800);
  roundRect(ctx, 920, 52, 150, 20, 10, '#eee0c2');
  const focusW = Math.max(0, Math.min(1, state.focus / 100)) * 150;
  if (focusW > 4) roundRect(ctx, 920, 52, focusW, 20, 10, state.focus > 35 ? '#2a9d8f' : '#e4572e');
  const mult = Math.min(5, 1 + Math.floor(state.streak / 2));
  text(ctx, `STREAK ×${mult}`, 1232, 62, 25, state.streak >= 2 ? '#e4572e' : '#b8a888', 'right');
  text(ctx, `SKOR ${state.score}`, 920, 90, 19, '#264653', 'left', 800);
}

function timerBar(ctx, state) {
  roundRect(ctx, 24, 112, 1232, 14, 7, '#eee0c2');
  if (state.difficulty.seconds > 0) {
    const frac = Math.max(0, Math.min(1, state.timeLeft / state.difficulty.seconds));
    const colour = frac > 0.45 ? '#2a9d8f' : frac > 0.2 ? '#f2b134' : '#e4572e';
    if (frac > 0.005) roundRect(ctx, 24, 112, 1232 * frac, 14, 7, colour);
    const mins = Math.floor(state.timeLeft / 60);
    const secs = Math.floor(state.timeLeft % 60);
    text(ctx, `${mins}:${String(secs).padStart(2, '0')}`, 640, 119, 15, '#ffffff');
  } else {
    roundRect(ctx, 24, 112, 1232, 14, 7, '#a8d8c8');
    text(ctx, 'SANTAI — TANPA TIMER', 640, 119, 13, '#ffffff');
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
    const r = Math.min(54, Math.max(27, spot.radius * 0.82));
    markerRing(ctx, PANEL.leftX + spot.left.x, PANEL.y + spot.left.y, r, age);
    markerRing(ctx, PANEL.rightX + spot.right.x, PANEL.y + spot.right.y, r, age);
  }

  if (state.hint && state.hint.until > now) {
    const stage = Math.min(2, Math.floor((now - state.hint.start) / 0.8));
    const r = [150, 96, 56][stage];
    for (const baseX of [PANEL.leftX, PANEL.rightX]) {
      const centre = baseX === PANEL.leftX ? state.hint.spot.left : state.hint.spot.right;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 9;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.arc(baseX + centre.x, PANEL.y + centre.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#1d7a8c';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(baseX + centre.x, PANEL.y + centre.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  if (state.wrongMark && state.wrongMark.until > now) {
    const { x, y } = state.wrongMark;
    line(ctx, x - 14, y - 14, x + 14, y + 14, 7, '#e4572e');
    line(ctx, x + 14, y - 14, x - 14, y + 14, 7, '#e4572e');
  }

  for (const floater of state.floaters) {
    const age = now - floater.start;
    if (age > 1.1) continue;
    ctx.globalAlpha = 1 - age / 1.1;
    text(ctx, floater.label, floater.x, floater.y - age * 56, 34, '#c0392b');
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  const hintBtn = { ...BUTTONS.hint, label: `HINT  −${state.difficulty.hintCost} FOCUS` };
  button(ctx, hintBtn, '#1d7a8c', '#ffffff', 19);
  button(ctx, BUTTONS.album, '#8a6a45');
  text(ctx, 'Klik perbedaan di panel mana pun · klik salah menguras FOCUS', 640, 768, 19, '#8a6a45', 'center', 700);
}

function star(ctx, x, y, r, filled) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i / 10) * Math.PI * 2;
    const rad = i % 2 ? r * 0.45 : r;
    points.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
  }
  poly(ctx, points, filled ? '#f2b134' : '#e3d5b8');
}

export function albumCardRect(index) {
  const col = index % 4;
  const row = Math.floor(index / 4);
  return { x: 44 + col * 304, y: 150 + row * 262, w: 280, h: 238 };
}

export function drawAlbum(ctx, state) {
  backdropBase(ctx);
  text(ctx, 'ALBUM PASAR PAGI', 640, 62, 46, '#c0392b');
  text(ctx, 'Delapan tempat, perbedaan makin tersembunyi. Selesaikan satu untuk membuka berikutnya.', 640, 104, 20, '#8a6a45', 'center', 700);
  SCENES.forEach((scene, i) => {
    const card = albumCardRect(i);
    const unlocked = i === 0 || state.progress[SCENES[i - 1].id]?.stars > 0;
    roundRect(ctx, card.x, card.y + 5, card.w, card.h, 18, 'rgba(90,60,30,0.25)');
    roundRect(ctx, card.x, card.y, card.w, card.h, 18, '#ffffff');
    drawScenePanel(ctx, scene, scene.props, card.x + 55, card.y + 12, 170);
    if (!unlocked) {
      ctx.fillStyle = 'rgba(38,70,83,0.55)';
      ctx.beginPath();
      ctx.roundRect(card.x + 55, card.y + 12, 170, 170, 14);
      ctx.fill();
      roundRect(ctx, card.x + 112, card.y + 86, 56, 44, 8, '#ffd76a');
      ctx.strokeStyle = '#ffd76a';
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(card.x + 140, card.y + 86, 20, Math.PI, 0);
      ctx.stroke();
      circle(ctx, card.x + 140, card.y + 106, 7, '#8a6a45');
    }
    text(ctx, `${i + 1}. ${scene.name}`, card.x + 140, card.y + 200, 23, '#264653');
    const stars = state.progress[scene.id]?.stars || 0;
    for (let sIdx = 0; sIdx < 3; sIdx++) {
      star(ctx, card.x + 104 + sIdx * 36, card.y + 226, 14, sIdx < stars);
    }
  });
  DIFFICULTIES.forEach((diff, i) => {
    const b = { x: 340 + i * 210, y: 692, w: 190, h: 52, label: diff.name.toUpperCase() };
    button(ctx, b, state.difficulty.id === diff.id ? '#c0392b' : '#b8a888', '#ffffff', 22);
  });
  text(ctx, 'Tingkat kesulitan:', 320, 718, 20, '#8a6a45', 'right', 700);
}

export function drawClear(ctx, state) {
  backdropBase(ctx);
  drawScenePanel(ctx, state.scene, state.leftProps, 190, 60, 420);
  drawScenePanel(ctx, state.scene, state.rightProps, 670, 60, 420);
  for (const spot of state.spots) {
    const r = Math.max(19, spot.radius * 0.82 * 0.7);
    markerRing(ctx, 190 + spot.left.x * 0.7, 60 + spot.left.y * 0.7, r, 9);
    markerRing(ctx, 670 + spot.right.x * 0.7, 60 + spot.right.y * 0.7, r, 9);
  }
  roundRect(ctx, 340, 500, 600, 104, 20, '#ffffff');
  text(ctx, `${state.scene.name} selesai!`, 640, 526, 36, '#c0392b');
  for (let i = 0; i < 3; i++) star(ctx, 576 + i * 64, 560, 22, i < state.result.stars);
  const mins = Math.floor(state.result.seconds / 60);
  const secs = Math.floor(state.result.seconds % 60);
  text(ctx, `Waktu ${mins}:${String(secs).padStart(2, '0')} · Akurasi ${state.result.accuracy}% · Skor ${state.score}`,
    640, 592, 20, '#264653');
  button(ctx, BUTTONS.replay, '#8a6a45');
  button(ctx, BUTTONS.toAlbum, '#1d7a8c');
  if (state.sceneIndex < SCENES.length - 1) button(ctx, BUTTONS.next, '#c0392b');
}

export function drawTitle(ctx, state) {
  backdropBase(ctx);
  const scene = SCENES[0];
  drawScenePanel(ctx, scene, scene.props, 90, 120, 520);
  drawScenePanel(ctx, scene, state.titleRightProps, 670, 120, 520);
  text(ctx, 'PASAR PAGI', 640, 62, 58, '#c0392b');
  text(ctx, 'Spot the Twins of the Morning Market', 640, 104, 24, '#8a6a45', 'center', 700);
  button(ctx, BUTTONS.play, '#c0392b', '#ffffff', 26);
  text(ctx, 'Dua gambar nyaris sama. Temukan bedanya sebelum FOCUS habis.', 640, 668, 22, '#264653', 'center', 700);
  text(ctx, 'Klik salah menguras FOCUS · temuan beruntun menaikkan skor · HINT menyempit perlahan', 640, 702, 19, '#8a6a45', 'center', 700);
}

export function drawFail(ctx, state) {
  backdropBase(ctx);
  drawScenePanel(ctx, state.scene, state.leftProps, 330, 90, 620);
  ctx.fillStyle = 'rgba(38,70,83,0.45)';
  ctx.beginPath();
  ctx.roundRect(330, 90, 620, 620, 18);
  ctx.fill();
  roundRect(ctx, 390, 330, 500, 150, 20, '#ffffff');
  text(ctx, state.failReason, 640, 384, 36, '#c0392b');
  text(ctx, `Masih ${state.spots.filter((s) => !s.found).length} perbedaan tersembunyi.`, 640, 428, 22, '#264653', 'center', 700);
  button(ctx, BUTTONS.replay, '#c0392b');
  button(ctx, BUTTONS.toAlbum, '#1d7a8c');
}

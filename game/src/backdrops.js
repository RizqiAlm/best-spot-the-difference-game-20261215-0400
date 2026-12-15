// Scene backdrops: sky, distance and ground for each of the eight places,
// drawn in panel space (600x600). Identical on both panels by construction;
// only props differ, which keeps every difference honest.

import { circle, ellipse, line, poly, seededRandom, shade, speckle } from './palette.js';

function skyGradient(ctx, top, bottom, horizon = 600) {
  const grad = ctx.createLinearGradient(0, 0, 0, horizon);
  grad.addColorStop(0, top);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, horizon);
}

function sun(ctx, x, y, r, colour = '#ffd76a') {
  circle(ctx, x, y, r * 1.7, 'rgba(255,214,106,0.28)');
  circle(ctx, x, y, r, colour);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.55, shade(colour, 35));
}

function cloud(ctx, x, y, s, colour = 'rgba(255,255,255,0.92)') {
  ellipse(ctx, x, y, 44 * s, 15 * s, colour);
  ellipse(ctx, x - 26 * s, y + 5 * s, 28 * s, 11 * s, colour);
  ellipse(ctx, x + 28 * s, y + 5 * s, 30 * s, 12 * s, colour);
  ellipse(ctx, x + 2 * s, y - 9 * s, 26 * s, 13 * s, colour);
}

function roofline(ctx, seed, y, colour) {
  const rnd = seededRandom(seed);
  let x = -10;
  while (x < 610) {
    const w = 60 + rnd() * 70;
    const h = 26 + rnd() * 30;
    poly(ctx, [[x, y], [x + w / 2, y - h], [x + w, y]], colour);
    ctx.fillStyle = shade(colour, -18);
    ctx.fillRect(x + 6, y, w - 12, 34);
    x += w + 4;
  }
}

function ground(ctx, y, colour, seed, speckleColour) {
  ctx.fillStyle = colour;
  ctx.fillRect(0, y, 600, 600 - y);
  ctx.fillStyle = shade(colour, 16);
  ctx.fillRect(0, y, 600, 8);
  speckle(ctx, seed, 0, y + 14, 600, 600 - y - 20, 130, speckleColour, 2.6);
}

function marketBackdrop(ctx) {
  skyGradient(ctx, '#8fd8f2', '#fdf3d8', 430);
  sun(ctx, 512, 78, 34);
  cloud(ctx, 110, 70, 1);
  cloud(ctx, 330, 48, 0.75);
  roofline(ctx, 11, 300, '#c96f4a');
  ground(ctx, 430, '#e8c99a', 12, 'rgba(160,110,60,0.35)');
  // woven mat stripes under the stalls
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(217,79,112,0.16)' : 'rgba(42,157,143,0.16)';
    ctx.fillRect(i * 100, 452, 100, 148);
  }
}

function harborBackdrop(ctx) {
  skyGradient(ctx, '#7fd0e8', '#eafaf2', 330);
  sun(ctx, 88, 72, 32);
  cloud(ctx, 300, 62, 0.9);
  cloud(ctx, 500, 96, 0.7);
  poly(ctx, [[0, 330], [150, 252], [300, 330]], '#5b9e7d');
  poly(ctx, [[210, 330], [400, 238], [600, 330]], '#4a8a68');
  ctx.fillStyle = '#2a9db8';
  ctx.fillRect(0, 330, 600, 270);
  ctx.fillStyle = '#3db3cc';
  ctx.fillRect(0, 330, 600, 10);
  const rnd = seededRandom(21);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = rnd() * 580;
    const y = 352 + rnd() * 230;
    const w = 14 + rnd() * 26;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + w / 2, y - 5, x + w, y);
    ctx.stroke();
  }
  // wooden jetty across the foreground
  ctx.fillStyle = '#9a6a3f';
  ctx.fillRect(0, 512, 600, 88);
  for (let i = 0; i < 10; i++) {
    line(ctx, i * 64, 512, i * 64, 600, 3, '#7a5230');
  }
  line(ctx, 0, 516, 600, 516, 5, '#b9834f');
}

function terraceBackdrop(ctx) {
  skyGradient(ctx, '#93dcf0', '#fdf6da', 240);
  sun(ctx, 96, 70, 32);
  cloud(ctx, 360, 58, 0.85);
  poly(ctx, [[330, 240], [480, 120], [630, 240]], '#6fae7e');
  poly(ctx, [[-30, 240], [120, 150], [270, 240]], '#7fbc8c');
  const bands = ['#8fd07a', '#74bd63', '#5da84f', '#4c9440', '#3e8034'];
  for (let i = 0; i < 5; i++) {
    const y = 240 + i * 72;
    ctx.fillStyle = bands[i];
    ctx.beginPath();
    ctx.moveTo(0, y + 18);
    ctx.quadraticCurveTo(200, y - 14, 400, y + 10);
    ctx.quadraticCurveTo(520, y + 24, 600, y + 6);
    ctx.lineTo(600, 600);
    ctx.lineTo(0, 600);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(190,240,220,0.75)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, y + 20);
    ctx.quadraticCurveTo(200, y - 12, 400, y + 12);
    ctx.quadraticCurveTo(520, y + 26, 600, y + 8);
    ctx.stroke();
  }
  speckle(ctx, 31, 0, 260, 600, 330, 220, 'rgba(255,255,200,0.35)', 2.2);
}

function warungBackdrop(ctx) {
  skyGradient(ctx, '#f7c98b', '#fdeeda', 400);
  sun(ctx, 520, 84, 30, '#ffb84d');
  cloud(ctx, 140, 66, 0.8, 'rgba(255,244,224,0.95)');
  // shophouse wall with shutters
  ctx.fillStyle = '#f0d9ae';
  ctx.fillRect(0, 190, 600, 250);
  for (let i = 0; i < 4; i++) {
    const x = 36 + i * 148;
    ctx.fillStyle = '#7fb069';
    ctx.fillRect(x, 226, 84, 120);
    for (let j = 0; j < 6; j++) line(ctx, x + 6, 242 + j * 18, x + 78, 242 + j * 18, 4, '#63914f');
    ctx.fillStyle = '#5a4632';
    ctx.fillRect(x - 4, 218, 92, 10);
  }
  poly(ctx, [[-10, 196], [610, 196], [560, 148], [40, 148]], '#b5542f');
  ground(ctx, 440, '#d9b078', 41, 'rgba(150,100,55,0.35)');
}

function stationBackdrop(ctx) {
  skyGradient(ctx, '#a8dcf0', '#fdf3d8', 360);
  sun(ctx, 512, 70, 30);
  cloud(ctx, 150, 62, 0.9);
  cloud(ctx, 380, 92, 0.65);
  // station building
  ctx.fillStyle = '#f3e2c2';
  ctx.fillRect(60, 210, 480, 150);
  poly(ctx, [[40, 214], [560, 214], [500, 158], [100, 158]], '#8a4b2f');
  for (let i = 0; i < 5; i++) {
    const x = 92 + i * 92;
    ctx.fillStyle = '#5b7fa6';
    ctx.beginPath();
    ctx.arc(x + 24, 268, 24, Math.PI, 0);
    ctx.fillRect(x, 268, 48, 62);
    ctx.fill();
    ctx.fillStyle = '#dff2f7';
    ctx.fillRect(x + 6, 276, 36, 48);
  }
  ground(ctx, 360, '#cbb28a', 51, 'rgba(140,110,70,0.35)');
  // platform edge and rails
  ctx.fillStyle = '#a08b6d';
  ctx.fillRect(0, 470, 600, 16);
  ctx.fillStyle = '#6e5a44';
  ctx.fillRect(0, 540, 600, 60);
  for (let i = 0; i < 12; i++) ctx.fillRect(8 + i * 52, 548, 30, 44);
  line(ctx, 0, 552, 600, 552, 6, '#9aa7b1');
  line(ctx, 0, 588, 600, 588, 6, '#9aa7b1');
}

function teaBackdrop(ctx) {
  skyGradient(ctx, '#9fe0ea', '#f2fbdd', 260);
  sun(ctx, 500, 66, 30);
  cloud(ctx, 130, 56, 0.85);
  poly(ctx, [[-40, 280], [200, 130], [440, 280]], '#5da86b');
  poly(ctx, [[240, 280], [460, 150], [640, 280]], '#4c9459');
  const rows = ['#6fbf5e', '#5cab4c', '#4b963e', '#3d8232'];
  for (let i = 0; i < 4; i++) {
    const y = 280 + i * 80;
    ctx.fillStyle = rows[i];
    ctx.beginPath();
    ctx.moveTo(0, y + 16);
    ctx.quadraticCurveTo(300, y - 22, 600, y + 12);
    ctx.lineTo(600, 600);
    ctx.lineTo(0, 600);
    ctx.closePath();
    ctx.fill();
  }
  speckle(ctx, 61, 0, 300, 600, 290, 260, 'rgba(220,255,190,0.4)', 2.4);
}

function nightMarketBackdrop(ctx) {
  skyGradient(ctx, '#2b3a67', '#6b4a7a', 430);
  circle(ctx, 512, 76, 30, '#fdf3c9');
  circle(ctx, 498, 66, 26, '#2b3a67');
  const rnd = seededRandom(71);
  for (let i = 0; i < 70; i++) {
    circle(ctx, rnd() * 600, rnd() * 260, 1 + rnd() * 1.8, 'rgba(255,255,230,0.85)');
  }
  roofline(ctx, 72, 360, '#3a2c50');
  ground(ctx, 430, '#4a3a5e', 73, 'rgba(255,210,140,0.25)');
  // strings of festoon bulbs
  for (const [y0, sag] of [[120, 46], [196, 38]]) {
    ctx.strokeStyle = 'rgba(20,16,40,0.8)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-6, y0);
    ctx.quadraticCurveTo(300, y0 + sag * 2, 606, y0);
    ctx.stroke();
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = -6 + t * 612;
      const y = y0 + Math.sin(t * Math.PI) * sag;
      circle(ctx, x, y + 7, 5.5, ['#ffd76a', '#ff8fa3', '#7fe0d4'][i % 3]);
    }
  }
}

function workshopBackdrop(ctx) {
  skyGradient(ctx, '#8fd8f2', '#fdf3d8', 380);
  sun(ctx, 84, 70, 32);
  cloud(ctx, 340, 60, 0.8);
  // open-front workshop: back wall, pillars, corrugated roof
  ctx.fillStyle = '#e8d3ac';
  ctx.fillRect(30, 220, 540, 220);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(70 + i * 180, 258, 110, 120);
    ctx.fillStyle = '#8a6a45';
    ctx.fillRect(70 + i * 180, 258, 110, 12);
  }
  poly(ctx, [[6, 226], [594, 226], [540, 164], [60, 164]], '#7f8c96');
  for (let i = 0; i < 14; i++) {
    line(ctx, 40 + i * 40, 222, 76 + i * 36, 168, 3, 'rgba(60,70,80,0.4)');
  }
  ctx.fillStyle = '#a9743f';
  ctx.fillRect(30, 220, 16, 220);
  ctx.fillRect(554, 220, 16, 220);
  ground(ctx, 440, '#d9b078', 81, 'rgba(150,100,55,0.4)');
}

const BACKDROPS = {
  market: marketBackdrop,
  harbor: harborBackdrop,
  terrace: terraceBackdrop,
  warung: warungBackdrop,
  station: stationBackdrop,
  tea: teaBackdrop,
  night: nightMarketBackdrop,
  workshop: workshopBackdrop,
};

export function drawBackdrop(ctx, kind) {
  BACKDROPS[kind](ctx);
}

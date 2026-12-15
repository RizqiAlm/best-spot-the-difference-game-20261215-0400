// Prop painters: every named element a scene can place. A prop is plain
// data ({ t, x, y, s, c, c2, n, flip, text }) drawn centred on (x, y) in a
// 600x600 panel, s = scale. Differences mutate prop data, never pixels,
// so the twin panels always line up and every difference stays fair.

import { circle, ellipse, line, poly, roundRect, shade, shadow, text } from './palette.js';

function fruitPile(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 26 * s, 34 * s);
  roundRect(ctx, p.x - 34 * s, p.y + 8 * s, 68 * s, 20 * s, 4 * s, '#9a6a3f');
  roundRect(ctx, p.x - 34 * s, p.y + 8 * s, 68 * s, 6 * s, 3 * s, '#b9834f');
  const rows = p.n || 3;
  for (let row = 0; row < rows; row++) {
    const count = 5 - row;
    const y = p.y + 4 * s - row * 15 * s;
    for (let i = 0; i < count; i++) {
      const x = p.x + (i - (count - 1) / 2) * 15 * s;
      circle(ctx, x, y, 9.5 * s, p.c);
      circle(ctx, x - 3 * s, y - 3.5 * s, 3.2 * s, shade(p.c, 55));
      if (p.c2) circle(ctx, x + 3.5 * s, y + 3 * s, 2.4 * s, p.c2);
    }
  }
}

function umbrella(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y + 44 * s, p.x, p.y - 6 * s, 4 * s, '#7a5a38');
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    const a1 = Math.PI + (i / stripes) * Math.PI;
    const a2 = Math.PI + ((i + 1) / stripes) * Math.PI;
    poly(ctx, [
      [p.x, p.y - 8 * s],
      [p.x + Math.cos(a1) * 52 * s, p.y - 8 * s + Math.sin(a1) * 34 * s],
      [p.x + Math.cos(a2) * 52 * s, p.y - 8 * s + Math.sin(a2) * 34 * s],
    ], i % 2 ? p.c2 || '#ffffff' : p.c);
  }
  circle(ctx, p.x, p.y - 44 * s, 4 * s, shade(p.c, -40));
}

function person(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  shadow(ctx, p.x, p.y + 46 * s, 20 * s);
  // sarong legs, torso, arms, head: a market-goer with a clear silhouette.
  poly(ctx, [[p.x - 11 * s, p.y + 46 * s], [p.x + 11 * s, p.y + 46 * s],
    [p.x + 8 * s, p.y + 8 * s], [p.x - 8 * s, p.y + 8 * s]], p.c2 || '#5b7fa6');
  roundRect(ctx, p.x - 12 * s, p.y - 22 * s, 24 * s, 34 * s, 8 * s, p.c);
  line(ctx, p.x - 10 * s, p.y - 16 * s, p.x - 20 * s, p.y + 8 * s, 7 * s, shade(p.c, -25));
  line(ctx, p.x + 10 * s, p.y - 16 * s, p.x + (10 + 12 * dir) * s, p.y + 2 * s, 7 * s, shade(p.c, -25));
  circle(ctx, p.x, p.y - 34 * s, 11 * s, '#c98d5e');
  if (p.n === 1) { // conical hat
    poly(ctx, [[p.x - 20 * s, p.y - 40 * s], [p.x + 20 * s, p.y - 40 * s], [p.x, p.y - 56 * s]], '#e3c878');
    line(ctx, p.x - 20 * s, p.y - 40 * s, p.x + 20 * s, p.y - 40 * s, 3 * s, '#c9a94e');
  } else if (p.n === 2) { // headscarf
    ctx.fillStyle = p.c2 || '#d94f70';
    ctx.beginPath();
    ctx.arc(p.x, p.y - 36 * s, 12.5 * s, Math.PI, 0);
    ctx.fill();
    roundRect(ctx, p.x - 13 * s, p.y - 38 * s, 5 * s, 20 * s, 2 * s, p.c2 || '#d94f70');
  } else {
    ctx.fillStyle = '#3a2a1e';
    ctx.beginPath();
    ctx.arc(p.x, p.y - 37 * s, 11 * s, Math.PI, 0);
    ctx.fill();
  }
  if (p.text === 'basket') { // carried basket on the reaching arm
    roundRect(ctx, p.x + (14 * dir - 11) * s, p.y - 2 * s, 22 * s, 16 * s, 3 * s, '#b9834f');
    circle(ctx, p.x + 14 * dir * s - 4 * s, p.y - 4 * s, 5 * s, '#e4572e');
    circle(ctx, p.x + 14 * dir * s + 4 * s, p.y - 4 * s, 5 * s, '#f2b134');
  }
}

function bird(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  ellipse(ctx, p.x, p.y, 13 * s, 9 * s, p.c);
  circle(ctx, p.x + 11 * dir * s, p.y - 7 * s, 6.5 * s, shade(p.c, 18));
  poly(ctx, [[p.x + 16 * dir * s, p.y - 8 * s], [p.x + 23 * dir * s, p.y - 5 * s],
    [p.x + 16 * dir * s, p.y - 3 * s]], '#f2b134');
  poly(ctx, [[p.x - 11 * dir * s, p.y - 2 * s], [p.x - 24 * dir * s, p.y - 9 * s],
    [p.x - 22 * dir * s, p.y + 3 * s]], shade(p.c, -35));
  ellipse(ctx, p.x - 2 * s, p.y - 1 * s, 8 * s, 5 * s, shade(p.c, -28));
  circle(ctx, p.x + 12 * dir * s, p.y - 8 * s, 1.8 * s, '#222222');
  line(ctx, p.x - 3 * s, p.y + 8 * s, p.x - 3 * s, p.y + 14 * s, 2 * s, '#8a6a45');
  line(ctx, p.x + 4 * s, p.y + 8 * s, p.x + 4 * s, p.y + 14 * s, 2 * s, '#8a6a45');
}

function sign(ctx, p) {
  const s = p.s;
  line(ctx, p.x - 16 * s, p.y + 30 * s, p.x - 16 * s, p.y + 8 * s, 4 * s, '#7a5a38');
  line(ctx, p.x + 16 * s, p.y + 30 * s, p.x + 16 * s, p.y + 8 * s, 4 * s, '#7a5a38');
  roundRect(ctx, p.x - 42 * s, p.y - 22 * s, 84 * s, 32 * s, 5 * s, p.c);
  roundRect(ctx, p.x - 42 * s, p.y - 22 * s, 84 * s, 32 * s, 5 * s, 'rgba(0,0,0,0)');
  ctx.strokeStyle = shade(p.c, -55);
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.roundRect(p.x - 42 * s, p.y - 22 * s, 84 * s, 32 * s, 5 * s);
  ctx.stroke();
  const label = p.text || 'PASAR';
  const fitted = Math.min(19, 118 / Math.max(6, label.length));
  text(ctx, label, p.x, p.y - 5 * s, fitted * s, p.c2 || '#ffffff');
}

function stall(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 48 * s, 58 * s);
  roundRect(ctx, p.x - 52 * s, p.y + 6 * s, 104 * s, 42 * s, 4 * s, '#a9743f');
  roundRect(ctx, p.x - 52 * s, p.y + 6 * s, 104 * s, 10 * s, 4 * s, '#c08a4e');
  line(ctx, p.x - 48 * s, p.y + 8 * s, p.x - 48 * s, p.y - 34 * s, 5 * s, '#7a5a38');
  line(ctx, p.x + 48 * s, p.y + 8 * s, p.x + 48 * s, p.y - 34 * s, 5 * s, '#7a5a38');
  for (let i = 0; i < 6; i++) { // striped awning with a scalloped edge
    const x = p.x - 60 * s + i * 20 * s;
    poly(ctx, [[x, p.y - 34 * s], [x + 20 * s, p.y - 34 * s],
      [x + 24 * s, p.y - 52 * s], [x - 4 * s, p.y - 52 * s]], i % 2 ? '#ffffff' : p.c);
    circle(ctx, x + 10 * s, p.y - 33 * s, 6 * s, i % 2 ? '#ffffff' : p.c);
  }
}

function crate(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 22 * s, 30 * s);
  roundRect(ctx, p.x - 30 * s, p.y - 20 * s, 60 * s, 42 * s, 4 * s, p.c);
  for (let i = 0; i < 3; i++) {
    line(ctx, p.x - 30 * s, p.y - 6 * s + i * 13 * s, p.x + 30 * s, p.y - 6 * s + i * 13 * s, 3 * s, shade(p.c, -45));
  }
  line(ctx, p.x - 10 * s, p.y - 20 * s, p.x - 10 * s, p.y + 22 * s, 3 * s, shade(p.c, -45));
  line(ctx, p.x + 10 * s, p.y - 20 * s, p.x + 10 * s, p.y + 22 * s, 3 * s, shade(p.c, -45));
}

function jar(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 28 * s, 20 * s);
  ellipse(ctx, p.x, p.y + 4 * s, 20 * s, 24 * s, p.c);
  ellipse(ctx, p.x - 6 * s, p.y - 4 * s, 6 * s, 12 * s, shade(p.c, 45));
  roundRect(ctx, p.x - 10 * s, p.y - 28 * s, 20 * s, 10 * s, 3 * s, shade(p.c, -35));
  if (p.c2) {
    ctx.strokeStyle = p.c2;
    ctx.lineWidth = 4 * s;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 8 * s, 19 * s, 7 * s, 0, 0, Math.PI);
    ctx.stroke();
  }
}

function cat(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  shadow(ctx, p.x, p.y + 16 * s, 24 * s);
  ellipse(ctx, p.x, p.y + 4 * s, 22 * s, 13 * s, p.c);
  circle(ctx, p.x + 20 * dir * s, p.y - 6 * s, 10 * s, p.c);
  poly(ctx, [[p.x + 13 * dir * s, p.y - 13 * s], [p.x + 17 * dir * s, p.y - 22 * s], [p.x + 20 * dir * s, p.y - 13 * s]], shade(p.c, -20));
  poly(ctx, [[p.x + 22 * dir * s, p.y - 13 * s], [p.x + 27 * dir * s, p.y - 21 * s], [p.x + 29 * dir * s, p.y - 12 * s]], shade(p.c, -20));
  ctx.strokeStyle = shade(p.c, -25);
  ctx.lineWidth = 5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x - 20 * dir * s, p.y + 2 * s);
  ctx.quadraticCurveTo(p.x - 34 * dir * s, p.y - 12 * s, p.x - 28 * dir * s, p.y - 24 * s);
  ctx.stroke();
  circle(ctx, p.x + 23 * dir * s, p.y - 7 * s, 1.8 * s, '#222222');
  if (p.c2) ellipse(ctx, p.x - 4 * s, p.y, 8 * s, 6 * s, p.c2);
}

function tree(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 52 * s, 30 * s);
  poly(ctx, [[p.x - 6 * s, p.y + 52 * s], [p.x + 6 * s, p.y + 52 * s],
    [p.x + 3 * s, p.y - 6 * s], [p.x - 3 * s, p.y - 6 * s]], '#7a5a38');
  circle(ctx, p.x, p.y - 34 * s, 34 * s, p.c);
  circle(ctx, p.x - 26 * s, p.y - 14 * s, 24 * s, shade(p.c, -18));
  circle(ctx, p.x + 26 * s, p.y - 14 * s, 24 * s, shade(p.c, 14));
  circle(ctx, p.x - 10 * s, p.y - 44 * s, 16 * s, shade(p.c, 30));
  if (p.c2) {
    const spots = [[-18, -30], [8, -48], [22, -18], [-4, -16], [14, -34]];
    for (const [dx, dy] of spots) circle(ctx, p.x + dx * s, p.y + dy * s, 4.5 * s, p.c2);
  }
}

function palm(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  ctx.strokeStyle = '#8a6a45';
  ctx.lineWidth = 8 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + 56 * s);
  ctx.quadraticCurveTo(p.x + 6 * dir * s, p.y, p.x + 20 * dir * s, p.y - 44 * s);
  ctx.stroke();
  const topX = p.x + 20 * dir * s;
  const topY = p.y - 44 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    ctx.strokeStyle = i % 2 ? '#3e9b4f' : '#2f7d3e';
    ctx.lineWidth = 6 * s;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.quadraticCurveTo(topX + Math.cos(a) * 34 * s, topY - Math.sin(a) * 30 * s - 8 * s,
      topX + Math.cos(a) * 52 * s, topY - Math.sin(a) * 34 * s + 16 * s);
    ctx.stroke();
  }
  circle(ctx, topX - 6 * s, topY + 6 * s, 6 * s, '#7a5a38');
  circle(ctx, topX + 6 * s, topY + 7 * s, 6 * s, '#8a6a45');
}

function house(ctx, p) {
  const s = p.s;
  roundRect(ctx, p.x - 44 * s, p.y - 6 * s, 88 * s, 56 * s, 3 * s, p.c2 || '#f3e2c2');
  poly(ctx, [[p.x - 54 * s, p.y - 4 * s], [p.x + 54 * s, p.y - 4 * s], [p.x, p.y - 46 * s]], p.c);
  poly(ctx, [[p.x - 54 * s, p.y - 4 * s], [p.x, p.y - 46 * s], [p.x, p.y - 4 * s]], shade(p.c, 22));
  roundRect(ctx, p.x - 10 * s, p.y + 16 * s, 20 * s, 34 * s, 3 * s, '#7a5a38');
  roundRect(ctx, p.x - 34 * s, p.y + 8 * s, 16 * s, 16 * s, 2 * s, '#ffe9a8');
  roundRect(ctx, p.x + 18 * s, p.y + 8 * s, 16 * s, 16 * s, 2 * s, '#ffe9a8');
  line(ctx, p.x - 26 * s, p.y + 8 * s, p.x - 26 * s, p.y + 24 * s, 2.5 * s, '#7a5a38');
  line(ctx, p.x + 26 * s, p.y + 8 * s, p.x + 26 * s, p.y + 24 * s, 2.5 * s, '#7a5a38');
}

function boat(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  ellipse(ctx, p.x, p.y + 30 * s, 56 * s, 7 * s, 'rgba(20,80,110,0.25)');
  poly(ctx, [[p.x - 58 * s, p.y + 4 * s], [p.x + 58 * s, p.y + 4 * s],
    [p.x + 38 * s, p.y + 28 * s], [p.x - 38 * s, p.y + 28 * s]], p.c);
  poly(ctx, [[p.x - 58 * s, p.y + 4 * s], [p.x + 58 * s, p.y + 4 * s],
    [p.x + 52 * s, p.y + 13 * s], [p.x - 52 * s, p.y + 13 * s]], p.c2 || '#ffffff');
  poly(ctx, [[p.x + 58 * s, p.y + 4 * s], [p.x + 72 * dir * s, p.y - 14 * s], [p.x + 44 * s, p.y + 4 * s]], shade(p.c, -30));
  line(ctx, p.x - 6 * s, p.y + 4 * s, p.x - 6 * s, p.y - 58 * s, 4 * s, '#7a5a38');
  poly(ctx, [[p.x - 4 * s, p.y - 56 * s], [p.x - 4 * s, p.y - 6 * s], [p.x + 34 * dir * s, p.y - 6 * s]], '#fdf6e3');
  poly(ctx, [[p.x - 8 * s, p.y - 50 * s], [p.x - 8 * s, p.y - 6 * s], [p.x - 30 * dir * s, p.y - 6 * s]], shade(p.c, 45));
  // outrigger float
  line(ctx, p.x - 30 * s, p.y + 10 * s, p.x - 44 * s, p.y + 30 * s, 3.5 * s, '#7a5a38');
  line(ctx, p.x + 26 * s, p.y + 10 * s, p.x + 12 * s, p.y + 30 * s, 3.5 * s, '#7a5a38');
  roundRect(ctx, p.x - 48 * s, p.y + 28 * s, 64 * s, 7 * s, 3.5 * s, shade(p.c, -20));
  if (p.n) { // flag on the mast
    poly(ctx, [[p.x - 6 * s, p.y - 58 * s], [p.x + 16 * dir * s, p.y - 52 * s], [p.x - 6 * s, p.y - 46 * s]], '#e4572e');
  }
}

function lantern(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y - 34 * s, p.x, p.y - 16 * s, 2.5 * s, '#5a4632');
  ellipse(ctx, p.x, p.y + 2 * s, 17 * s, 20 * s, p.c);
  ellipse(ctx, p.x - 5 * s, p.y - 4 * s, 5 * s, 11 * s, shade(p.c, 60));
  for (const dx of [-11, 0, 11]) {
    ctx.strokeStyle = shade(p.c, -45);
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 2 * s, Math.abs(dx) * s + 2 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, p.x - 8 * s, p.y - 20 * s, 16 * s, 6 * s, 2 * s, '#8a6a45');
  line(ctx, p.x, p.y + 22 * s, p.x, p.y + 34 * s, 3 * s, shade(p.c, -30));
}

function lampPost(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y + 52 * s, p.x, p.y - 34 * s, 5 * s, '#3f4a52');
  circle(ctx, p.x, p.y - 44 * s, 13 * s, p.c || '#ffd76a');
  circle(ctx, p.x - 4 * s, p.y - 48 * s, 4.5 * s, '#fff3c4');
  poly(ctx, [[p.x - 15 * s, p.y - 52 * s], [p.x + 15 * s, p.y - 52 * s], [p.x, p.y - 66 * s]], '#3f4a52');
  roundRect(ctx, p.x - 9 * s, p.y + 46 * s, 18 * s, 8 * s, 3 * s, '#3f4a52');
}

function duck(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  ellipse(ctx, p.x, p.y + 14 * s, 20 * s, 4 * s, 'rgba(20,80,110,0.2)');
  ellipse(ctx, p.x, p.y + 2 * s, 20 * s, 12 * s, p.c);
  circle(ctx, p.x + 17 * dir * s, p.y - 10 * s, 8.5 * s, shade(p.c, 12));
  poly(ctx, [[p.x + 24 * dir * s, p.y - 11 * s], [p.x + 34 * dir * s, p.y - 8 * s],
    [p.x + 24 * dir * s, p.y - 5 * s]], '#f2a03d');
  ellipse(ctx, p.x - 3 * s, p.y, 11 * s, 6 * s, shade(p.c, -30));
  poly(ctx, [[p.x - 18 * dir * s, p.y - 2 * s], [p.x - 28 * dir * s, p.y - 10 * s],
    [p.x - 24 * dir * s, p.y + 4 * s]], shade(p.c, -18));
  circle(ctx, p.x + 19 * dir * s, p.y - 12 * s, 1.8 * s, '#222222');
}

function kite(ctx, p) {
  const s = p.s;
  poly(ctx, [[p.x, p.y - 30 * s], [p.x + 20 * s, p.y], [p.x, p.y + 34 * s], [p.x - 20 * s, p.y]], p.c);
  poly(ctx, [[p.x, p.y - 30 * s], [p.x + 20 * s, p.y], [p.x, p.y]], shade(p.c, 40));
  poly(ctx, [[p.x, p.y + 34 * s], [p.x - 20 * s, p.y], [p.x, p.y]], shade(p.c, -30));
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + 34 * s);
  ctx.quadraticCurveTo(p.x + 14 * s, p.y + 52 * s, p.x + 2 * s, p.y + 70 * s);
  ctx.stroke();
  for (let i = 0; i < 3; i++) {
    const y = p.y + (44 + i * 11) * s;
    poly(ctx, [[p.x + 6 * s, y], [p.x + 16 * s, y - 4 * s], [p.x + 15 * s, y + 5 * s]], i % 2 ? '#f2b134' : '#e4572e');
  }
}

function balloon(ctx, p) {
  const s = p.s;
  ellipse(ctx, p.x, p.y - 14 * s, 18 * s, 23 * s, p.c);
  ellipse(ctx, p.x - 6 * s, p.y - 24 * s, 5 * s, 9 * s, shade(p.c, 65));
  poly(ctx, [[p.x - 4 * s, p.y + 8 * s], [p.x + 4 * s, p.y + 8 * s], [p.x, p.y + 15 * s]], shade(p.c, -35));
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 1.8 * s;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y + 15 * s);
  ctx.quadraticCurveTo(p.x - 8 * s, p.y + 30 * s, p.x + 2 * s, p.y + 44 * s);
  ctx.stroke();
}

function trainCar(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 44 * s, 62 * s);
  roundRect(ctx, p.x - 62 * s, p.y - 34 * s, 124 * s, 62 * s, 8 * s, p.c);
  roundRect(ctx, p.x - 62 * s, p.y - 34 * s, 124 * s, 14 * s, 7 * s, shade(p.c, -35));
  roundRect(ctx, p.x - 62 * s, p.y + 12 * s, 124 * s, 10 * s, 4 * s, p.c2 || '#f2b134');
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, p.x - 50 * s + i * 28 * s, p.y - 14 * s, 20 * s, 20 * s, 3 * s, '#dff2f7');
  }
  circle(ctx, p.x - 40 * s, p.y + 36 * s, 11 * s, '#333a40');
  circle(ctx, p.x + 40 * s, p.y + 36 * s, 11 * s, '#333a40');
  circle(ctx, p.x - 40 * s, p.y + 36 * s, 4.5 * s, '#8a97a3');
  circle(ctx, p.x + 40 * s, p.y + 36 * s, 4.5 * s, '#8a97a3');
  if (p.n) { // smokestack puff
    roundRect(ctx, p.x + 44 * s, p.y - 52 * s, 14 * s, 20 * s, 3 * s, '#333a40');
    circle(ctx, p.x + 58 * s, p.y - 60 * s, 10 * s, 'rgba(255,255,255,0.85)');
    circle(ctx, p.x + 74 * s, p.y - 70 * s, 13 * s, 'rgba(255,255,255,0.7)');
  }
}

function suitcase(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 24 * s, 28 * s);
  roundRect(ctx, p.x - 28 * s, p.y - 18 * s, 56 * s, 42 * s, 6 * s, p.c);
  roundRect(ctx, p.x - 28 * s, p.y - 4 * s, 56 * s, 7 * s, 3 * s, shade(p.c, -40));
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.roundRect(p.x - 11 * s, p.y - 30 * s, 22 * s, 14 * s, 6 * s);
  ctx.stroke();
  if (p.c2) roundRect(ctx, p.x + 8 * s, p.y + 6 * s, 14 * s, 10 * s, 2 * s, p.c2);
}

function clockPost(ctx, p) {
  const s = p.s;
  line(ctx, p.x, p.y + 54 * s, p.x, p.y - 18 * s, 6 * s, '#3f4a52');
  circle(ctx, p.x, p.y - 36 * s, 24 * s, '#fdf6e3');
  ctx.strokeStyle = '#3f4a52';
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.arc(p.x, p.y - 36 * s, 24 * s, 0, Math.PI * 2);
  ctx.stroke();
  const hour = (p.n || 7) % 12;
  const ha = (hour / 12) * Math.PI * 2 - Math.PI / 2;
  line(ctx, p.x, p.y - 36 * s, p.x + Math.cos(ha) * 12 * s, p.y - 36 * s + Math.sin(ha) * 12 * s, 4 * s, '#333a40');
  line(ctx, p.x, p.y - 36 * s, p.x + 4 * s, p.y - 52 * s, 3 * s, '#333a40');
  circle(ctx, p.x, p.y - 36 * s, 3 * s, '#e4572e');
}

function tableSet(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 36 * s, 44 * s);
  roundRect(ctx, p.x - 42 * s, p.y - 6 * s, 84 * s, 10 * s, 4 * s, '#a9743f');
  line(ctx, p.x - 34 * s, p.y + 4 * s, p.x - 34 * s, p.y + 36 * s, 5 * s, '#7a5a38');
  line(ctx, p.x + 34 * s, p.y + 4 * s, p.x + 34 * s, p.y + 36 * s, 5 * s, '#7a5a38');
  // teapot and cups on top
  ellipse(ctx, p.x - 16 * s, p.y - 16 * s, 13 * s, 10 * s, p.c);
  circle(ctx, p.x - 16 * s, p.y - 27 * s, 4 * s, shade(p.c, -30));
  poly(ctx, [[p.x - 28 * s, p.y - 20 * s], [p.x - 38 * s, p.y - 26 * s], [p.x - 27 * s, p.y - 12 * s]], shade(p.c, -20));
  for (const dx of [8, 26]) {
    roundRect(ctx, p.x + (dx - 7) * s, p.y - 18 * s, 14 * s, 11 * s, 3 * s, '#fdf6e3');
    ellipse(ctx, p.x + dx * s, p.y - 18 * s, 7 * s, 2.6 * s, '#6b4226');
  }
  if (p.n) { // steam curls
    ctx.strokeStyle = 'rgba(255,255,255,0.8)';
    ctx.lineWidth = 2.5 * s;
    for (const dx of [8, 26]) {
      ctx.beginPath();
      ctx.moveTo(p.x + dx * s, p.y - 24 * s);
      ctx.quadraticCurveTo(p.x + (dx + 4) * s, p.y - 34 * s, p.x + dx * s, p.y - 44 * s);
      ctx.stroke();
    }
  }
}

function teaBush(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 24 * s, 40 * s);
  ellipse(ctx, p.x, p.y + 4 * s, 44 * s, 24 * s, p.c);
  ellipse(ctx, p.x - 22 * s, p.y - 8 * s, 26 * s, 17 * s, shade(p.c, 16));
  ellipse(ctx, p.x + 22 * s, p.y - 8 * s, 26 * s, 17 * s, shade(p.c, -12));
  ellipse(ctx, p.x, p.y - 16 * s, 28 * s, 15 * s, shade(p.c, 30));
  const dots = [[-28, -6], [-8, -18], [14, -12], [30, -2], [2, -2], [-16, 4]];
  for (const [dx, dy] of dots) circle(ctx, p.x + dx * s, p.y + dy * s, 3 * s, shade(p.c, 55));
  if (p.c2) circle(ctx, p.x + 10 * s, p.y - 20 * s, 4.5 * s, p.c2);
}

function ferris(ctx, p) {
  const s = p.s;
  line(ctx, p.x - 34 * s, p.y + 78 * s, p.x, p.y, 6 * s, '#5a6a75');
  line(ctx, p.x + 34 * s, p.y + 78 * s, p.x, p.y, 6 * s, '#5a6a75');
  ctx.strokeStyle = p.c;
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.arc(p.x, p.y, 64 * s, 0, Math.PI * 2);
  ctx.stroke();
  const cabins = p.n || 8;
  for (let i = 0; i < cabins; i++) {
    const a = (i / cabins) * Math.PI * 2 + 0.4;
    const cx = p.x + Math.cos(a) * 64 * s;
    const cy = p.y + Math.sin(a) * 64 * s;
    line(ctx, p.x, p.y, cx, cy, 2.5 * s, shade(p.c, -30));
    roundRect(ctx, cx - 10 * s, cy - 2 * s, 20 * s, 16 * s, 5 * s,
      ['#e4572e', '#f2b134', '#2a9d8f', '#d94f70'][i % 4]);
  }
  circle(ctx, p.x, p.y, 8 * s, '#f2b134');
}

function tent(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 46 * s, 52 * s);
  for (let i = 0; i < 6; i++) {
    const x1 = p.x - 54 * s + i * 18 * s;
    poly(ctx, [[x1, p.y + 44 * s], [x1 + 18 * s, p.y + 44 * s], [p.x, p.y - 40 * s]],
      i % 2 ? '#ffffff' : p.c);
  }
  poly(ctx, [[p.x - 13 * s, p.y + 44 * s], [p.x + 13 * s, p.y + 44 * s], [p.x, p.y + 2 * s]], '#4a3220');
  line(ctx, p.x, p.y - 40 * s, p.x, p.y - 58 * s, 3.5 * s, '#7a5a38');
  if (p.n) poly(ctx, [[p.x, p.y - 58 * s], [p.x + 22 * s, p.y - 52 * s], [p.x, p.y - 46 * s]], '#f2b134');
}

function tireStack(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 26 * s, 30 * s);
  const count = p.n || 3;
  for (let i = 0; i < count; i++) {
    const y = p.y + 14 * s - i * 17 * s;
    ellipse(ctx, p.x, y, 28 * s, 12 * s, '#333a40');
    ellipse(ctx, p.x, y - 3 * s, 15 * s, 6 * s, '#57636d');
    ellipse(ctx, p.x, y - 3 * s, 8 * s, 3.4 * s, '#22282e');
  }
  if (p.c) circle(ctx, p.x + 18 * s, p.y - count * 17 * s + 8 * s, 5 * s, p.c);
}

function becak(ctx, p) {
  const s = p.s;
  const dir = p.flip ? -1 : 1;
  shadow(ctx, p.x, p.y + 40 * s, 52 * s);
  // passenger bench with canopy, driver saddle behind, three wheels.
  roundRect(ctx, p.x - 44 * s, p.y - 2 * s, 62 * s, 26 * s, 6 * s, p.c);
  roundRect(ctx, p.x - 44 * s, p.y - 2 * s, 62 * s, 9 * s, 4 * s, shade(p.c, 35));
  ctx.fillStyle = p.c2 || '#f2b134';
  ctx.beginPath();
  ctx.arc(p.x - 14 * s, p.y - 4 * s, 34 * s, Math.PI, 0);
  ctx.fill();
  ctx.fillStyle = shade(p.c2 || '#f2b134', -30);
  ctx.beginPath();
  ctx.arc(p.x - 14 * s, p.y - 4 * s, 34 * s, Math.PI * 1.5, 0);
  ctx.fill();
  line(ctx, p.x + 18 * s, p.y + 12 * s, p.x + 44 * dir * s, p.y + 26 * s, 5 * s, '#3f4a52');
  roundRect(ctx, p.x + 34 * dir * s - 10 * s, p.y - 8 * s, 20 * s, 7 * s, 3 * s, '#5a4632');
  for (const [dx, r] of [[-34, 15], [8, 15], [44, 17]]) {
    circle(ctx, p.x + dx * dir * s, p.y + 34 * s, r * s, '#2c333a');
    circle(ctx, p.x + dx * dir * s, p.y + 34 * s, (r - 5) * s, '#cfd8de');
    circle(ctx, p.x + dx * dir * s, p.y + 34 * s, 3.5 * s, '#2c333a');
  }
}

function flowerPot(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 26 * s, 20 * s);
  poly(ctx, [[p.x - 16 * s, p.y + 2 * s], [p.x + 16 * s, p.y + 2 * s],
    [p.x + 12 * s, p.y + 26 * s], [p.x - 12 * s, p.y + 26 * s]], '#c1653a');
  roundRect(ctx, p.x - 18 * s, p.y - 4 * s, 36 * s, 9 * s, 3 * s, '#a9512c');
  for (const [dx, dy] of [[-10, -16], [0, -24], [11, -15], [-4, -10], [7, -8]]) {
    line(ctx, p.x, p.y - 2 * s, p.x + dx * s, p.y + dy * s, 3 * s, '#3e9b4f');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      circle(ctx, p.x + dx * s + Math.cos(a) * 5 * s, p.y + dy * s + Math.sin(a) * 5 * s, 4 * s, p.c);
    }
    circle(ctx, p.x + dx * s, p.y + dy * s, 3.4 * s, '#f2b134');
  }
}

function bucket(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 24 * s, 22 * s);
  poly(ctx, [[p.x - 20 * s, p.y - 14 * s], [p.x + 20 * s, p.y - 14 * s],
    [p.x + 15 * s, p.y + 24 * s], [p.x - 15 * s, p.y + 24 * s]], p.c);
  ellipse(ctx, p.x, p.y - 14 * s, 20 * s, 6 * s, shade(p.c, 40));
  if (p.c2) { // fish tails poking out
    poly(ctx, [[p.x - 8 * s, p.y - 16 * s], [p.x - 16 * s, p.y - 30 * s], [p.x - 2 * s, p.y - 28 * s]], p.c2);
    poly(ctx, [[p.x + 8 * s, p.y - 16 * s], [p.x + 16 * s, p.y - 28 * s], [p.x + 2 * s, p.y - 27 * s]], shade(p.c2, -25));
  }
}

function netRack(ctx, p) {
  const s = p.s;
  line(ctx, p.x - 40 * s, p.y + 44 * s, p.x - 40 * s, p.y - 34 * s, 5 * s, '#7a5a38');
  line(ctx, p.x + 40 * s, p.y + 44 * s, p.x + 40 * s, p.y - 34 * s, 5 * s, '#7a5a38');
  line(ctx, p.x - 44 * s, p.y - 34 * s, p.x + 44 * s, p.y - 34 * s, 4 * s, '#7a5a38');
  ctx.strokeStyle = 'rgba(90,70,50,0.55)';
  ctx.lineWidth = 1.6 * s;
  for (let i = 0; i <= 8; i++) {
    line(ctx, p.x - 40 * s + i * 10 * s, p.y - 34 * s, p.x - 34 * s + i * 10 * s, p.y + 30 * s, 1.6 * s, 'rgba(90,70,50,0.55)');
  }
  for (let i = 0; i <= 6; i++) {
    line(ctx, p.x - 42 * s, p.y - 34 * s + i * 11 * s, p.x + 42 * s, p.y - 28 * s + i * 11 * s, 1.6 * s, 'rgba(90,70,50,0.55)');
  }
  if (p.c) for (const dx of [-26, 0, 26]) circle(ctx, p.x + dx * s, p.y - 38 * s, 5 * s, p.c);
}

function scarecrow(ctx, p) {
  const s = p.s;
  shadow(ctx, p.x, p.y + 52 * s, 24 * s);
  line(ctx, p.x, p.y + 52 * s, p.x, p.y - 30 * s, 6 * s, '#7a5a38');
  line(ctx, p.x - 34 * s, p.y - 14 * s, p.x + 34 * s, p.y - 20 * s, 5 * s, '#7a5a38');
  roundRect(ctx, p.x - 15 * s, p.y - 26 * s, 30 * s, 40 * s, 6 * s, p.c);
  line(ctx, p.x - 15 * s, p.y - 16 * s, p.x - 34 * s, p.y - 12 * s, 9 * s, shade(p.c, -20));
  line(ctx, p.x + 15 * s, p.y - 18 * s, p.x + 34 * s, p.y - 22 * s, 9 * s, shade(p.c, -20));
  circle(ctx, p.x, p.y - 40 * s, 13 * s, '#e8cf9a');
  poly(ctx, [[p.x - 22 * s, p.y - 46 * s], [p.x + 22 * s, p.y - 46 * s], [p.x, p.y - 64 * s]], '#e3c878');
  circle(ctx, p.x - 4 * s, p.y - 41 * s, 1.8 * s, '#333333');
  circle(ctx, p.x + 4 * s, p.y - 41 * s, 1.8 * s, '#333333');
  if (p.c2) roundRect(ctx, p.x - 15 * s, p.y + 2 * s, 30 * s, 8 * s, 3 * s, p.c2);
}

const PAINTERS = {
  fruit: fruitPile, umbrella, person, bird, sign, stall, crate, jar, cat,
  tree, palm, house, boat, lantern, lamp: lampPost, duck, kite, balloon,
  train: trainCar, suitcase, clock: clockPost, table: tableSet,
  bush: teaBush, ferris, tent, tires: tireStack, becak, flowers: flowerPot,
  bucket, net: netRack, scarecrow,
};

export function drawProp(ctx, prop) {
  const painter = PAINTERS[prop.t];
  if (painter) painter(ctx, prop);
}

export function propRadius(prop) {
  const base = {
    fruit: 40, umbrella: 54, person: 34, bird: 26, sign: 46, stall: 64,
    crate: 36, jar: 28, cat: 34, tree: 52, palm: 56, house: 58, boat: 66,
    lantern: 26, lamp: 30, duck: 30, kite: 36, balloon: 30, train: 70,
    suitcase: 34, clock: 32, table: 48, bush: 48, ferris: 80, tent: 60,
    tires: 36, becak: 58, flowers: 28, bucket: 28, net: 52, scarecrow: 44,
  }[prop.t] || 36;
  return base * prop.s;
}

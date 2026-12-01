// The charted sea: deep teal gradient, faint chart grid, slow swell
// ellipses, and the foreground — a drifting wooden barrel with its
// ripple rings at the bottom of the frame.

import { COLORS, H, SKY_H, W, mulberry32 } from './utils.js';

const SWELLS = (() => {
  const rnd = mulberry32(77);
  const out = [];
  for (let i = 0; i < 9; i++) {
    out.push({ x: 60 + rnd() * (W - 120), y: SKY_H + 60 + rnd() * (H - SKY_H - 140), rx: 90 + rnd() * 130, ry: 9 + rnd() * 8 });
  }
  return out;
})();

export function drawSea(ctx, t) {
  const g = ctx.createLinearGradient(0, SKY_H, 0, H);
  g.addColorStop(0, COLORS.seaDeep);
  g.addColorStop(0.55, '#0E2E3B');
  g.addColorStop(1, COLORS.seaDark);
  ctx.fillStyle = g;
  ctx.fillRect(0, SKY_H, W, H - SKY_H);
  // Faint chart grid.
  ctx.save();
  ctx.strokeStyle = 'rgba(242,227,179,0.06)';
  ctx.lineWidth = 1;
  for (let x = 64; x < W; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, SKY_H);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = SKY_H + 64; y < H; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.restore();
  // Slow swell: ellipses breathing with time t.
  ctx.save();
  ctx.fillStyle = 'rgba(20,60,75,0.55)';
  for (let i = 0; i < SWELLS.length; i++) {
    const s = SWELLS[i];
    const breathe = 1 + 0.06 * Math.sin(t * 0.001 + i * 1.7);
    ctx.beginPath();
    ctx.ellipse(s.x, s.y, s.rx * breathe, s.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** Concentric ripple rings on the water. */
export function drawRipples(ctx, x, y, rx, ry, n = 3) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242,227,179,0.45)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= n; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx * i / n, ry * i / n, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

/** A drifting wooden barrel, seen from the side, with ripple rings. */
export function drawBarrel(ctx, x, y) {
  drawRipples(ctx, x, y + 26, 78, 14);
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#7A5230';
  ctx.beginPath();
  ctx.ellipse(0, 0, 46, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8F6138';
  ctx.beginPath();
  ctx.ellipse(0, -6, 46, 24, 0, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#3A2415';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 46, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-46, -2);
  ctx.lineTo(46, -2);
  ctx.moveTo(-40, 12);
  ctx.lineTo(40, 12);
  ctx.stroke();
  ctx.restore();
}

// Night sky: violet gradient, scattered stars, a full moon with a
// warm halo, and the ember horizon line. The moon is always drawn
// whole, well inside the frame — never clipped by the top edge.

import { COLORS, H, SKY_H, W, mulberry32 } from './utils.js';

const STARS = (() => {
  const rnd = mulberry32(20261130);
  const out = [];
  for (let i = 0; i < 90; i++) {
    out.push({ x: rnd() * W, y: rnd() * (SKY_H - 8) + 4, r: 0.7 + rnd() * 1.3, a: 0.35 + rnd() * 0.6 });
  }
  return out;
})();

export function drawSky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, SKY_H);
  g.addColorStop(0, COLORS.skyTop);
  g.addColorStop(1, COLORS.skyBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SKY_H);
  for (const s of STARS) {
    ctx.save();
    ctx.globalAlpha = s.a;
    ctx.fillStyle = '#FFF6D8';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  // Ember line where sky meets sea.
  ctx.fillStyle = COLORS.ember;
  ctx.fillRect(0, SKY_H - 2, W, 3);
}

/** Full moon with halo glow and craters. Centre (x,y), radius r. */
export function drawMoon(ctx, x, y, r) {
  ctx.save();
  const halo = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 2.4);
  halo.addColorStop(0, 'rgba(242,227,179,0.55)');
  halo.addColorStop(0.45, 'rgba(242,227,179,0.18)');
  halo.addColorStop(1, 'rgba(242,227,179,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#F6EBC4';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(190,170,120,0.55)';
  for (const [dx, dy, cr] of [[-0.35, -0.2, 0.16], [0.3, 0.25, 0.2], [0.05, -0.45, 0.11], [-0.1, 0.4, 0.09]]) {
    ctx.beginPath();
    ctx.arc(x + dx * r, y + dy * r, cr * r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

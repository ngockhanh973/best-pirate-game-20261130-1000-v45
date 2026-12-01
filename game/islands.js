// Islands: the named cay on the chart and the far silhouette on
// the horizon. Both sit on the horizon line so they never fight
// the ship or the rings for attention.

import { SKY_H } from './utils.js';
import { FONT_MED, text } from './text.js';
import { COLORS } from './utils.js';

/** Marrow Cay — the low sand bar with three dark rocks. */
export function drawMarrowCay(ctx) {
  ctx.save();
  ctx.fillStyle = '#C9B078';
  ctx.beginPath();
  ctx.ellipse(120, 244, 92, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3A2A18';
  for (const dx of [-48, 0, 48]) {
    ctx.beginPath();
    ctx.arc(120 + dx, 244, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  text(ctx, 'MARROW CAY', 32, 222, FONT_MED, COLORS.parch, 'left');
}

/** A far islet silhouette on the horizon, right of centre. */
export function drawFarIslet(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(16,32,44,0.9)';
  ctx.beginPath();
  ctx.moveTo(1000, SKY_H);
  ctx.quadraticCurveTo(1030, SKY_H - 26, 1062, SKY_H);
  ctx.quadraticCurveTo(1090, SKY_H - 14, 1120, SKY_H);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

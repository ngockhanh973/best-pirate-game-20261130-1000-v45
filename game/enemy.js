// The CRIMSON SLOOP: one tall red triangular sail on the horizon,
// and — this is the point — a solid dark hull trapezoid under it, so
// the enemy reads as a ship at thumbnail size, not a red triangle.

import { COLORS } from './utils.js';
import { FONT_MED, text } from './text.js';

/**
 * Enemy sloop. Sail apex at (x, y), base width `w`, hull below the
 * base. `scale` shrinks the whole ship for the port scene.
 */
export function drawEnemy(ctx, x, y, w, scale = 1) {
  const baseY = y + 185 * scale;
  const hullH = 30 * scale;
  ctx.save();
  // Red triangular sail.
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - w / 2, baseY);
  ctx.lineTo(x + w / 2, baseY);
  ctx.closePath();
  ctx.fillStyle = COLORS.redSail;
  ctx.fill();
  ctx.strokeStyle = COLORS.redDark;
  ctx.lineWidth = 2;
  ctx.stroke();
  // Sail shading: a darker red fold on the right half.
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w / 2, baseY);
  ctx.lineTo(x + w * 0.12, baseY);
  ctx.closePath();
  ctx.fillStyle = 'rgba(142,47,34,0.55)';
  ctx.fill();
  // Mast.
  ctx.strokeStyle = '#2E1A10';
  ctx.lineWidth = 3 * scale;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, baseY + hullH);
  ctx.stroke();
  // Dark hull: a trapezoid, clearly darker than the sail above it.
  ctx.beginPath();
  ctx.moveTo(x - w * 0.52, baseY);
  ctx.lineTo(x + w * 0.52, baseY);
  ctx.lineTo(x + w * 0.4, baseY + hullH);
  ctx.lineTo(x - w * 0.4, baseY + hullH);
  ctx.closePath();
  ctx.fillStyle = COLORS.enemyHull;
  ctx.fill();
  ctx.strokeStyle = '#120A05';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Gold trim on the hull top edge + two gun ports.
  ctx.strokeStyle = COLORS.hullTrim;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - w * 0.52, baseY);
  ctx.lineTo(x + w * 0.52, baseY);
  ctx.stroke();
  ctx.fillStyle = '#E8A93D';
  for (const gx of [-0.22, 0.22]) {
    ctx.beginPath();
    ctx.arc(x + gx * w, baseY + hullH * 0.55, 4 * scale, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  return { baseY, hullBottom: baseY + hullH };
}

/** The enemy's name, centred under its hull with room to breathe. */
export function enemyLabel(ctx, x, y) {
  text(ctx, 'CRIMSON SLOOP', x, y, FONT_MED, COLORS.parch, 'center');
}

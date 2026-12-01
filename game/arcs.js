// Cannon arcs and the target rings. The red dashed arc is the miss:
// it bends with the heel and flies past the rings to the red X. The
// gold arc is the hit: it leaves the muzzle, lobs high with its apex
// about three-fifths along, and drops dead centre on the rings.

import { COLORS, GOLD_CTRL, MUZZLE, RED_CTRL, RED_END, RINGS } from './utils.js';
import { FONT_MED, text } from './text.js';

/** Three concentric target rings on the water. */
export function drawRings(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242,227,179,0.85)';
  for (const r of RINGS.r) {
    ctx.lineWidth = r === RINGS.r[0] ? 2 : 2.5;
    ctx.beginPath();
    ctx.arc(RINGS.x, RINGS.y, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = COLORS.redSail;
  ctx.beginPath();
  ctx.arc(RINGS.x, RINGS.y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** The red X the miss arc is flying to, high on the right. */
export function drawRedX(ctx) {
  ctx.save();
  ctx.strokeStyle = COLORS.redSail;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(RED_END.x, RED_END.y, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(RED_END.x - 8, RED_END.y - 8);
  ctx.lineTo(RED_END.x + 8, RED_END.y + 8);
  ctx.moveTo(RED_END.x + 8, RED_END.y - 8);
  ctx.lineTo(RED_END.x - 8, RED_END.y + 8);
  ctx.stroke();
  ctx.restore();
}

/** "GULLREST" — the port the red X hangs over, kept clear of the X. */
export function drawGullrest(ctx) {
  text(ctx, 'GULLREST', 700, 112, FONT_MED, COLORS.parch, 'right');
}

/** The red dashed miss arc: muzzle to the red X. */
export function drawRedArc(ctx) {
  ctx.save();
  ctx.strokeStyle = COLORS.redSail;
  ctx.lineWidth = 5;
  ctx.setLineDash([16, 12]);
  ctx.beginPath();
  ctx.moveTo(MUZZLE.x + 7, MUZZLE.y);
  ctx.quadraticCurveTo(RED_CTRL.x, RED_CTRL.y, RED_END.x, RED_END.y);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/** The gold fire arc: muzzle up over the rings, landing dead centre. */
export function drawGoldArc(ctx) {
  ctx.save();
  ctx.strokeStyle = COLORS.goldArc;
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(MUZZLE.x, MUZZLE.y);
  ctx.quadraticCurveTo(GOLD_CTRL.x, GOLD_CTRL.y, RINGS.x, RINGS.y);
  ctx.stroke();
  // Impact dot where the shot lands.
  ctx.fillStyle = COLORS.goldArc;
  ctx.beginPath();
  ctx.arc(RINGS.x, RINGS.y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8A5A00';
  ctx.beginPath();
  ctx.arc(RINGS.x, RINGS.y, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// LANTERNDUSK herself: three billowing rectangular sails, a thick
// hull with a gold deck trim and eight cannon mouths, heeled over so
// the deck slopes. Drawn in local coordinates, then rotated by the
// live heel so the slope is real, not painted on.

import { COLORS, deg } from './utils.js';
import { FONT_MED, text } from './text.js';

/** The player ship, centre (cx,cy), heeled `heelDeg` degrees. */
export function drawShip(ctx, cx, cy, heelDeg, t, showLabel = true) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-deg(heelDeg));
  drawSails(ctx, t);
  drawHull(ctx);
  ctx.restore();
  if (showLabel) text(ctx, 'LANTERNDUSK', cx - 10, cy + 140, FONT_MED, COLORS.parch, 'center');
}

function drawSails(ctx, t) {
  const sails = [
    { x: -232, w: 108, top: -196, belly: 10 },
    { x: -108, w: 118, top: -208, belly: 12 },
    { x: 26, w: 108, top: -196, belly: 10 },
  ];
  for (const s of sails) {
    ctx.save();
    // Sail cloth: a tall rectangle with an arched top, cream with a
    // shaded belly on the right half and two seam lines.
    ctx.beginPath();
    ctx.moveTo(s.x, 0);
    ctx.lineTo(s.x, s.top + 12);
    ctx.quadraticCurveTo(s.x + s.w / 2, s.top - 16, s.x + s.w, s.top + 12);
    ctx.lineTo(s.x + s.w, 0);
    ctx.closePath();
    ctx.fillStyle = COLORS.sail;
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = COLORS.sailShade;
    ctx.beginPath();
    ctx.moveTo(s.x + s.w * 0.55, 0);
    ctx.quadraticCurveTo(s.x + s.w * 0.72, s.top, s.x + s.w * 0.6, s.top);
    ctx.lineTo(s.x + s.w, s.top);
    ctx.lineTo(s.x + s.w, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(74,59,34,0.55)';
    ctx.lineWidth = 1.5;
    for (const fy of [s.top * 0.35, s.top * 0.68]) {
      ctx.beginPath();
      ctx.moveTo(s.x + 4, fy);
      ctx.lineTo(s.x + s.w - 4, fy);
      ctx.stroke();
    }
    // Mast down the middle of each sail, past the sail top.
    ctx.strokeStyle = '#2E1A10';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(s.x + s.w / 2, s.top - 14);
    ctx.lineTo(s.x + s.w / 2, 4);
    ctx.stroke();
    ctx.restore();
  }
  // Red pennant on the middle mast.
  ctx.save();
  ctx.fillStyle = COLORS.redSail;
  ctx.beginPath();
  ctx.moveTo(-49, -214);
  ctx.lineTo(-14, -204);
  ctx.lineTo(-49, -194);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHull(ctx) {
  // Hull: a thick slab, bow high on the right, 42px deep at midships.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(-240, 18);
  ctx.lineTo(240, -22);
  ctx.lineTo(232, 20);
  ctx.lineTo(-222, 60);
  ctx.closePath();
  ctx.fillStyle = COLORS.hull;
  ctx.fill();
  ctx.strokeStyle = COLORS.hullDark;
  ctx.lineWidth = 3;
  ctx.stroke();
  // Gold deck trim along the top edge.
  ctx.strokeStyle = COLORS.hullTrim;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-240, 18);
  ctx.lineTo(240, -22);
  ctx.stroke();
  // Plank seams.
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-228, 38);
  ctx.lineTo(234, -2);
  ctx.stroke();
  // Eight cannon mouths along the hull.
  for (let i = 0; i < 8; i++) {
    const fx = -205 + i * 56;
    const fy = 18 + (fx + 240) * (-40 / 480) + 20;
    ctx.beginPath();
    ctx.arc(fx, fy, 10, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.hullTrim;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(fx, fy, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#1A0E06';
    ctx.fill();
  }
  ctx.restore();
}

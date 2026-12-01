// The compass: dark face, gold rim, tick ring, and a slim two-tone
// needle with a gold hub. The needle points where the wind blows
// from — NW on the sail, W once the wind has veered.

import { COLORS, deg } from './utils.js';
import { FONT_MED, FONT_SMALL, text } from './text.js';

/** Compass at (cx,cy,r), needle pointing `bearingDeg` (0=N, 90=E). */
export function drawCompass(ctx, cx, cy, r, bearingDeg) {
  ctx.save();
  // Face and rim.
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = '#1E130C';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = COLORS.hullTrim;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 9, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(242,227,179,0.5)';
  ctx.stroke();
  // Ticks.
  for (let i = 0; i < 16; i++) {
    const a = deg(i * 22.5);
    const inner = i % 4 === 0 ? r - 22 : r - 15;
    ctx.strokeStyle = COLORS.parch;
    ctx.lineWidth = i % 4 === 0 ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.sin(a) * inner, cy - Math.cos(a) * inner);
    ctx.lineTo(cx + Math.sin(a) * (r - 9), cy - Math.cos(a) * (r - 9));
    ctx.stroke();
  }
  // Cardinal letters outside the rim.
  text(ctx, 'N', cx, cy - r - 10, FONT_MED, COLORS.parch, 'center');
  text(ctx, 'E', cx + r + 12, cy + 7, FONT_MED, COLORS.parch, 'left');
  text(ctx, 'W', cx - r - 12, cy + 7, FONT_MED, COLORS.parch, 'right');
  // Slim two-tone needle: red half toward the bearing, cream half back.
  const a = deg(bearingDeg);
  const dx = Math.sin(a);
  const dy = -Math.cos(a);
  const px = -dy;
  const py = dx;
  const tip = r - 24;
  const tail = r - 34;
  ctx.beginPath();
  ctx.moveTo(cx + dx * tip, cy + dy * tip);
  ctx.lineTo(cx + px * 6, cy + py * 6);
  ctx.lineTo(cx - px * 6, cy - py * 6);
  ctx.closePath();
  ctx.fillStyle = COLORS.redSail;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx - dx * tail, cy - dy * tail);
  ctx.lineTo(cx + px * 6, cy + py * 6);
  ctx.lineTo(cx - px * 6, cy - py * 6);
  ctx.closePath();
  ctx.fillStyle = COLORS.parch;
  ctx.fill();
  // Gold hub.
  ctx.beginPath();
  ctx.arc(cx, cy, 8, 0, Math.PI * 2);
  ctx.fillStyle = COLORS.hullTrim;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
  ctx.fillStyle = '#7A4A00';
  ctx.fill();
  ctx.restore();
}

// A mini line chart. Every point's value is labelled ABOVE its
// dot, clear of the line — the last point's label sits a full 8px+
// above the dot and the segment leading into it, so it can never
// be read as part of the line.

import { COLORS } from './utils.js';
import { FONT_SMALL, text } from './text.js';

export function drawMiniChart(ctx, x, y, w, h, title, values, vMin, vMax, color) {
  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COLORS.parchLine;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  text(ctx, title, x + 8, y + 18, FONT_SMALL, color);
  const px = (i) => x + 24 + (i * (w - 48)) / (values.length - 1);
  const py = (v) => y + h - 12 - ((v - vMin) / (vMax - vMin)) * (h - 44);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(px(i), py(v));
    else ctx.lineTo(px(i), py(v));
  });
  ctx.stroke();
  values.forEach((v, i) => {
    const cx = px(i);
    const cy = py(v);
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Label above the dot, never under the line; the last point's
    // label sits 22px above the dot centre — a full 9px+ of air
    // between the glyph bottom and the dot's top edge.
    text(ctx, String(v), cx, cy - (i === values.length - 1 ? 22 : 12), FONT_SMALL, color, 'center');
  });
  ctx.restore();
}

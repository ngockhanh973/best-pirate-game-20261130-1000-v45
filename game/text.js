// Canvas text and pill helpers. One place owns every font and every
// parchment pill, so labels stay the same weight across all four shots.

import { COLORS } from './utils.js';

export const FONT_DISPLAY = 'bold 40px Georgia, "Times New Roman", serif';
export const FONT_TITLE = 'bold 30px Georgia, "Times New Roman", serif';
export const FONT_BIG = 'bold 24px Georgia, "Times New Roman", serif';
export const FONT_MED = 'bold 19px Georgia, "Times New Roman", serif';
export const FONT_SMALL = 'bold 16px Georgia, "Times New Roman", serif';
export const FONT_TINY = '15px Georgia, "Times New Roman", serif';
export const FONT_HINT = '14px Georgia, "Times New Roman", serif';
export const FONT_ITALIC = 'italic 21px Georgia, "Times New Roman", serif';

export function text(ctx, str, x, y, font, color, align = 'left') {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
  ctx.restore();
}

export function textWidth(ctx, str, font) {
  ctx.save();
  ctx.font = font;
  const w = ctx.measureText(str).width;
  ctx.restore();
  return w;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/** A parchment pill with a brown rim. Returns nothing; draws at (x,y,w,h). */
export function pill(ctx, x, y, w, h, fill = COLORS.parch, stroke = COLORS.parchLine) {
  ctx.save();
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.restore();
}

/** A filled pill in any colour (banners, payoff chips). */
export function solidPill(ctx, x, y, w, h, fill, stroke) {
  ctx.save();
  roundRect(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = 2;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
  ctx.restore();
}

/** A small horizontal meter: track + filled portion + percent label. */
export function meter(ctx, x, y, w, h, frac, fill, label) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 3);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  const inner = Math.max(0, Math.min(1, frac)) * (w - 4);
  if (inner > 0) {
    ctx.fillStyle = fill;
    ctx.fillRect(x + 2, y + 2, inner, h - 4);
  }
  if (label) text(ctx, label, x + w + 10, y + h - 3, FONT_SMALL, COLORS.ink);
  ctx.restore();
}

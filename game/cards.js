// The port shop cards. Each card shows the trade plainly: what
// you gain, what it costs, and what it does to the ship — so the
// choice reads at a glance even at thumbnail size.

import { COLORS } from './utils.js';
import { FONT_BIG, FONT_HINT, FONT_MED, FONT_TITLE, roundRect, solidPill, text } from './text.js';

export const CARDS = [
  { key: 'cacao', title: 'CACAO', gain: '+12 crates', cost: 180, lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'], press: 'Press 1 · ENTER to buy' },
  { key: 'powder', title: 'POWDER', gain: '+8 kegs', cost: 140, lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'], press: 'Press 2 · ENTER to buy' },
  { key: 'crew', title: 'CREW', gain: '+6 hands', cost: 200, lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'], press: 'Press 3 · ENTER to buy' },
];

export const CARD_GEOM = [
  { x: 140, y: 185, w: 295, h: 393 },
  { x: 465, y: 185, w: 295, h: 393 },
  { x: 790, y: 185, w: 295, h: 393 },
];

/** One shop card. `picked` draws the gold rim and the PICKED tab. */
export function drawCard(ctx, i, picked) {
  const c = CARDS[i];
  const g = CARD_GEOM[i];
  ctx.save();
  roundRect(ctx, g.x, g.y, g.w, g.h, 18);
  ctx.fillStyle = COLORS.parch;
  ctx.fill();
  ctx.lineWidth = picked ? 5 : 2.5;
  ctx.strokeStyle = picked ? COLORS.ember : COLORS.parchLine;
  ctx.stroke();
  if (picked) {
    solidPill(ctx, g.x + g.w / 2 - 62, g.y - 18, 124, 34, COLORS.emberSoft, COLORS.parchLine);
    text(ctx, '✓ PICKED', g.x + g.w / 2, g.y + 6, FONT_MED, COLORS.ink, 'center');
  }
  text(ctx, c.title, g.x + g.w / 2, g.y + 82, FONT_TITLE, COLORS.ink, 'center');
  text(ctx, c.gain, g.x + g.w / 2, g.y + 116, FONT_MED, COLORS.redText, 'center');
  text(ctx, `−${c.cost}g`, g.x + g.w / 2, g.y + 196, 'bold 58px Georgia, serif', COLORS.ink, 'center');
  ctx.strokeStyle = COLORS.parchLine;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(g.x + 28, g.y + 224);
  ctx.lineTo(g.x + g.w - 28, g.y + 224);
  ctx.stroke();
  c.lines.forEach((line, k) => text(ctx, line, g.x + g.w / 2, g.y + 264 + k * 36, FONT_MED, COLORS.ink, 'center'));
  text(ctx, c.press, g.x + g.w / 2, g.y + g.h - 24, FONT_HINT, COLORS.inkSoft, 'center');
  ctx.restore();
}

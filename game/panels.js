// The tally ledger: the voyage summed up in one panel — chart,
// mini-charts, the gold ledger, and the next voyage's choices.

import { COLORS, gold } from './utils.js';
import { FONT_MED, FONT_SMALL, FONT_TITLE, roundRect, solidPill, text } from './text.js';
import { drawChart } from './chart.js';
import { drawMiniChart } from './minichart.js';

/** The tally panel: chart, mini-charts, ledger, next voyage. */
export function drawTallyPanel(ctx, s) {
  ctx.save();
  roundRect(ctx, 85, 10, 1110, 690, 28);
  ctx.fillStyle = COLORS.parch;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = COLORS.parchLine;
  ctx.stroke();
  text(ctx, 'THE TALLY', 640, 72, 'bold 52px Georgia, serif', COLORS.ink, 'center');
  text(ctx, `GOLD ${gold(s.gold)}`, 640, 118, 'bold 34px Georgia, serif', '#8A5A00', 'center');
  solidPill(ctx, 578, 130, 124, 34, COLORS.ember, COLORS.parchLine);
  text(ctx, '★ NEW BEST', 640, 153, FONT_MED, COLORS.ink, 'center');
  // Left column: chart + route caption + mini-charts.
  drawChart(ctx, 125, 192, 440, 158);
  text(ctx, 'Copperlaw Reach → Gullrest → Saltpire', 125, 368, FONT_SMALL, COLORS.ink);
  drawMiniChart(ctx, 125, 388, 210, 82, 'HEEL °', [14, 20, 9], 0, 25, COLORS.redText);
  drawMiniChart(ctx, 350, 388, 215, 82, 'WIND kt', [14, 14, 18], 10, 20, COLORS.teal);
  text(ctx, `PORTS ${s.ports}/6 · KILLS ${s.kills} · RELOAD ${s.reload.toFixed(1)}s`, 125, 500, FONT_MED, COLORS.ink);
  // Right column: ledger.
  text(ctx, 'LEDGER', 705, 222, FONT_TITLE, COLORS.ink);
  const rows = [
    ['START GOLD', '1,240'],
    ['PORT: CACAO', '−180'],
    ['PRIZE', '+1,400'],
    [`CARGO SOLD ${s.cacao} crates`, `+${s.cargoGold}`],
    [`CREW WAGES ${s.crew} hands`, `−${s.wages}`],
  ];
  rows.forEach(([label, value], i) => {
    const y = 262 + i * 42;
    text(ctx, label, 705, y, FONT_MED, COLORS.ink);
    text(ctx, value, 1140, y, FONT_MED, COLORS.ink, 'right');
  });
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(705, 472);
  ctx.lineTo(1140, 472);
  ctx.stroke();
  text(ctx, 'FINAL GOLD', 705, 508, FONT_TITLE, COLORS.ink);
  text(ctx, gold(s.gold), 1140, 508, FONT_TITLE, COLORS.ink, 'right');
  text(ctx, `HULL ${s.hull}% · HEEL 20° → 9° · WIND NW 14 → W 18`, 705, 548, FONT_MED, COLORS.ink);
  text(ctx, 'NEXT VOYAGE — PICK 1 OF 3', 705, 590, FONT_MED, COLORS.ink);
  ['1 · SAIL NORTH — ICE & IVORY', '2 · SAIL EAST — SPICE & STORM', '3 · SAIL SOUTH — WRECK & GOLD'].forEach((line, i) => {
    text(ctx, line, 705, 622 + i * 30, FONT_MED, COLORS.ink);
  });
  ctx.restore();
}

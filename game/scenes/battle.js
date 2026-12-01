// Shot 3 — the battle. The gold arc is falling on the rings, the
// red miss arc still flies past, and the dump banner is NARROW —
// it must not cover the red arc's middle. Six crates go over the
// side, the wreckbell sounds, and the prize is struck.

import { CHART, COMPASS } from '../utils.js';
import { drawSky } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawDepth } from '../depth.js';
import { drawShip } from '../ship.js';
import { drawEnemy, enemyLabel } from '../enemy.js';
import { drawRings, drawRedX, drawGullrest, drawRedArc, drawGoldArc } from '../arcs.js';
import { drawCompass } from '../compass.js';
import { drawChart } from '../chart.js';
import { topLeftPill, topRightPill, bottomPills, keysHint, tagPill } from '../hud.js';
import { COLORS } from '../utils.js';
import { FONT_MED, FONT_TITLE, pill, solidPill, text } from '../text.js';
import { drawMarrowCay } from '../islands.js';
import { drawCrates } from '../crates.js';

export function drawBattleScene(ctx, s, t) {
  drawSky(ctx);
  drawSea(ctx, t);
  drawDepth(ctx, t);
  drawShip(ctx, 270, 500, s.heel, t, false);
  const enemy = drawEnemy(ctx, 890, 118, 180, 1);
  enemyLabel(ctx, 890, enemy.hullBottom + 34);
  drawRings(ctx);
  drawRedArc(ctx);
  drawGoldArc(ctx);
  drawRedX(ctx);
  drawGullrest(ctx);
  drawCompass(ctx, COMPASS.x, COMPASS.y, COMPASS.r, 270);
  drawChart(ctx, CHART.x, CHART.y, CHART.w, CHART.h);
  topLeftPill(ctx, s);
  topRightPill(ctx, s);
  // BEFORE pill, left — then the NARROW dump banner, clear of the arc.
  pill(ctx, 8, 152, 244, 36);
  text(ctx, 'BEFORE — HEEL 20° · WIDE', 130, 176, '17px Georgia, "Times New Roman", serif', COLORS.ink, 'center');
  pill(ctx, 264, 148, 294, 48);
  text(ctx, 'DUMP CARGO TO LEVEL GUNS', 411, 170, FONT_MED, COLORS.ink, 'center');
  text(ctx, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', 411, 190, '15px Georgia, serif', COLORS.ink, 'center');
  drawMarrowCay(ctx);
  text(ctx, '−69', 100, 288, FONT_TITLE, COLORS.redText, 'left');
  // The hit, under the rings with air to spare.
  text(ctx, '−29', 700, 575, FONT_TITLE, COLORS.redText, 'left');
  tagPill(ctx, 185, 600, 430, 36, 'AFTER DUMP — HEEL 9° · ON TARGET');
  tagPill(ctx, 700, 600, 205, 36, 'ENEMY HULL 42%');
  drawCrates(ctx);
  solidPill(ctx, 575, 640, 110, 32, COLORS.redSail, COLORS.redDark);
  text(ctx, '−29 ×2', 630, 663, FONT_MED, '#FFFFFF', 'center');
  // Wreckbell line: a full gap below the crates row, clear of STRUCK.
  text(ctx, 'WRECKBELL SOUND — 6 CRATES OVERBOARD', 560, 718, '25px Georgia, "Times New Roman", serif', COLORS.parch, 'center');
  solidPill(ctx, 875, 690, 390, 38, COLORS.ember, COLORS.parchLine);
  text(ctx, 'STRUCK — PRIZE +1,400g', 1070, 716, FONT_MED, COLORS.ink, 'center');
  text(ctx, 'COPPERLAW REACH', 20, 668, FONT_MED, COLORS.parch, 'left');
  keysHint(ctx, 700);
  bottomPills(ctx, s);
}

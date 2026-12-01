// Shot 1 — the sail. LANTERNDUSK under full canvas on a charted
// night sea: moon whole in the sky, the red miss arc bending past
// the rings, the Crimson Sloop on the horizon, the six-port chart.

import { CHART, COMPASS, MOON_SAIL } from '../utils.js';
import { drawSky, drawMoon } from '../sky.js';
import { drawSea, drawBarrel, drawRipples } from '../sea.js';
import { drawDepth } from '../depth.js';
import { drawShip } from '../ship.js';
import { drawEnemy, enemyLabel } from '../enemy.js';
import { drawRings, drawRedX, drawGullrest, drawRedArc } from '../arcs.js';
import { drawCompass } from '../compass.js';
import { drawChart } from '../chart.js';
import { topLeftPill, topRightPill, bottomPills, keysHint, tagPill } from '../hud.js';
import { FONT_MED, text } from '../text.js';
import { COLORS } from '../utils.js';
import { drawMarrowCay } from '../islands.js';

export function drawSailScene(ctx, s, t) {
  drawSky(ctx);
  drawMoon(ctx, MOON_SAIL.x, MOON_SAIL.y, MOON_SAIL.r);
  drawSea(ctx, t);
  drawDepth(ctx, t);
  drawMarrowCay(ctx);
  drawShip(ctx, 270, 500, s.heel, t);
  const enemy = drawEnemy(ctx, 890, 118, 180, 1);
  enemyLabel(ctx, 890, enemy.hullBottom + 34);
  drawRings(ctx);
  drawRedArc(ctx);
  drawRedX(ctx);
  drawGullrest(ctx);
  drawCompass(ctx, COMPASS.x, COMPASS.y, COMPASS.r, 315);
  drawChart(ctx, CHART.x, CHART.y, CHART.w, CHART.h);
  topLeftPill(ctx, s);
  topRightPill(ctx, s);
  tagPill(ctx, 230, 150, 410, 36, 'ARC BENDS WITH HEEL — MISS');
  tagPill(ctx, 345, 640, 175, 34, 'ENEMY 2.1 nm');
  text(ctx, 'COPPERLAW REACH', 20, 668, FONT_MED, COLORS.parch, 'left');
  keysHint(ctx, 700);
  drawBarrel(ctx, 600, 695);
  drawRipples(ctx, 1020, 752, 110, 12);
  bottomPills(ctx, s);
}

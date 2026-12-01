// Shot 4 — the tally. The voyage closed on one parchment page:
// the chart, the heel and wind mini-charts with every point
// labelled clear of its line, and the ledger that adds to 2,860.

import { MOON_TALLY } from '../utils.js';
import { drawSky, drawMoon } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawDepth } from '../depth.js';
import { drawTallyPanel } from '../panels.js';
import { bottomPills, keysHint } from '../hud.js';
import { FONT_MED, text } from '../text.js';
import { COLORS } from '../utils.js';

export function drawTallyScene(ctx, s, t) {
  drawSky(ctx);
  drawMoon(ctx, MOON_TALLY.x, MOON_TALLY.y, MOON_TALLY.r);
  drawSea(ctx, t);
  drawDepth(ctx, t);
  drawTallyPanel(ctx, s);
  keysHint(ctx, 712);
  bottomPills(ctx, s);
}

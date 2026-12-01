// Shot 2 — the port. Copperlaw Reach: pick one of three cargoes,
// each priced against the ship. The ballast pill still reads the
// heel BEFORE the buy — 14°, not the 20° the purchase will bring.

import { MOON_PORT } from '../utils.js';
import { drawSky, drawMoon } from '../sky.js';
import { drawSea } from '../sea.js';
import { drawDepth } from '../depth.js';
import { drawShip } from '../ship.js';
import { drawEnemy, enemyLabel } from '../enemy.js';
import { drawCard, CARD_GEOM } from '../cards.js';
import { bottomPills, keysHint, tagPill } from '../hud.js';
import { COLORS } from '../utils.js';
import { FONT_ITALIC, FONT_MED, FONT_TITLE, pill, solidPill, text } from '../text.js';

export function drawPortScene(ctx, s, t) {
  drawSky(ctx);
  drawMoon(ctx, MOON_PORT.x, MOON_PORT.y, MOON_PORT.r);
  drawSea(ctx, t);
  drawDepth(ctx, t);
  text(ctx, 'COPPERLAW REACH', 640, 74, 'bold 58px Georgia, serif', COLORS.parch, 'center');
  text(ctx, 'Cheap cacao — load deep, sell far.', 640, 108, FONT_ITALIC, COLORS.parch, 'center');
  text(ctx, 'PICK 1 OF 3 — GOLD 1,240', 640, 158, FONT_TITLE, COLORS.emberSoft, 'center');
  tagPill(ctx, 885, 136, 180, 36, 'ENEMY 4.5 nm');
  for (let i = 0; i < 3; i++) drawCard(ctx, i, s.picked === ['cacao', 'powder', 'crew'][i]);
  // The little ship at anchor, bottom-left, and her name.
  ctx.save();
  ctx.translate(150, 640);
  ctx.scale(0.28, 0.28);
  ctx.rotate(-0.24);
  ctx.translate(-270, -500);
  drawShip(ctx, 270, 500, 0, t, false);
  ctx.restore();
  text(ctx, 'LANTERNDUSK', 268, 700, FONT_MED, COLORS.parch, 'center');
  // The heel the buy WILL bring — in its own pill, not the ballast.
  pill(ctx, 420, 620, 435, 66);
  text(ctx, 'HEEL 14° → 20°', 637, 648, FONT_MED, COLORS.ink, 'center');
  text(ctx, 'CACAO 12 · POWDER 8 · CREW 24', 637, 674, FONT_MED, COLORS.ink, 'center');
  // The enemy, small but a whole ship: red sail over a dark hull.
  const enemy = drawEnemy(ctx, 900, 596, 130, 0.62);
  enemyLabel(ctx, 900, enemy.hullBottom + 26);
  solidPill(ctx, 1040, 694, 170, 50, COLORS.ember, COLORS.parchLine);
  text(ctx, 'SAIL ON', 1125, 728, FONT_TITLE, COLORS.ink, 'center');
  keysHint(ctx, 730);
  bottomPills(ctx, s);
}

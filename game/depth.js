// Depth layers between sky and ship: fog banks drifting on the
// horizon, a far islet silhouette, and birds. Three layers — sky,
// middle distance, foreground sea — so no shot reads flat.

import { COLORS, SKY_H, W } from './utils.js';
import { drawFarIslet } from './islands.js';

export function drawDepth(ctx, t) {
  // Far islet silhouette on the horizon, right of centre.
  drawFarIslet(ctx);
  // Fog banks: soft pale ellipses sliding slowly with time.
  ctx.save();
  for (const [baseX, y, rx, speed] of [[300, 250, 150, 6], [900, 330, 180, -4], [620, 700, 200, 5]]) {
    const x = baseX + Math.sin(t * 0.00012 * speed) * 18;
    const g = ctx.createRadialGradient(x, y, 8, x, y, rx);
    g.addColorStop(0, 'rgba(180,205,210,0.10)');
    g.addColorStop(1, 'rgba(180,205,210,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, 26, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Birds crossing the violet sky.
  ctx.save();
  ctx.strokeStyle = 'rgba(242,227,179,0.75)';
  ctx.lineWidth = 2;
  for (const [bx, by] of [[420, 40], [455, 52], [980, 34]]) {
    const x = bx + Math.sin(t * 0.0004) * 6;
    ctx.beginPath();
    ctx.moveTo(x - 9, by);
    ctx.quadraticCurveTo(x - 3, by - 6, x, by);
    ctx.quadraticCurveTo(x + 3, by - 6, x + 9, by);
    ctx.stroke();
  }
  ctx.restore();
}

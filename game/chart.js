// The six-port chart: a dark box with its title inside, a route
// that runs COPPERLAW → MARROW → GULLREST → SALTPIRE along the top
// and COPPERLAW → WRECKBELL → BLACKTIDE along the bottom. Labels sit
// on their own rows with air between them.

import { COLORS } from './utils.js';
import { FONT_MED, FONT_SMALL, text } from './text.js';

// Port dots, in fractions of the box (x 0..1 left-right, y 0..1 top-bottom).
const PORTS = [
  { name: 'COPPERLAW', fx: 0.06, fy: 0.82, label: 'below' },
  { name: 'MARROW', fx: 0.34, fy: 0.52, label: 'above' },
  { name: 'GULLREST', fx: 0.62, fy: 0.32, label: 'above' },
  { name: 'SALTPIRE', fx: 0.9, fy: 0.32, label: 'below' },
  { name: 'WRECKBELL', fx: 0.48, fy: 0.82, label: 'below' },
  { name: 'BLACKTIDE', fx: 0.88, fy: 0.82, label: 'below' },
];
const ROUTE_TOP = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE'];
const ROUTE_BOT = ['COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];

/** The chart box at (x,y,w,h). Title sits inside the box, top-left. */
export function drawChart(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#0A2430';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = COLORS.redDark;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, w, h);
  text(ctx, 'CHART — 6 PORTS', x + 14, y + 30, FONT_MED, COLORS.emberSoft, 'left');
  const at = (p) => ({ x: x + p.fx * w, y: y + p.fy * h });
  const byName = (n) => PORTS.find((p) => p.name === n);
  // Route lines first, dots and labels over them.
  ctx.strokeStyle = COLORS.emberSoft;
  ctx.lineWidth = 2.5;
  for (const route of [ROUTE_TOP, ROUTE_BOT]) {
    ctx.beginPath();
    route.forEach((n, i) => {
      const p = at(byName(n));
      if (i === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.stroke();
  }
  for (const p of PORTS) {
    const q = at(p);
    ctx.beginPath();
    ctx.arc(q.x, q.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.emberSoft;
    ctx.fill();
    ctx.strokeStyle = '#7A4A00';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    if (p.label === 'above') text(ctx, p.name, q.x, q.y - 12, FONT_SMALL, COLORS.parch, 'center');
    else if (p.name === 'COPPERLAW') text(ctx, p.name, q.x - 6, q.y + 24, FONT_SMALL, COLORS.parch, 'left');
    else if (p.name === 'BLACKTIDE') text(ctx, p.name, q.x + 6, q.y + 24, FONT_SMALL, COLORS.parch, 'right');
    else text(ctx, p.name, q.x, q.y + 24, FONT_SMALL, COLORS.parch, 'center');
  }
  ctx.restore();
}

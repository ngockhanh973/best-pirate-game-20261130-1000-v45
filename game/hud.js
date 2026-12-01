// The HUD: top-corner stat pills, the bottom ballast pill, the
// chart caption, and the keys hint. Same pills on every sea shot,
// so the numbers can be checked shot against shot.

import { COLORS, gold } from './utils.js';
import { FONT_BIG, FONT_HINT, FONT_MED, FONT_SMALL, meter, pill, text } from './text.js';

/** Top-left identity pill: name, gold, hull bar, crew/cargo line. */
export function topLeftPill(ctx, s) {
  pill(ctx, 12, 12, 345, 134);
  text(ctx, 'LANTERNDUSK', 30, 46, FONT_BIG, COLORS.ink);
  text(ctx, `GOLD ${gold(s.gold)}`, 30, 78, FONT_BIG, COLORS.ink);
  text(ctx, `HULL ${s.hull}%`, 30, 108, FONT_SMALL, COLORS.ink);
  meter(ctx, 132, 94, 106, 14, s.hull / 100, s.hull > 50 ? COLORS.teal : COLORS.redSail, '');
  text(ctx, `CREW ${s.crew} · CACAO ${s.cacao} · POWDER ${s.powder}`, 40, 130, FONT_SMALL, COLORS.ink);
}

/** Top-right sailing pill: heel, speed, wind, reload/kills/ports. */
export function topRightPill(ctx, s) {
  pill(ctx, 940, 12, 332, 134);
  text(ctx, `HEEL ${s.heel}°`, 960, 46, FONT_BIG, COLORS.ink);
  text(ctx, `SPEED ${s.speed.toFixed(1)} kn`, 960, 78, FONT_BIG, COLORS.ink);
  text(ctx, `WIND ${s.windDir} ${s.windKt} kt`, 960, 110, FONT_BIG, COLORS.ink);
  text(ctx, `Reload ${s.reload.toFixed(1)}s · Kills ${s.kills} · Ports ${s.ports}/6`, 975, 132, '15px Georgia, "Times New Roman", serif', COLORS.ink);
}

/** Bottom-left chart caption + bottom-centre ballast pill. */
export function bottomPills(ctx, s) {
  pill(ctx, 20, 744, 378, 42);
  text(ctx, 'CHART OF THE SIX PORTS — LANTERNDUSK', 32, 772, FONT_SMALL, COLORS.ink);
  const pct = Math.round((s.ballast / 120) * 100);
  pill(ctx, 412, 744, 386, 42);
  text(ctx, `BALLAST ${s.ballast}t / 120t · HEEL ${s.heel}°`, 426, 772, FONT_SMALL, COLORS.ink);
  meter(ctx, 700, 758, 44, 14, s.ballast / 120, COLORS.ember, `${pct}%`);
}

/** The keys hint, bottom-left above the pills. */
export function keysHint(ctx, y = 712) {
  text(ctx, 'WASD HELM · SPACE FIRE · C DUMP', 20, y, FONT_HINT, 'rgba(242,227,179,0.6)');
}

/** A small centred pill with one line of bold text. */
export function tagPill(ctx, x, y, w, h, label) {
  pill(ctx, x, y, w, h);
  text(ctx, label, x + w / 2, y + h / 2 + 7, FONT_MED, COLORS.ink, 'center');
}

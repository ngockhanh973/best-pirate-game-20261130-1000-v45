// Shared numbers and tiny helpers for LANTERNDUSK.
// Every scene reads the same constants, so the canon never drifts
// between the four shots (gold, heel, wind, ballast, ports, kills).

export const W = 1280;
export const H = 800;
export const SKY_H = 96;

export const COLORS = {
  seaDeep: '#0D2833',
  seaDark: '#0A1F28',
  seaMid: '#123845',
  skyTop: '#241640',
  skyBot: '#3A2360',
  ember: '#E8862E',
  emberSoft: '#F2A541',
  parch: '#F2E3B3',
  parchDark: '#E3CFA0',
  parchLine: '#8A6D3B',
  ink: '#22301F',
  inkSoft: '#4A3B22',
  sail: '#F2E3B3',
  sailShade: '#D9C48E',
  hull: '#4A2E1B',
  hullDark: '#33200F',
  hullTrim: '#E8A93D',
  redSail: '#D94F3D',
  redDark: '#8E2F22',
  enemyHull: '#2E1A10',
  goldArc: '#F5C542',
  teal: '#2E7D6B',
  redText: '#C93A2E',
};

export const RINGS = { x: 655, y: 360, r: [55, 110, 165] };
export const MUZZLE = { x: 498, y: 445 };
export const GOLD_CTRL = { x: 374, y: 225 };
export const RED_END = { x: 735, y: 95 };
export const RED_CTRL = { x: 640, y: 300 };
export const COMPASS = { x: 1150, y: 395, r: 75 };
export const CHART = { x: 840, y: 480, w: 425, h: 185 };
export const MOON_SAIL = { x: 620, y: 56, r: 40 };
export const MOON_PORT = { x: 95, y: 62, r: 46 };
export const MOON_TALLY = { x: 70, y: 58, r: 42 };

export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const deg = (d) => (d * Math.PI) / 180;

/** Deterministic pseudo-random in [0,1) from an integer seed. */
export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Gold with a thousands separator, e.g. 1240 -> "1,240". */
export const gold = (n) => n.toLocaleString('en-US');

/** A point on a quadratic bezier at parameter t. */
export function quadPoint(p0, c, p2, t) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * c.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * c.y + t * t * p2.y,
  };
}

/** Approximate length of a quadratic bezier by sampling. */
export function quadLength(p0, c, p2) {
  let len = 0;
  let prev = p0;
  for (let i = 1; i <= 64; i++) {
    const p = quadPoint(p0, c, p2, i / 64);
    len += Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  return len;
}

/** The t where a quadratic bezier's y is lowest (its apex). */
export function quadApexT(p0, c, p2) {
  const denom = p0.y - 2 * c.y + p2.y;
  if (Math.abs(denom) < 1e-9) return 0.5;
  return clamp((p0.y - c.y) / denom, 0, 1);
}

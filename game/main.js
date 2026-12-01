// LANTERNDUSK — entry point. Boots the canvas, wires the input,
// and leaves the game running. Everything else lives in its own
// module: state, scenes, sea, ship, arcs, chart, panels.
import './render.js';
import './input.js';
import { state } from './render.js';
window.__lanterndusk = { state };

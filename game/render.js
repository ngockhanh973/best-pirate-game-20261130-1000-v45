// Render loop: one 1280x800 canvas, one frame function, and the
// two hooks the test loop needs — render_game_to_text for state
// and advanceTime for deterministic stepping.

import { W, H } from './utils.js';
import { freshVoyage, shotState } from './state.js';
import { drawScene } from './scenes.js';

const canvas = document.getElementById('sea');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
const state = shot >= 1 && shot <= 4 ? shotState(shot) : freshVoyage();

let time = 0;
let raf = 0;

function render() {
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, state, time);
}

function frame(now) {
  time = now;
  render();
  raf = requestAnimationFrame(frame);
}

/** The game's own state, as text, for play-testing and probes. */
window.render_game_to_text = () =>
  JSON.stringify({
    mode: state.mode,
    gold: state.gold,
    cacao: state.cacao,
    powder: state.powder,
    crew: state.crew,
    heel: state.heel,
    speed: state.speed,
    wind: `${state.windDir} ${state.windKt}`,
    hull: state.hull,
    reload: state.reload,
    kills: state.kills,
    ports: state.ports,
    ballast: state.ballast,
    picked: state.picked,
    dumped: state.dumped,
    fired: state.fired,
    cargoGold: state.cargoGold,
    wages: state.wages,
  });

/** Step the game forward `ms` without waiting for the clock. */
window.advanceTime = (ms) => {
  cancelAnimationFrame(raf);
  time += ms;
  render();
  raf = requestAnimationFrame(frame);
};

export { state, render };
render();
raf = requestAnimationFrame(frame);

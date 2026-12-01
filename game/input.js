// Keyboard and mouse: the helm, the guns, the cargo, the voyage.
// WASD steers, Space fires, C dumps cargo, 1/2/3 pick a card,
// Enter confirms, D closes the tally. Clicks work on the cards
// and the SAIL ON button for mouse players.

import { state } from './render.js';
import { buyPicked, closeTally, dumpCargo, enterPort, fireCannon, helm, pickCard, sailOn } from './state.js';
import { CARD_GEOM } from './cards.js';

const KEYS = { 1: 'cacao', 2: 'powder', 3: 'crew' };

function onKey(e) {
  const k = e.key.toLowerCase();
  if (k === 'a' || k === 'arrowleft') helm(state, -1);
  else if (k === 'd' || k === 'arrowright') {
    // D closes the tally once the prize is struck; otherwise it helms.
    if (k === 'd' && state.mode === 'battle' && state.fired) closeTally(state);
    else helm(state, 1);
  } else if (k === ' ') {
    e.preventDefault();
    fireCannon(state);
  } else if (k === 'c') dumpCargo(state);
  else if (k === 'enter') {
    if (state.mode === 'sail') enterPort(state);
    else if (state.mode === 'port') {
      if (buyPicked(state)) sailOn(state);
    }
  } else if (KEYS[k] !== undefined) pickCard(state, KEYS[k]);
}

function onClick(e) {
  if (state.mode !== 'port') return;
  const rect = e.target.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (1280 / rect.width);
  const y = (e.clientY - rect.top) * (800 / rect.height);
  CARD_GEOM.forEach((g, i) => {
    if (x >= g.x && x <= g.x + g.w && y >= g.y && y <= g.y + g.h) {
      pickCard(state, ['cacao', 'powder', 'crew'][i]);
    }
  });
  if (x >= 1040 && x <= 1210 && y >= 694 && y <= 744 && buyPicked(state)) sailOn(state);
}

window.addEventListener('keydown', onKey);
document.getElementById('sea').addEventListener('click', onClick);

// The scene dispatcher: one job — pick the scene for the current
// mode and call it. No drawing lives here; each scene owns its own
// picture in its own file under scenes/.

import { drawSailScene } from './scenes/sail.js';
import { drawPortScene } from './scenes/port.js';
import { drawBattleScene } from './scenes/battle.js';
import { drawTallyScene } from './scenes/tally.js';

const SCENES = {
  sail: drawSailScene,
  port: drawPortScene,
  battle: drawBattleScene,
  tally: drawTallyScene,
};

/** Draw the scene for `state.mode` onto `ctx` at time `t`. */
export function drawScene(ctx, state, t) {
  const draw = SCENES[state.mode] ?? drawSailScene;
  draw(ctx, state, t);
}

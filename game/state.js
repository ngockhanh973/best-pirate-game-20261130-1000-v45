// The voyage state. One voyage, told in numbers: gold, cargo,
// powder, crew, heel, speed, wind, hull, reload, kills, ports,
// ballast. Every number on every shot comes from here, and every
// key the player presses moves it by the rules below — never by
// a number typed into a drawing file.

export function freshVoyage() {
  return {
    mode: 'sail',
    gold: 1240,
    cacao: 12,
    powder: 8,
    crew: 24,
    heel: 14,
    speed: 9.2,
    windDir: 'NW',
    windKt: 14,
    hull: 100,
    reload: 3.6,
    kills: 0,
    ports: 1,
    ballast: 44,
    picked: 'cacao',
    dumped: false,
    fired: false,
    cargoGold: 0,
    wages: 0,
  };
}

/** The canned snapshot each ?shot=N renders. Canon, shot to shot. */
export function shotState(n) {
  const s = freshVoyage();
  if (n === 2) {
    s.mode = 'port';
    return s;
  }
  if (n === 3) {
    s.mode = 'battle';
    s.gold = 2460;
    s.cacao = 18;
    s.powder = 6;
    s.heel = 9;
    s.speed = 8.4;
    s.windDir = 'W';
    s.windKt = 18;
    s.hull = 31;
    s.reload = 4.1;
    s.kills = 1;
    s.ports = 2;
    s.ballast = 60;
    s.dumped = true;
    s.fired = true;
    return s;
  }
  if (n === 4) {
    s.mode = 'tally';
    s.gold = 2860;
    s.cacao = 18;
    s.powder = 6;
    s.heel = 9;
    s.speed = 8.4;
    s.windDir = 'W';
    s.windKt = 18;
    s.hull = 31;
    s.reload = 4.1;
    s.kills = 1;
    s.ports = 2;
    s.ballast = 60;
    s.dumped = true;
    s.fired = true;
    s.cargoGold = 640;
    s.wages = 240;
    return s;
  }
  return s;
}

// ---- live transitions (keyboard play) ----

/** Sail on from the open sea into Copperlaw Reach. */
export function enterPort(s) {
  if (s.mode === 'sail') s.mode = 'port';
}

/** Pick a card in the port: 1 cacao, 2 powder, 3 crew. */
export function pickCard(s, key) {
  if (s.mode === 'port') s.picked = key;
}

/** Buy the picked card. Cacao is the canon path the shots follow. */
export function buyPicked(s) {
  if (s.mode !== 'port') return false;
  if (s.picked === 'cacao' && s.gold >= 180) {
    s.gold -= 180;
    s.cacao += 12;
    s.heel = 20;
    s.speed = 7.8;
  } else if (s.picked === 'powder' && s.gold >= 140) {
    s.gold -= 140;
    s.powder += 8;
    s.reload = 1.6;
    s.heel = 17;
  } else if (s.picked === 'crew' && s.gold >= 200) {
    s.gold -= 200;
    s.crew += 6;
    s.reload = 2.6;
    s.speed = 9.8;
  } else {
    return false;
  }
  return true;
}

/** Leave the port for the battle sea. */
export function sailOn(s) {
  if (s.mode === 'port') {
    s.mode = 'battle';
    s.windDir = 'W';
    s.windKt = 18;
  }
}

/** Dump six crates overboard: the ship levels, the guns bear. */
export function dumpCargo(s) {
  if (s.mode !== 'battle' || s.dumped) return false;
  s.cacao = Math.max(0, s.cacao - 6);
  s.ballast += 16;
  s.heel = 9;
  s.speed = 8.4;
  s.dumped = true;
  return true;
}

/** Fire the broadside. The prize is struck, the hull takes a hit. */
export function fireCannon(s) {
  if (s.mode !== 'battle' || s.fired || s.powder < 2) return false;
  s.powder -= 2;
  s.gold += 1400;
  s.hull = 31;
  s.kills = 1;
  s.ports = 2;
  s.reload = 4.1;
  s.fired = true;
  return true;
}

/** Close the voyage: sell the cargo, pay the crew, count the gold. */
export function closeTally(s) {
  if (s.mode !== 'battle' || !s.fired) return false;
  s.cargoGold = s.cacao * 35 + 2 * 5;
  s.wages = s.crew * 10;
  s.gold = s.gold + s.cargoGold - s.wages;
  s.mode = 'tally';
  return true;
}

/** Helm: A/D ease the heel a degree at a time, inside 5..25. */
export function helm(s, dir) {
  if (s.mode !== 'sail' && s.mode !== 'battle') return;
  s.heel = Math.min(25, Math.max(5, s.heel + dir));
  s.speed = Math.max(6, s.speed - Math.abs(dir) * 0.1);
}

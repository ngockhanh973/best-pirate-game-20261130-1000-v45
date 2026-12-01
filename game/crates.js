// The dumped crates: six wooden boxes going over the side when
// the crew lightens the ship. The row sits well above the
// wreckbell line so the two never touch.

/** Six dumped crates in a row, bottom edge at y 678. */
export function drawCrates(ctx) {
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const x = 232 + i * 56;
    const y = 646;
    ctx.fillStyle = '#8F6138';
    ctx.fillRect(x, y, 34, 32);
    ctx.strokeStyle = '#3A2415';
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, 34, 32);
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 3);
    ctx.lineTo(x + 31, y + 29);
    ctx.moveTo(x + 31, y + 3);
    ctx.lineTo(x + 3, y + 29);
    ctx.stroke();
  }
  ctx.restore();
}

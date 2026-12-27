// Guide screen for the bonus kite challenge.

const icon = (a, b) => svg(kite(0, -6, 1, a, b), '-25 -32 50 60');
function kiteIntro() {
  const row = (i, t, v) => `<div class="g">${i}<span>${t}</span><b>${v}</b></div>`;
  showScreen(
    'intro',
    `<div class="card"><h2>Bonus kite challenge</h2>${row(icon('#e8476a', '#3fa7d6'), 'Normal kite', '10 coins') + row(icon('#e6a817', '#fff08a'), 'Golden kite (jump!)', '50 coins') + row(icon('#8a4fe0', '#3fd6a0'), 'Rainbow kite (jump!)', '100 coins')}<p><b>A / ←</b> left, <b>D / →</b> right<br><b>W / ↑ / Space</b> jump, <b>S / ↓</b> slide<br>On a phone, swipe or use the buttons.</p><p>Jump over crates, slide under clothes lines, dodge tall tanks.<br>You have 3 lives.</p></div>`,
    makeButton('Start running', startRun),
    makeButton('Level map', map, 'alt'),
  );
}
function drawKite(x, y, s, a, b) {
  const q = (c, pts) => {
    skyContext.fillStyle = c;
    skyContext.beginPath();
    pts.forEach((p, i) => skyContext[i ? 'lineTo' : 'moveTo'](x + p[0] * s, y + p[1] * s));
    skyContext.fill();
  };
  q(a, [
    [0, -22],
    [18, 0],
    [0, 22],
    [-18, 0],
  ]);
  q(b, [
    [0, -22],
    [18, 0],
    [-18, 0],
  ]);
  skyContext.strokeStyle = a;
  skyContext.lineWidth = 2;
  skyContext.beginPath();
  skyContext.moveTo(x, y + 22 * s);
  skyContext.quadraticCurveTo(x + 12, y + 34 * s, x, y + 44 * s);
  skyContext.stroke();
}
const oval = (x, y, a, b, c) => {
  skyContext.fillStyle = c;
  skyContext.beginPath();
  skyContext.ellipse(x, y, a, b, 0, 0, 7);
  skyContext.fill();
};

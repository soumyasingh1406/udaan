// Background animation loop.

function sky(t) {
  const G = skyContext.createLinearGradient(0, 0, 0, viewHeight);
  G.addColorStop(0, '#8fd3f4');
  G.addColorStop(0.55, '#ffc2d1');
  G.addColorStop(1, '#ffb04a');
  skyContext.fillStyle = G;
  skyContext.fillRect(0, 0, viewWidth, viewHeight);
  oval(viewWidth * 0.78, viewHeight * 0.62 + Math.sin(t / 6) * 30, 55, 55, '#ffe58a');
  for (let i = 0; i < 4; i++) {
    const x = ((t * 12 + (i * viewWidth) / 3) % (viewWidth + 160)) - 80,
      y = 60 + i * 75;
    [
      [0, 0, 35],
      [28, 6, 25],
      [-28, 8, 22],
    ].forEach((c) => oval(x + c[0], y + c[1], c[2], c[2] * 0.6, '#ffffffb0'));
  }
  skyContext.strokeStyle = '#5a2a3c';
  skyContext.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const x = ((t * 35 + i * 170) % (viewWidth + 60)) - 30,
      y = 130 + i * 40 + Math.sin(t + i) * 9;
    skyContext.beginPath();
    skyContext.moveTo(x - 9, y - 5);
    skyContext.lineTo(x, y);
    skyContext.lineTo(x + 9, y - 5);
    skyContext.stroke();
  }
  if (currentScreen != 'kite')
    for (let i = 0; i < 6; i++)
      drawKite(
        (viewWidth * (i + 0.5)) / 6 + Math.sin(t * 0.7 + i * 2) * 30,
        viewHeight * (0.14 + ((i * 37) % 5) * 0.09) + Math.cos(t + i) * 16,
        0.8,
        `hsl(${i * 67},75%,55%)`,
        '#ffd54a',
      );
  for (let i = 0, x = 0; x < viewWidth; i++, x += 62) {
    const h = 70 + ((i * 53) % 60);
    skyContext.fillStyle = ['#e58a72', '#d96d79', '#f2a65a'][i % 3];
    skyContext.fillRect(x, viewHeight - h, 62, h);
    skyContext.fillStyle = '#fff0d4';
    skyContext.fillRect(x - 2, viewHeight - h, 66, 8);
    skyContext.fillRect(x + 15, viewHeight - h + 22, 12, 18);
    skyContext.fillRect(x + 37, viewHeight - h + 22, 12, 18);
  }
  skyContext.fillStyle = '#b8555f';
  skyContext.fillRect(0, viewHeight - 42, viewWidth, 42);
  skyContext.fillStyle = '#ffd54a';
  for (let x = 10; x < viewWidth; x += 26) skyContext.fillRect(x, viewHeight - 30, 8, 16);
}
let last = 0;
function loop(ms) {
  const dt = Math.min(0.05, (ms - last) / 1000);
  last = ms;
  if (currentScreen == 'kite') play(dt);
  sky(ms / 1000);
  render3(ms / 1000);
  requestAnimationFrame(loop);
}

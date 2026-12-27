// Canvas sky, rooftops and keyboard or touch input.

let viewWidth,
  viewHeight,
  runState = null;
const size = () => {
  const d = devicePixelRatio || 1;
  viewWidth = innerWidth;
  viewHeight = innerHeight;
  skyCanvas.width = viewWidth * d;
  skyCanvas.height = viewHeight * d;
  skyContext.setTransform(d, 0, 0, d, 0, 0);
};
onresize = size;
size();
function move(d) {
  if (runState && currentScreen == 'kite')
    (playSound('lane'), (runState.lane = Math.max(-1, Math.min(1, runState.lane + d))));
}
function jump() {
  if (runState && currentScreen == 'kite' && runState.j <= 0)
    (playSound('jump'), (runState.j = 0.7));
}
addEventListener('keydown', (e) => {
  if (currentScreen != 'kite') return;
  const c = e.code,
    k = (e.key || '').toLowerCase();
  e.preventDefault();
  if (e.repeat) return;
  if (c == 'KeyA' || k == 'a' || k == 'arrowleft') move(-1);
  else if (c == 'KeyD' || k == 'd' || k == 'arrowright') move(1);
  else if (c == 'KeyW' || c == 'Space' || k == 'w' || k == 'arrowup') jump();
  else if ((c == 'KeyS' || k == 's' || k == 'arrowdown') && runState) slide();
});
let down;
addEventListener(
  'pointerdown',
  (e) => (down = e.target.tagName == 'BUTTON' ? null : [e.clientX, e.clientY]),
);
addEventListener('pointerup', (e) => {
  if (!down || currentScreen != 'kite') return;
  const dx = e.clientX - down[0],
    dy = e.clientY - down[1];
  down = null;
  if (Math.abs(dy) > 30 && Math.abs(dy) > Math.abs(dx)) dy < 0 ? jump() : slide();
  else if (Math.abs(dx) > 30) move(Math.sign(dx));
});

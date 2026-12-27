// Final celebration.

function final() {
  playSound('grand');
  zone = trial = null;
  view3 = {
    a: 0.6,
    b: 1,
    r: 20,
    t: [saveData.ter * 18, 1, 0],
  };
  const n = Object.keys(saveData.own).length;
  showScreen(
    'final',
    `<div style="flex:1"></div><div class="card"><h2>Your sky. Your terrace. Your Udaan.</h2>Final score <b>${saveData.score + n * 200}</b><br>${saveData.kites} kites collected, ${n} decorations unlocked, ${saveData.earned} coins earned</div>`,
    makeButton('Play again', () => {
      saveData = {
        ...fresh(),
        sound: saveData.sound,
      };
      save();
      menu();
    }),
    makeButton('Keep decorating', gallery, 'alt'),
  );
  if (window.THREE) {
    if (!terraceView) createTerraceView();
    terraceView.r.domElement.style.display = 'block';
    decorateTerraces();
  }
  for (let i = 0; i < 50; i++) {
    const c = document.createElement('i');
    c.className = 'fall2';
    c.style.cssText = `left:${random() * 100}vw;animation-delay:-${random() * 4}s;background:hsl(${random() * 360},90%,60%)`;
    document.body.append(c);
  }
}

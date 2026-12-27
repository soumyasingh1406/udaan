// Buttons, level map, menu and settings.

function makeButton(t, fn, cls = '') {
  const b = document.createElement('button');
  b.innerHTML = t;
  b.className = cls;
  b.onclick = () => {
    playSound('click');
    fn();
  };
  return b;
}
function showScreen(name, html = '', ...bs) {
  currentScreen = name;
  if (terraceView) terraceView.r.domElement.style.display = 'none';
  document.querySelectorAll('.fall2').forEach((e) => e.remove());
  uiRoot.className = (['kite', 'terrace', 'final'].includes(name) ? 'pass ' : '') + name;
  uiRoot.innerHTML = html;
  bs.forEach((b) => uiRoot.append(b));
}
function map() {
  runState = null;
  extendProgression();
  showScreen('map', `<div class="card"><b>Coins ${saveData.coins}</b></div>`);
  const n = LEVELS.length,
    H0 = n * 120,
    X = (i) => 50 + 28 * Math.sin(i * 1.4),
    Y = (i) => H0 - 60 - i * 120,
    w = document.createElement('div');
  w.className = 'path';
  w.innerHTML = `<div style="position:relative;height:${H0}px"><svg viewBox="0 0 100 ${H0}" preserveAspectRatio="none"><path d="M${LEVELS.map((_, i) => X(i) + ' ' + Y(i)).join(' L')}" fill="none" stroke="#fff6e6" stroke-width="16" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>`;
  LEVELS.forEach((l, i) => {
    const v = i + 1,
      b = makeButton(
        `${v}${v % 5 == 0 ? '<svg class="crown" viewBox="0 0 60 36"><path d="M6 32 3 8 18 18 30 3 42 18 57 8 54 32Z" fill="#ffd54a" stroke="#a86a00" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="24" r="4" fill="#e8476a"/></svg>' : ''}<small>${v % 5 == 0 ? 'Super ' : ''}${v < saveData.lv ? '★'.repeat(saveData.stars[v] || 1) : v > saveData.lv ? 'locked' : 'play'}</small>`,
        () => {
          saveData.cur = v;
          puzzle();
        },
        (v < saveData.lv ? 'node alt' : 'node' + (v == saveData.lv ? ' now' : '')) +
          (v % 5 ? '' : ' kn'),
      );
    b.disabled = v > saveData.lv;
    b.style.cssText = `left:${X(i)}%;top:${Y(i)}px`;
    w.firstChild.append(b);
  });
  uiRoot.append(w);
  const d = document.createElement('div');
  d.className = 'row wrap';
  d.append(makeButton('My terraces', gallery, 'alt'), makeButton('Menu', menu, 'alt'));
  if (saveData.lv > 8) d.append(makeButton('Celebrate', final));
  uiRoot.append(d);
  w.scrollTop = Y(Math.min(saveData.lv, n) - 1) - w.clientHeight / 2;
}
function menu() {
  showScreen(
    'menu',
    `<h1>UDAAN</h1><div class="card"><b>A Makar Sankranti terrace tale</b></div>`,
    makeButton('Start game', map),
    makeButton('How to play', how, 'alt'),
    makeButton('Settings', settings, 'alt'),
  );
}
function how() {
  showScreen(
    'how',
    `<div class="card"><h2>How to play</h2><p><b>Levels:</b> swipe or tap neighbours to match 3 and meet both goals. Match 4 for a rocket that clears a row or column, an L or T for one that clears both, and 5 or more for a Maha Surya that clears the board. Swap a special with any neighbour to fire it.</p><p><b>Kite Run:</b> is a bonus after each crowned Super Level (5, 10, 15...). Swipe or use arrows/WASD to change lane and jump. Jump for high golden and rainbow kites, and over crates. Each kite pays coins: 10, 50 or 100. Three hits end the run.</p><p><b>Terrace:</b> pick a spot on the 3D terrace, try a style, then press Done.</p></div>`,
    makeButton('Back', menu),
  );
}
function settings() {
  showScreen(
    'set',
    '<div class="card"><h2>Settings</h2></div>',
    makeButton('Music: ' + (saveData.music === 0 ? 'off' : 'on'), () => {
      saveData.music = saveData.music === 0 ? 1 : 0;
      save();
      settings();
    }),
    makeButton('Sound: ' + (saveData.sound ? 'on' : 'off'), () => {
      saveData.sound ^= 1;
      save();
      settings();
    }),
    makeButton(
      'Erase progress',
      () =>
        showScreen(
          'set',
          '<div class="card">Erase all coins and decorations?</div>',
          makeButton('Erase', () => {
            saveData = fresh();
            save();
            menu();
          }),
          makeButton('Keep', settings, 'alt'),
        ),
      'alt',
    ),
    makeButton('Back', menu),
  );
}

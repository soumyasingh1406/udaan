// Three-lane 3D kite runner.

/* 3D runner */
let runScene;
const LANE = 2.2;
function slide() {
  if (runState && currentScreen == 'kite') {
    playSound('slide');
    runState.j = 0;
    runState.sl = 0.7;
  }
}
function world() {
  theme(0);
  const sc = new THREE.Scene(),
    c = new THREE.PerspectiveCamera(60, 1, 0.1, 120);
  sc.fog = new THREE.Fog(0xffc2a8, 30, 62);
  sc.background = new THREE.Color(0xffc2a8);
  sc.add(new THREE.HemisphereLight(0xfff3e0, 0xb56a6a, 0.85));
  const sun = new THREE.DirectionalLight(0xffd9a0, 0.5);
  sun.position.set(4, 10, 6);
  sc.add(sun);
  const segs = Array.from(
    {
      length: 6,
    },
    (_, k) => {
      const g = new THREE.Group();
      for (let i = 0; i < 5; i++)
        addBox(g, 7.4, 0.4, 2, i % 2 ? 0xe9a077 : 0xf0ad84, 0, -0.2, i * 2 - 4);
      for (const x of [-3.9, 3.9]) {
        addBox(g, 0.5, 1, 10, CREAM, x, 0.3, 0);
        for (let i = 0; i < 14; i++)
          addSphere(
            g,
            0.2,
            i % 2 ? SAF : YEL,
            x * 0.93,
            0.72 - Math.sin(((i % 7) / 6) * 3.14) * 0.3,
            i * 0.7 - 4.6,
          );
        for (let i = 0; i < 3; i++) {
          addCylinder(g, 0.18, 0.12, 0xb5522d, x, 0.87, i * 3.3 - 3);
          addSphere(g, 0.09, YEL, x, 1.04, i * 3.3 - 3, 1);
        }
        addCylinder(g, 0.06, 6, WOOD, x, 3, -4);
      }
      for (let i = 0; i < 14; i++) {
        const m = addMesh(
          g,
          new THREE.ConeGeometry(0.16, 0.36, 3),
          COL[i % 4],
          -3.6 + i * 0.55,
          5.7 - Math.sin((i / 13) * 3.14) * 0.5,
          -4,
        );
        m.rotation.x = Math.PI;
      }
      const d = new THREE.Mesh(
        new THREE.CircleGeometry(1.6, 32),
        new THREE.MeshBasicMaterial({
          map: rangoli(k % 3),
          transparent: true,
        }),
      );
      d.rotation.x = -1.571;
      d.position.y = 0.02;
      g.add(d);
      for (const s of [-1, 1]) {
        const h = 4 + ((k * 3 + s + 5) % 5);
        addBox(
          g,
          5,
          h + 6,
          7,
          [0xe58a72, 0xf2a65a, 0x9fc4d8, 0xd96d79][(k + s + 4) % 4],
          s * 9,
          h / 2 - 6,
          0,
        );
        addBox(g, 5.4, 0.3, 7.4, CREAM, s * 9, h - 3, 0);
        addKite(g, s * (5 + (k % 3)), 5 + (k % 2) * 2, 2, 0.9, COL[(k + s + 4) % 4]);
      }
      sc.add(g);
      return g;
    },
  );
  const P = new THREE.Group(),
    legs = [-0.25, 0.25].map((x) => {
      const l = new THREE.Group();
      l.position.set(x, 0.8, 0);
      addBox(l, 0.26, 0.8, 0.3, 0x3b2030, 0, -0.4, 0);
      addBox(l, 0.3, 0.16, 0.5, CREAM, 0, -0.75, -0.08);
      P.add(l);
      return l;
    });
  addBox(P, 0.85, 0.9, 0.5, 0xe8476a, 0, 1.25, 0);
  addBox(P, 0.5, 0.55, 0.25, YEL, 0, 1.25, 0.36);
  addSphere(P, 0.36, 0xf0b98a, 0, 2.02, 0);
  addSphere(P, 0.39, 0x3b2030, 0, 2.1, 0.08);
  const arms = [-0.55, 0.55].map((x) => {
    const a = new THREE.Group();
    a.position.set(x, 1.6, 0);
    addBox(a, 0.2, 0.75, 0.22, 0xf0b98a, 0, -0.35, 0);
    P.add(a);
    return a;
  });
  addBox(arms[1], 0.05, 1.4, 0.05, WOOD, 0, -1, -0.3).rotation.x = 1;
  addKite(arms[1], 0, -1.3, -0.9, 0.55, BLUE);
  sc.add(P);
  const items = new THREE.Group();
  sc.add(items);
  return {
    sc,
    c,
    segs,
    P,
    legs,
    arms,
    items,
  };
}
function make(type, lane) {
  const g = new THREE.Group();
  g.position.set(lane * LANE, 0, -48);
  if (type == 'crate') {
    addBox(g, 1.7, 0.9, 1, WOOD, 0, 0.45, 0);
    addBox(g, 1.75, 0.2, 1.05, YEL, 0, 0.55, 0);
  } else if (type == 'tank') {
    addCylinder(g, 0.85, 2.8, 0x4a5570, 0, 1.4, 0);
    addCylinder(g, 0.9, 0.2, SAF, 0, 2, 0);
  } else if (type == 'line') {
    for (const x of [-0.95, 0.95]) addCylinder(g, 0.07, 2.6, WOOD, x, 1.3, 0);
    addBox(g, 2, 0.07, 0.07, WOOD, 0, 2.6, 0);
    [-0.6, 0, 0.6].forEach((x, i) => addBox(g, 0.55, 1.3, 0.08, COL[i], x, 1.9, 0));
  } else {
    const hi = type != 'norm',
      m = addKite(
        g,
        0,
        hi ? 3 : 1.4,
        0,
        hi ? 1.3 : 1,
        type == 'gold' ? 0xffc21a : COL[(Math.random() * 4) | 0],
      );
    if (hi) {
      m.material.emissive.setHex(0x553300);
      g.kite = m;
    }
  }
  runScene.items.add(g);
  return g;
}
function play(dt) {
  const { P, legs, arms, segs, items, c, sc } = runScene;
  if (runState.paused) dt = 0;
  if (runState.wait > 0) {
    const q = Math.ceil(runState.wait);
    runState.wait -= dt;
    if (dt && Math.ceil(runState.wait) != q) playSound(runState.wait > 0 ? 'count' : 'go');
    $('#big').textContent = runState.wait > 0 ? Math.ceil(runState.wait) : '';
  } else {
    runState.t -= dt;
    runState.el += dt;
    runState.spawn -= dt;
    runState.j -= dt;
    runState.sl -= dt;
  }
  const v = runState.wait > 0 ? 0 : 13 + Math.min(10, runState.el * 0.2);
  runState.d += v * dt;
  runState.x += (runState.lane - runState.x) * Math.min(1, dt * 14);
  if (runState.spawn < 0) {
    runState.spawn = 0.7;
    const r = random(),
      type =
        r < 0.05
          ? 'rain'
          : r < 0.15
            ? 'gold'
            : r < 0.66
              ? 'norm'
              : r < 0.78
                ? 'crate'
                : r < 0.89
                  ? 'tank'
                  : 'line',
      lane = ((random() * 3) | 0) - 1;
    runState.o.push({
      type,
      lane,
      m: make(type, lane),
    });
  }
  runState.o = runState.o.filter((o) => {
    const was = o.m.position.z,
      z = (o.m.position.z += v * dt);
    if (o.m.kite && o.type == 'rain') o.m.kite.material.color.setHSL(runState.el % 1, 0.9, 0.55);
    if (was < 0 && z >= 0 && o.lane == Math.round(runState.x)) {
      const air = runState.j > 0,
        bad = ['crate', 'tank', 'line'].includes(o.type);
      let text;
      if (bad) {
        if ((o.type == 'crate' && air) || (o.type == 'line' && runState.sl > 0)) return true;
        runState.lives--;
        text = 'Ouch!';
        playSound('hit');
      } else {
        if (o.type != 'norm' && !air) return true;
        const p = {
          norm: 10,
          gold: 50,
          rain: 100,
        }[o.type];
        runState.score += p;
        runState.n++;
        text = '+' + p;
        playSound(o.type);
      }
      const e = $('#pop');
      e.textContent = text;
      e.style.animation = 'none';
      e.offsetWidth;
      e.style.animation = '';
      items.remove(o.m);
      return false;
    }
    if (z > 7) {
      items.remove(o.m);
      return false;
    }
    return true;
  });
  segs.forEach((g, k) => (g.position.z = ((k * 10 + runState.d) % 60) - 50));
  const up = runState.j > 0 ? Math.sin(((0.7 - runState.j) / 0.7) * 3.14) * 2.4 : 0,
    sw = runState.j > 0 || !v ? 0 : Math.sin(runState.d * 1.1) * 0.9;
  P.position.set(runState.x * LANE, up, 0);
  P.scale.y = runState.sl > 0 ? 0.5 : 1;
  legs[0].rotation.x = sw;
  legs[1].rotation.x = -sw;
  arms[0].rotation.x = -sw;
  arms[1].rotation.x = -0.5 + sw * 0.3;
  c.aspect = viewWidth / viewHeight;
  c.updateProjectionMatrix();
  const far = Math.max(1, 0.75 / c.aspect);
  c.position.set(runState.x, 4.4 * far, 6.5 * far);
  c.lookAt(runState.x * 0.8, 1.2, -5);
  terraceView.r.setSize(viewWidth, viewHeight);
  terraceView.r.render(sc, c);
  $('#khud').innerHTML =
    `<span>${'♥'.repeat(Math.max(0, runState.lives))}</span><span>${Math.ceil(Math.max(0, runState.t))}s</span><span>● ${runState.score}</span>`;
  if (runState.t <= 0 || runState.lives < 1) {
    const n = runState.score;
    saveData.coins += n;
    saveData.earned += n;
    saveData.kites += runState.n;
    saveData.score += n;
    save();
    playSound('over');
    showScreen(
      'over',
      `<div class="card"><h2>${runState.lives < 1 ? 'Run over' : "Time's up"}</h2>${runState.n} kites caught<br><b>+${n} coins</b></div>`,
      makeButton('Continue', map),
      makeButton('Decorate my terrace', gallery, 'alt'),
    );
    runState = null;
  }
}
function startRun() {
  const t = Math.min(60, 45 + Object.keys(saveData.own).length);
  runState = {
    t,
    el: 0,
    d: 0,
    wait: 3,
    score: 0,
    n: 0,
    o: [],
    lane: 0,
    x: 0,
    j: 0,
    sl: 0,
    lives: 3,
    spawn: 0.5,
  };
  showScreen(
    'kite',
    '<div id="khud"></div><div id="big"></div><div id="pop"></div><div style="flex:1"></div>',
  );
  if (!terraceView) createTerraceView();
  if (!runScene) runScene = world();
  runScene.items.clear();
  terraceView.r.domElement.style.display = 'block';
  const p = document.createElement('div');
  p.className = 'pad';
  p.append(
    makeButton('◀', () => move(-1)),
    makeButton('Jump', jump, 'alt'),
    makeButton('Slide', slide, 'alt'),
    makeButton('▶', () => move(1)),
  );
  uiRoot.append(
    p,
    makeButton(
      'Pause',
      () => {
        runState.paused ^= 1;
      },
      'alt',
    ),
  );
  window.focus();
}

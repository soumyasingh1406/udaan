// 3D camera, dragging and the decorating screen.

function createTerraceView() {
  const r = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });
  r.setPixelRatio(Math.min(2, devicePixelRatio));
  r.shadowMap.enabled = true;
  r.domElement.id = 'gl';
  document.body.insertBefore(r.domElement, uiRoot);
  const sc = new THREE.Scene(),
    c = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
  sc.add(new THREE.HemisphereLight(0xfff3e0, 0xb56a6a, 0.75));
  const sun = new THREE.DirectionalLight(0xffd9a0, 0.6);
  sun.position.set(6, 10, 7);
  sun.castShadow = true;
  sun.shadow.bias = -0.002;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, {
    left: -10,
    right: 10,
    top: 10,
    bottom: -10,
  });
  sc.add(sun);
  const mk = (h, t) => {
    const g = new THREE.Group();
    g.position.x = t * 18;
    addBox(g, 12, 6, 12, 0xd96d79, 0, -3.05, 0);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 8; j++)
        addBox(
          g,
          1.48,
          0.1,
          1.48,
          (i + j) % 2 ? 0xe9a077 : 0xf0ad84,
          -5.25 + i * 1.5,
          -0.05,
          -5.25 + j * 1.5,
        );
    addBox(g, 12, 1.2, 0.4, CREAM, 0, 0.6, -5.8);
    addBox(g, 0.4, 1.2, 12, CREAM, -5.8, 0.6, 0);
    addBox(g, 0.25, 0.35, 12, CREAM, 5.85, 0.17, 0);
    addBox(g, 12, 0.35, 0.25, CREAM, 0, 0.17, 5.85);
    [
      [-7, -13, 3],
      [0, -15, 5],
      [7, -13, 2],
    ].forEach(([x, z, h], i) => {
      addBox(g, 5, h + 6, 4, [0xe58a72, 0xf2a65a, 0x9fc4d8][(i + t) % 3], x, h / 2 - 5, z);
      addBox(g, 5.3, 0.3, 4.3, CREAM, x, h - 2, z);
    });
    addCylinder(g, 0.9, 1.6, 0x59607a, 4.8, 1, 4.6);
    g.children.forEach((m) => {
      const c = h.map[m.material.color.getHex()];
      if (c) m.material.color.setHex(c);
    });
    const deco = new THREE.Group();
    g.add(deco);
    sc.add(g);
    return deco;
  };
  terraceView = {
    r,
    sc,
    c,
    mk,
    plats: [],
  };
  let p;
  r.domElement.onpointerdown = (e) => {
    p = [e.clientX, e.clientY];
    r.domElement.setPointerCapture(e.pointerId);
  };
  r.domElement.onpointerup = r.domElement.onpointercancel = () => {
    if (p && currentScreen == 'terrace' && !zone) {
      const x = view3.t[0] / 18,
        d = x - saveData.ter;
      saveData.ter = Math.max(
        0,
        Math.min(
          TERRACES.length - 1,
          Math.abs(d) > 0.12 ? saveData.ter + Math.sign(d) : saveData.ter,
        ),
      );
      save();
      playSound('pan');
      look(null);
    }
    p = null;
  };
  r.domElement.onpointermove = (e) => {
    if (!p) return;
    if (currentScreen == 'terrace' && !zone)
      view3.t = [
        Math.max(0, Math.min(18 * (TERRACES.length - 1), view3.t[0] - (e.clientX - p[0]) * 0.04)),
        0.8,
        0,
      ];
    else view3.a -= (e.clientX - p[0]) * 0.008;
    view3.b = Math.max(0.4, Math.min(1.35, view3.b - (e.clientY - p[1]) * 0.005));
    p = [e.clientX, e.clientY];
  };
  r.domElement.onwheel = (e) => (view3.r = Math.max(7, Math.min(30, view3.r + e.deltaY * 0.01)));
}
function decorateTerraces() {
  while (terraceView.plats.length < TERRACES.length) {
    const t = terraceView.plats.length;
    terraceView.plats.push(terraceView.mk(TERRACES[t], t));
  }
  terraceView.plats.forEach((deco, t) => {
    theme(t);
    deco.clear();
    for (const k in ZONES) {
      const i =
        trial && t == saveData.ter && trial[0] == k ? trial[1] : saveData.deco[(t || '') + k];
      if (i != null) TERRACE_BUILDERS[t][k](deco, i);
    }
  });
  theme(saveData.ter);
  const h = TERRACES[saveData.ter];
  terraceView.sc.background = h.sky == null ? null : new THREE.Color(h.sky);
}
function render3(t) {
  if (!terraceView || (currentScreen != 'terrace' && currentScreen != 'final')) return;
  const { r, c, sc } = terraceView;
  if (currentScreen == 'final') view3.a = Math.sin(t * 0.25) * 0.9 + 0.5;
  for (const k of ['a', 'b', 'r']) cam[k] += (view3[k] - cam[k]) * 0.08;
  cam.t = cam.t.map((v, i) => v + (view3.t[i] - v) * 0.08);
  r.setSize(viewWidth, viewHeight);
  c.aspect = viewWidth / viewHeight;
  const d = cam.r * Math.max(1, 0.85 / c.aspect);
  c.position.set(
    cam.t[0] + d * Math.sin(cam.b) * Math.sin(cam.a),
    cam.t[1] + d * Math.cos(cam.b),
    cam.t[2] + d * Math.sin(cam.b) * Math.cos(cam.a),
  );
  c.lookAt(...cam.t);
  c.setViewOffset(viewWidth, viewHeight, 0, viewHeight * 0.09, viewWidth, viewHeight);
  r.render(sc, c);
}
function look(k) {
  zone = k;
  trial = null;
  view3 = k
    ? {
        a:
          {
            booth: 0.35,
            food: 0.9,
            seat: -0.5,
          }[k] ?? 0.3,
        b: k == 'rangoli' ? 0.6 : 1.1,
        r: ZONES[k][3],
        t: [ZONES[k][2][0] + saveData.ter * 18, ZONES[k][2][1], ZONES[k][2][2]],
      }
    : {
        a: 0.6,
        b: 0.95,
        r: 19,
        t: [saveData.ter * 18, 0.8, 0],
      };
  terrace();
}
function terrace() {
  runState = null;
  if (!window.THREE)
    return showScreen(
      'nothree',
      '<div class="card">The 3D file is missing. Extract the whole zip and open index.html.</div>',
      makeButton('Level map', map),
    );
  showScreen(
    'terrace',
    `<div class="card"><b>${TERRACES[saveData.ter].name}</b>, coins <b>${saveData.coins}</b><br>${zone ? 'Try a style, then press Done' : !isUnlocked(saveData.ter) ? 'Unlocks at level ' + (saveData.ter * 5 + 1) : 'Pick a spot, or drag sideways to see other terraces'}</div><div style="flex:1"></div>`,
  );
  if (!terraceView) createTerraceView();
  terraceView.r.domElement.style.display = 'block';
  decorateTerraces();
  const bar = () => {
    const e = document.createElement('div');
    e.className = 'row';
    uiRoot.append(e);
    return e;
  };
  if (zone) {
    const o = bar();
    (STYLE_NAMES[saveData.ter] || {})[zone] || 0;
    (STYLE_NAMES[saveData.ter]?.[zone] || ZONES[zone][1]).forEach((n, i) => {
      const key = terraceKey() + zone + i,
        c = COST[i] * (saveData.ter + 1),
        sel = (trial ? trial[1] : saveData.deco[terraceKey() + zone]) === i;
      o.append(
        makeButton(
          `${n}<small>${saveData.own[key] ? 'Owned' : c + ' coins'}</small>`,
          () => {
            playSound('pick');
            trial = [zone, i];
            terrace();
          },
          sel ? '' : 'alt',
        ),
      );
    });
    if (trial) {
      const key = terraceKey() + zone + trial[1],
        c = COST[trial[1]] * (saveData.ter + 1),
        ok = saveData.own[key] || saveData.coins >= c;
      const b = makeButton(ok ? '✓ Done' : 'Need more coins', () => {
        if (!saveData.own[key]) {
          saveData.coins -= c;
          saveData.own[key] = 1;
        }
        const was = isComplete(saveData.ter);
        saveData.deco[terraceKey() + zone] = trial[1];
        trial = null;
        save();
        playSound('buy');
        look(null);
      });
      b.disabled = !ok;
      uiRoot.append(b);
    }
    uiRoot.append(makeButton('Back to whole terrace', () => look(null), 'alt'));
  } else {
    const z = bar();
    z.classList.add('chips');
    for (const k in ZONES) {
      const b = makeButton(
        ZONES[k][0] + (saveData.deco[terraceKey() + k] != null ? ' ✓' : ''),
        () => look(k),
        'alt',
      );
      b.disabled = !isUnlocked(saveData.ter);
      z.append(b);
    }
    uiRoot.append(makeButton('← All terraces', gallery));
  }
}

// Village and garden designs, unlocks and gallery.

/* terraces 4 and 5, and the gallery */
const VILLAGE = {
  booth(g, i) {
    const x = -3.6,
      z = -4.5;
    if (i == 0) {
      addCylinder(g, 1, 1.8, 0xb5703f, x, 0.9, z);
      addCone(g, 1.6, 1.3, 0xd9b44a, x, 2.45, z, 16);
      addBox(g, 0.6, 1.1, 0.1, 0x3b2030, x, 0.55, z + 1);
    }
    if (i == 1) {
      addBox(g, 2.2, 0.6, 1.3, WOOD, x, 0.9, z);
      for (const s of [-0.75, 0.75]) {
        addTorus(g, 0.65, 0.09, 0x6d3820, x - 0.5, 0.65, z + s);
        addTorus(g, 0.65, 0.09, 0x6d3820, x + 0.6, 0.65, z + s);
      }
      addCylinder(g, 0.08, 1.8, WOOD, x + 1.8, 0.8, z).rotation.z = 1.3;
      times(3, (k) => addSphere(g, 0.35, 0xd9b44a, x - 0.6 + k * 0.6, 1.4, z));
    }
    if (i == 2) {
      addCylinder(g, 0.08, 2.6, WOOD, x, 1.3, z);
      addBox(g, 2, 0.1, 0.1, WOOD, x, 1.9, z);
      addBox(g, 0.9, 0.9, 0.4, 0xd32f2f, x, 1.6, z);
      addSphere(g, 0.38, 0xe9c58f, x, 2.4, z);
      addCone(g, 0.55, 0.5, 0xd9b44a, x, 2.9, z);
    }
  },
  rangoli(g, i) {
    addFloorArt(g, (x, dot, sq, ring) => {
      if (i == 0) {
        times(20, (k) => {
          x.save();
          x.rotate(k * 0.314);
          x.fillStyle = k % 2 ? '#f57c00' : '#ffca28';
          x.fillRect(-14, -240, 28, 100);
          x.restore();
        });
        dot(0, 0, 130, '#ffca28');
        dot(-40, -25, 14, '#5a2a3c');
        dot(40, -25, 14, '#5a2a3c');
        x.strokeStyle = '#5a2a3c';
        x.lineWidth = 12;
        x.beginPath();
        x.arc(0, 15, 55, 0.3, 2.85);
        x.stroke();
      }
      if (i == 1) {
        ring(30, 215, 14, '#fff');
        dot(0, 40, 120, '#b5522d');
        x.fillStyle = '#b5522d';
        x.fillRect(-70, -120, 140, 60);
        ring(8, 0, 0, '#fff');
        times(7, (k) => dot(-75 + k * 25, -135 - (k % 2) * 25, 28, '#fff'));
        times(5, (k) => dot(-70 + k * 35, 40, 11, '#ffca28'));
      }
      if (i == 2) {
        ring(16, 180, 38, '#558b2f');
        ring(16, 150, 20, '#8bc34a');
        ring(8, 90, 32, '#d32f2f');
        dot(0, 0, 48, '#ffca28');
      }
    });
  },
  seat(g, i) {
    const x = 3.6,
      z = -2.8;
    if (i == 0)
      [
        [-0.7, 0.35, 0],
        [0.7, 0.35, 0],
        [0, 1, 0],
        [1, 0.35, 1.3],
      ].forEach(([a, b, c]) => {
        addBox(g, 1.3, 0.65, 0.8, 0xd9b44a, x + a, b, z + c);
        addBox(g, 0.1, 0.68, 0.83, WOOD, x + a, b, z + c);
      });
    if (i == 1) {
      times(4, (k) => {
        const a = k * 1.571,
          px = x + Math.cos(a) * 1.2,
          pz = z + Math.sin(a) * 1.2;
        addCylinder(g, 0.4, 0.6, 0xc79a5b, px, 0.3, pz);
        addCylinder(g, 0.45, 0.1, 0xd32f2f, px, 0.65, pz);
      });
      addCylinder(g, 0.55, 0.8, WOOD, x, 0.4, z);
    }
    if (i == 2) {
      addCylinder(g, 1.5, 0.4, 0xb5703f, x, 0.2, z);
      addCylinder(g, 0.3, 2.4, 0x6d3820, x, 1.5, z);
      for (const [a, b, c] of [
        [0, 3.2, 0],
        [-0.8, 2.8, 0.2],
        [0.8, 2.8, -0.2],
      ])
        addSphere(g, 0.95, 0x558b2f, x + a, b, z + c);
    }
  },
  hang(g, i) {
    times(30, (k) => {
      const x = -5.2 + (k % 10) * 1.15,
        z = -4.5 + ((k / 10) | 0) * 2.8,
        y = 3.9;
      addBox(g, 1.15, 0.03, 0.03, WOOD, x, y, z);
      if (i == 0)
        addCone(g, 0.16, 0.6, k % 2 ? 0x2e7d32 : 0x66bb6a, x, y - 0.3, z, 4).rotation.x = 3.1416;
      if (i == 1 && k % 2) {
        addCylinder(g, 0.32, 0.3, 0xc79a5b, x, y - 0.6, z);
        addTorus(g, 0.3, 0.04, WOOD, x, y - 0.45, z, 3.1416);
      }
      if (i == 2) {
        addCylinder(g, 0.02, 0.5, WOOD, x, y - 0.25, z);
        addCone(g, 0.22, 0.5, 0xe6b422, x, y - 0.7, z, 6);
      }
    });
  },
  rail(g, i) {
    alongWalls(12, (x, z, k, a) => {
      if (i == 0) {
        addCylinder(g, 0.09, 1, 0xc9a227, x, 1.7, z);
        addBox(g, 1, 0.08, 0.08, 0xa8861d, x, 1.85, z).rotation.y = a;
      }
      if (i == 1) {
        addSphere(g, 0.34, 0xb5522d, x, 1.5, z);
        addTorus(g, 0.33, 0.04, 0xffffff, x, 1.5, z).rotation.x = 1.571;
      }
      if (i == 2) {
        addCylinder(g, 0.04, 0.8, 0x558b2f, x, 1.6, z);
        const f = addTorus(g, 0.2, 0.1, 0xffca28, x, 2.1, z);
        f.rotation.y = a;
        addSphere(g, 0.12, 0x5d4037, x, 2.1, z);
      }
    });
  },
  food(g, i) {
    const x = -4,
      z = 2.3;
    if (i == 0) {
      addCylinder(g, 0.9, 0.9, 0xa1887f, x, 0.45, z);
      addCylinder(g, 0.7, 0.05, 0x2f6f8f, x, 0.93, z);
      for (const s of [-0.85, 0.85]) addBox(g, 0.12, 2, 0.12, WOOD, x + s, 1.4, z);
      addCylinder(g, 0.07, 1.8, WOOD, x, 2.35, z).rotation.z = 1.571;
      addCylinder(g, 0.2, 0.3, 0xc9a227, x, 1.7, z);
    }
    if (i == 1) {
      addBox(g, 1.4, 0.5, 1, 0x8d5a3b, x, 0.25, z);
      addCone(g, 0.3, 0.5, 0xff6a00, x, 0.65, z + 0.55).material.emissive.setHex(0x882200);
      addSphere(g, 0.6, 0xb5522d, x, 1.05, z);
      addSphere(g, 0.3, 0xffffff, x, 1.6, z);
    }
    if (i == 2)
      [
        [-0.7, 0],
        [0.4, 0.3],
        [-0.1, -0.8],
      ].forEach(([a, b]) => {
        addCylinder(g, 0.45, 1, 0xcdb38b, x + a, 0.5, z + b);
        addSphere(g, 0.45, 0xcdb38b, x + a, 1, z + b);
        addTorus(g, 0.2, 0.06, 0xd32f2f, x + a, 1.4, z + b).rotation.x = 1.571;
      });
  },
};
const GARDEN = {
  booth(g, i) {
    const x = -3.6,
      z = -4.6;
    if (i == 0)
      [0xff5252, 0xffb300, 0xffee58, 0x66bb6a, 0x42a5f5].forEach((c, k) =>
        addTorus(g, 2 - k * 0.2, 0.1, c, x, 0.1, z, 3.1416),
      );
    if (i == 1) {
      addSphere(g, 1.3, 0xff7043, x, 3, z);
      addTorus(g, 1.3, 0.1, 0xffee58, x, 3, z).rotation.x = 1.571;
      addBox(g, 0.9, 0.7, 0.9, WOOD, x, 0.6, z);
      for (const s of [-0.4, 0.4]) addBox(g, 0.04, 1.2, 0.04, WOOD, x + s, 1.4, z);
    }
    if (i == 2) {
      const k = addBox(g, 2, 2, 0.08, 0x7e57c2, x, 2.4, z);
      k.rotation.z = 0.785;
      addBox(g, 0.08, 2.8, 0.1, 0xffee58, x, 2.4, z);
      addBox(g, 2.8, 0.08, 0.1, 0xffee58, x, 2.4, z);
      times(5, (j) => addOctahedron(g, 0.15, 0xff5252, x + Math.sin(j) * 0.3, 0.9 - j * 0.18, z));
    }
  },
  rangoli(g, i) {
    addFloorArt(g, (x, dot, sq, ring) => {
      if (i == 0) {
        for (const s of [-1, 1]) {
          dot(s * 105, -65, 100, '#7e57c2');
          dot(s * 85, 95, 75, '#ec407a');
          dot(s * 105, -65, 45, '#ffee58');
          dot(s * 85, 95, 30, '#fff');
        }
        x.fillStyle = '#4e342e';
        x.fillRect(-14, -140, 28, 290);
      }
      if (i == 1)
        ['#ff5252', '#ffb300', '#ffee58', '#66bb6a', '#42a5f5', '#7e57c2', '#fff'].forEach((c, k) =>
          dot(0, 0, 240 - k * 32, c),
        );
      if (i == 2)
        times(6, (k) => {
          x.save();
          x.rotate(k * 1.047);
          dot(-35, -175, 48, '#ec407a');
          dot(35, -175, 48, '#ec407a');
          x.fillStyle = '#ec407a';
          x.beginPath();
          x.moveTo(-80, -155);
          x.lineTo(0, -40);
          x.lineTo(80, -155);
          x.fill();
          x.restore();
          dot(0, 0, 50, '#ffee58');
        });
    });
  },
  seat(g, i) {
    const x = 3.6,
      z = -2.8;
    if (i == 0) {
      times(5, (k) => addSphere(g, 0.55, 0xffffff, x - 1.4 + k * 0.7, 0.5, z));
      times(4, (k) => addSphere(g, 0.65, 0xe3f2fd, x - 1 + k * 0.7, 1.05, z - 0.6));
    }
    if (i == 1) {
      [
        [-1, 0, 0xff7043],
        [1, 0.2, 0x26a69a],
        [0, 1.3, 0x7e57c2],
      ].forEach(([a, b, c]) => (addSphere(g, 0.7, c, x + a, 0.35, z + b).scale.y = 0.65));
      addCylinder(g, 0.05, 2.6, WOOD, x, 1.3, z);
      addCone(g, 1.6, 0.6, 0xff5252, x, 2.8, z, 8);
    }
    if (i == 2) {
      times(25, (k) =>
        addBox(
          g,
          0.6,
          0.06,
          0.6,
          k % 2 ? 0xff5252 : 0xffffff,
          x - 1.2 + (k % 5) * 0.6,
          0.04,
          z - 1.2 + ((k / 5) | 0) * 0.6,
        ),
      );
      addBox(g, 0.7, 0.5, 0.5, 0xc79a5b, x, 0.35, z);
      addTorus(g, 0.3, 0.05, WOOD, x, 0.6, z, 3.1416);
    }
  },
  hang(g, i) {
    times(18, (k) => {
      const x = -5 + (k % 6) * 2,
        z = -4 + ((k / 6) | 0) * 2.6,
        y = 3.6 + (k % 3) * 0.4,
        c = [0xff5252, 0xffb300, 0x42a5f5, 0xec407a][k % 4];
      if (i == 0) {
        addSphere(g, 0.35, c, x, y, z).scale.y = 1.25;
        addBox(g, 0.015, 1, 0.015, 0xffffff, x, y - 0.9, z);
      }
      if (i == 1 && k % 2) {
        for (const d of [-0.35, 0, 0.35]) addSphere(g, d ? 0.3 : 0.42, 0xffffff, x + d, y, z);
        times(3, (j) =>
          addOctahedron(g, 0.08, 0x42a5f5, x - 0.3 + j * 0.3, y - 0.6 - (j % 2) * 0.3, z),
        );
      }
      if (i == 2) {
        for (const d of [-1, 1]) addSphere(g, 0.25, c, x + d * 0.22, y, z).scale.set(1, 0.15, 0.8);
        addCylinder(g, 0.04, 0.4, 0x4e342e, x, y, z).rotation.x = 1.571;
      }
    });
  },
  rail(g, i) {
    alongWalls(14, (x, z, k) => {
      if (i == 0) {
        addSphere(g, 0.45, k % 2 ? 0x43a047 : 0x66bb6a, x, 1.5, z);
        addSphere(g, 0.08, 0xffffff, x, 1.95, z);
      }
      if (i == 1) {
        addCylinder(g, 0.03, 0.9, 0xffffff, x, 1.65, z);
        for (const a of [0, 1.571])
          addBox(
            g,
            0.55,
            0.13,
            0.05,
            [0xff5252, 0x42a5f5, 0xffb300][k % 3],
            x,
            2.15,
            z,
          ).rotation.z = a + 0.6;
      }
      if (i == 2) {
        addCylinder(g, 0.04, 0.6, 0x388e3c, x, 1.5, z);
        addCone(g, 0.2, 0.35, [0xec407a, 0xff5252, 0xffee58][k % 3], x, 1.95, z, 6).rotation.x =
          3.1416;
      }
    });
  },
  food(g, i) {
    const x = -4,
      z = 2.3;
    if (i == 0) {
      addCone(g, 0.6, 1.6, 0xc98a3c, x, 0.8, z).rotation.x = 3.1416;
      addSphere(g, 0.65, 0xf48fb1, x, 1.8, z);
      addSphere(g, 0.5, 0xfff9c4, x, 2.5, z);
      addSphere(g, 0.15, 0xd32f2f, x, 3, z);
    }
    if (i == 1) {
      addCylinder(g, 0.2, 1.6, 0x6d3820, x, 0.8, z);
      addSphere(g, 1, 0x43a047, x, 2.2, z);
      times(9, (k) =>
        addSphere(
          g,
          0.15,
          0xff8f00,
          x + Math.cos(k * 2.1) * 0.95,
          2.2 + Math.sin(k * 1.7) * 0.5,
          z + Math.sin(k * 2.1) * 0.95,
        ),
      );
    }
    if (i == 2)
      [
        [-0.8, 0xff5252],
        [0, 0x66bb6a],
        [0.8, 0x7e57c2],
      ].forEach(([a, c]) => {
        addCylinder(g, 0.35, 0.8, c, x + a, 0.4, z);
        addSphere(g, 0.33, 0xffffff, x + a, 0.85, z);
        addCylinder(g, 0.2, 0.15, 0xffca28, x + a, 1.2, z);
      });
  },
};
TERRACES.push(
  {
    name: 'Harvest village',
    pal: [0xd32f2f, 0xf57c00, 0xffca28, 0x558b2f, 0xbf5f3a],
    map: {
      0xe9a077: 0xc98d5c,
      0xf0ad84: 0xd39a68,
      0xfff0d4: 0xf3ddb0,
      0xd96d79: 0x8d5a3b,
    },
    sky: 0xbfe3a8,
  },
  {
    name: 'Sky garden',
    pal: [0xec407a, 0xffb300, 0xffee58, 0x42a5f5, 0xff5252],
    map: {
      0xe9a077: 0x8bc97a,
      0xf0ad84: 0x9bd689,
      0xfff0d4: 0xffffff,
      0xd96d79: 0x64b5f6,
    },
    sky: 0xa8dcff,
  },
);
STYLE_NAMES.push(
  {
    booth: ['Mud hut', 'Bullock cart', 'Scarecrow'],
    rangoli: ['Smiling sun', 'Pongal pot', 'Leaf wreath'],
    seat: ['Hay bales', 'Mooda stools', 'Banyan sit-out'],
    hang: ['Mango leaves', 'Cane baskets', 'Paddy sheaves'],
    rail: ['Bamboo fence', 'Painted pots', 'Sunflowers'],
    food: ['Village well', 'Clay stove', 'Grain sacks'],
  },
  {
    booth: ['Rainbow arch', 'Hot air balloon', 'Giant kite'],
    rangoli: ['Butterfly', 'Rainbow rings', 'Heart flower'],
    seat: ['Cloud sofa', 'Bean bags', 'Picnic mat'],
    hang: ['Balloons', 'Rain clouds', 'Butterflies'],
    rail: ['Flower hedge', 'Pinwheels', 'Tulips'],
    food: ['Giant kulfi', 'Orange tree', 'Candy jars'],
  },
);
TERRACE_BUILDERS.push(VILLAGE, GARDEN);
const isUnlocked = (t) =>
  !t || saveData.lv > t * 5 || Object.keys(ZONES).some((k) => saveData.deco[t + k] != null);
function extendProgression() {
  while (LEVELS.length < Math.max(30, saveData.lv + 10)) {
    const i = LEVELS.length + 1;
    LEVELS.push([
      i % 3 ? 7 : 8,
      Math.min(3200, 2000 + (i - 8) * 60),
      Math.min(28, 17 + ((i - 8) >> 1)),
      24,
      i % 5,
      5,
    ]);
  }
  const need = Math.max(12, saveData.ter + 1, Math.floor((saveData.lv - 1) / 5) + 4);
  while (TERRACES.length < need) {
    const t = TERRACES.length,
      keys = Object.keys(ZONES),
      src = keys.map((k, j) => (t + j + ((t / 5) | 0)) % 5),
      base = TERRACES[(t * 2 + 1) % 5];
    TERRACES.push({
      name: ['Utsav', 'Rangeela', 'Sunehra', 'Chandni', 'Gulabi'][t % 5] + ' terrace ' + (t + 1),
      pal: TERRACES[t % 5].pal.map((_, j, a) => a[(j + 1 + ((t / 5) | 0)) % 5]),
      map: base.map,
      sky: base.sky,
    });
    STYLE_NAMES.push(
      Object.fromEntries(keys.map((k, j) => [k, (STYLE_NAMES[src[j]] || {})[k] || ZONES[k][1]])),
    );
    TERRACE_BUILDERS.push(Object.fromEntries(keys.map((k, j) => [k, TERRACE_BUILDERS[src[j]][k]])));
  }
}
function gallery() {
  extendProgression();
  zone = trial = null;
  showScreen(
    'gallery',
    `<div class="card"><h2>My terraces</h2>Coins <b>${saveData.coins}</b></div>`,
  );
  const w = document.createElement('div');
  w.className = 'gal';
  uiRoot.append(w, makeButton('Level map', map));
  let pics = [];
  if (window.THREE) {
    if (!terraceView) createTerraceView();
    decorateTerraces();
    const { r, c, sc, plats } = terraceView;
    r.setSize(400, 280, false);
    c.aspect = 400 / 280;
    c.clearViewOffset();
    pics = TERRACES.map((h, t) => {
      plats.forEach((d, j) => (d.parent.visible = j == t));
      sc.background = new THREE.Color(h.sky ?? 0xffc9b0);
      c.position.set(t * 18 + 10, 13, 14);
      c.lookAt(t * 18, 0, 0);
      c.updateProjectionMatrix();
      r.render(sc, c);
      return r.domElement.toDataURL();
    });
    plats.forEach((d) => (d.parent.visible = true));
  }
  TERRACES.forEach((h, t) => {
    const got = Object.keys(ZONES).filter((k) => saveData.deco[(t || '') + k] != null).length,
      e = document.createElement('div');
    e.className = 'card' + (isUnlocked(t) ? '' : ' shut');
    e.innerHTML = `<div class="pic"><img src="${pics[t] || ''}" alt="${h.name}">${isUnlocked(t) ? '' : '<i>?</i>'}</div><b>${h.name}</b><br>${isUnlocked(t) ? got + ' of 6 decorated' : 'Unlocks at level ' + (t * 5 + 1)}`;
    const b = makeButton(!isUnlocked(t) ? 'Locked' : got == 6 ? 'Redecorate' : 'Decorate', () => {
      saveData.ter = t;
      save();
      look(null);
    });
    b.disabled = !isUnlocked(t);
    e.append(document.createElement('br'), b);
    w.append(e);
  });
}

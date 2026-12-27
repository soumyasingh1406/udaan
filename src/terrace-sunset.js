// 3D shape helpers and the Sunset terrace.

/* 3D terrace */
const ZONES = {
  booth: ['Photo corner', ['Kite wall', 'Marigold frame', 'Pastel drapes'], [-3.6, 1.5, -3.6], 9],
  rangoli: ['Rangoli', ['Marigold bloom', 'Kite rangoli', 'Peacock dots'], [0, 0, 0.8], 9],
  seat: ['Seating', ['Charpai', 'Floor cushions', 'Swing'], [3.5, 0.8, -2.5], 10],
  hang: ['Overhead', ['Paper lanterns', 'Fairy lights', 'Kite canopy'], [0, 3, -1], 17],
  rail: ['Railing', ['Marigold toran', 'Buntings', 'Diyas'], [0, 1, -4], 15],
  food: ['Treats', ['Laddoo table', 'Sugarcane stack', 'Chai cart'], [-4, 0.8, 2.3], 9],
};
const COST = [60, 90, 150];
let PINK = 0xe85d9e,
  SAF = 0xf59a23,
  YEL = 0xffd54a,
  WOOD = 0x8b4a2b,
  BLUE = 0x3fa7d6,
  COR = 0xff6f61,
  CREAM = 0xfff0d4,
  GRN = 0x5a9e48,
  COL = [COR, YEL, PINK, BLUE];
let terraceView,
  zone = null,
  trial = null,
  cam = {
    a: 0.6,
    b: 0.95,
    r: 19,
    t: [0, 0.8, 0],
  },
  view3 = {
    ...cam,
  };
function addMesh(p, geo, c, x, y, z, glow) {
  const m = new THREE.Mesh(
    geo,
    new THREE.MeshLambertMaterial({
      color: c,
      emissive: glow ? c : 0,
      side: 2,
    }),
  );
  m.position.set(x, y, z);
  m.castShadow = !glow;
  m.receiveShadow = true;
  p.add(m);
  return m;
}
const addBox = (p, w, h, d, c, x, y, z) => addMesh(p, new THREE.BoxGeometry(w, h, d), c, x, y, z),
  addSphere = (p, r, c, x, y, z, gl) =>
    addMesh(p, new THREE.SphereGeometry(r, 12, 10), c, x, y, z, gl),
  addCylinder = (p, r, h, c, x, y, z) =>
    addMesh(p, new THREE.CylinderGeometry(r, r, h, 16), c, x, y, z);
function addKite(p, x, y, z, s, c) {
  const m = addMesh(p, new THREE.PlaneGeometry(s, s), c, x, y, z);
  m.rotation.z = Math.PI / 4;
  addBox(p, 0.03, s * 1.4, 0.03, WOOD, x, y, z + 0.02);
  addBox(p, s * 1.4, 0.03, 0.03, WOOD, x, y, z + 0.02);
  return m;
}
function rangoli(i) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.translate(256, 256);
  const dot = (r, d, n, col, sz) => {
    for (let k = 0; k < n; k++) {
      x.fillStyle = col;
      x.beginPath();
      const a = (k / n) * 6.283 + d;
      x.arc(Math.cos(a) * r, Math.sin(a) * r, sz, 0, 7);
      x.fill();
    }
  };
  const petals = (n, l, w, col) => {
    for (let k = 0; k < n; k++) {
      x.save();
      x.rotate((k / n) * 6.283);
      x.fillStyle = col;
      x.beginPath();
      x.ellipse(0, -l / 2, w, l / 2, 0, 0, 7);
      x.fill();
      x.restore();
    }
  };
  if (i == 0) {
    petals(16, 240, 34, '#f59a23');
    petals(12, 180, 36, '#ffd54a');
    petals(8, 120, 34, '#d8434e');
    dot(0, 0, 1, '#fff', 30);
    dot(245, 0, 32, '#fff', 7);
  }
  if (i == 1) {
    dot(0, 0, 1, '#7a3f8c', 245);
    dot(0, 0, 1, '#fff0d4', 225);
    for (let k = 0; k < 8; k++) {
      x.save();
      x.rotate(k * 0.785);
      x.fillStyle = ['#e8476a', '#3fa7d6', '#f59a23', '#5a9e48'][k % 4];
      x.beginPath();
      x.moveTo(0, -215);
      x.lineTo(48, -140);
      x.lineTo(0, -50);
      x.lineTo(-48, -140);
      x.fill();
      x.restore();
    }
    dot(0, 0, 1, '#ffd54a', 55);
  }
  if (i == 2) {
    petals(12, 245, 42, '#1f7a8c');
    petals(12, 205, 26, '#7fc8a9');
    dot(165, 0, 12, '#3b3f9c', 20);
    dot(165, 0, 12, '#ffd54a', 8);
    petals(8, 105, 30, '#e85d9e');
    dot(235, 0.26, 12, '#fff', 9);
    dot(0, 0, 1, '#fff', 24);
  }
  return new THREE.CanvasTexture(c);
}
const SUNSET = {
  booth(g, i) {
    if (i == 0) {
      addBox(g, 3, 2.8, 0.15, CREAM, -3.6, 1.4, -5.2);
      for (let k = 0; k < 9; k++)
        addKite(g, -4.6 + (k % 3), 0.65 + ((k / 3) | 0) * 0.8, -5.08, 0.45, COL[k % 4]);
    }
    if (i == 1) {
      for (let k = 0; k < 44; k++) {
        const a = (k / 44) * 6.283;
        addSphere(
          g,
          0.19,
          k % 2 ? SAF : YEL,
          -3.6 + Math.cos(a) * 1.25,
          1.8 + Math.sin(a) * 1.4,
          -5,
        );
      }
      addBox(g, 2.6, 0.25, 0.7, WOOD, -3.6, 0.12, -4.6);
    }
    if (i == 2) {
      for (let k = 0; k < 9; k++)
        addCylinder(g, 0.2, 3, [0xffc2d1, 0xfff0d4, 0xbfe6f7][k % 3], -5 + k * 0.36, 1.5, -5.1);
      for (let k = 0; k < 12; k++)
        addSphere(g, 0.2, COL[k % 4], -5 + k * 0.27, 3 + Math.sin(k) * 0.15, -4.9);
    }
    addSphere(g, 0.3, PINK, -2, 0.3, -4.3);
    addCylinder(g, 0.25, 0.4, WOOD, -5.2, 0.2, -4);
  },
  rangoli(g, i) {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(2.1, 48),
      new THREE.MeshBasicMaterial({
        map: rangoli(i),
        transparent: true,
      }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, 0.03, 0.8);
    g.add(m);
  },
  seat(g, i) {
    const x = 3.7,
      z = -2.8;
    if (i == 0) {
      addBox(g, 1.8, 0.15, 2.8, 0xe9c58f, x, 0.7, z);
      for (const a of [-0.85, 0.85])
        for (const b of [-1.35, 1.35]) addCylinder(g, 0.09, 1, WOOD, x + a, 0.5, z + b);
      addBox(g, 1.4, 0.25, 0.6, COR, x, 0.9, z - 1);
    }
    if (i == 1) {
      [
        [0, -1],
        [-1, 0.3],
        [0.9, 0.6],
      ].forEach((p, k) => {
        addCylinder(g, 0.7, 0.3, COL[k], x + p[0], 0.15, z + p[1]);
        addSphere(g, 0.25, CREAM, x + p[0], 0.4, z + p[1]);
      });
      addCylinder(g, 0.45, 0.5, WOOD, x, 0.25, z);
    }
    if (i == 2) {
      for (const a of [-1.3, 1.3]) {
        addBox(g, 0.15, 3.2, 0.15, WOOD, x + a, 1.6, z);
        addBox(g, 0.04, 2.2, 0.04, YEL, x + a * 0.8, 2, z);
      }
      addBox(g, 2.8, 0.15, 0.15, WOOD, x, 3.2, z);
      addBox(g, 2.2, 0.18, 0.9, PINK, x, 0.9, z);
      addBox(g, 2.2, 0.7, 0.12, COR, x, 1.3, z - 0.4);
    }
  },
  hang(g, i) {
    for (const x of [-5.4, 5.4])
      for (const z of [-4.8, 2]) addCylinder(g, 0.07, 4.2, WOOD, x, 2.1, z);
    for (const z of [-4.8, -1.4, 2])
      for (let k = 0; k < 13; k++) {
        const x = -5.4 + k * 0.9,
          y = 4.1 - Math.sin((k / 12) * 3.14) * 0.6;
        addBox(g, 0.92, 0.02, 0.02, WOOD, x, y, z);
        if (i == 0 && k % 2) {
          addCylinder(g, 0.22, 0.4, COL[k % 4], x, y - 0.35, z);
        }
        if (i == 1) addSphere(g, 0.09, k % 2 ? YEL : 0xfff6c0, x, y - 0.12, z, 1);
        if (i == 2 && k % 2) addKite(g, x, y - 0.35, z, 0.4, COL[(k + 1) % 4]);
      }
  },
  rail(g, i) {
    for (let k = 0; k < 22; k++) {
      const t = -5.5 + k * 0.52;
      for (const [x, z] of [
        [t, -5.7],
        [-5.7, t],
      ]) {
        if (i == 0) {
          addSphere(g, 0.17, k % 2 ? SAF : YEL, x, 1.15 - (k % 3) * 0.08, z);
          addBox(g, 0.1, 0.35, 0.1, GRN, x, 0.82, z);
        }
        if (i == 1) {
          const m = addMesh(g, new THREE.ConeGeometry(0.22, 0.45, 3), COL[k % 4], x, 0.95, z);
          m.rotation.x = Math.PI;
        }
        if (i == 2 && k % 2) {
          addCylinder(g, 0.16, 0.12, 0xb5522d, x, 1.36, z);
          addSphere(g, 0.08, YEL, x, 1.52, z, 1);
        }
      }
    }
  },
  food(g, i) {
    const x = -4,
      z = 2.3;
    if (i == 0) {
      addBox(g, 2, 0.15, 1.2, WOOD, x, 0.8, z);
      for (const a of [-0.8, 0.8]) addBox(g, 0.12, 0.8, 0.8, WOOD, x + a, 0.4, z);
      addCylinder(g, 0.55, 0.08, 0xd99a2b, x, 0.92, z);
      [
        [-0.25, 0, 0],
        [0.25, 0, 0],
        [0, 0, 0.3],
        [0, 0, -0.3],
        [0, 0.3, 0],
      ].forEach((p) => addSphere(g, 0.22, 0xc98a3c, x + p[0], 1.15 + p[1], z + p[2]));
    }
    if (i == 1) {
      for (let k = 0; k < 11; k++) {
        const s = addCylinder(
          g,
          0.07,
          2.6,
          GRN,
          x + Math.sin(k * 2) * 0.35,
          1.3,
          z + Math.cos(k * 3) * 0.35,
        );
        s.rotation.z = Math.sin(k) * 0.15;
      }
      addCylinder(g, 0.55, 0.5, COR, x, 0.25, z);
    }
    if (i == 2) {
      addBox(g, 1.8, 0.9, 1, BLUE, x, 0.75, z);
      for (const a of [-0.7, 0.7]) {
        addCylinder(g, 0.3, 0.15, 0x3b2030, x + a, 0.3, z + 0.55).rotation.x = 1.57;
        addBox(g, 0.08, 1.3, 0.08, WOOD, x + a, 1.8, z);
      }
      addBox(g, 2.2, 0.15, 1.3, COR, x, 2.5, z);
      addCylinder(g, 0.25, 0.4, 0xc9ced6, x, 1.4, z);
    }
  },
};

// Moonlit mela and Royal haveli designs.

/* designs for terraces 2 and 3 */
const addTorus = (p, r, w, c, x, y, z, arc = 6.283, gl) =>
    addMesh(p, new THREE.TorusGeometry(r, w, 8, 28, arc), c, x, y, z, gl),
  addCone = (p, r, h, c, x, y, z, n = 12) =>
    addMesh(p, new THREE.ConeGeometry(r, h, n), c, x, y, z),
  addOctahedron = (p, r, c, x, y, z) => addMesh(p, new THREE.OctahedronGeometry(r), c, x, y, z, 1);
const times = (c, f) => {
    for (let k = 0; k < c; k++) f(k);
  },
  alongWalls = (c, f) =>
    times(c, (k) => {
      const t = -5.3 + (k * 10.6) / (c - 1);
      f(t, -5.75, k, 0);
      f(-5.75, t, k, 1.571);
    });
function addFloorArt(g, draw) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const x = c.getContext('2d');
  x.translate(256, 256);
  const dot = (a, b, r, col) => {
      x.fillStyle = col;
      x.beginPath();
      x.arc(a, b, r, 0, 7);
      x.fill();
    },
    sq = (r, a, col) => {
      x.save();
      x.rotate(a);
      x.fillStyle = col;
      x.fillRect(-r, -r, r * 2, r * 2);
      x.restore();
    },
    ring = (c, r, s, col) =>
      times(c, (k) => dot(Math.cos((k / c) * 6.283) * r, Math.sin((k / c) * 6.283) * r, s, col));
  draw(x, dot, sq, ring);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 4.4),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(c),
      transparent: true,
    }),
  );
  m.rotation.x = -1.571;
  m.position.set(0, 0.03, 0.8);
  g.add(m);
}
const MOONLIT = {
  booth(g, i) {
    const x = -3.6,
      z = -4.6;
    if (i == 0) {
      addTorus(g, 1.4, 0.25, 0xfff0a0, x, 1.8, z, 4.2, 1).rotation.z = 2.1;
      addBox(g, 1.2, 0.12, 0.5, WOOD, x, 0.9, z);
    }
    if (i == 1)
      times(15, (k) => {
        const a = (k / 14) * 3.1416;
        addOctahedron(
          g,
          0.28,
          k % 2 ? 0xfff0a0 : 0x4fd8e8,
          x + Math.cos(a) * 1.5,
          0.4 + Math.sin(a) * 2.4,
          z,
        );
      });
    if (i == 2) {
      addTorus(g, 1.4, 0.07, 0xff6fb5, x, 2, z, 6.283, 1);
      times(8, (k) => {
        const a = k * 0.785;
        addBox(g, 0.05, 2.8, 0.05, 0xcfc8f5, x, 2, z).rotation.z = a;
        addBox(
          g,
          0.4,
          0.35,
          0.4,
          COL[k % 4],
          x + Math.cos(a) * 1.4,
          2 + Math.sin(a) * 1.4,
          z + 0.1,
        );
      });
      for (const s of [-1, 1])
        addBox(g, 0.12, 2.3, 0.12, WOOD, x + s * 0.6, 1, z - 0.2).rotation.z = s * 0.45;
    }
  },
  rangoli(g, i) {
    addFloorArt(g, (x, dot, sq, ring) => {
      if (i == 0) {
        dot(0, 0, 230, '#1d2a6b');
        dot(-20, 0, 120, '#fff0a0');
        dot(35, -25, 105, '#1d2a6b');
        ring(14, 190, 11, '#fff');
        ring(5, 95, 7, '#4fd8e8');
      }
      if (i == 1)
        ['#b06cff', '#4fd8e8', '#ff6fb5', '#fff0a0', '#5a7dff', '#fff'].forEach((c, k) =>
          sq(170 - k * 28, k * 0.785, c),
        );
      if (i == 2)
        times(90, (k) => {
          const a = k * 0.42,
            r = 20 + k * 2.4;
          dot(
            Math.cos(a) * r,
            Math.sin(a) * r,
            8 + k / 9,
            ['#ff6fb5', '#4fd8e8', '#fff0a0'][k % 3],
          );
        });
    });
  },
  seat(g, i) {
    const x = 3.6,
      z = -2.8;
    if (i == 0) {
      for (const s of [-1.7, 1.7]) addCylinder(g, 0.1, 2, WOOD, x + s, 1, z);
      times(11, (k) =>
        addBox(
          g,
          0.3,
          0.1,
          1.3,
          COL[k % 4],
          x - 1.5 + k * 0.3,
          0.6 + Math.pow((k - 5) / 5, 2) * 0.9,
          z,
        ),
      );
    }
    if (i == 1) {
      addCone(g, 1.8, 2.6, 0xb06cff, x, 1.3, z - 0.4, 6);
      addCone(g, 0.7, 1.2, 0x252458, x, 0.6, z + 0.9, 4);
      addBox(g, 2, 0.1, 1.4, 0xff6fb5, x, 0.06, z + 1.6);
    }
    if (i == 2) {
      times(5, (k) => {
        addCylinder(g, 0.09, 1, WOOD, x, 0.2, z).rotation.set(1.3, k * 1.26, 0);
      });
      times(3, (k) =>
        addCone(
          g,
          0.35 - k * 0.08,
          0.9 + k * 0.3,
          [0xff6a00, 0xffa000, 0xfff0a0][k],
          x + k * 0.1,
          0.6 + k * 0.1,
          z,
        ).material.emissive.setHex(0x883300),
      );
      for (const [a, b] of [
        [-1.3, 0],
        [1.3, 0],
        [0, -1.3],
      ])
        addCylinder(g, 0.35, 0.6, 0x9a6a40, x + a, 0.3, z + b);
    }
  },
  hang(g, i) {
    if (i == 0)
      times(16, (k) => {
        const x = -5 + ((k * 3.7) % 10),
          z = -4 + ((k * 2.3) % 6),
          y = 3.2 + (k % 4) * 0.55;
        addCylinder(g, 0.25, 0.55, 0xffb347, x, y, z).material.emissive.setHex(0x995500);
        addSphere(g, 0.08, 0xfff0a0, x, y - 0.35, z, 1);
      });
    if (i == 1) {
      addSphere(g, 0.8, 0xfff6c0, 0, 4.6, -3, 1);
      times(22, (k) => {
        const x = -5.2 + ((k * 4.3) % 10.4),
          z = -4.5 + ((k * 1.7) % 7),
          y = 3 + (k % 5) * 0.35;
        addOctahedron(g, 0.17, 0xffffff, x, y, z);
        addBox(g, 0.015, 1, 0.015, 0xcfc8f5, x, y + 0.6, z);
      });
    }
    if (i == 2)
      times(12, (k) => {
        const x = -4.5 + (k % 4) * 3,
          z = -4 + ((k / 4) | 0) * 2.6,
          y = 3.8 + (k % 2) * 0.4;
        addCone(g, 0.75, 0.4, COL[k % 4], x, y, z, 8);
        addCylinder(g, 0.03, 0.8, WOOD, x, y - 0.4, z);
      });
  },
  rail(g, i) {
    if (i == 0)
      for (const [y, c] of [
        [1.35, 0xff6fb5],
        [0.8, 0x4fd8e8],
      ]) {
        addMesh(g, new THREE.BoxGeometry(11, 0.09, 0.09), c, 0, y, -5.55, 1);
        addMesh(g, new THREE.BoxGeometry(0.09, 0.09, 11), c, -5.55, y, 0, 1);
      }
    if (i == 1)
      alongWalls(5, (x, z) => {
        addCylinder(g, 0.06, 1.6, 0x2a2440, x, 2, z);
        addSphere(g, 0.28, 0xfff0a0, x, 2.95, z, 1);
      });
    if (i == 2)
      alongWalls(9, (x, z, k) => {
        addCylinder(g, 0.2, 0.35, 0xb5522d, x, 1.37, z);
        addSphere(g, 0.3, k % 2 ? 0x2e9e6b : 0x57c98a, x, 1.75, z);
        addSphere(g, 0.08, 0xff6fb5, x, 2.05, z, 1);
      });
  },
  food(g, i) {
    const x = -4,
      z = 2.3;
    if (i == 0) {
      addBox(g, 2, 1, 1, 0x5a7dff, x, 0.6, z);
      for (const s of [-0.9, 0.9]) addBox(g, 0.08, 2, 0.08, WOOD, x + s, 2, z);
      times(7, (k) =>
        addBox(g, 0.32, 0.12, 1.4, k % 2 ? 0xffffff : 0xff6fb5, x - 0.96 + k * 0.32, 3, z),
      );
      times(3, (k) => {
        addCone(g, 0.22, 0.45, WOOD, x - 0.6 + k * 0.6, 1.35, z).rotation.x = 3.1416;
        addSphere(g, 0.26, COL[k], x - 0.6 + k * 0.6, 1.75, z);
      });
    }
    if (i == 1) {
      addCylinder(g, 1, 0.12, 0xcfc8f5, x, 0.8, z);
      addCylinder(g, 0.12, 0.8, 0xcfc8f5, x, 0.4, z);
      times(3, (k) => {
        addCylinder(g, 0.7 - k * 0.2, 0.3, k % 2 ? 0xfff0a0 : 0xe8a23a, x, 1.02 + k * 0.3, z);
      });
      addSphere(g, 0.14, 0xd32f2f, x, 1.9, z);
    }
    if (i == 2)
      [
        [-0.8, 0, 0],
        [0, 0, 0],
        [0.8, 0, 0],
        [-0.4, 0.7, 0],
        [0.4, 0.7, 0],
        [0, 1.4, 0],
      ].forEach(([a, b]) => {
        addSphere(g, 0.42, 0xc0673a, x + a, 0.42 + b, z);
        addTorus(g, 0.2, 0.06, 0xfff0a0, x + a, 0.82 + b, z).rotation.x = 1.571;
      });
  },
};
const ROYAL = {
  booth(g, i) {
    const x = -3.6,
      z = -4.8,
      G = 0xe6a817;
    if (i == 0) {
      addBox(g, 2.6, 2.6, 0.2, 0xc2185b, x, 1.3, z - 0.3);
      for (const s of [-1.1, 1.1]) addCylinder(g, 0.16, 2.4, G, x + s, 1.2, z);
      addTorus(g, 1.1, 0.17, G, x, 2.4, z, 3.1416);
      addSphere(g, 0.45, 0x00897b, x, 3.8, z);
      addCone(g, 0.12, 0.6, G, x, 4.4, z);
    }
    if (i == 1) {
      addBox(g, 1.6, 0.5, 1.1, G, x, 0.6, z + 0.3);
      addBox(g, 1.6, 2, 0.2, 0xd32f2f, x, 1.7, z - 0.2);
      addTorus(g, 0.8, 0.14, G, x, 2.7, z - 0.2, 3.1416);
      for (const s of [-0.9, 0.9]) {
        addBox(g, 0.25, 0.6, 1.1, G, x + s, 1, z + 0.3);
        addSphere(g, 0.2, 0x00897b, x + s, 1.45, z + 0.8);
      }
    }
    if (i == 2) {
      addSphere(g, 0.9, 0x9aa0b0, x, 1.4, z);
      addSphere(g, 0.55, 0x9aa0b0, x + 0.9, 1.8, z + 0.3);
      addBox(g, 1.1, 0.9, 1.2, 0xc2185b, x, 1.9, z);
      for (const a of [-0.5, 0.5])
        for (const b of [-0.4, 0.4]) addCylinder(g, 0.2, 0.9, 0x808698, x + a, 0.45, z + b);
      addCylinder(g, 0.13, 1.3, 0x9aa0b0, x + 1.45, 1.2, z + 0.45).rotation.z = 0.3;
    }
  },
  rangoli(g, i) {
    addFloorArt(g, (x, dot, sq, ring) => {
      if (i == 0) {
        sq(175, 0, '#c2185b');
        sq(175, 0.785, '#e6a817');
        dot(0, 0, 160, '#fff3b0');
        times(8, (k) => {
          x.save();
          x.rotate(k * 0.785);
          x.fillStyle = k % 2 ? '#d32f2f' : '#00897b';
          x.beginPath();
          x.moveTo(0, 0);
          x.quadraticCurveTo(60, -80, 0, -150);
          x.quadraticCurveTo(-60, -80, 0, 0);
          x.fill();
          x.restore();
        });
        dot(0, 0, 35, '#e6a817');
      }
      if (i == 1)
        times(11, (k) => {
          const a = -3.1416 + k * 0.314,
            px = Math.cos(a) * 180,
            py = Math.sin(a) * 180 + 90;
          x.strokeStyle = '#00897b';
          x.lineWidth = 18;
          x.beginPath();
          x.moveTo(0, 90);
          x.lineTo(px, py);
          x.stroke();
          dot(px, py, 38, '#00897b');
          dot(px, py, 24, '#e6a817');
          dot(px, py, 12, '#283593');
        });
      if (i == 2) {
        x.fillStyle = '#d32f2f';
        x.fillRect(-80, -240, 160, 480);
        x.fillRect(-240, -80, 480, 160);
        times(81, (k) => {
          const a = ((k % 9) - 4) * 50,
            b = (((k / 9) | 0) - 4) * 50;
          if (Math.abs(a) < 60 || Math.abs(b) < 60) sq0(a, b);
        });
        function sq0(a, b) {
          x.strokeStyle = '#fff3b0';
          x.lineWidth = 4;
          x.strokeRect(a - 25, b - 25, 50, 50);
        }
        sq(55, 0.785, '#e6a817');
      }
    });
  },
  seat(g, i) {
    const x = 3.6,
      z = -2.8,
      G = 0xe6a817;
    if (i == 0) {
      for (const a of [-1.3, 1.3])
        for (const b of [-1.3, 1.3]) addCylinder(g, 0.11, 2.6, G, x + a, 1.3, z + b);
      addCone(g, 2.2, 1.2, 0xc2185b, x, 3.2, z, 4).rotation.y = 0.785;
      addSphere(g, 0.2, G, x, 3.95, z);
      addBox(g, 2.4, 0.3, 2.4, 0xfff3b0, x, 0.15, z);
    }
    if (i == 1) {
      addBox(g, 3, 0.5, 1.3, 0x00897b, x, 0.45, z);
      addBox(g, 3, 0.8, 0.25, G, x, 1.1, z - 0.6);
      for (const s of [-1.3, 1.3])
        addCylinder(g, 0.25, 1.2, 0xc2185b, x + s, 0.95, z).rotation.x = 1.571;
    }
    if (i == 2) {
      addCylinder(g, 1.7, 0.15, 0xc2185b, x, 0.08, z);
      addTorus(g, 1.35, 0.3, 0x00897b, x, 0.4, z, 4.7).rotation.set(1.571, 0, 2.4);
      addCylinder(g, 0.4, 0.45, G, x, 0.35, z);
      addCone(g, 0.18, 0.6, G, x, 0.9, z);
    }
  },
  hang(g, i) {
    const G = 0xffd54a;
    if (i == 0)
      for (const x of [-2.8, 2.8]) {
        for (const [r, y] of [
          [1, 3.6],
          [0.55, 4.1],
        ]) {
          addTorus(g, r, 0.07, G, x, y, -1.5, 6.283, 1).rotation.x = 1.571;
          times(10, (k) =>
            addOctahedron(
              g,
              0.13,
              0xffffff,
              x + Math.cos(k * 0.628) * r,
              y - 0.3,
              -1.5 + Math.sin(k * 0.628) * r,
            ),
          );
        }
        addBox(g, 0.04, 1.2, 0.04, G, x, 4.6, -1.5);
      }
    if (i == 1)
      times(8, (k) => {
        const a = k * 0.785,
          s = new THREE.Group();
        s.position.set(0, 4.6, -1.4);
        s.rotation.y = a;
        g.add(s);
        addBox(s, 0.6, 0.04, 5, COL[k % 4], 0, -0.6, 2.5).rotation.x = 0.24;
      });
    if (i == 2)
      times(18, (k) => {
        const x = -5 + (k % 6) * 2,
          z = -4 + ((k / 6) | 0) * 2.5,
          l = 0.6 + (k % 3) * 0.35;
        addBox(g, 0.02, l, 0.02, WOOD, x, 4.3 - l / 2, z);
        addCone(g, 0.2, 0.32, G, x, 4.15 - l, z);
      });
  },
  rail(g, i) {
    const G = 0xe6a817;
    if (i == 0)
      alongWalls(7, (x, z, k, a) => {
        const m = addTorus(g, 0.65, 0.09, G, x, 1.75, z, 3.1416);
        m.rotation.y = a;
        addCylinder(g, 0.07, 0.6, G, x + (a ? 0 : 0.65), 1.45, z + (a ? 0.65 : 0));
      });
    if (i == 1)
      alongWalls(6, (x, z) => {
        addCylinder(g, 0.07, 0.9, WOOD, x, 1.65, z);
        addCone(g, 0.2, 0.55, 0xff8c00, x, 2.35, z).material.emissive.setHex(0xaa4400);
      });
    if (i == 2)
      alongWalls(6, (x, z, k, a) => {
        const f = new THREE.Group();
        f.position.set(x, 1.3, z);
        f.rotation.y = a;
        g.add(f);
        times(7, (j) => {
          const t = (j / 6) * 3.1416,
            px = Math.cos(t) * 0.7,
            py = Math.sin(t) * 0.7;
          addBox(f, 0.07, 0.75, 0.04, 0x00897b, px / 2, py / 2, 0).rotation.z = t - 1.571;
          addSphere(f, 0.14, j % 2 ? 0x283593 : G, px, py, 0);
        });
      });
  },
  food(g, i) {
    const x = -4,
      z = 2.3,
      G = 0xe6a817;
    if (i == 0) {
      addCylinder(g, 1.3, 0.4, 0xfff3b0, x, 0.2, z);
      addCylinder(g, 1.15, 0.05, 0x3fa7d6, x, 0.43, z);
      addCylinder(g, 0.15, 1.2, G, x, 0.9, z);
      addCylinder(g, 0.55, 0.12, G, x, 1.5, z);
      addSphere(g, 0.25, 0x8fd3f4, x, 1.8, z, 1);
    }
    if (i == 1)
      for (const [a, b] of [
        [-0.8, -0.3],
        [0.8, 0],
        [-0.2, 0.9],
      ]) {
        addCylinder(g, 0.6, 0.1, WOOD, x + a, 0.45, z + b);
        addCylinder(g, 0.25, 0.4, WOOD, x + a, 0.2, z + b);
        addCylinder(g, 0.45, 0.06, 0xd9d9e0, x + a, 0.53, z + b);
        times(5, (k) =>
          addSphere(
            g,
            0.11,
            [0xf59a23, 0xffd54a, 0xc2185b][k % 3],
            x + a + Math.cos(k * 1.26) * 0.27,
            0.65,
            z + b + Math.sin(k * 1.26) * 0.27,
          ),
        );
      }
    if (i == 2) {
      addCylinder(g, 0.1, 2, G, x, 1, z);
      times(3, (k) => {
        const r = 1 - k * 0.28,
          y = 0.6 + k * 0.65;
        addCylinder(g, r, 0.08, G, x, y, z);
        times(8 - k * 2, (j) =>
          addSphere(
            g,
            0.17,
            0xc98a3c,
            x + Math.cos((j * 6.283) / (8 - k * 2)) * r * 0.7,
            y + 0.2,
            z + Math.sin((j * 6.283) / (8 - k * 2)) * r * 0.7,
          ),
        );
      });
    }
  },
};
const TERRACE_BUILDERS = [SUNSET, MOONLIT, ROYAL];

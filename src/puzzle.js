// Match-3 engine, special candies and level goals.

/* match-3 */
let board, levelState, sel, busy;
let boardSize = 5,
  tileTypes = 4;
const cell = () => ({
  t: (random() * tileTypes) | 0,
  s: '',
});
const LEVELS = [
  [5, 200, 5, 20, 0, 4],
  [5, 350, 7, 20, 1, 4],
  [6, 600, 9, 20, 2, 5],
  [6, 900, 11, 20, 3, 5],
  [7, 1200, 13, 22, 4, 6],
  [7, 1500, 15, 22, 1, 6],
  [7, 1800, 17, 22, 2, 6],
  [8, 2200, 20, 24, 5, 6],
];
for (let i = 9; i <= 30; i++)
  LEVELS.push([
    i % 3 ? 7 : 8,
    Math.min(3200, 2000 + (i - 8) * 60),
    Math.min(28, 17 + ((i - 8) >> 1)),
    24,
    i % 5,
    5,
  ]);
function puzzle() {
  let [n, sc, need, mv, type, ty] = LEVELS[saveData.cur - 1];
  if (saveData.cur % 5 == 0) {
    mv -= 3;
    need = Math.min(need + 2, Math.round(mv * 1.1));
    sc += 150;
    ty = Math.max(ty, 5);
    type %= ty;
  }
  boardSize = n;
  tileTypes = ty;
  levelState = {
    score: 0,
    got: 0,
    moves: mv,
    sc,
    type,
    need,
    sp: 0,
  };
  sel = null;
  busy = false;
  deal();
  showScreen(
    'puzzle',
    `<div class="card" id="hud"></div><div id="board" style="grid-template-columns:repeat(${boardSize},1fr)"></div>`,
    makeButton('Level map', map, 'alt'),
  );
  draw();
  let start;
  $('#board').onpointerdown = (e) => {
    const t = e.target.closest('.t');
    if (t) start = [+t.dataset.i, e.clientX, e.clientY];
  };
  $('#board').onpointerup = (e) => {
    if (!start || busy) return;
    let [i, x, y] = start,
      dx = e.clientX - x,
      dy = e.clientY - y;
    start = null;
    if (Math.hypot(dx, dy) > 18) {
      const j =
        Math.abs(dx) > Math.abs(dy)
          ? dx > 0
            ? i % boardSize < boardSize - 1
              ? i + 1
              : -1
            : i % boardSize
              ? i - 1
              : -1
          : i + (dy > 0 ? boardSize : -boardSize);
      if (board[j]) swap(i, j);
    } else if (sel != null && adj(sel, i)) swap(sel, i);
    else {
      sel = i;
      draw();
    }
  };
}
const adj = (a, b) =>
  Math.abs((a % boardSize) - (b % boardSize)) +
    Math.abs(((a / boardSize) | 0) - ((b / boardSize) | 0)) ==
  1;
function runs() {
  const out = [];
  for (const h of [1, 0])
    for (let a = 0; a < boardSize; a++) {
      let run = [];
      for (let b = 0; b <= boardSize; b++) {
        const i = b < boardSize ? (h ? a * boardSize + b : b * boardSize + a) : -1;
        if (i >= 0 && run.length && board[i].t == board[run[0]].t) run.push(i);
        else {
          if (run.length > 2)
            out.push({
              c: run,
              h,
            });
          run = i < 0 ? [] : [i];
        }
      }
    }
  return out;
}
const ex = (i, j) => ([board[i], board[j]] = [board[j], board[i]]);
const hasMove = () =>
  board.some((_, i) =>
    [i % boardSize < boardSize - 1 ? i + 1 : -1, i + boardSize].some((j) => {
      if (!board[j]) return false;
      ex(i, j);
      const ok = runs().length;
      ex(i, j);
      return ok;
    }),
  );
function deal() {
  do {
    board = Array.from(
      {
        length: boardSize * boardSize,
      },
      cell,
    );
  } while (runs().length || !hasMove());
}
function draw(fell = new Set()) {
  if (currentScreen != 'puzzle') return;
  $('#board').innerHTML = board
    .map(
      (c, i) =>
        `<div class="t ${c ? c.s : ''} ${i == sel ? 'sel' : ''} ${fell.has(i) ? 'fall' : ''}" data-i="${i}">${c ? svg(c.s == 'k' ? CHAKRI : c.s == 'm' ? SURYA : TILE[c.t]) : ''}</div>`,
    )
    .join('');
  $('#hud').innerHTML =
    `<div class="rib${saveData.cur % 5 ? '' : ' sup'}">${saveData.cur % 5 ? '' : 'Super '}Level ${saveData.cur}</div><div class="stat"><div><small>Moves</small><b>${levelState.moves}</b></div><div><small>Collect</small><b><svg viewBox="-25 -25 50 50">${TILE[levelState.type]}</svg>${Math.max(0, levelState.need - levelState.got) || '✓'}</b></div><div><small>Score</small><b>${levelState.score}</b><small>of ${levelState.sc}</small></div></div>`;
}
const CHAKRI =
  repeat(
    8,
    (i) =>
      `<path d="M0 0 -8-21 8-21Z" fill="hsl(${i * 45},85%,58%)" transform="rotate(${i * 45})"/>`,
  ) +
  svgCircle(0, 0, 8, '#fff') +
  svgCircle(0, 0, 4, '#5a2a3c');
const SURYA =
  repeat(12, (i) => `<path d="M-5-13 0-24 5-13Z" fill="#ff7a00" transform="rotate(${i * 30})"/>`) +
  svgCircle(0, 0, 15, '#ffd54a') +
  svgCircle(-5, -3, 2.5, '#5a2a3c') +
  svgCircle(5, -3, 2.5, '#5a2a3c') +
  svgLine('M-7 4q7 8 14 0', '#5a2a3c', 2.5);
const CHEER = [
  ['Wah!', '#ff9f1c'],
  ['Shandaar!', '#ff4d6d'],
  ['Kamaal!', '#8a4fe0'],
  ['Zabardast!', '#0fa3b1'],
  ['Maha Udaan!', '#e6a100'],
];
function praise(r) {
  document.querySelectorAll('.praise').forEach((e) => e.remove());
  const [t, c] = CHEER[r],
    e = document.createElement('div');
  e.className = 'praise';
  e.innerHTML = `<b style="color:${c}">${t}</b>`;
  document.body.append(e);
  setTimeout(() => e.remove(), 1100);
  playArpeggio([523, 659, 784, 1047, 1319, 1568].slice(0, r + 2), 0.06, 'square', 0.16);
}
function burst(x, y) {
  for (let k = 0; k < 6; k++) {
    const p = document.createElement('i');
    p.className = 'p';
    p.style.cssText = `left:${x}px;top:${y}px;background:hsl(${random() * 360},90%,60%);--x:${random() * 80 - 40}px;--y:${random() * 80 - 40}px`;
    document.body.append(p);
    setTimeout(() => p.remove(), 700);
  }
}
async function swap(i, j) {
  playSound('swap');
  busy = true;
  sel = null;
  ex(i, j);
  draw();
  await sleep(130);
  const power = board[i].s || board[j].s,
    combo = board[i].s && board[j].s;
  if (!power && !combo && !runs().length) {
    ex(i, j);
    playSound('bad');
    draw();
    busy = false;
    return;
  }
  levelState.moves--;
  let chain = 1,
    first = true;
  while (currentScreen == 'puzzle') {
    const rs = runs(),
      kill = new Set(),
      make = {};
    rs.forEach((r) => {
      const overlap = r.c.find((k) => kill.has(k));
      r.c.forEach((k) => kill.add(k));
      const at = r.c.includes(i) ? i : r.c.includes(j) ? j : r.c[1];
      if (r.c.length > 4) make[at] = 'm';
      else if (overlap != null) make[overlap] = 'b';
      else if (r.c.length == 4) make[at] = r.h ? 'r' : 'c';
    });
    const all = () => board.forEach((_, n) => kill.add(n)),
      colour = (t) =>
        board.forEach((c, n) => {
          if (c.t == t) kill.add(n);
        });
    if (first && power)
      [i, j].forEach((k) => {
        if (board[k].s) kill.add(k);
      });
    if (first && combo)
      [i, j].forEach((k) => {
        kill.add(k);
        for (let n = 0; n < boardSize; n++) {
          kill.add(((k / boardSize) | 0) * boardSize + n);
          kill.add(n * boardSize + (k % boardSize));
        }
      });
    if (!kill.size) break;
    for (const k of kill) {
      const s = board[k].s,
        x = k % boardSize,
        y = (k / boardSize) | 0;
      if (s == 'r') for (let n = 0; n < boardSize; n++) kill.add(y * boardSize + n);
      if (s == 'c') for (let n = 0; n < boardSize; n++) kill.add(n * boardSize + x);
      if (s == 'm') all();
      if (s == 'b')
        for (let n = 0; n < boardSize; n++) {
          kill.add(y * boardSize + n);
          kill.add(n * boardSize + x);
        }
    }
    const kind = {};
    for (const k in make) kind[k] = board[k].t;
    for (const k of kill) {
      if (board[k].t == levelState.type) levelState.got++;
      const e = $('#board').children[k].getBoundingClientRect();
      burst(e.x + e.width / 2, e.y + e.height / 2);
    }
    levelState.score += kill.size * 20 * chain;
    [...kill].some((k) => board[k].s) ? playSound('blast') : playSound('match', chain);
    kill.forEach((k) => (board[k] = null));
    for (const k in make) {
      board[k] = {
        t: make[k] == 'm' ? -1 - random() : kind[k],
        s: make[k],
      };
      levelState.sp++;
    }
    const best = ['m', 'k', 'b', 'r', 'c'].find((v) => Object.values(make).includes(v));
    const rank =
      best == 'm'
        ? 4
        : best == 'k' || (first && (power || combo))
          ? 3
          : best == 'b' || chain > 3
            ? 2
            : best || chain == 3
              ? 1
              : chain == 2 || kill.size > 4
                ? 0
                : -1;
    if (rank >= 0) praise(rank);
    const fell = new Set();
    for (let x = 0; x < boardSize; x++) {
      let col = [];
      for (let y = boardSize - 1; y >= 0; y--)
        if (board[y * boardSize + x]) col.push(board[y * boardSize + x]);
      for (let y = boardSize - 1, n = 0; y >= 0; y--, n++) {
        if (board[y * boardSize + x] != col[n]) fell.add(y * boardSize + x);
        board[y * boardSize + x] = col[n] || cell();
      }
    }
    draw(fell);
    chain++;
    first = false;
    await sleep(300);
  }
  if (currentScreen != 'puzzle') return;
  if (levelState.score >= levelState.sc && levelState.got >= levelState.need) {
    const c = 120 + levelState.moves * 10;
    saveData.coins += c;
    saveData.earned += c;
    saveData.score += levelState.score;
    saveData.net = Math.min(levelState.sp * 3, 18);
    saveData.lv = Math.max(saveData.lv, saveData.cur + 1);
    saveData.stars[saveData.cur] = Math.max(
      saveData.stars[saveData.cur] || 0,
      1 + (levelState.moves >= 4) + (levelState.moves >= 8),
    );
    save();
    playSound('win');
    const sup = saveData.cur % 5 == 0;
    showScreen(
      'win',
      `<div class="card"><div class="rib${sup ? ' sup' : ''}">${sup ? 'Super ' : ''}Level ${saveData.cur} complete!</div><div class="stars">${'★'.repeat(saveData.stars[saveData.cur] || 1)}</div><b>+${c} festive coins</b>${sup ? '<br>Bonus kite challenge unlocked!' : ''}</div>`,
      sup ? makeButton('Play kite challenge', kiteIntro) : makeButton('Next', map),
      sup ? makeButton('Skip bonus', map, 'alt') : makeButton('Decorate', gallery, 'alt'),
    );
  } else if (levelState.moves < 1)
    (playSound('lose'),
      showScreen(
        'lose',
        `<div class="card"><h2>Out of moves</h2>The goals were not met. Try a new board.</div>`,
        makeButton('Retry level', puzzle),
        makeButton('Level map', map, 'alt'),
      ));
  else {
    if (!hasMove()) deal();
    draw();
    busy = false;
  }
}
/* sky + kite catching */

// Saved progress and shared helpers.

const $ = (s) => document.querySelector(s),
  uiRoot = $('#ui'),
  skyCanvas = $('#cv'),
  skyContext = skyCanvas.getContext('2d'),
  random = Math.random,
  sleep = (t) => new Promise((r) => setTimeout(r, t));
const fresh = () => ({
  lv: 1,
  phase: 'puzzle',
  coins: 80,
  silk: 0,
  earned: 80,
  kites: 0,
  score: 0,
  items: {},
  deco: {},
  own: {},
  ter: 0,
  stars: {},
  sound: 1,
});
let saveData = fresh();
try {
  Object.assign(saveData, JSON.parse(localStorage.udaan));
} catch (e) {}
const save = () => {
  try {
    localStorage.udaan = JSON.stringify(saveData);
  } catch (e) {}
};

// Terrace names, colours and unlock data.

/* terrace themes */
const TERRACES = [
  {
    name: 'Sunset terrace',
    pal: [0xe85d9e, 0xf59a23, 0xffd54a, 0x3fa7d6, 0xff6f61],
    map: {},
    sky: null,
  },
  {
    name: 'Moonlit mela',
    pal: [0xb06cff, 0x4fd8e8, 0xfff0a0, 0x5a7dff, 0xff6fb5],
    map: {
      0xe9a077: 0x5d4e8c,
      0xf0ad84: 0x6a5a9c,
      0xfff0d4: 0xcfc8f5,
      0xd96d79: 0x453568,
    },
    sky: 0x252458,
  },
  {
    name: 'Royal haveli',
    pal: [0xc2185b, 0xe6a817, 0xfff3b0, 0x00897b, 0xd32f2f],
    map: {
      0xe9a077: 0x5fb3a8,
      0xf0ad84: 0x78c4b9,
      0xfff0d4: 0xf6d58a,
      0xd96d79: 0x236a70,
    },
    sky: 0xf7c873,
  },
];
const STYLE_NAMES = [
  null,
  {
    booth: ['Crescent seat', 'Star arch', 'Ferris wheel'],
    rangoli: ['Crescent moon', 'Diamond maze', 'Galaxy spiral'],
    seat: ['Hammock', 'Camp tent', 'Bonfire circle'],
    hang: ['Sky lanterns', 'Moon and stars', 'Parasols'],
    rail: ['Neon rails', 'Globe lamps', 'Flower pots'],
    food: ['Gola cart', 'Ghevar cake', 'Matka stack'],
  },
  {
    booth: ['Jharokha window', 'Royal throne', 'Elephant'],
    rangoli: ['Lotus star', 'Peacock fan', 'Pachisi board'],
    seat: ['Mandap', 'Diwan', 'Majlis circle'],
    hang: ['Chandeliers', 'Silk canopy', 'Temple bells'],
    rail: ['Palace arches', 'Flame torches', 'Peacock crests'],
    food: ['Fountain', 'Thali feast', 'Laddoo tower'],
  },
];
const terraceKey = () => (saveData.ter ? saveData.ter : ''),
  isComplete = (t) => Object.keys(ZONES).every((k) => saveData.deco[(t || '') + k] != null);
function theme(t) {
  [PINK, SAF, YEL, BLUE, COR] = TERRACES[t].pal;
  COL = [COR, YEL, PINK, BLUE];
}

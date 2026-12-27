// SVG artwork for the puzzle tiles.

const svgPath = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`,
  svgCircle = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`,
  svgRect = (x, y, w, h, f, r = 3) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const svgLine = (d, c, w = 3) =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const repeat = (n, f) =>
  Array.from(
    {
      length: n,
    },
    (_, i) => f(i),
  ).join('');
const kite = (x, y, s, a, b) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${svgPath('M0-20 17 0 0 20-17 0Z', a)}${svgPath('M0-20 17 0H-17Z', b)}${svgLine('M0-20V20M-17 0H17', '#5a2a3c', 1.5)}${svgLine('M0 20q9 8 0 14', '#d8434e', 2)}</g>`;
const flower = (x, y, r, c) =>
  repeat(6, (i) => svgCircle(x + Math.cos(i) * r, y + Math.sin(i) * r, r * 0.7, c)) +
  svgCircle(x, y, r * 0.6, '#ffd54a');
const TILE = [
  kite(0, -5, 1, '#e8476a', '#3fa7d6'),
  svgCircle(0, 0, 18, '#c98a3c') +
    repeat(9, (i) =>
      svgCircle(Math.cos(i * 2.4) * (i + 3), Math.sin(i * 2.4) * (i + 3), 2, '#fff3d0'),
    ),
  [-9, 3]
    .map(
      (x) =>
        svgRect(x, -20, 8, 40, '#6aa84f') +
        svgLine(`M${x} -6h8M${x} 8h8`, '#2f6b2f', 2) +
        svgLine(`M${x + 4} -18q10 -6 14 0`, '#2f6b2f'),
    )
    .join(''),
  repeat(8, (i) => `<path d="M-4-14 0-23 4-14Z" fill="#f59a23" transform="rotate(${i * 45})"/>`) +
    svgCircle(0, 0, 13, '#ffb627'),
  flower(0, 0, 10, '#e85d9e'),
  svgPath('M0-19 19 0 0 19-19 0Z', '#7fc8a9') +
    svgPath('M0-10 10 0 0 10-10 0Z', '#fff6e6') +
    svgCircle(0, 0, 3, '#d8434e'),
];
const svg = (s, v = '-25 -25 50 50') => `<svg viewBox="${v}">${s}</svg>`;

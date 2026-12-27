# UDAAN – A Makar Sankranti Terrace Tale

A browser game about turning a plain rooftop into a festive terrace during Makar Sankranti. Solve match-3 puzzles for coins, run across rooftops catching kites, and decorate 3D terraces.

| Level map | Puzzle | Kite run | Terrace |
|---|---|---|---|
| ![Level map](screenshots/map.png) | ![Puzzle](screenshots/puzzle.png) | ![Kite run](screenshots/kite-run.png) | ![Terrace](screenshots/decorate.png) |

## Features
- **Match-3 puzzle:** endless levels, cascades and three special candies.
- **Super Levels:** every fifth level is tougher; winning it unlocks a 3D kite-running challenge.
- **3D terraces:** six areas with three styles each. Five hand-designed terraces, followed by remixes.
- **Original audio:** sound effects and music synthesised with the Web Audio API.
- **Saved progress:** stored in the browser. No account or backend.

| Special | How to make it | Effect |
|---|---|---|
| Rocket | 4 in a line | Clears a row or column |
| Gift bomb | L or T shape | Clears a row and a column |
| Maha Surya | 5 or more in a line | Clears the board |

## Controls
| Part | Mouse / touch | Keyboard |
|---|---|---|
| Puzzle | Tap two neighbours or swipe | – |
| Kite run | Swipe or on-screen buttons | A/D or ←/→ move, W/↑/Space jump, S/↓ slide |
| Terrace | Tap a spot; drag to turn or change terrace | – |

## Run it
Open `index.html` in a modern browser, or run `npm start`. There is no build step.

## Deploy on GitHub Pages
Push the folder to a repository, then choose **Settings → Pages → Deploy from a branch → main / root**.

## Project structure
```
index.html        page shell and script order
styles/main.css   all styling
src/              one file per part of the game (described at the top of each file)
vendor/           three.js r128
tests/            browser smoke test
screenshots/      images used here
```
The scripts share one global scope and load in the order listed in `index.html`, so the game also runs straight from disk.

## How it fits together
Puzzle wins add coins → coins buy terrace styles → each style owned adds a second to the kite run → kite coins buy more styles. Progress lives in `saveData` (`src/core.js`).

## Test
Needs Python with Playwright: `pip install playwright && playwright install chromium`, then `npm test`.

## Credits
- [three.js](https://threejs.org) (MIT, see `vendor/three.LICENSE`)
- Lilita One, Nunito and Modak from Google Fonts (OFL)
- Artwork is drawn in code (SVG, canvas and three.js)
- AI tools were used during development

## License
MIT, see `LICENSE`.

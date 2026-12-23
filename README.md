# Conquestrology

Astrology, with receipts. A personality quiz that parodies zodiac signs: answer 26 questions and find out which of 37 historical empires you are, at a specific moment in its history.

Twelve houses (four temperaments by three modes), each with one card at its height, one under strain and one at a crossroads. Every card has a zodiac-style reading of who you are in any year, and a narrative of the year you happen to be in.

## Run it

It is a static site with no build step. Serve the folder with any static server:

```bash
python3 -m http.server 8791
```

Then open http://localhost:8791/index.html. To preview a specific homepage headline, add `?hero=0` through `?hero=10`.

## Files

| Path | What it holds |
|---|---|
| `index.html` | The app: markup, styles and logic |
| `data.js` | Brand copy, homepage headlines, the 20 personality questions, the first 12 empires |
| `moments.js` | The 6 situation questions, the second 12 cards and the 12 Crossroads cards of the expansion, and France 1958 |
| `readings.js` | The long readings: the sign and the year narrative for each card |
| `bedroom.js`, `art/bed/` | The "In bed" chapter and its illustration for each card |
| `roasts.js` | The one-liner aimed at the reader on each card, used as the result page headline and in the share text |
| `situations.js` | The real powers around each card, for the situation maps |
| `hist.js`, `world.js` | Border and land data |
| `maps/` | Pre-drawn portolan charts, one script per card (`m-` prefix for phones) |
| `maps-src/gen.js` | The generator for those charts |
| `art/`, `flags/` | Card art, section illustrations, question art and flags |

## Redrawing the maps

```bash
node maps-src/gen.js german both portolan /tmp/out
```

Add `MAP_W=420 MAP_H=400 MAP_LABEL=1.12 MAP_FURN=.72` in front for the phone version. The scripts in `maps/` wrap those SVGs.

## Quiz rule worth knowing

The quiz picks a card by temperament, mode and state. Every house must hold at least one `high`, one `strain` and one `cross` card, or a card becomes unreachable. When two cards share a house and a state (France 1958 and the EU), the one with a `lean` wins when that is your second-strongest mode. Check this whenever a card is added or moved.

The state comes from the six situation questions. Each has one Crossroads answer, and most have two "doing well" answers, so a Height answer counts 0.6 and the others count 1. Ties go to Crossroads, then Strain. With random answers that gives roughly 27% Height, 36% Strain and 38% Crossroads.

The three cards set today (`chinanow`, `usanow`, `eunow`) carry a `nowYear` used in chapter VI, and their borders come from Natural Earth rather than historical-basemaps.

## Credits

- Historical borders: [historical-basemaps](https://github.com/aourednik/historical-basemaps), GPL v3
- Coastlines: Natural Earth, through [world-atlas](https://github.com/topojson/world-atlas)
- Flags: Wikimedia Commons, with per-flag credits in `data.js`
- Illustrations: generated with ChatGPT
- Libraries: [d3](https://d3js.org) and [topojson-client](https://github.com/topojson/topojson-client), [polygon-clipping](https://github.com/mfogel/polygon-clipping) in the map generator

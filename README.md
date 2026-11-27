# Bargain Beacon — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sosissausage35-collab/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sosissausage35-collab/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static Black Friday deal finder for shoppers: 33 real deals from Amazon, Best Buy, Walmart and Target, each price checked on the morning of Black Friday, 27 November 2026, from a deals source that names the store — with an honest verdict on every deal (new low, strong deal, or routine sale) and the evidence behind it.

## The site

`app/` is plain static files, no build step: open `app/index.html` in a browser (or serve `app/` with any static server). Search by product, filter by category, store, discount and verdict, sort by biggest discount, most dollars saved, lowest price, best verdict or name. Every deal has its own page with the full facts — store, sale price, usual price, discount, when the price was checked, where it was read, and whether it is really a deal — plus the same product at another store where one was found.

## Run it

```sh
cd app && python3 -m http.server 8000
# open http://localhost:8000
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?ref=f4pc3mbd&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

# Lot map on listing pages

The lake card's sister for homes in our seven subdivisions, above Key Details on for-sale and sold pages. LIVE on northernwi.realestate and the Inter-State Group Portal since 2026-12-29.
`build.py` writes `js/isg-lot-card-<hash>.js` from `loader.js`, `match.js`, `lot-card.js` and `lot-card.css`. Both sites load the same file, each from a pinned commit: change both the same day.
`isgLotCard(host, data, {lot, at, road, page, sales, room})`: `data` is a file from `community/`, `sales` is `sales` in `community/sales.json`.
Rules: isgdev-agentfire live rules 181 (the "Not a survey" line) and 182.

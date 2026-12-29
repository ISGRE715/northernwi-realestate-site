# Lot map on listing pages

The lake card's sister for homes in our seven subdivisions, above Key Details on for-sale and sold pages. LIVE on northernwi.realestate and the Inter-State Group Portal since 2026-12-29.
`build.py` writes `js/isg-lot-card-<hash>.js` from `loader.js`, `match.js`, `lot-card.js` and `lot-card.css`. Both sites load the same file, each from a pinned commit: change both the same day.
`isgLotCard(host, data, {lots, unit, part, road, page, sales, room})`: `data` is a file from `community/`, `sales` is `sales` in `community/sales.json`.
Rules: isgdev-agentfire live rules 181 (the "Not a survey" line) and 182.
Lake homes: the lot map comes first and the lake or river map is folded under it, shut, with a Show / Hide line (`fold` in `loader.js`; Alex 2026-12-29).
Condos: `units.py FOLDER` writes `ur`, each unit's own shape by tax id, into the `community/` files from county pulls. Drawn: all of Port Superior, Valhalla Townhouses, Forest Ridges, Oak Ridge. The county draws Telemark Condominiums and Lakewoods Villages as one shape per building, so there the unit is named and only the building is marked.

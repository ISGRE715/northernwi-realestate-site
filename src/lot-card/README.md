# Lot map on listing pages

The lake card's sister for homes in our seven subdivisions, above Key Details on for-sale and sold pages. LIVE on northernwi.realestate and the Inter-State Group Portal since 2026-12-29.
`build.py` writes `js/isg-lot-card-<hash>.js` from `loader.js`, `match.js`, `lot-card.js` and `lot-card.css`. Both sites load the same file, each from a pinned commit: change both the same day.
`isgLotCard(host, data, {lots, unit, part, road, page, sales, room})`: `data` is a file from `community/`, `sales` is `sales` in `community/sales.json`.
Rules: isgdev-agentfire live rules 181 (the "Not a survey" line) and 182.
One map section with a button per map (`deck` in `loader.js`; 2027-01-02): Lake or River, then Community, then Map (the Land id map), whichever the home has. It opens on the first. A single map has no buttons. The pin on a community map is amber `#EF9F27` with a see-through dot; on the lake map and land map it stays `#283362`.
Condos: `units.py FOLDER` writes `ur`, each unit's own shape by tax id, into the `community/` files from county pulls. Drawn: all of Port Superior, Valhalla Townhouses, Forest Ridges, Oak Ridge. The county draws Telemark Condominiums and Lakewoods Villages as one shape per building, so there the unit is named and only the building is marked.

## Our own listings (2026-12-29)
Every listing of ours, for sale and sold, shows its own parcel. Off the water: a Parcel Map card where the lot map goes. On a lake or river map: the parcel is outlined on that map, with a Parcel Map button to the close-up and a Lake Map / River Map button back.
- `src/parcels/listings.json`: each listing id with its MLS number, matched by hand; `src/parcels/pull.js` makes one file per listing in `parcels/` from public services; `build.py` bakes the ids and MLS numbers into the loader.
- A listing of ours that isn't in the list yet is known by the page's own listed-by line and pulled on the spot (about 10 seconds), only when the parcel under its pin has the same house number, road and about the same acres. Bake it to make it instant.
- `EVERY` in `loader.js` turns the same thing on for every listing, not only ours.
- No owner's name is asked for or shown.
- Check: `node src/depth/check/lots.js . OUT.json 342,480,702,744 "" parcels` must report 0 with a loose road.

## Lake name, walking path, public beach (2026-12-29)
- The water always carries its name, on one or two lines, with thin lines following the shore. The home's own road is never bold: every road is drawn alike, and a name that can't lie along its road is tied to it by a thin line and dot.
- `community/{slug}.json` may hold `paths` ([name, points] in map metres), `beach` ([name, rings]) and `toward` ([place, x, y], the arrow by the highway). Sawgrass has all three: `walkway.py` draws the path from the easement sheets of the two recorded plats (Tierra Shores sheet 3, Sawgrass First Addition sheet 4), and takes the beach parcels and shoreline from the county (`sawgrass-county.json`).
- Pictures: `check-look.js`. The subdivision page's own map shows the same path and beach through `src/community/patch-walk.py`, run on the live `isg-community` file; look at it with `src/community/test/walk-look.js`.
- A line from a name to its road never runs through another name: `check-lines.js`, "touch" must be 0 on every map (until 2026-12-29 8:20 PM CT it did on 160 of 288 Sawgrass maps).
- Sawgrass: the First Addition plat (2005) calls the spur by lots 20 to 22 "Creekside Trail". The county's road and address layers call the whole road North Sawgrass Road (read 2026-12-29), so the map does too.

## Land id maps (2027-01-01)
- `data/landid-maps.json` on `main`, read at every visit with cache `no-cache`: `{"maps": {listing id: [share code, MLS number, one or more words of its road joined by "-"]}}`. The listing id is the number in the page's address. Adding or taking out a line is all it takes; no build, no site save.
- No sold page loads a Land id map, ours included (Alex 2027-01-01); it shows its usual map. The test is the sold address or a Sold or Closed status. While for sale, a line in the list wins over the `landid` in `parcels/`.
- It takes the place of the Map and Satellite card. On a lake or river map it sits behind a second button (Lake / Map, River / Map), in our subdivisions behind Community / Map. The lake or community map opens first.
- Before anything is drawn, Land id's public record of the map is asked for (`isgLandidAlive`): 404 or a `deleted_at` day means the page is exactly as it would be without one. No answer: the frame's own checks decide, as before.
- Check: `node src/lot-card/check-landid.js js/isg-lot-card-HASH.js OUTDIR`, 33 cases, before any save.
- Check: `node src/lot-card/check-tabs.js js/isg-lot-card-HASH.js LAKEPACKAGE OUTDIR`, the buttons on the real lake card at six widths (LAKEPACKAGE: the unpacked commit the site loads `isg-depth` from).
- "Tap for full screen" on a Land id map fades in once the whole map is on screen and goes after 2.5 seconds (Alex: 4 "takes a little too long") (`isgLotSay`, 2027-01-02). Check: `node src/lot-card/check-say.js js/isg-lot-card-HASH.js OUTDIR`.

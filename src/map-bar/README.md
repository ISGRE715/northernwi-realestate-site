# The top bar of every full screen map
`isg-mapbar.js` + `isg-mapbar.css`, built by `build.py` into `js/isg-mapbar-{hash}.js`, loaded by the Head box block in `isg-mapbar-load.html`.
Used by the county map (`src/county-map-fs`), the Listings map on county and town pages (`src/town-map-fs`) and /wi/ (`src/wi-fold`, zi and later). Change its look here only.
A new full screen map calls `isgMapBar(box, {title, reset, close, modes, cur, go})`, then `moved(true or false)` as its view changes. `isgMapBar` may load after the map: wait for it.

## Computers (2026-12-25, built, waits for Alex's yes)
Files at commit 9c730916: isg-mapbar-1e43b367, isg-tmfs-71f3ffbd, isg-cmfs-6747d491, isg-community-5e17bd6b. The two loaders beside this file and in src/town-map-fs now run on computers too; isg-cmfs-load only needs the new address.
On a live page that already runs a copy of isg-cmfs, never load a second one onto the same map: two copies fight and freeze the tab. Swap the map element for a clone first.
Off-site bench: src/town-map-fs/bench on branch claude/project-thread-1reg6v; mapbox-gl 3.27.0, std.js = project files map-bubbles/src/northernwi.js, geo.json from src/town-map-fs/bench-geo.js. 2026-12-25: e3 and t1 clean at every size.

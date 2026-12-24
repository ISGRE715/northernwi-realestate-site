# Town page maps, full screen on touch screens

First version (isg-tmfs-8fc3cf72.js, commit c927deec) live 2026-12-23 6:32 PM CT; the newer build waits for the site release. `isg-tmfs.css` + `isg-tmfs.js` are built by `build.py` into `js/isg-tmfs-{hash}.js`; `isg-tmfs-load.html` is the Head box block that loads it (fill in the commit and file).
It needs nothing changed in the main script, the bubble file or the pinch prompt. It reads the map from the bubble file's `pin.__map` and the waters from `ISG.water.__rows`.
Bench: `bench/` (t1 sizes, t2 gestures and menus, rec the recording). Beside it, it needs the live main script (site.js), water module (water.js), bubble file (std.js), pinch.html, mapdata.json, geo.json (lake and river outlines), the two fonts and mapbox-gl 3.27.0 from npm in mb/.
Rollback: delete the `isg-tmfs-load` block.

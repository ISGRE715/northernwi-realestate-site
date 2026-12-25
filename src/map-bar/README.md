# The top bar of every full screen map
`isg-mapbar.js` + `isg-mapbar.css`, built by `build.py` into `js/isg-mapbar-{hash}.js`, loaded by the Head box block in `isg-mapbar-load.html`.
Used by the county map (`src/county-map-fs`), the Listings map on county and town pages (`src/town-map-fs`) and /wi/ (`src/wi-fold`, zi and later). Change its look here only.
A new full screen map calls `isgMapBar(box, {title, reset, close, modes, cur, go})`, then `moved(true or false)` as its view changes. `isgMapBar` may load after the map: wait for it.

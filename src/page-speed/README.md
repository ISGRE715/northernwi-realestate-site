# Page speed work, 2026-12-23. Not live yet.

- `isg-photos.js`: goes first in the Head box, inline. Listing photos at the width the screen needs, fetched near the screen. `bench.js` tests it on a mock page (46.2 MB at rest down to 0.9 MB).
- `patch.py in out`: string patches on the live bundle (built against `js/isg-site-078d6694.min.js`). Notes are in the file.
- `mapbench.js {path} {width}`: old and new bundle on a mock page; every map label is compared. Needs `site.min.js`, `site.new.js` and `data/` beside it.

Baseline, PageSpeed phone score / largest paint: county 34 / 32.0 s, home 29 / 20.0 s, town 29 / 30.2 s, listing 58 / 16.8 s, /wi/ 47 / 3.3 s, search 56 / 20.0 s.

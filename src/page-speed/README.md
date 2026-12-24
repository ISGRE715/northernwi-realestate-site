# Page speed work, 2026-12-23. Not live yet.

- `isg-photos.js`: goes first in the Head box, inline. Listing photos at the width the screen needs, fetched near the screen. `bench.js` tests it on a mock page (46.2 MB at rest down to 0.9 MB).
- `patch.py in out`: string patches on the live bundle (built against `js/isg-site-078d6694.min.js`). Notes are in the file.
- `mapbench.js {path} {width}`: old and new bundle on a mock page; every map label is compared. Needs `site.min.js`, `site.new.js` and `data/` beside it.

Baseline, PageSpeed phone score / largest paint: county 34 / 32.0 s, home 29 / 20.0 s, town 29 / 30.2 s, listing 58 / 16.8 s, /wi/ 47 / 3.3 s, search 56 / 20.0 s.

## Numbers row on subdivision pages (2026-12-23, not live yet)
`isg-lake-fold.html` is the live lake block (0660089) with one change: the empty row that waits for the numbers is kept on every page the block lays out, not only lakes. It replaces the live `isg-lake-fold` style and script. `test-subdivision.js liveHold liveFold newHold newFold`: movement after the page shows went from 0.21 to 0.40 down to 0.002 or less at four computer sizes; phones unchanged. When the page shows is the same.

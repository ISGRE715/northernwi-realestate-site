# Map to map in full screen
`isg-mapgo.html` is one style and one script for the Head box, right after the `isg-wait` block. A tap in a large county, town, community or lake map that goes to another
`/wi/` page opens that page with its own map already large: the frame (name, X, gray, loading logo) covers the change, on both pages. No other map file knows about it.

It leans on these names; keep them, or change them here too: `.cmf.is-on`, `.isg-lbfs`, `.isg-wmap.is-big`, `.isg-lbgo`, `.isg-mgo`, `.isg-cmhost`, `.isg-cmap`, `.cmf__card .cmf__ch`,
`history.state.isgMap`, `html.isg-ready`, `html.isg-area-hold`, the `<svg>` inside the `isg-wait` block (its `ISG_WAIT` exists on lake pages only), `ISG.water.__rows`, `ISG.water.__map`.

Left out: `/wi/lake-superior/`, whose map is its own thing.

`test/` runs off the site with made-up homes (never shown to anyone): `job.sh name width height from to` presses a link in the large map, films it, then Back, Forward and X; `n4.js` is X while
loading, X on arrival, reload, a plain visit and a page with no map; `w2.js` prints when a town's map opens. They expect the town map bench files beside them (`src/town-map-fs/bench`).

## Computers: the frame has the shape of the map to come

A lake's large map takes the window's whole height, over the header; county, town and subdivision maps stand under the header. `tall()` repeats the sums of `room()` in
`src/depth/lake-big.js` (12 above, 30 for the names, 20 below): change both together. On the way to a lake the header steps out with the first fade (`isg-mgtop`); on the way
back the still of the header from before is used. Seen on the real Lake Millicent page 2026-12-25: with one shape for all, the gray box slid over the header.
Also leaned on: `isg-pf`/`isg-pfo` (the page's hold until its text is fitted), the `media` of `isg-wait-css`, `.sp-header`, `.cbl__row`.

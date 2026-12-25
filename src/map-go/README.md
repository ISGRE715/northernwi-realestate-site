# Map to map in full screen
`isg-mapgo.html` is one style and one script for the Head box, right after the `isg-wait` block. A tap in a large county, town, community or lake map that goes to another
`/wi/` page opens that page with its own map already large: the frame (name, X, gray, loading logo) covers the change, on both pages. No other map file knows about it.

It leans on these names; keep them, or change them here too: `.cmf.is-on`, `.isg-lbfs`, `.isg-wmap.is-big`, `.isg-lbgo`, `.isg-mgo`, `.isg-cmhost`, `.isg-cmap`, `.cmf__card .cmf__ch`,
`history.state.isgMap`, `html.isg-ready`, `html.isg-area-hold`, the `<svg>` inside the `isg-wait` block (its `ISG_WAIT` exists on lake pages only), `ISG.water.__rows`, `ISG.water.__map`.

Left out: `/wi/lake-superior/`, whose map is its own thing.

`test/` runs off the site with made-up homes (never shown to anyone): `job.sh name width height from to` presses a link in the large map, films it, then Back, Forward and X; `n4.js` is X while
loading, X on arrival, reload, a plain visit and a page with no map; `w2.js` prints when a town's map opens. They expect the town map bench files beside them (`src/town-map-fs/bench`).

# Map to map in full screen
`isg-mapgo.html` is one style and one script for the Head box, right after the `isg-wait` block. A tap in a large county, town, community or lake map that goes to another
`/wi/` page opens that page with its own map already large: the frame (name, X, gray, loading logo) covers the change, on both pages. No other map file knows about it.

It leans on these names; keep them, or change them here too: `.cmf.is-on`, `.isg-lbfs`, `.isg-wmap.is-big`, `.isg-lbgo`, `.isg-mgo`, `.isg-cmhost`, `.isg-cmap`, `.cmf__card .cmf__ch`,
`history.state.isgMap`, `html.isg-ready`, `html.isg-area-hold`, the `<svg>` inside the `isg-wait` block (its `ISG_WAIT` exists on lake pages only), `ISG.water.__rows`, `ISG.water.__map`.

`test/` runs off the site with made-up homes (never shown to anyone): `job.sh name width height from to` presses a link in the large map, films it, then Back, Forward and X; `n4.js` is X while
loading, X on arrival, reload, a plain visit and a page with no map; `w2.js` prints when a town's map opens. They expect the town map bench files beside them (`src/town-map-fs/bench`).

## Computers: the frame has the shape of the map to come

A lake's large map takes the window's whole height, over the header; county, town and subdivision maps stand under the header. `tall()` repeats the sums of `room()` in
`src/depth/lake-big.js` (12 above, 30 for the names, 20 below): change both together. On the way to a lake the header steps out with the first fade (`isg-mgtop`); on the way
back the still of the header from before is used. Seen on the real Lake Millicent page 2026-12-25: with one shape for all, the gray box slid over the header.
Also leaned on: `isg-pf`/`isg-pfo` (the page's hold until its text is fitted), the `media` of `isg-wait-css`, `.sp-header`, `.cbl__row`.

## Speed (2026-12-25, Alex: "can we speed it at all?")
- Before the press: the next page is prefetched (speculation rules) while its card is open, or when the pointer rests on its link. Eight at most per page. Chrome and Edge only; Safari and Brave ignore it. `<link rel=prefetch>` was tried on the real site in Brave: it downloads, but the click asks the server again.
- A town's map starts at once on arrival (the page itself starts it late, when idle), its moves are made in one step, and the widening for the lakes is done here instead of a second later.
- A town's map now opens while the page still sends its own resize events, so it needs the map bar with stand() (isg-mapbar-6d49d22c or newer).
- Iron River, press to large map open: 5.6 s before, 2.6 s after (server 1.5 and 0.8). A lake: the server's answer plus about 1.5 s.

## The map of Wisconsin is not part of it
Alex, 2026-12-25 6:18 PM CT: "pages clicked from /wi/ should not open as maps." So `.isg-wi.is-fs` is not in LARGE, and a page opened from /wi/ opens as a page. Lake Superior's phone map (`.sfs`) is in, both ways.

One way in: the home page's MAP button (on a phone it is `.pv4tg > button[data-v=map]`, made by `isg-homesec-js`, which slides its knob and goes to `/wi/#map` after 0.95 s; the older link `a.isg-hx__map` is hidden there, so only the arrival half matters) opens /wi/ already in its full screen map, on phones and tablets only (Alex, 2026-12-25 6:29 PM CT). It taps the middle of the map for the visitor once the "Featured Areas" are gone, so it leans on `svg.__isgdrv`, `ISG.wiCrop`, `isgMapBar`, `.isg-wi-fa`, `is-faoff` and `.isg-wi.is-fs`. Close shows the /wi/ page; the phone's Back goes to the home page. Every other link to /wi/ opens the page. Test: `test/wih.js`.

## A map at rest (isg-maprest)

Alex 2026-12-26: "I don't wannt lake community or county maps to be zoomable or interactive on mobile when resting. Any interaction should open full screen. There should be no alternative". On touch screens, a tap, a long press, two fingers or a sideways drag anywhere in the box of a resting lake, chain, community, county or town map opens it full screen. A swipe up or down scrolls the page. The names above the map keep their own job. For 450 ms after an opening no touch gets through, so a second tap doesn't press a home in the large map. A mouse is never touched. Lake Superior and /wi/ are left out.

It is a second pair of blocks in the same file (`isg-maprest-css`, `isg-maprest`) and works by pressing the map with a touch click, so each map opens by its own code. It relies on `.isg-heromap`, `.isg-cmap__stage`, `.tmf-map` with `html.tmf-on`, `.isg-cmap.cmf-on .isg-cmap__svg`, `.isg-wmap__svg` with `.isg-lbgo`, `.isg-cmhost svg`. Tests: test/rest.js (every kind of touch), test/mix.js (after an opening, the names, a mouse with and without the block).

# isg-clickmap: one clickable map for any page

Replaces AgentFire's ClickMap. Not live: nothing on the site loads it yet, and it goes live only on the site owner's yes.
The /wi/, county, lake and community page maps keep their own code; this is for every other page.

## Use

```html
<div class="isg-clickmap" data-area="all" data-by="county"></div>
<script src="https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@COMMIT/js/isg-clickmap-HASH.js" defer></script>
```

One script tag serves every map on the page. The shapes load from `clickmap/` at the same commit.

| Attribute | What it does |
|---|---|
| `data-area` | `all` (ten counties, the default) or one county, e.g. `bayfield-county` |
| `data-by` | with `all`: `county` (default) or `town` |
| `data-here` | marks one place: a name (`Cable`), a zip or a county key |
| `data-search` | a Lofty search condition as JSON. Places then open that search, limited to the place, instead of its page |
| `data-counts` | writes the number for sale under each name. It is the total of the exact search the link opens; a place with none loses its link; if the count fails the link stays and no number shows |
| `data-word` | the card button's words with a search: `waterfront` gives "View waterfront" |
| `data-pins` | `[{"lat":46.59,"lng":-90.88,"label":"Our office"}]` |
| `data-links` | your own links by name, zip or key: `{"Cable":"/somewhere/"}` |
| `data-max` | widest it may draw, in px |
| `data-title` | what a screen reader calls it |

From script: `ISG_CLICKMAP.mount(element, {...})` with the same names (`area`, `by`, `here`, `search`, `counts`, `pins`, ...).

Give Google text links to the same places elsewhere on the page; the map is drawn by script.

## Behavior

- Mouse: hover shades the place, click follows the link. Keyboard: Tab moves through places.
- Finger: the first tap shows a card with a View button. Where places are too small for a finger, a tap opens the map full
  screen (one finger moves, two zoom, Reset, Close, the phone's Back). The site's own prompt block (`isg-pinch`) says
  "Tap for full screen" by reading the same flag the tap uses.
- The whole map always shows and is never taller than the screen. If it cannot load it takes no space.
- A town whose zip crosses a county line is one place. Two towns that share a zip stay two.

## Build and test

```
python3 -I src/clickmap/build_data.py MAPDATA.json SITE_BUNDLE.js GUIDES.json LAKES.json   # only when shapes or pages change
python3 -I src/clickmap/build.py                                                          # js/isg-clickmap-{hash}.js
node src/clickmap/test/test.js                                                            # needs playwright, no network
```

Inputs: `isg-mapdata-*.json` (county map shapes), the live site bundle (home page shoreline), `data/area-guides.json` (which
pages exist) and `isg-wi-lakes-*.json` (lakes with pages). A town with no page links to its zip address, which the site
sends to its search. Rebuild after a /wi/ page is added, removed or moved. `build.py` deletes the older built file: keep the
one the site loads until the new one is live.

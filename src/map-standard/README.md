# The map standard

One look for every listing bubble, and the card it opens, on both sites. To change it, edit a value at the top of `standard.css`, run `build.py`, and save the new commit on both sites.

| File | What it holds |
|---|---|
| `standard.css` | Every color, size and typeface, by name, and the shapes: price, dot, count, status word, card |
| `lofty.css` | Lofty's own search map bubbles, the same markup on both sites |
| `northernwi.css`, `northernwi.js` | What only northernwi.realestate needs |
| `idx.css`, `idx.js` | What only idx.inter-state.realestate needs |
| `fit.js` | Keeps a card's beds, baths, square feet and acres on one line. `build.py` puts it in both sites' files |
| `build.py` | Builds the northernwi.realestate file, and the last block of `site.css` and `site.js` in the idx repository. It stops if a site file carries its own status color or uses a name that is not in `standard.css` |

## States

| State | Class | Look |
|---|---|---|
| For sale, coming soon | none | amber, dark text |
| Contingent, pending | `is-held` | dark blue, white text |
| Sold | `is-sold` | gray, the price starts with "Sold" |
| No room for a price | `is-dot` | a solid dot that opens the same card |
| Several homes at one spot | `is-many` | a round number |
| Under the pointer, or open | `:hover`, `is-on` | its own color, as at rest |

## A new map

Give each bubble the class `isg-bub` and its state, and make the card with `ISG.popCard`. Write no colors. On the sold search the card is laid out in `northernwi.js` (`soldCard`), because the site's own card code does not run there. On the search vendor's own maps the color of a numbered circle comes from what the search asks for (`many.js`), read from the address: `/sold-listing` and every place under it on idx, `status=sold` on northernwi.realestate, or only Contingent and Pending picked. Maps drawn by a map library read the color with `getComputedStyle(document.documentElement).getPropertyValue('--isg-bub')`.

## Maps it covers

northernwi.realestate: town, county, community and home page listing maps; the search and sold search maps; lake pages; the Lake Superior shore; lot maps; subdivision maps (Bolder Pointe; the drawings for Apostle Highlands, Brickyard Creek and Sawgrass are previews and still need their price tags moved to it); sold homes on the Buyers page; homes on What's Nearby.

idx.inter-state.realestate: the search and sold search maps; the maps on listing pages; homes on What's Nearby.

Both sites: the status word on listing cards, and at the top of listing and sold pages (idx since 2026-12-27; it was a white square there).

## Left as they are

- Shops, schools and other places on What's Nearby and Area Maps. They are not listings, so they keep their own color.
- The /wi/ map. It has no listing bubbles.
- The numbered circles on the Buyers page. They count buyers, not homes.

## Since 2026-12-24
The newest source is on branch claude/project-thread-550gct (since 2026-12-25; copied from claude/project-thread-8x7byf at 49621e0). Change it there. Added: listings maps never rotate or tilt; a tap after a card no longer drags the map; no shadow on the card's X; round slider ends in the map filter.

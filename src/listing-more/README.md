# Listing page extras

One file for listing and sold pages, loaded by one line in the site's Body box:

- area.js: puts the area guides' own Area Map (src/community/area-map.js, area-map.css and the full screen part of map-switch.js)
  into the "What's Nearby" section. The row of small similar home cards under it is switched off on both sites (Alex 2026-12-27 and 2026-12-29). Everything about the map itself
  (towns, categories, routes, cards, full screen) is changed in src/community, never here.
  Under 992 px the map in the page only opens full screen. From 992 px it is an open panel in the page.
- sheet.js: Share > Print gives the one-page client data sheet. It reads the sold page labels "Listing Agent" and "Selling Agent" set by src/listing-sold-names.
- crumbs.js: search page breadcrumb that follows the search, and BreadcrumbList data on area and listing pages.
- sold-date.js: the sold badge date reads like the cards.

Build from the repo root: python3 src/listing-more/build.py {path to terser}. It writes two files:
js/isg-listing-more-{hash}.min.js (point the Body box line at the new commit and name) and
js/isg-listing-more-idx-{hash}.min.js for idx.inter-state.realestate (point the last block but one of site.js in the idx repo at it).
A change to src/community/area-map.js, area-map.css or map-switch.js is built for the area guides and for both listing sites.
The commit the pages load must also hold js/isg-mapbar-0434895f.js, the top bar of the full screen maps.

## Checking the pins (MOVED in src/community/area-map.js)
Mapbox sometimes puts a store miles from its own address. To check again: on an idx listing page, call the category search for each
list from about 28 towns, look up every result's address with geocode v6 forward, and compare. A pin is wrong only when the address match is
rooftop, parcel or point with exact or high confidence, it is over a mile off, and a reverse lookup of the pin gives another
house number. On 2026-12-23 that was 3 of 1,042. Low confidence matches are the lookup's fault, not the pin's. Correct points go in MOVED.

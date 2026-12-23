# Listing page extras

One file, built from the four sources here and loaded by one line in the site's Body box:

- area.js: "What's Nearby" on listing and sold pages (drive times, schools, places, similar listings for sale).
- sheet.js: Share > Print gives the one-page client data sheet. It reads the sold page labels "Listing Agent" and "Selling Agent" set by src/listing-sold-names.
- crumbs.js: search page breadcrumb that follows the search, and BreadcrumbList data on area and listing pages.
- sold-date.js: the sold badge date reads like the cards.

Build: join the four in that order with a semicolon between, run terser -c -m, name it by the first 8 of its sha256
(js/isg-listing-more-{hash}.min.js), then point the Body box line at the new commit and name.

idx.inter-state.realestate runs area.js and sheet.js too, from the same sources: join those two, same terser flags, name it
js/isg-listing-more-idx-{hash}.min.js, then point the last block of site.js in the idx repo at the new commit and name.
A change to either source is built for both sites.

# Home page search box: what the list shows and where a row goes

Live in Scripts & Metas, "Body before closing tag", block id `isg-hsearch-js`. Rollback: put `live-before.html` back in its place.

- `python3 src/home-search/build.py` writes `isg-hsearch.html` from `live-before.html`, `listings.js` and the edits in build.py. No backslashes.
- Area guides: pale blue block. Rows with a magnifier open a search. Rows under Listings are homes: status label, price, MLS number.
- The suggestions carry no status, no sold homes and no MLS numbers, so listings.js asks `/search/realTimeListings` itself (`page`, not `currPage`;
  sold with `listingType=sold-listing`; `mlsListingId` at the top of the condition; `location.none` takes whole words only).
- Two MLS entries of one home are two rows, each with its number. One past sale is "Sold listing" and opens its page; several are "Sold listings"
  and open the sold search for that address. The same sale in two MLSs (same price, 14 days apart or less) counts once.
- A lot with no house number never gets a sale attached: its neighbors share the address.
- An LSAR number is stored with "LSA" in front; typed digits are tried both ways.
- Tests: `node test/check.js OUT` (Chrome) and `run.sh test/check-safari.js OUT` (Safari's engine, scripts/safari in the site skill). No live requests.

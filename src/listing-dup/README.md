# Possible duplicate notice on listing pages

When the same property is for sale under a second MLS number, the listing page says so beside the status, marks each detail that
differs with what the other listing says, and links to the other listing. MLS values are never changed or hidden.

- match.js: are two listings the same property? `isgSame(a, b)` and `isgTwins(own, list)`. The lake maps use a copy of `isgAddr`
  (src/depth/addr.js): change both together.
- dup.js: reads the two pages, compares them field by field (`MEANS` holds the words each MLS uses for the same thing) and shows the result.
- rec.js: the "May have incorrect information" part. `isgRec` compares the zip code and school district with the statewide parcel layer
  and Census zip areas. A zip flag needs three to agree: the Census area at the map point, the county parcel record, and the usual zip of
  the listing's own town (the TOWN table, made from towns.txt: each town's zips counted over the active listings). It runs only on boards
  983, 821, 700 and 587, whose rules were read, and skips our own listings. Never show an owner name.
- Who sees the answer: the full table shows on idx.inter-state.realestate to signed-in visitors. Everyone else, and northernwi.realestate
  always, sees which detail differs and a button that opens the same listing on idx with #isg-rec, where they register. The source line
  and the way to report a mistake stay in both forms (MLS rule 18.2.9, 18.2.11).
- dup.css: flat selectors. Highlights are the brand amber #ef9f27 with dark text.

Build: `sh src/listing-dup/build.sh` writes js/isg-listing-dup-{hash}.min.js, with the styles inside, for both sites. No backslashes, so it
survives the Scripts & Metas boxes. On idx.inter-state.realestate the last block of site.js loads it at a pinned commit.

To check many pairs at once, on a listing page: `isgDup.other(listing)` for two search results, then `isgDup.compare(a.rows, b, a.l)`.
Load them one pair at a time; the site refuses a burst.

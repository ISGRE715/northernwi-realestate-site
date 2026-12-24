# One card per home

The same home entered in two MLSs comes back from the feed as two listings. This keeps one card and one pin. The listing page still names
the other copy (the duplicate note, `src/listing-dup/`). **Not live: Alex sees it before it goes on the site.**

- match.js: copy of `src/listing-dup/match.js` (branch claude/project-thread-qo52xl at c339f80). Change both together.
- one.js: which copy stays, and `ISG_ONE(list)`.
- search.js: /listing/ only. Works from the homes already on the visitor's screen, asks the site for nothing.
- patch-bundle.js: puts `ISG_ONE` into the live bundle at five spots.
- test.js: `node test.js ../../js/isg-listing-one-{hash}.min.js`

Going live: build.sh, patch the bundle the Body box names at that minute, then load isg-listing-one before the bundle.
Rollback: old bundle name back, delete the isg-listing-one line.

Still counts or shows both: Lofty's own result total and map pins on /listing/, the /sold-listing/ page, county and /wi/ map numbers, price
and sales statistics, the Buyers page rail.

Checked on real sales (buyers/sold.json, 149): three pairs found, all right. Missed: "12895 N Upper A RD" and "12895N Upper A Rd", because
match.js reads 12895N as the house number. Fix it in both copies of match.js together, or the listing page note won't link the hidden copy.

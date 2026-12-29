# "We toured this property" / "We sold this property" on listing pages

One file for both sites. It shows a photo of every one of our agents who toured the property, or their photos and names where we sold it, and has one Contact Us button that
opens the page's own question form. Nothing says who will answer.

- toured.js, toured.css: the note. keys.js: one property, one set of hashed keys. addr.js: a copy of isgAddr from src/listing-dup/match.js; change both together.
- data/toured.json (served from main; asked for with cache no-cache, or a visitor's browser keeps an old copy for a week): hashed property keys to agent letters (a, g, d). Never a client, tour date, time or plain address, here or in a commit message.
- build-data.js: makes the data file from a tours list kept outside this repo, buyers/sold.json and the Portal repo's our-sales.json.
- A tour counts when the ShowingTime confirmation went to that agent's own login, the day has passed and no cancellation followed. A moved showing gets no cancellation for its old time, so a time that another one replaced before it started is dropped (add-tours.js). Copies in a second mailbox don't count.
- A sale counts within 45 days of the closing date on the page, so an old sale never claims a later one.

Build: `sh src/toured/build.sh` writes js/isg-toured-{hash}.min.js.

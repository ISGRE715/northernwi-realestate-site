# page-hold: listing pages stayed blank in Safari until the last photo was in

One text swap in the Head box of Scripts & Metas, style element `isg-prefit-css`. No script changes.

## Files
- `isg-prefit-css-stored.html`: the element as it was live on 2026-12-25 (461 characters, djb2-xor 851e8876).
- `isg-prefit-css-new.html`: the element with the fix (861 characters, djb2-xor b1281a14).
- `added-rule.css`: the two lines the fix adds right after `html.isg-pf body{opacity:0 !important;}`.

## Why
Safari's engine on iPhones and iPads draws nothing after a page is opened, runs no frame and no CSS transition, and
leaves the page before it on the screen, until a layout pass finds the body visible or the load event fires. Opacity
exactly 0 counts as not visible. Listing and sold pages hold `body` at exactly 0 (`html.isg-ldh`, `html.isg-ldw`,
`html.isg-dmh`) and let go through a short fade class that is taken off 400 ms later. In the frozen engine the fade
never starts, so the body becomes visible by a style change alone, which needs no layout. On a quiet page nothing lays
out again until the load event, and on a listing page that waits for every photo. Chrome's engine draws from the first
frame and never shows this.

It bites on a weak signal, when a listing is opened from another page of the site, and at landscape tablet and
computer widths.

## The rule
```css
@supports (-webkit-touch-callout:none) or (hanging-punctuation:first){
  html.isg-ldh:not(.isg-mgdesk) body,
  html.isg-ldw:not(.isg-mgdesk) body,
  html.isg-dmh:not(.isg-mgdesk) body{opacity:.0001 !important;}
}
```
(The live text is on one line; see `added-rule.css`.)

- The `@supports` test is true only in Safari's engine: every browser on iPhones and iPads, and Safari on a Mac. It is
  false in Chrome, Edge, Firefox and on Android. Chrome has an open intent to prototype `hanging-punctuation`. If it
  ships, the rule would act there too: nothing visible, but first paint in Chrome's page tests would read early on
  listing pages. Drop that half of the test then. Never make the rule unconditional for the same reason.
- At .0001 nothing can be seen, but the engine counts the body as visible, so it draws and runs frames while the page
  loads and the fade in works.
- Only the three listing holds are covered. The every-page hold `html.isg-pf` stays at exactly 0: with it in the rule,
  home, town and lake pages measured no gain, and home showed 0.1 to 0.4 s later at phone size.
- `:not(.isg-mgdesk)` keeps the map-to-map exemption in `isg-mapgo-css` winning as before.
- Each selector weighs (0,2,2) against the holds' (0,1,2), both `!important`, so its place in the page does not matter.

## Rollback
Delete the two added lines, or put the stored element back. Listing and sold pages keep their own stored copy for up
to two hours, so they follow on their own.

## Measured
Safari's engine here is WebKitGTK 2.52.6 on Linux with software drawing, not a real iPhone. Stored copies of a real
listing page with 52 photos, files served at 4G speed unless said. "Shows" is the first frame with the body and the
page container above 5% opacity.

| Listing page, Safari's engine | before | after |
|---|---|---|
| weak signal, 375 wide | 37.2 s | 8.2 s |
| opened from the home page, 375 wide | 13.6 s | 4.0 s |
| 1707 wide | 14.3 and 14.1 s | 5.8 s |
| 1038 by 891 | 14.3 s | 5.7 s |
| 1180 by 820 | 14.2 s | 5.7 s |
| 820 by 1180 | 5.0 s | 5.3 s |
| 529 by 977 | 5.0 s | 5.4 s |
| first visit, 375 wide | 5.1 s | 5.35 s |

Home, town and lake pages in Safari's engine, and every page kind in Chrome's engine, measured the same before and
after.

Not tested: a real iPhone or iPad, a sold listing page, a listing with no lake map.

## For the next hold anyone writes
- A whole-page hold never leaves `html` or `body` at exactly opacity 0 in Safari's engine if the page can be quiet
  when the hold ends. Hold just above 0 there, or hide an inner container.
- Test any hold in Safari's engine with slow photos, at computer width, and as a second page opened from a first one.
  Compare when the page starts to show with when it finishes loading.
- Measure "starts to show" from frames, not from first paint: once a hold sits above 0, first paint fires while
  nothing can be seen.

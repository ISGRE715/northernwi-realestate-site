# speed-round-two: the main script and two Body box blocks of the 12/26 speed pass

Round two of the speed pass that began with "the site is egregiously slow on an iPhone" (2026-12-25). Round one is
`src/phone-header`, the listing page hold is `src/page-hold`, the typeface block is `src/fonts-early`.

Nothing here changes how a finished page looks. It changes when parts arrive and how often they are rebuilt on the way.

## What is in the folder

| Path | What it is |
|---|---|
| `fix/patch-min.js` | Applies exact text swaps to a built site script and names the result by its content (first 8 hex of sha256). Every swap must find its text exactly as often as stated, or nothing is written. |
| `fix/site.patch.js`, `fix/site2.patch.js`, `fix/site4.extra.js`, `fix/site4.patch.js`, `fix/site6.extra.js`, `fix/site6.patch.js`, `fix/site7.patch.js` | The swaps, each file building on the one before. `site7.patch.js` is the whole of round two: nine swaps. |
| `fix/homephone/mk.js` | Builds the new text of Body box block `isg-homephone-js` from the live text, by exact swaps. |
| `fix/homephone/isg-homephone-js.live.js` / `.new.js` | That block as it was live on 2026-12-26 and as round two leaves it, both as the page serves them (CRLF line ends, between the script tags). |
| `fix/homephone/isg-homephone-js.html` | The new block as one whole element with plain line ends, the form the Scripts & Metas editor takes. |
| `fix/jcap/mk-jcap.js`, `fix/jcap/isg-justify-cap.live.js` / `.new.js`, `fix/jcap/isg-justify-cap.html` | The same four for Body box block `isg-justify-cap`. |
| `exp/djb.js` | The 8 hex hash the site's saves are checked with (djb2-xor over UTF-16 code units). |

## The main script: `js/isg-site-32490548.min.js`

Made from the script that was live on 2026-12-26, `js/isg-site-a8a5a942.min.js` at commit b84737d0, by string swaps only
(the rule for the bundle: hash the live file, patch the live text, never redeploy an older build over it):

```
node fix/patch-min.js <copy of js/isg-site-a8a5a942.min.js> <out dir> fix/site7.patch.js --name isg-site
```

737,351 bytes, sha256 324905483d12bbc207dea5a4e7203c78cdcaa262b074317ba8698371a7b9d142.

`js/isg-site-340a8b5d.min.js` (built with `site6.patch.js`, eight swaps) is the first hand-over of round two. It was
never saved to the site and is kept only as the record of what the timings of 12/26 afternoon ran with.

What the swaps do:

1. **Listing rows are filled in one step.** A carousel was emptied and refilled one slide at a time, and each add made
   the slider rebuild itself. All slides now go in with one call. Same homes, same order, same cards.
2. **The home page asks for its map data when the script starts**, not after the page has been laid out.
3. **The home page's area photo grid downloads each photo once, at the size it is shown.** Before, the grid fetched a
   photo, measured, and fetched a larger one: 16 downloads for 8 photos, several of them two sizes larger than shown.
4. **Shoreline answers are remembered** (`isgLandMemo`, home page only). The same few thousand "is this point water?"
   questions were asked again on every layout pass.
5. **The home page's stored copy of the standard header loses the side menu tab's endless animation.** It was taken
   out of the real headers on 12/25; this copy was missed. Only the animation declaration and its keyframes go.
6. **The /wi/ featured areas routine does nothing on the home page** (`site7.patch.js`, 43 characters). Its routine
   `B()` sizes the space under the /wi/ map for the featured areas panel. The same code runs on the home page, where
   that panel is never put in the page, so all `B()` could do there was clear the bottom padding the phone layout holds
   under the first screen. When it ran after the last layout pass (a slow first visit, a tab opened in the background)
   the reviews printed over the office panel. /wi/ is untouched: its map box never carries `is-home`.

## The two Body box blocks

Three scripts wrote the same text on the home page at phone size for about 15 seconds after it showed, each undoing
part of what the others did: `isg-homephone-js` (the phone layout), `isg-homesec-js` (the home section's pass, four
times a second) and `isg-justify-cap` (word gaps and the office address). On an iPhone that is the "laggy" part, and in
any browser it moved lines after the page was up.

- `isg-homephone-js` (acts on "/" only): traces the shoreline once per map size, no longer sets the gap above the
  office map (the section's own pass owns it), and ends by sizing the address exactly as that pass does. It exports
  `window.ISG_HOMEPHONE = { lay, addr }`.
- `isg-justify-cap` (every page): on the home page at phone size it follows the phone layout at once, and only when
  something here changed, instead of on that layout's own timer up to three seconds later. The office address is sized
  by `ISG_HOMEPHONE.addr`, so one function sizes it wherever it is called from. Off the home page the block's path is
  the live one, unchanged.

The two go live together. Either without the other brings the fight back.

### Who has the last word on the top text's letter spacing

The first hand-over of these two blocks had a fault that only one width showed: at 393 wide in Safari's engine the home
page's top paragraph ended with one line spread to wide word gaps. Two writers set that paragraph's letter spacing:
`isg-homephone-js` (the phone layout, copying it from the office paragraph) and `isg-justify-cap` (tightening a
paragraph whose word gaps would pass 0.6em), and the new order let the phone layout write last, undoing the tightening.

The fix: the phone layout no longer copies letter spacing with the other type properties. When `isg-justify-cap` has
marked the paragraph (`data-isg-jl`, the spacing it goes back to), the phone layout only records the office
paragraph's spacing in that mark and leaves the inline value alone; otherwise it sets it as before. `isg-justify-cap`
then runs its cap and the home layout in a loop of at most three passes, stopping when a pass changes nothing, and
ends on its own cap, so the cap always has the last word.

Checked at 13 phone widths in Safari's engine (320 to 440) and 7 in Chrome's (360 to 529): no paragraph with a line over
0.6em. In Chrome's engine at 393 to 412 wide the blocks that were live on 12/26 show such a line; these do not.

## Tests and figures

The hand-over note (project files `site-release/speed-round-two.md`) has what was tested, on which copies of the pages,
and what was not. The bench is in project files `speed-lab/` (README there).

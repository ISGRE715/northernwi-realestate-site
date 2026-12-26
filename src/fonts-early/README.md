# fonts-early: typeface files fetched at the start, on town and lake pages

`isg-fonts-early.js` is the block's text. `isg-fonts-early.html` is the whole element with plain line ends, the form the
Scripts & Metas editor takes: the opening tag, one line feed, that text, the closing tag (so between its tags it is one
character longer than the `.js` file). This is the fourth form of the block (2026-12-26). The three before it were rejected; why is
below, so nobody goes back to one.

## Where it goes

First in the Scripts & Metas box named **Head**: the box that starts with `<style id="isg-steady-css">`. Never in the
box named "Head Fb Pixel" (the analytics box above it). It only helps if it runs before the page's other files are asked
for, and nothing in it waits on anything.

## Why

The theme asks Google for Manrope and Roboto from a loader that only starts once the page's own scripts have run: about
five seconds into a first visit on a phone at 4G speed. A town or lake page waits for those typefaces before it shows
(Head block `isg-area-hold`, up to 3 s), so that wait decided when the page showed.

## What it does

It only fetches, at once and in the background. It puts no typeface into the page.

1. Opens a connection to fonts.gstatic.com.
2. Preloads the theme's own style sheet, asked the way the theme's loader will ask (`rel="preload" as="style"`, the
   same address). When the loader asks later, the answer is already here.
3. Reads the same sheet in the background under an address of its own (`&ver=early`, which Google ignores), picks the
   three files that sheet names for ordinary Latin text (the rules that carry `U+0000-00FF`: one Manrope, two Roboto),
   and preloads them.

The theme's loader still runs when it always did, finds its sheet and its files already here, and switches the
typefaces on itself. So they come on by the page's own path, only sooner. In the request log of a first visit (phone
size, 4G speed, both engines) the sheet is asked about 2 to 3 s sooner than today and the three files about 2 to 4 s
sooner.

## Four forms, three rejected

| form | what it did | why it was rejected |
|---|---|---|
| 1 | `<link rel="stylesheet">` for the same address | In Safari's engine any linked style sheet whose media matches is a "pending sheet", script-inserted ones included: until it arrives the parser runs no script, inline ones too, and nothing is drawn. Google 20 s late: the town page showed at 25.0 and 25.9 s; 9.1 to 9.2 s with no block. A preload link with an onload that turns it into a style sheet is the same trap one step later. |
| 2 | background read, the answer put into the page as a style block | The typefaces were in the page as soon as they arrived, before the theme had switched them on, so parts of the page were laid out with them earlier than the page as it was ever does. Also a style block added mid-load costs a restyle of the whole page in Safari's engine (62 to 83 ms). |
| 3 | a preload and a background read of ONE address | Google stores its answer by how it was asked (below), and a browser keeps one stored answer per address, so the two can never share one. Chrome's engine made the second wait for the first and then asked Google again: with Google 2.5 s slow the typefaces switched on half a second LATER than with no block. Safari's engine reloads a stored file that is asked for as another kind. And on every later page view each threw out the other's stored copy: 2 requests to Google where today's page makes none. |
| 4 | this one: the background read has its own address | |

## How Google stores the sheet (read with curl, 2026-12-26)

`https://fonts.googleapis.com/css?family=...` answers with `cache-control: private, max-age=86400,
stale-while-revalidate=604800` and `vary: Sec-Fetch-Dest, Sec-Fetch-Mode, Sec-Fetch-Site,Accept-Encoding`. So a style
sheet request and a background read of one address are two different answers to a browser. An extra address part
changes nothing in the answer (`&ver=early`: the same 74,959 bytes, 135 font-face rules, 17 of them with
`U+0000-00FF`, three Latin files). **Before any early request for a file the page asks for again, read the real
server's `vary` and `cache-control` first, and test a second page view as well as a first.**

## Scope

`/wi/{place}/` pages one level deep, counties and Lake Superior left out: town and lake pages. Those are the two kinds
this was timed on. The home page does not wait for its typefaces and gained nothing. Widen the page test in the block
only after timing a page of the new kind.

## FAM

`FAM` in the block must read exactly as the families in the theme's `WebFontConfig` line. When the theme's typefaces
change, change `FAM`, or the files fetched here go unused. The block warns in the console when the two differ.

## Timings

Stored copies of the real pages taken the morning of 2026-12-26, their real files served at 4G speed (170 ms a round
trip, 9 Mbit/s), nothing stored, 375 by 664. Safari's engine is WebKitGTK 2.52.6 on Linux; it is not a real iPhone.
Chrome's engine is Chromium 159. "Starts to show" is the first frame with the body above 5% opacity. Today's files
against round two (new main script, the two home page blocks, this block), arms in turn. Two batches of three rounds,
each run alone, pooled (the second had one round in Chrome's engine): medians in ms, with the range and the number of
runs.

| page | Safari's engine: today | round two | Chrome's engine: today | round two |
|---|---|---|---|---|
| Hayward, starts to show | 6449 (5954 to 7008, 6) | 6321 (5584 to 6824, 9) | 6208 (6006 to 6237, 3) | 5521 (5337 to 5685, 5) |
| Hayward, typefaces switched on | 6266 (5894 to 6648) | 5858 (5148 to 6329) | 6044 (5971 to 6201) | 4094 (4064 to 4163) |
| Butternut Lake, starts to show | 8059 (6665 to 8514, 6) | 6405 (5630 to 7541, 9) | 6076 (5868 to 6182, 3) | 5373 (5279 to 5519, 5) |
| Butternut Lake, typefaces switched on | 6875 (6316 to 8205) | 6262 (3574 to 8420) | 5852 (5655 to 5934) | 3975 (3962 to 4055) |

In Chrome's engine the typefaces come on two seconds sooner and the page shows 0.7 s sooner, every round-two run
quicker than every one of today's. In Safari's engine the files are in just as early (by 4.0 s instead of 6.3 to 7.3),
but the theme's loader only gets its turn once the page's own scripts let go of the main thread, so the block alone
moves little there. On Hayward the two batches read 6263 against 5773, then 6589 against 6625 and 6321: pooled, no
gain the bench can show. Butternut Lake is sooner in both batches (8356 against 5975, then 7838 against 6638 and 6499),
but round two also gives that page less script work (its 30 cards go into their rows in one step), and which part gives
what there is not isolated. In Safari's engine the next step is less script work in the page, not more fetching.

**One batch of three rounds is not enough in Safari's engine.** The same change read 0.49 s in one batch and nothing
in the next. Pool at least two batches run at different times before quoting a gain.

## Where it sat in the tests

Until the last batch the bench put the block right after `<head>`, 6,500 characters before the place it is saved at
(after the first box's five inline scripts and four connection hints; no stylesheet before it). The last batch ran the
hand over file itself, whole element, at the saved place (`EARLYEL` in the bench's `fix/cand.js`; `exp/dry-early.js`
prints where it lands) beside the old place: Hayward 6321 against 6625 and Butternut Lake 6499 against 6638 in
Safari's engine (three rounds each), 5685 against 5434 and 5373 against 5279 in Chrome's (one run each). The requests
start within 0.07 s of each other either way. No difference the bench can show; the round-two figures above pool both
places.

## Failure drills

One run unless said, in two streams side by side, so the times are only good for old against new inside one row.
"Starts to show", ms. No hang in any.

| case | page | Safari's engine: today | with the block | Chrome's engine: today | with the block |
|---|---|---|---|---|---|
| Google's sheet 20 s late | Hayward | 9919 | 9126 | 8288 | 8185 |
| Google's sheet 20 s late | Butternut Lake | | 7880 | | 7954 |
| font files 20 s late | Hayward | 9218 | 8501 | 9139 | 8774 |
| font files 20 s late | Butternut Lake | | 7613 | | 6971 |
| font files refused, median of three | Hayward | 8144 | 6819 | 6217 | 5535 |
| Google 2.5 s slow | Hayward | 8538 | 7098 | 8203 | 6648 |
| Google 2.5 s slow | Butternut Lake | 8623 | 7035 | 8241 | 6885 |
| background read unreadable (no cross-origin permission) | Hayward | | 6645 | | 5957 |
| Google's sheet refused (503), median of three, run alone | Hayward | 8436 | 6560 | | |

With Google 2.5 s slow the typefaces switch on at 6.8 s instead of 8.3 s on Hayward in Safari's engine (7.0 instead of
9.7 on Butternut Lake), and at 6.6 instead of 8.4 in Chrome's (6.4 instead of 8.3). That is the case the third form lost.

## Second page view

One browser loads a first page and then the second (`--then`), Google's real storing rules on the stored sheet.
Requests to Google on the second page: today 0; third form 2 (both under the one address); this form 1, the background
read, and 0 for the theme's own sheet and the font files. Both engines the same. That one request is 2.7 KB as sent, takes 0.2 s and nothing waits for it. Google's answer may be
kept a day (`max-age=86400`), but the bench cannot say whether a phone's own store then saves the request: its
Safari-engine browser keeps no disk store, and its Chrome one asked again on the second page (as it did for many other
files there, so the bench's second page view is harsher than a real one).

"Starts to show" on the second page, two rounds, today then this form (ms): Hayward 3534 and 3664 against 3542 and 3845 in
Safari's engine, 2762 and 2794 against 2843 and 2855 in Chrome's; Butternut Lake 4038 and 3951 against 3895 and 3970, and
2962 and 2839 against 2920 and 3000. Over the eight pairs this form reads 41 ms later on average, well inside the spread
between rounds (up to 181 ms): a second page view neither gains nor measurably loses.

Not done: the block could remember the three file addresses for a day and skip the background read on later page
views. It would save that one small request; any change to the block needs the failure drills again.

## Also checked with this form

- A full minute at rest on the town and the lake page in both engines: no change at rest, worst timer lag 3 to 8 ms,
  scrolls down and back.
- Script errors (the bench kept no record of them until 1:45 PM CT on 12/26, so only runs after that count): 84 runs with
  the record, 35 with today's files and 49 with round two. None comes from this block. What the pages throw with today's
  files and the new alike is listed in the site skill's speed-pass.md, section 7, item 21.
- Place and size of every block, heading, card, map, picture, button and opening paragraph of the finished page, old
  against new, town and lake page, 375 by 664 and 1707 by 850, both engines: the same, but for the two things below.

## Seen on the way, with today's files too

- At 1707 wide in Chrome's engine the page title sits 143.5 px or 144.3 px from the left, by when the typefaces came.
  Today a first visit gives 143.5 and a second page view 144.3. With this block a first visit gives 144.3.
- At 1707 wide in Chrome's engine the lake map (lake script build da9647f0) frames the lake one of two ways, about 7%
  apart: view box `228.4 345.1 1543.2 1351.5` or `170.7 294.6 1658.6 1452.6`. In three more rounds with the final files, each arm gave the first framing twice and the second once. The second form of this block
  was first blamed for it. It is the lake script's own.
- On the lake page in Safari's engine the page starts to show before the theme's loader has marked the typefaces as on
  in about a third of first visits, with today's files (2 of 6 runs) and with round two (3 of 9) alike; never on the
  town page, never in Chrome's engine. Not this block's doing: the lake page shows on its own time limit.
- In Safari's engine at 1707 wide one Hayward run had an empty, zero-height carousel in the area guide's own business
  list, and one did not. Not ours, nothing to see.

## Rollback

Delete the block. The page then asks for its typefaces as it did before.

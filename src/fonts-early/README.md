# fonts-early: typefaces asked for at the start, on town and lake pages

`isg-fonts-early.js` is the block's text. `isg-fonts-early.html` is the whole element with plain line ends, the form the
Scripts & Metas editor takes.

## Where it goes

First in the Scripts & Metas box named **Head**: the box that starts with `<style id="isg-steady-css">`. Never in the
box named "Head Fb Pixel" (the analytics box above it). The block must run before anything else of ours, and nothing
in it waits on anything.

## Why

The theme asks Google for Manrope and Roboto from a loader that only starts once the page's own scripts have run:
about 5.3 seconds into a first visit on a phone at 4G speed. A town or lake page waits for those typefaces before it
shows (Head block `isg-area-hold`), so that wait decided when the page showed. The block asks for the same style sheet
at once. When the answer comes, it goes into the page as a style block and the three font files start. The theme's
loader still runs later and finds the faces loaded.

Same typefaces, same weights, same look. The only change is when the files arrive.

## NEVER make it a style sheet link

The first version of this block added `<link rel="stylesheet">` for the same address. In Safari's engine any linked
style sheet whose media matches is a "pending sheet", script-inserted ones included: until it arrives the parser runs
no script, inline ones too, and nothing is drawn. So a link at the top of the head made the whole page wait for
Google. Drill, town page, Safari's engine, 4G, Google's typeface address answering 20 s late:

| | page starts to show |
|---|---|
| without the block (the page as it was) | 9.1 to 9.2 s |
| block as a style sheet link | 25.0 and 25.9 s |
| block as a background request plus a style block (this text) | 8.8 s |

A background `fetch()` can only arrive or fail. Whatever it does, the page goes on as it did before the block existed.
A preload link with an onload that turns it into a style sheet is the same trap one step later: do not use it either.

## Scope

`/wi/{place}/` pages one level deep, counties and Lake Superior left out: town and lake pages. Those are the two
kinds it was timed on. The home page does not wait for its typefaces and gained nothing in the bench. Widen the test
in the block only after timing a page of the new kind in both engines.

## When the theme's typefaces change

`FAM` in the block must read exactly as the families in the theme's `WebFontConfig` line. The block warns in the
console when they differ. With a stale `FAM` the page still loads as it did before the block; it only fetches a style
sheet nobody uses.

## Figures

In the hand-over note, project files `site-release/speed-round-two.md`: timing in both engines, the three failure
drills (Google 20 s late, refusing, answer unreadable in the background), and the pages it was tried on.

## Rollback

Delete the block.

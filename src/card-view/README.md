# Listing card tap button

Head box blocks `isg-card-view-css` and `isg-card-view`, just before `isg-type-css`.
A finger tap on a listing card (`.cbw-slider-listing`) lifts it, shades the photo and shows View Listing.
Only the button opens the listing; a tap anywhere else, on the card or off it, puts the card back. A mouse click is unchanged.
Runs on every page, from the finger that touched the screen (`pointerType`), never from `(hover: none)`:
some Android phones report that they can hover, and the bundle's own two taps run only on area guide pages.
Rollback: delete both blocks.

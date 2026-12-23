# Listing card tap button

Head box blocks `isg-card-view-css` and `isg-card-view`, just before `isg-type-css`.
On touch screens the bundle's first tap on a listing card lifts it (`is-tap`) and the second opens the listing.
These blocks shade the photo and show View Listing while the card is lifted, and make a tap outside put it back.
Rollback: delete both blocks.

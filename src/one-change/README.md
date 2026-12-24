# One change reaches every page (built 2026-12-23, NOT live)
Stored pages keep the file names they had when they were stored. loader-head.html goes in the Head box, loader-body.html replaces the
`<script src>` lines in the Body box. File list: live/files.json on main (raw.githubusercontent.com, kept 5 minutes; the site already reads
its map numbers from there). A change is then: push the js file, raise "build", put its commit and name in the list. Undo: put the old name back, raise "build".
Falls back to the names stored in the page when the list is late (0.7 s), missing, or names anything that is not js/isg-*.js at a commit of this repo.
Measured offline (bench.js, 12 real files, median of 7): files done 0.03 to 0.14 s later on a first visit, 0.03 s on a repeat; 0.4 to 0.6 s later if the list can't be reached.
Covers: files only. Blocks written inside the boxes (wi-fold, lake-fold, tour form, photos, steady...) still need each page refreshed until they are moved into files.
Left: try it with the real box contents on a page copy, show Alex, then put it in.

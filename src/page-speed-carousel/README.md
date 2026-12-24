Carousel fix for the main script. js/isg-site-ae8dc7f9.min.js (page speed thread, commit 999a217e) becomes js/isg-site-27d1e61f.min.js with one change:
leftover slides are removed with the carousel rebuilt once at the end, not after each one. It held the page for about two seconds on a slow phone while the lake map waited.
patch.py in and out paths as arguments. If the page speed source is patched again, carry this over.

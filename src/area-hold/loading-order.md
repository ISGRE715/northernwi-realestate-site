# Lake pages: words first, the map after, the ISG grid icon in its space (2026-12-24)
Not live. Parts of one save:
1. New Head blocks: src/wait/isg-wait.html (icon; `python3 src/wait/build.py 1|2|3|4` picks the motion, 4 is the one Alex described) and src/area-hold/isg-area-rest-css.html, both above isg-prefit.
2. isg-area-hold -> isg-area-hold-2026-12-24d.html, with src/lake-first/isg-lake-first.html just above it (asks for the lake's own record at once).
3. isg-prefit-js, one line: `setTimeout(show, Math.max(300, 2500 - t0));` -> the same with `window.__isgPrefit = show;` after it.
4. isg-lake-fold, one line: `window.addEventListener('load',function(){setTimeout(fit,300);});` -> the same with `document.addEventListener('isg-fit',fit);` after it.
   And in the same block `if(col.querySelector('.isg-stats')){eye.disconnect();` -> the same with `var nt=col.querySelector('.isg-stats__note');if(nt)nt.textContent=nt.textContent.split(' Median sold prices.').join('');` after it (the water script takes those words off a moment later, in view).
5. The lake map script (js/isg-depth-*.js) built from this branch.
6. src/lake-first/isg-lake-early.html in the Body box, right after the water script: writes the top of a lake page from that record before the page shows. Rebuild with src/lake-first/build.py whenever the water script's data address changes.

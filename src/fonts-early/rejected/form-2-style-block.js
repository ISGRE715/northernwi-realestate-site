/* REJECTED 2026-12-26. Kept only as a record of what was tried: do not use. Why: it puts the typefaces into the page before the theme has switched them on, and a style block added mid-load restyles the whole page in Safari's engine. See ../README.md. */
/* ISG typefaces asked for at the start, on town and lake pages (2026-12-26, speed pass). The theme asks Google for Manrope and
   Roboto from a loader that only starts once the page's own scripts have run, about five seconds into a first visit on a phone.
   A town or lake page waits for these typefaces before it shows (Head block isg-area-hold), so that wait decided when it showed.
   This block asks for the same style sheet at once, in the background. When the answer comes it goes into the page as a style
   block and the files start; the theme's loader still runs later and finds them loaded. Nothing else changes: same typefaces,
   same weights.
   NEVER turn this request into a style sheet link. Safari stops running the page's scripts while a linked style sheet is on its
   way, so a late answer from Google held the whole page: with Google 20 s late a town page showed at 25 s with a link here and
   at 9 s without this block. A background request can only arrive or fail, and when it fails the page loads as it did before.
   Timings and tests: site repo, src/fonts-early/README.md.
   Scope: /wi/{place}/ pages one level deep, counties and Lake Superior left out. Town and lake pages are the two kinds this was
   timed on; the home page does not wait for its typefaces and gained nothing. Widen the test below only after timing a page of
   the new kind.
   FAM must read exactly as the families in the theme's WebFontConfig line; when the theme's typefaces change, change FAM here.
   Goes first in the Scripts and Metas box named Head, the one that starts with the isg-steady-css style block; never in the box
   named Head Fb Pixel. No backslash in this block. Rollback: delete the block. */
(function () {
  var D = document, W = window;
  if (W.__isgFontsEarly || !D.head) { return; }
  /* town and lake pages only: /wi/{place}/, one level deep, not a county, not Lake Superior */
  var P = location.pathname.split('/');
  if (P[1] !== 'wi' || !P[2] || P[3] || /-county$/.test(P[2]) || P[2] === 'lake-superior') { return; }
  /* a browser without background requests or the typeface interface loads as it did before */
  if (!W.fetch || !D.fonts || !D.fonts.load) { return; }
  W.__isgFontsEarly = 1;
  var FAM = ['Manrope:300,400,500,600,700,800', 'Roboto:300,400,500,600,700,800,900,300i,400i,600i,700i&display=swap'];
  var CSS = 'https://fonts.googleapis.com/css?family=' + FAM.join('%7C');
  var ask = function (face) { try { D.fonts.load(face).then(null, function () {}); } catch (e) {} };
  try {
    var pc = D.createElement('link');
    pc.rel = 'preconnect'; pc.href = 'https://fonts.gstatic.com'; pc.crossOrigin = 'anonymous';
    D.head.appendChild(pc);
    W.fetch(CSS).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      if (!t || t.indexOf('@font-face') < 0 || D.getElementById('isg-fonts-early-css')) { return; }
      var s = D.createElement('style');
      s.id = 'isg-fonts-early-css';
      s.textContent = t;
      D.head.appendChild(s);
      /* one file serves every weight of a face, so three asks bring all three files */
      ask('400 1em Manrope'); ask('400 1em Roboto'); ask('italic 400 1em Roboto');
    }).then(null, function () {});
  } catch (e) {}
  /* a note for whoever changes the theme's typefaces: this block then asks for the wrong sheet */
  D.addEventListener('DOMContentLoaded', function () {
    try {
      var c = W.WebFontConfig && W.WebFontConfig.google && W.WebFontConfig.google.families;
      if (c && c.join('%7C') !== FAM.join('%7C') && W.console && console.warn) { console.warn('isg-fonts-early: the theme now asks for other typefaces; update FAM in this block'); }
    } catch (e) {}
  });
})();

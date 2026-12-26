/* REJECTED 2026-12-26. Kept only as a record of what was tried: do not use. Why: its two requests share one address, so each throws out the other's stored copy and Google is asked twice on every later page. See ../README.md. */
/* ISG typeface files fetched at the start, on town and lake pages (2026-12-26, speed pass; third form, noon). The theme asks
   Google for Manrope and Roboto from a loader that only starts once the page's own scripts have run, about five seconds into a
   first visit on a phone. A town or lake page waits for these typefaces before it shows (Head block isg-area-hold), so that wait
   decided when it showed.
   This block only FETCHES, at once and in the background: the style sheet, asked for the way the theme's loader will ask for
   it, and the three files that sheet names for ordinary Latin text. It puts no typeface into the page. The theme's loader still
   runs when it always did, finds its sheet and its files already here, and switches the typefaces on itself. So the page is
   laid out exactly as it is today on a second page view, only sooner.
   Why it must stay that way: an earlier form put the typefaces into the page itself as soon as they arrived. The lake map
   then laid its names out with other letter widths from the start and framed the lake about 7% wider on a 1707 wide screen in
   half the runs, which today's page never does. Do not add a style block, a typeface rule or a call that loads a typeface.
   NEVER turn the request into a style sheet link either (rel="stylesheet"). Safari stops running the page's scripts while a
   linked style sheet is on its way: with Google 20 s late a town page showed at 25 s with such a link and at 9 s without this
   block. A link with rel="preload" holds nothing back; it can only arrive or fail, and then the page loads as it did before.
   Timings and tests: site repo, src/fonts-early/README.md.
   Scope: /wi/{place}/ pages one level deep, counties and Lake Superior left out. Town and lake pages are the two kinds this was
   timed on; the home page does not wait for its typefaces and gained nothing. Widen the test below only after timing a page of
   the new kind.
   FAM must read exactly as the families in the theme's WebFontConfig line; when the theme's typefaces change, change FAM here,
   or the files fetched here go unused.
   Goes first in the Scripts and Metas box named Head, the one that starts with the isg-steady-css style block; never in the box
   named Head Fb Pixel. No backslash in this block. Rollback: delete the block. */
(function () {
  var D = document, W = window;
  if (W.__isgFontsEarly || !D.head) { return; }
  /* town and lake pages only: /wi/{place}/, one level deep, not a county, not Lake Superior */
  var P = location.pathname.split('/');
  if (P[1] !== 'wi' || !P[2] || P[3] || /-county$/.test(P[2]) || P[2] === 'lake-superior') { return; }
  /* a browser without background requests or early fetching of named files loads as it did before */
  var can = false;
  try { var t0 = D.createElement('link'); can = !!(W.fetch && t0.relList && t0.relList.supports && t0.relList.supports('preload')); } catch (e) {}
  if (!can) { return; }
  W.__isgFontsEarly = 1;
  var FAM = ['Manrope:300,400,500,600,700,800', 'Roboto:300,400,500,600,700,800,900,300i,400i,600i,700i&display=swap'];
  var CSS = 'https://fonts.googleapis.com/css?family=' + FAM.join('%7C');
  var put = function (rel, href, as, type, open) {
    var l = D.createElement('link');
    l.rel = rel;
    if (as) { l.as = as; }
    if (type) { l.type = type; }
    if (open) { l.crossOrigin = 'anonymous'; }
    l.href = href;
    D.head.appendChild(l);
  };
  try {
    put('preconnect', 'https://fonts.gstatic.com', '', '', true);
    /* read the sheet in the background to learn which files it names, and fetch the ones for ordinary Latin text. Typeface
       files are always asked for openly (crossorigin), so the early fetch says so too, or the browser fetches them twice. */
    W.fetch(CSS).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var rules = String(t || '').split('@font-face'), seen = {}, list = [], i, m, u;
      for (i = 1; i < rules.length; i++) {
        if (rules[i].indexOf('U+0000-00FF') < 0) { continue; }
        m = /url[(]([^)]+)[)]/.exec(rules[i]);
        u = m ? m[1].replace(/["' ]/g, '') : '';
        if (u.indexOf('https://fonts.gstatic.com/') === 0 && !seen[u]) { seen[u] = 1; list.push(u); }
      }
      /* three files today (Manrope, Roboto, Roboto italic). Many more would mean Google changed how it serves these faces:
         then fetch none and leave it all to the theme, as before. */
      if (!list.length || list.length > 6) { return; }
      for (i = 0; i < list.length; i++) { put('preload', list[i], 'font', 'font/woff2', true); }
    }).then(null, function () {});
    /* the sheet itself, asked for as a style sheet so the theme's own link finds this answer waiting and asks for nothing */
    put('preload', CSS, 'style', '', false);
  } catch (e) {}
  /* a note for whoever changes the theme's typefaces: this block then fetches the wrong sheet */
  D.addEventListener('DOMContentLoaded', function () {
    try {
      var c = W.WebFontConfig && W.WebFontConfig.google && W.WebFontConfig.google.families;
      if (c && c.join('%7C') !== FAM.join('%7C') && W.console && console.warn) { console.warn('isg-fonts-early: the theme now asks for other typefaces; update FAM in this block'); }
    } catch (e) {}
  });
})();

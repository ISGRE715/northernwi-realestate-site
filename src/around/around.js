/* ISG area guide dropdown: each /wi/ page lists only the places that belong with it.
   Lists are built by src/around/build.py; rule in isgdev-agentfire live rules (area pages). */
(function () {
  var D = /*DATA*/0;
  var here = '/' + location.pathname.split('/').filter(Boolean).join('/') + '/';
  if (here.indexOf('/wi/') !== 0) { return; }
  var at = {};
  D.p.forEach(function (p, i) { at[p[0]] = i; });

  function groupsFor(path) {
    if (at[path] !== undefined) { return D.g[at[path]]; }
    // a page newer than this list: a community takes its town's places, anything else the counties
    var up = '/wi/' + path.split('/')[2] + '/';
    if (path.split('/').length > 4 && at[up] !== undefined) {
      return [['Town', [at[up]]]].concat(D.g[at[up]]);
    }
    return D.g[at['/wi/']];
  }
  function option(value, text) {
    var o = document.createElement('option');
    o.value = value; o.textContent = text;
    return o;
  }
  function rebuild(sel) {
    if (sel.dataset.isgAround) { return; }
    sel.dataset.isgAround = '1';
    var cur = sel.options[sel.selectedIndex];
    var name = at[here] !== undefined ? D.p[at[here]][1] : (cur ? cur.textContent : 'This page');
    var f = document.createDocumentFragment(), own = option(here, name);
    own.selected = true;
    f.appendChild(own);
    groupsFor(here).forEach(function (g) {
      var og = document.createElement('optgroup');
      og.label = g[0];
      g[1].forEach(function (i) {
        if (D.p[i][0] !== here) { og.appendChild(option(D.p[i][0], D.p[i][1])); }
      });
      if (og.children.length) { f.appendChild(og); }
    });
    sel.textContent = '';
    sel.appendChild(f);
    // coming back with the Back button must not leave the place just visited showing
    window.addEventListener('pageshow', function () { sel.selectedIndex = 0; });
  }
  function run() {
    var s = document.querySelectorAll('.agb-area-nav .isg-ab-pick, .agb-area-nav .isg-ab-select');
    [].forEach.call(s, rebuild);
    return s.length;
  }
  if (!run()) {
    var mo = new MutationObserver(function () { if (run()) { mo.disconnect(); } });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 30000);
  }
})();

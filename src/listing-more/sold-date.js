/* Sold page badge date reads like the cards: "Sold 11/4/25", not "Sold 11/04/2025". Backslash-free. */
(function () {
  if (location.pathname.indexOf('/sold-listing/detail/') !== 0 || window.__isgSoldDate) { return; }
  window.__isgSoldDate = 1;
  function fix() {
    [].forEach.call(document.querySelectorAll('.isg-ld-status .lofty-status-tag, .lofty-status-tag'), function (e) {
      [].forEach.call(e.childNodes, function (n) {
        var w = n.nodeType === 3 ? n.nodeValue.split(' ') : [];
        var out = w.map(function (x) {
          var p = x.trim().split('/');
          return p.length === 3 && p[2].length === 4 && Number(p[0]) && Number(p[1]) ? Number(p[0]) + '/' + Number(p[1]) + '/' + p[2].slice(2) : x;
        }).join(' ');
        if (w.length && out !== n.nodeValue) { n.nodeValue = out; }
      });
    });
  }
  [0, 300, 800, 1500, 3000, 6000].forEach(function (t) { setTimeout(fix, t); });
})();

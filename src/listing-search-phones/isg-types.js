/* isg-types: Condo and Townhouse are one choice, "Condos & Townhomes", on /listing/ at every size.
   Alex 2026-12-26: "condos may absorb townhouses yes sure", label "1: yes".
   The address and saved searches keep the plugin's own word Condo; only the search request asks for both,
   and only the words on screen change. An old link that names Townhouse alone still finds townhouses.
   No backslashes and nothing that rewrites its own output: a name is changed only while it still reads Condo. */
(function () {
  if (location.pathname.split('/').join('') !== 'listing' || window.__isgTypes) return;
  window.__isgTypes = 1;
  var D = document, NAME = 'Condos & Townhomes';

  /* ---- the request: Condo asks for both ---- */
  function both(url) {
    if (typeof url !== 'string' || url.indexOf('lofty_idx_api') < 0 || url.indexOf('condition=') < 0) return url;
    return url.split('&').map(function (part) {
      if (part.indexOf('condition=') !== 0) return part;
      try {
        var c = JSON.parse(decodeURIComponent(part.slice(10).split('+').join('%20'))), t = c.propertyType;
        if (!Array.isArray(t) || t.indexOf('Condo') < 0 || t.indexOf('Townhouse') > -1) return part;
        c.propertyType = t.concat('Townhouse');
        return 'condition=' + encodeURIComponent(JSON.stringify(c));
      } catch (e) { return part; }
    }).join('&');
  }
  var X = XMLHttpRequest.prototype, open = X.open, get = window.fetch;
  X.open = function () { var a = [].slice.call(arguments); a[1] = both(a[1]); return open.apply(this, a); };
  if (get) window.fetch = function (u) { var a = [].slice.call(arguments); a[0] = both(u); return get.apply(this, a); };

  /* ---- the words: the Filters panel's list, the computer's Property Type menu, and both when closed ---- */
  function rename() {
    [].forEach.call(D.querySelectorAll('.lofty-result-item,.lofty-result-item *,.lofty-condition-label-input .trigger,.lofty-condition-label-input .trigger *,.lofty-multi-select-box .lofty-show-name'), function (e) {
      [].forEach.call(e.childNodes, function (n) {
        if (n.nodeType !== 3) return; var s = n.data.trim();
        if (s === 'Condo') n.data = NAME;
      });
      if (!e.classList.contains('lofty-result-item')) return;
      var town = e.textContent.trim() === 'Townhouse';
      if (town !== !!e.__town) { e.__town = town; e.style.display = town ? 'none' : ''; }
    });
  }
  var due = 0;
  function soon() { if (due) return; due = setTimeout(function () { due = 0; rename(); }, 60); }
  function start() { rename(); new MutationObserver(soon).observe(D.body, { childList: true, subtree: true, characterData: true }); }
  if (D.body) start(); else D.addEventListener('DOMContentLoaded', start);
})();

  /* THE NUMBERED CIRCLES on Lofty's search maps say only how many homes, so their color comes from what the search asks for: all sold gray, all contingent
     or pending blue, anything else amber. Sold is a page address on idx (/sold-listing and every place under it, a single sold home aside) and status=sold on northernwi.realestate.
     Shared by both sites; build.py puts it in each. Reads the address again only when it has changed. */
  var asked = null;
  function circles() {
    var at = location.pathname + location.search; if (at === asked) return; asked = at;
    var q = new URLSearchParams(location.search), c = {}, is = '', root = document.documentElement;
    try { c = JSON.parse(q.get('condition') || '{}') || {}; } catch (e) { c = {}; }
    var picked = [].concat(c.listingStatus || c.listingstatus || []).join(',').split(',').filter(Boolean);
    if (/^\/sold-listing(?!\/detail)(\/|$)/.test(location.pathname) || q.get('status') === 'sold') is = 'sold';
    else if (picked.length && picked.every(function (s) { return /pending|contingent|contract|bump/i.test(s); })) is = 'held';
    if (is) root.setAttribute('data-isg-many', is); else root.removeAttribute('data-isg-many');
  }

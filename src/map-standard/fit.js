/* A card's beds, baths, square feet and acres stay on one line (Alex 2026-12-26: "resize specs on cards as not to wrap like this"). Shared by both sites; build.py puts it in each.
   Too long for the card: the gaps close first, then the text shrinks a little, and only then the words shorten to bd, ba, sqft, ac, as in the map lists.
   The line is measured as drawn, so a visitor's larger text setting is counted too. */
function isgFacts(e) {
  var short = { bed: 'bd', beds: 'bd', bath: 'ba', baths: 'ba', 'sq ft': 'sqft', acre: 'ac', acres: 'ac' }, k = 1;
  function over() { return e.clientWidth ? e.scrollWidth / e.clientWidth : 0; }
  function shrink(floor) {
    for (var i = 0; i < 4 && over() > 1 && k > floor; i++) { k = Math.max(floor, k / over() * .995); e.style.setProperty('--isg-fit', k.toFixed(3)); }
  }
  e.classList.remove('is-tight'); e.style.removeProperty('--isg-fit');
  if (over() <= 1) return;
  e.classList.add('is-tight'); shrink(.86);
  if (over() <= 1) return;
  [].forEach.call(e.children, function (f) { var t = f.lastChild, s = t && t.nodeType === 3 && short[t.nodeValue.trim()]; if (s) t.nodeValue = s; });
  k = 1; e.style.removeProperty('--isg-fit'); shrink(.5);
}
/* each line tells when it is first drawn: its own empty animation starts */
document.addEventListener('animationstart', function (ev) { if (ev.animationName === 'isg-facts') isgFacts(ev.target); });

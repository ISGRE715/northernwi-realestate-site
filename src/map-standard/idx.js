/* Map bubbles and the card they open on idx.inter-state.realestate. The look is in map-standard.css;
   this marks what the stylesheet can't see: homes under contract drawn as dots, sold maps, and the card's facts and button. */
(function () {
  if (window.isgMapStandard) return;
  window.isgMapStandard = 1;
  var HELD = /pending|contingent|under\s*contract|bump/i, SOLD = /sold|closed/i;
  function homes(m) {
    try { return m.__vueParentComponent.props.data.items || []; } catch (e) { return []; }
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function facts(h) {
    var out = [], acres = parseFloat(h.chimeLotAcreage), sqft = parseFloat(h.sqft);
    if (h.bedrooms > 0) out.push([h.bedrooms, h.bedrooms == 1 ? "bed" : "beds"]);
    if (h.bathrooms > 0) out.push([h.bathrooms, h.bathrooms == 1 ? "bath" : "baths"]);
    if (sqft > 0) out.push([Math.round(sqft).toLocaleString("en-US"), "sq ft"]);
    if (acres > 0) out.push([acres >= 100 ? Math.round(acres) : +acres.toFixed(2), acres == 1 ? "acre" : "acres"]);
    return out;
  }
  __FIT__

  function card(pop, h) {
    var link = pop.querySelector("a.house-preview") || pop.querySelector("a[href]");
    if (!link || !h.streetAddress) return;
    var key = h.id + "|" + h.price + "|" + link.getAttribute("href"), old = pop.querySelector(":scope > .isg-mc");
    if (old && old.dataset.key === key) return;
    if (old) old.remove();
    var paid = pop.querySelector(".house-sold-price, .house-price"), drop = paid && paid.querySelector(".isg-drop");
    var cost = paid && (paid.textContent.match(/\$[\d,.]+[KM]?/) || [])[0]; if (!cost) return;
    var box = el("div", "isg-mc"), body = el("span", "isg-mc__body"), row = el("span", "isg-mc__facts"), price = el("span", "isg-mc__price", cost);
    if (drop && drop.textContent.trim()) price.appendChild(el("small", "", drop.textContent.trim()));
    box.dataset.key = key;
    body.appendChild(price);
    body.appendChild(el("span", "isg-mc__street", h.streetAddress));
    body.appendChild(el("span", "isg-mc__town", [h.city, [h.state, h.zipCode].filter(Boolean).join(" ")].filter(Boolean).join(", ")));
    facts(h).forEach(function (f) {
      var c = el("span", "isg-mc__fact", f[1]);
      c.insertBefore(el("b", "", String(f[0])), c.firstChild);
      row.appendChild(c);
    });
    if (row.firstChild) body.appendChild(row);
    box.appendChild(body);
    var go = el("a", "isg-mc__go", "View Listing");
    go.href = link.href;
    if (link.target) go.target = link.target;
    go.addEventListener("click", function (e) { e.stopPropagation(); });
    box.appendChild(go);
    pop.appendChild(box);
    if (row.firstChild) isgFacts(row);
    pop.setAttribute("data-isg-full", ""); // not a class: Lofty rewrites those
  }
  // Lofty always opens the card above its bubble, where the edge of the map can cut it off: above, below or beside, wherever all of it fits.
  function place(pop) {
    var map = pop.closest(".map-box");
    if (!map || !pop.offsetWidth) return;
    pop.style.cssText = "";
    var box = map.getBoundingClientRect(), pin = pop.parentNode.getBoundingClientRect(), r = pop.getBoundingClientRect(), h = pop.offsetHeight, w = pop.offsetWidth;
    var top = Math.max(box.top, 0) + 8, bottom = Math.min(box.bottom, innerHeight) - 8, left = box.left + 8, right = box.right - 8;
    var above = pin.top - 10 - h >= top, below = pin.bottom + 10 + h <= bottom, after = pin.right + 10 + w <= right, before = pin.left - 10 - w >= left;
    var x = Math.max(left, Math.min(right - w, pin.left + pin.width / 2 - w / 2)), y = pin.top - 10 - h;
    if (!above && below) y = pin.bottom + 10;
    else if (!above && (after || before)) { x = after ? pin.right + 10 : pin.left - 10 - w; y = Math.max(top, Math.min(bottom - h, pin.top + pin.height / 2 - h / 2)); }
    else if (!above && bottom - pin.bottom > pin.top - top) y = pin.bottom + 10;
    pop.style.setProperty("top", Math.round(y - pin.top) + "px", "important");
    pop.style.setProperty("bottom", "auto", "important");
    if (Math.abs(x - r.left) > 1) pop.style.setProperty("margin-left", Math.round(x - r.left) + "px", "important");
  }
  // What's Nearby on listing pages: homes carry a price, shops and towns a name.
  function nearby(gl) {
    if (!gl || !gl.Map || gl.__isgStd) return;
    gl.__isgStd = 1;
    var layer = gl.Map.prototype.addLayer;
    gl.Map.prototype.addLayer = function (l) {
      if (l && l.id === "isg-near-pts") {
        var amber = getComputedStyle(document.documentElement).getPropertyValue("--isg-bub").trim();
        l.paint["circle-color"] = ["case", ["==", ["slice", ["get", "name"], 0, 1], "$"], amber, l.paint["circle-color"]];
      }
      return layer.apply(this, arguments);
    };
  }
  function look() {
    queued = 0;
    nearby(window.__isgGL);
    var root = document.documentElement, sold = /^\/sold-listing\/?$/.test(location.pathname);
    if (sold !== (root.getAttribute("data-isg-map") === "sold")) {
      if (sold) root.setAttribute("data-isg-map", "sold"); else root.removeAttribute("data-isg-map");
    }
    // the map's own buttons step aside for an open card on phones
    document.querySelectorAll(".site-map").forEach(function (s) { s.toggleAttribute("data-isg-open", !!s.querySelector(".marker-house.active .marker-pop")); });
    document.querySelectorAll(".marker-house").forEach(function (m) {
      var list = homes(m), shape = m.querySelector(".marker-shape, .marker-shape-circle"), pop = m.querySelector(".marker-pop");
      if (!list.length) return;
      var held = list.every(function (h) { return HELD.test(h.listingStatus || "") && !SOLD.test(h.listingStatus || ""); });
      if (shape && shape.classList.contains("is-held") !== held) shape.classList.toggle("is-held", held);
      if (pop && pop.classList.contains("single") && list.length === 1) card(pop, list[0]);
      else if (pop && pop.hasAttribute("data-isg-full")) { pop.removeAttribute("data-isg-full"); var was = pop.querySelector(":scope > .isg-mc"); if (was) was.remove(); }
      if (pop) place(pop);
    });
  }
  var queued = 0;
  function soon() { if (!queued) queued = setTimeout(look, 60); }
  // a card is laid out and placed before it is first painted, so it never jumps; everything else can wait a moment
  function changed(list) {
    var pop = list.some(function (m) { return (m.addedNodes.length && m.target.closest(".marker-pop")) || [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && (n.matches(".marker-pop") || n.querySelector(".marker-pop")); }); });
    if (pop) { clearTimeout(queued); look(); } else soon();
  }
  new MutationObserver(changed).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  soon();
})();

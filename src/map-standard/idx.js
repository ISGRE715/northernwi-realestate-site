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
    pop.classList.add("isg-full");
  }
  // Lofty always opens the card above its bubble, where the edge of the map can cut it off.
  function place(pop) {
    var map = pop.closest(".map-box");
    if (!map || !pop.offsetWidth) return;
    pop.style.cssText = "";
    var m = map.getBoundingClientRect(), r = pop.getBoundingClientRect(), pin = pop.parentNode.getBoundingClientRect();
    if (r.top < m.top + 6 && m.bottom - pin.bottom > pin.top - m.top) {
      pop.style.setProperty("top", pin.height + 10 + "px", "important");
      pop.style.setProperty("bottom", "auto", "important");
    }
    var over = r.left < m.left + 6 ? m.left + 6 - r.left : r.right > m.right - 6 ? m.right - 6 - r.right : 0;
    if (over) pop.style.setProperty("margin-left", Math.round(over) + "px", "important");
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
      if (pop) place(pop);
    });
  }
  var queued = 0;
  function soon() { if (!queued) queued = setTimeout(look, 60); }
  new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  soon();
})();

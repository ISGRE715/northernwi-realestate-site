/* Listing photos at the size the screen needs, fetched as they come near the screen.
   Runs first in the page head, so it sees every photo the parser or a script adds.
   The full-size view keeps the original file. */
(function () {
  "use strict";
  /* On for every visitor (Alex 2026-12-23). An address with isg_fast=0 shows the old loading, to compare. */
  window.ISG_FAST = !/[?&]isg_fast=0/.test(location.search);
  if (!window.ISG_FAST || window.__isgPhotos || !window.MutationObserver) { return; }
  window.__isgPhotos = 1;

  var HOST = "img.chime.me/";
  var FULL = ".swiper-previewImg-container"; /* the listing page's full-size view */
  var dpr = Math.min(window.devicePixelRatio || 1, 2);

  /* The photo server makes any width from the name: original_x.jpg, w800_original_x.jpg. */
  function width(cssPx) {
    var need = cssPx * dpr;
    return need <= 800 ? 800 : need <= 1024 ? 1024 : need <= 1200 ? 1200 : need <= 1600 ? 1600 : 0;
  }
  function sized(url, w) {
    if (!w || typeof url !== "string" || url.indexOf(HOST) < 0) { return url; }
    var i = url.lastIndexOf("/original_");
    return i < 0 ? url : url.slice(0, i + 1) + "w" + w + "_" + url.slice(i + 1);
  }
  window.ISG_PHOTO = sized;

  /* This runs before the page's viewport tag, when a phone still reports about 980 wide, so the screen's own width caps it. */
  var vw = Math.min(window.innerWidth || 412, (window.screen && screen.width) || 412);
  /* One photo fills a phone. On wider screens the largest listing photo is about two thirds of the page. */
  var IMG = width(vw < 992 ? vw : Math.min(vw * 0.62, 1000));
  var CARD = width(vw < 576 ? vw : 400);
  var DETAIL = /^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname);

  /* Phones: the photo strip is as tall as its widest photo, so every photo's shape is read from a 1 KB copy
     before the photo itself is needed. isg-ld-mobile reads __isgAsp and waits while __isgAspWait is above 0.
     The photo server can take seconds to make a size it has never made, so the page waits 0.9 s at most. */
  window.__isgAspWait = 0;
  var gaveUp = false, waiting = 0;
  function shape(el, src) {
    var probe = new Image();
    if (!waiting) { waiting = setTimeout(function () { gaveUp = true; window.__isgAspWait = 0; }, 900); }
    if (!gaveUp) { window.__isgAspWait++; }
    probe.onload = probe.onerror = function () {
      if (!gaveUp) { window.__isgAspWait--; }
      if (probe.naturalHeight > 0) { el.__isgAsp = probe.naturalWidth / probe.naturalHeight; }
    };
    probe.fetchPriority = "high";
    probe.src = sized(src, 60);
  }

  /* Sets a photo's address without passing through the search page step below. */
  var setAttr = Element.prototype.setAttribute;
  function put(el, url) { setAttr.call(el, "src", url); }
  function orFull(el, small, src) {
    if (el.__isgBack === small) { return; }
    el.__isgBack = small;
    el.addEventListener("error", function back() {
      el.removeEventListener("error", back);
      if (el.getAttribute("src") === small) { setAttr.call(el, "data-isg-full", "1"); put(el, src); }
    });
  }
  /* The search page gives a photo its address before adding it to the page, and the browser starts on it at once.
     So there the size is set at that moment. Listing pages come with their photos already in the page. */
  if (!DETAIL) {
    var early = function (el, url) {
      if (typeof url !== "string" || url.indexOf(HOST) < 0 || url.indexOf("/original_") < 0 || el.hasAttribute("data-isg-full") || el.closest(FULL)) { return url; }
      var small = sized(url, CARD);
      if (small !== url) { el.__isgOrig = url; orFull(el, small, url); }
      return small;
    };
    var own = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, "src");
    Object.defineProperty(HTMLImageElement.prototype, "src", {
      configurable: true, enumerable: own.enumerable, get: own.get,
      set: function (v) { own.set.call(this, early(this, v)); }
    });
    HTMLImageElement.prototype.setAttribute = function (name, v) {
      setAttr.call(this, name, String(name).toLowerCase() === "src" ? early(this, v) : v);
    };
  }

  function img(el) {
    var now = el.getAttribute("src"), src = now;
    if (src && el.__isgOrig && src === sized(el.__isgOrig, CARD)) { src = el.__isgOrig; }
    if (!src || src.indexOf(HOST) < 0) { return; }
    if (el.closest(FULL)) {
      var whole = src.replace(/[/]w[0-9]+_original_/, "/original_");
      if (!el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
      if (whole !== now) { put(el, whole); }
      return;
    }
    if (src.indexOf("/original_") < 0) { return; }
    var box = el.closest("swiper-container,.swiper-container");
    if (box) {
      var slide = el.closest("swiper-slide,.swiper-slide") || el;
      if (slide.previousElementSibling && !el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
      else if (!slide.previousElementSibling) { el.setAttribute("fetchpriority", "high"); }
    } else if (!el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
    if (box && vw < 992) { shape(el, src); }
    var small = sized(src, DETAIL || box ? IMG : CARD);
    if (small === src) { return; }
    orFull(el, small, src);
    if (now !== small) { put(el, small); }
  }

  function show(el) { near.unobserve(el); el.setAttribute("data-isg-seen", ""); el.classList.remove("isg-lz"); }
  var near = window.IntersectionObserver ? new IntersectionObserver(function (rows) {
    rows.forEach(function (r) {
      if (!r.isIntersecting) { return; }
      show(r.target);
      /* The next two cards in the same row come along, so a swipe never lands on an empty photo. */
      var card = r.target.closest(".slick-slide,.isg-fstype__grid > *");
      for (var i = 0; card && i < 2; i++) {
        card = card.nextElementSibling;
        if (card) { [].forEach.call(card.querySelectorAll(".isg-lz"), show); }
      }
    });
  }, { rootMargin: "900px 500px" }) : null;

  /* Area pages are built while hidden and are short at first, so everything on them looks near the screen.
     Distances count only once the page has shown and its for-sale section is built, or the visitor scrolls. */
  var laid = !/^[/]wi[/]/.test(location.pathname), queue = [], began = Date.now(), timer = 0;
  function ready() {
    if (laid) { return; }
    laid = true;
    clearInterval(timer);
    window.removeEventListener("scroll", ready);
    queue.splice(0).forEach(function (f) { f(); });
  }
  function whenLaid(f) { if (laid) { f(); } else { queue.push(f); } }
  window.ISG_LAID = whenLaid;
  if (!laid) {
    window.addEventListener("scroll", ready, { passive: true });
    timer = setInterval(function () {
      var sale = document.getElementById("isg-sec-forsale");
      var shown = document.documentElement.classList.contains("isg-ready") && document.readyState !== "loading";
      if ((shown && !(sale && sale.dataset.isgTyped === "pending") && Date.now() - began > 1500) || Date.now() - began > 12000) {
        setTimeout(ready, 300);
      }
    }, 150);
  }

  function cover(el) {
    var bg = el.style && el.style.backgroundImage;
    if (!bg || bg.indexOf(HOST) < 0) { return; }
    var url = bg.replace(/^url[(]["']?/, "").replace(/["']?[)]$/, ""), small = sized(url, CARD);
    if (small !== url) { el.style.backgroundImage = 'url("' + small + '")'; }
    if (!near) { el.setAttribute("data-isg-seen", ""); }
    else if (!el.__isgLz) { el.__isgLz = 1; el.classList.add("isg-lz"); whenLaid(function () { if (el.classList.contains("isg-lz")) { near.observe(el); } }); }
  }
  function scan(n) {
    if (n.nodeType !== 1) { return; }
    if (n.tagName === "IMG") { img(n); return; }
    if (n.style && n.style.backgroundImage) { cover(n); }
    if (!n.firstElementChild) { return; }
    [].forEach.call(n.getElementsByTagName("img"), img);
    [].forEach.call(n.querySelectorAll('[style*="' + HOST + '"]'), cover);
  }

  var css = document.createElement("style");
  /* Listing cards start without their photo in the style sheet itself. Our card builder measures cards the moment
     it adds them, and that alone made the browser fetch every photo before the class below was on. */
  css.textContent = ['.cbw-slider-listing__cover[style*="', '.isg-cover-strip > span[style*="'].map(function (q) {
    return q + HOST + '"]:not([data-isg-seen])';
  }).join(",") + ",.isg-lz{background-image:none !important}";
  (document.head || document.documentElement).appendChild(css);

  window.addEventListener("beforeprint", function () {
    [].forEach.call(document.querySelectorAll(".isg-lz"), function (e) { e.setAttribute("data-isg-seen", ""); e.classList.remove("isg-lz"); });
  });

  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === "attributes") {
        /* Our card builder also swaps photos on cards that are already in the page. */
        if (m.attributeName === "style") { cover(m.target); }
        else if (!m.target.hasAttribute("data-isg-full")) { img(m.target); }
      } else {
        for (var k = 0; k < m.addedNodes.length; k++) { scan(m.addedNodes[k]); }
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "style"] });
})();

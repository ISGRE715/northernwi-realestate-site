/* Listing photos at the size the screen needs, fetched as they come near the screen.
   Runs first in the page head, so it sees every photo the parser or a script adds.
   The full-size view keeps the original file. */
(function () {
  "use strict";
  /* Test switch: on only at an address with isg_fast=1 until Alex has seen the before and after. */
  window.ISG_FAST = /[?&]isg_fast=1/.test(location.search);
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
     before the photo itself is needed. isg-ld-mobile reads __isgAsp and waits while __isgAspWait is above 0. */
  window.__isgAspWait = 0;
  function shape(el, src) {
    var probe = new Image();
    window.__isgAspWait++;
    probe.onload = probe.onerror = function () {
      window.__isgAspWait--;
      if (probe.naturalHeight > 0) { el.__isgAsp = probe.naturalWidth / probe.naturalHeight; }
    };
    probe.fetchPriority = "high";
    probe.src = sized(src, 60);
  }

  function img(el) {
    var src = el.getAttribute("src");
    if (!src || src.indexOf(HOST) < 0) { return; }
    if (el.closest(FULL)) {
      var whole = src.replace(/[/]w[0-9]+_original_/, "/original_");
      if (!el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
      if (whole !== src) { el.setAttribute("src", whole); }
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
    el.addEventListener("error", function back() {
      el.removeEventListener("error", back);
      if (el.getAttribute("src") === small) { el.setAttribute("data-isg-full", "1"); el.setAttribute("src", src); }
    });
    el.setAttribute("src", small);
  }

  var near = window.IntersectionObserver ? new IntersectionObserver(function (rows) {
    rows.forEach(function (r) {
      if (r.isIntersecting) { near.unobserve(r.target); r.target.classList.remove("isg-lz"); }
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
    var bg = el.style.backgroundImage;
    if (!bg || bg.indexOf(HOST) < 0) { return; }
    var url = bg.replace(/^url[(]["']?/, "").replace(/["']?[)]$/, ""), small = sized(url, CARD);
    if (small !== url) { el.style.backgroundImage = 'url("' + small + '")'; }
    if (near && !el.__isgLz) { el.__isgLz = 1; el.classList.add("isg-lz"); whenLaid(function () { near.observe(el); }); }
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
  css.textContent = ".isg-lz{background-image:none !important}";
  (document.head || document.documentElement).appendChild(css);

  window.addEventListener("beforeprint", function () {
    [].forEach.call(document.querySelectorAll(".isg-lz"), function (e) { e.classList.remove("isg-lz"); });
  });

  new MutationObserver(function (list) {
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.type === "attributes") {
        if (!m.target.hasAttribute("data-isg-full")) { img(m.target); }
      } else {
        for (var k = 0; k < m.addedNodes.length; k++) { scan(m.addedNodes[k]); }
      }
    }
  }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
})();

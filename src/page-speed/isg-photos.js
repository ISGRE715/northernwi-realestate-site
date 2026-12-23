/* Listing photos at the size the screen needs, fetched as they come near the screen.
   Runs first in the page head, so it sees every photo the parser or a script adds.
   The full-size view keeps the original file. */
(function () {
  "use strict";
  if (window.__isgPhotos || !window.MutationObserver) { return; }
  window.__isgPhotos = 1;

  var HOST = "img.chime.me/";
  var FULL = "[class*=lightbox],[class*=fullscreen],[class*=full-screen],[class*=preview-pic],[role=dialog]";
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

  var vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0) || 412;
  /* One photo fills a phone. On wider screens the largest listing photo is about two thirds of the page. */
  var IMG = width(vw < 992 ? vw : Math.min(vw * 0.62, 1000));
  var CARD = width(vw < 576 ? vw : 400);

  function img(el) {
    var src = el.getAttribute("src");
    if (!src || src.indexOf(HOST) < 0 || src.indexOf("/original_") < 0) { return; }
    if (el.closest(FULL)) { return; }
    var box = el.closest("swiper-container,.swiper-container");
    if (box) {
      var slide = el.closest("swiper-slide,.swiper-slide") || el;
      if (slide.previousElementSibling && !el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
      else if (!slide.previousElementSibling) { el.setAttribute("fetchpriority", "high"); }
    } else if (!el.hasAttribute("loading")) { el.setAttribute("loading", "lazy"); }
    var small = sized(src, IMG);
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

  function cover(el) {
    var bg = el.style.backgroundImage;
    if (!bg || bg.indexOf(HOST) < 0) { return; }
    var url = bg.replace(/^url[(]["']?/, "").replace(/["']?[)]$/, ""), small = sized(url, CARD);
    if (small !== url) { el.style.backgroundImage = 'url("' + small + '")'; }
    if (near && !el.__isgLz) { el.__isgLz = 1; el.classList.add("isg-lz"); near.observe(el); }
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

// Runs before the page's own code: when things show, and every stretch in which the page could not answer a tap.
module.exports = function () {
  if (window.top !== window) return;
  var P = window.__p = { gaps: [], shown: {}, err: [] }, last = performance.now();
  setInterval(function () { var n = performance.now(); if (n - last > 120) P.gaps.push([Math.round(last), Math.round(n - last)]); last = n; }, 20);
  addEventListener('error', function (e) { if (e.message) P.err.push(e.message + ' ' + (e.filename || '').slice(-60) + ':' + e.lineno); });
  function seen(e) {
    if (!e) return false; var r = e.getBoundingClientRect(); if (r.width < 5 || r.height < 5) return false;
    for (var x = e; x && x.nodeType === 1; x = x.parentElement) { var c = getComputedStyle(x); if (+c.opacity < .9 || c.visibility === 'hidden' || c.display === 'none') return false; }
    return true;
  }
  var want = { heading: 'h1', words: '.cbl__text p', map: '.isg-wi__svg,.isg-wmap__svg,.isg-cm svg,.isg-cmap__stage svg,.isg-heromap svg,.isg-heromap canvas', card: '.cbw-slider-listing,.af-listing-slider img,.listing-card' };
  var t = setInterval(function () {
    for (var k in want) if (!P.shown[k] && [].slice.call(document.querySelectorAll(want[k]), 0, 6).some(seen)) P.shown[k] = Math.round(performance.now());
    if (performance.now() > 40000) clearInterval(t);
  }, 50);
};
module.exports.read = function () {
  var n = performance.getEntriesByType('navigation')[0] || {}, r = performance.getEntriesByType('resource'), h = {};
  r.forEach(function (e) { var k; try { k = new URL(e.name).hostname; } catch (x) { return; } var o = h[k] = h[k] || { n: 0, kb: 0, last: 0 }; o.n++; o.kb += (e.transferSize || e.encodedBodySize || 0) / 1024; o.last = Math.max(o.last, Math.round(e.responseEnd)); });
  for (var k in h) h[k].kb = Math.round(h[k].kb);
  var cv = [].map.call(document.querySelectorAll('canvas'), function (c) { return c.width * c.height * 4 / 1048576; }).reduce(function (a, b) { return a + b; }, 0);
  var im = [].map.call(document.images, function (i) { return i.naturalWidth * i.naturalHeight * 4 / 1048576; }).reduce(function (a, b) { return a + b; }, 0);
  return { url: location.href, title: document.title, ua: navigator.userAgent.slice(0, 160), w: innerWidth, h: innerHeight, ttfb: Math.round(n.responseStart), html: Math.round(n.responseEnd), dcl: Math.round(n.domContentLoadedEventEnd), load: Math.round(n.loadEventEnd), paint: performance.getEntriesByType('paint').map(function (p) { return [p.name, Math.round(p.startTime)]; }), els: document.getElementsByTagName('*').length, height: document.documentElement.scrollHeight, canvasMB: Math.round(cv), imagesMB: Math.round(im), hosts: h, slowest: r.map(function (e) { return [Math.round(e.startTime), Math.round(e.duration), Math.round((e.encodedBodySize || 0) / 1024), e.name.slice(0, 150)]; }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 14), probe: window.__p };
};
module.exports.human = function () { return /verify you are human|are you human|just a moment|attention required|checking your browser/i.test(document.title + ' ' + (document.body ? document.body.innerText.slice(0, 1500) : '')); };

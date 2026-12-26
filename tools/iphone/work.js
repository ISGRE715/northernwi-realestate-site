// Runs before the page's own code and counts what the page does over and over: timers, animation frames and watchers, by the line that set them.
module.exports = function () {
  if (window.top !== window) return;
  var W = window.__w = { on: false, by: {} }, now = performance.now.bind(performance);
  function where(depth) { var s = (new Error().stack || '').split('\n').filter(function (l) { return !/__who|wrapped/.test(l); }).slice(depth, depth + 3).map(function (l) { return l.trim().replace(/https?:\/\/[^ )]*\//g, '').slice(-90); }).join(' < '); return s; }
  function run(kind, at, fn, self, args) { if (!W.on) return fn.apply(self, args); var t = now(); try { return fn.apply(self, args); } finally { var k = kind + ' | ' + at, o = W.by[k] = W.by[k] || { n: 0, ms: 0 }; o.n++; o.ms += now() - t; } }
  ['requestAnimationFrame', 'setTimeout', 'setInterval'].forEach(function (k) {
    var real = window[k];
    window[k] = function wrapped(fn) { if (typeof fn !== 'function') return real.apply(window, arguments); var a = [].slice.call(arguments), at = where(2); a[0] = function wrapped() { return run(k, at, fn, this, arguments); }; return real.apply(window, a); };
  });
  ['MutationObserver', 'ResizeObserver', 'IntersectionObserver'].forEach(function (k) {
    var R = window[k]; if (!R) return;
    var N = function wrapped(fn, o) { var at = where(2); return new R(function wrapped() { return run(k, at, fn, this, arguments); }, o); }; N.prototype = R.prototype; window[k] = N;
  });
  var add = EventTarget.prototype.addEventListener, map = new WeakMap();
  var rem = EventTarget.prototype.removeEventListener;
  EventTarget.prototype.addEventListener = function wrapped(t, fn, o) {
    if (typeof fn !== 'function' || !/scroll|resize|touch|pointer|wheel|transition|animation/.test(t)) return add.call(this, t, fn, o);
    var w = map.get(fn); if (!w) { var at = where(2); w = function wrapped() { return run('on ' + t, at, fn, this, arguments); }; map.set(fn, w); } return add.call(this, t, w, o);
  };
  EventTarget.prototype.removeEventListener = function (t, fn, o) { rem.call(this, t, fn, o); if (typeof fn === 'function' && map.get(fn)) rem.call(this, t, map.get(fn), o); };
};
// Frames and page work while something happens. Returned times are milliseconds.
module.exports.watch = async function (ms) {
  var W = window.__w, g = [], l = performance.now(), end = l + ms; W.by = {}; W.on = true;
  await new Promise(function (r) { var raf = window.__raf || (window.__raf = Object.getPrototypeOf(window).requestAnimationFrame || window.requestAnimationFrame); (function f() { var n = performance.now(); g.push(n - l); l = n; if (n < end) raf.call(window, f); else r(); })(); });
  W.on = false; var tot = 0, top = Object.keys(W.by).map(function (k) { tot += W.by[k].ms; return [Math.round(W.by[k].ms), W.by[k].n, k]; }).sort(function (a, b) { return b[0] - a[0] || b[1] - a[1]; }).slice(0, 12);
  var s = g.slice(1).sort(function (a, b) { return b - a; });
  var an = document.getAnimations ? document.getAnimations().filter(function (a) { return a.playState === 'running'; }).slice(0, 12).map(function (a) { var e = a.effect && a.effect.target; return (a.animationName || a.transitionProperty || '') + ' on ' + (e ? e.tagName + '.' + (e.getAttribute('class') || '').slice(0, 50) : '?') + ' x' + (a.effect && a.effect.getTiming().iterations); }) : [];
  return { fps: Math.round(g.length / ms * 1000), worst: s.slice(0, 6).map(Math.round), late: s.filter(function (x) { return x > 34; }).length, work: Math.round(tot), top: top, running: an };
};

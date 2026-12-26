/* The page's own drawing under a lake map, put right before anything is placed on it (Alex 2026-12-24, on Minong Flowage's doubled county line and blocky river).
   A border was drawn four times (once per county, and again from each county's ZIP code edges), and streams and lakes from rough outlines.
   Changes both the picture and the record's map, so names keep clear of what is really drawn. Lake files give the true shapes: `shore`, and `run` for streams. */
function isgCleanBase(svg, map, lakes) {
  if (svg.__isgClean || !map.pj) return;
  svg.__isgClean = 1;
  var pj = map.pj, near = 130 * pj[2];
  function line(d) {
    return d.split('M').slice(1).map(function (t) {
      var n = t.replace(/[lzL]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), rel = t.indexOf('L') < 0, x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x = rel ? x + n[i] : n[i]; y = rel ? y + n[i + 1] : n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  /* absolute start, then relative steps, as the page writes its own paths; steps are taken from the rounded point so nothing drifts */
  function path(at, flat, shut) {
    var x = 0, y = 0, o = '';
    for (var i = 0; i + 1 < flat.length; i += 2) {
      var a = Math.round((at[0] + flat[i] - pj[0]) * pj[2] * 10), b = Math.round((pj[1] - at[1] + flat[i + 1]) * pj[2] * 10);
      o += (i ? (i === 2 ? 'l' : ' ') : 'M') + (a - x) / 10 + ' ' + (b - y) / 10; x = a; y = b;
    }
    return o + (shut ? 'z' : '');
  }
  function apart(p, lines, far) {
    return lines.every(function (l) {
      for (var i = 1; i < l.length; i++) {
        var a = l[i - 1], b = l[i], dx = b[0] - a[0], dy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1)));
        if (Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]) < far) return false;
      }
      return true;
    });
  }
  /* what is left of a line once the stretches lying on others are gone */
  function rest(l, others, far) {
    var out = [], run = null;
    for (var i = 1; i < l.length; i++) {
      var a = l[i - 1], b = l[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 20));
      for (var k = 0; k < n; k++) {
        var p = [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n], q = [a[0] + (b[0] - a[0]) * (k + 1) / n, a[1] + (b[1] - a[1]) * (k + 1) / n];
        if (!apart([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], others, far)) { run = null; continue; }
        if (run) run.push(q); else out.push(run = [p, q]);
      }
    }
    return out;
  }
  function plot(ls) { return ls.map(function (l) { return 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); }).join(''); }
  /* one line per border */
  var drawn = [];
  [].forEach.call(svg.querySelectorAll('path[stroke-dasharray="4 22"]'), function (e) {
    var mine = line(e.getAttribute('d')), left = drawn.length ? [].concat.apply([], mine.map(function (l) { return rest(l, drawn, near); })) : mine;
    if (left.length) { if (drawn.length) e.setAttribute('d', plot(left)); } else e.parentNode.removeChild(e);
    drawn = drawn.concat(left);
  });
  /* the page adds the ZIP edges by itself, sometimes after this */
  function zips() {
    [].forEach.call(svg.querySelectorAll('.isg-wzl'), function (e) {
      if (e.__isgClean || !drawn.length) return;
      e.__isgClean = 1;
      var left = [].concat.apply([], line(e.getAttribute('d')).map(function (l) { return rest(l, drawn, near); }));
      if (left.length) e.setAttribute('d', plot(left)); else e.parentNode.removeChild(e);
    });
  }
  zips();
  new MutationObserver(zips).observe(svg, { childList: true });
  /* streams */
  var runs = lakes.filter(function (d) { return d.run; })[0];
  if (runs) {
    var old = [].filter.call(svg.querySelectorAll('path[stroke-opacity=".5"]'), function (e) { return map.st.some(function (s) { return s[1] === e.getAttribute('d'); }); }), by = {};
    runs.run.forEach(function (r) { by[r[0]] = (by[r[0]] || '') + path(runs.at, r[1]); });
    map.st = Object.keys(by).map(function (n) { return [n, by[n]]; });
    if (old.length) {
      old[0].setAttribute('d', map.st.map(function (s) { return s[1]; }).join(''));
      old.slice(1).forEach(function (e) { e.parentNode.removeChild(e); });
      svg.__isgFlow = old[0];
    }
  }
  /* the page's own lakes, in their true outline */
  map.mb.forEach(function (m) {
    var d = lakes.filter(function (x) { return String(x.wbic) === String(m[1]) && x.shore && x.shore.length; })[0], e = svg.querySelectorAll('path[data-wb="' + m[1] + '"]');
    if (!d || e.length !== 1 || map.mb.filter(function (o) { return o[1] === m[1]; }).length > 1) return;
    m[3] = d.shore.map(function (r) { return path(d.at, [].concat.apply([], r), true); }).join('');
    e[0].setAttribute('d', m[3]);
  });
}

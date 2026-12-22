/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines and a small legend.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake without a depth file leaves the map as it is. */
function isgLakeMapDepth(get) {
  var NS = 'http://www.w3.org/2000/svg';
  /* by a line's place from shore, never by depth; none is solid */
  var STYLE = [['9 3', 1.1], ['4.5 2.5', 1.1], ['0.1 3.6', 1.9], ['8 2.5 1.5 2.5', 1.2], ['2 2.2', 1.2]];
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function pen(i) {
    var s = STYLE[i % STYLE.length];
    return { fill: 'none', stroke: '#fff', 'stroke-width': s[1], 'stroke-dasharray': s[0], 'stroke-linecap': s[0] === '0.1 3.6' ? 'round' : 'butt',
      'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' };
  }
  function draw(svg, map, lakes) {
    var pj = map.pj, box = svg.parentNode, all = [];
    lakes.forEach(function (d) { d.lines.forEach(function (l) { if (all.indexOf(l[0]) < 0) all.push(l[0]); }); });
    all.sort(function (a, b) { return a - b; });
    var g = el('g', { 'class': 'isg-wdl', 'pointer-events': 'none' });
    lakes.forEach(function (d) {
      d.lines.forEach(function (l) {
        el('path', Object.assign({ d: 'M' + l[1].map(function (p) {
          return ((d.at[0] + p[0] - pj[0]) * pj[2]).toFixed(1) + ' ' + ((pj[1] - d.at[1] + p[1]) * pj[2]).toFixed(1);
        }).join('L') + 'Z' }, pen(all.indexOf(l[0]))), g);
      });
    });
    var own = svg.querySelectorAll('.isg-wmap__mb'), last = own[own.length - 1];
    while (last.parentNode !== svg) last = last.parentNode;
    svg.insertBefore(g, last.nextSibling);

    var key = document.createElement('div'), head = document.createElement('b'), set = document.createElement('div'), src = document.createElement('small');
    key.className = 'isg-wdk';
    head.textContent = 'Depth in feet';
    key.appendChild(head);
    set.className = 'isg-wdk-set';
    all.forEach(function (v, i) {
      var s = document.createElement('span'), v2 = el('svg', { width: 34, height: 12, 'aria-hidden': 'true' }, s);
      el('rect', { width: 34, height: 12, fill: '#0C0F24' }, v2);
      el('path', Object.assign({ d: 'M2 6H32' }, pen(i)), v2);
      s.appendChild(document.createTextNode(v));
      set.appendChild(s);
    });
    key.appendChild(set);
    src.textContent = (lakes.length === 1 ? lakes[0].src.replace(/^Wisconsin /, '') : 'DNR lake surveys') + '. Not for navigation.';
    key.appendChild(src);
    box.appendChild(key);

    /* the legend slides along the map's edges, stacked or in one row, to the spot that hides the least water, road and lettering */
    function place() {
      var b = box.getBoundingClientRect(), C = b.width < 600 ? 6 : 10;
      if (b.width < 100) return;
      /* a phone map is short: smaller legend, closer to the edge */
      var small = b.width < 600 && b.height < 400 ? ' is-small' : '';
      var m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(), nx = Math.ceil(b.width / C), ny = Math.ceil(b.height / C), cell = [], best = null;
      var other = [].slice.call(svg.querySelectorAll('.isg-wmap__ow')), road = [].slice.call(svg.querySelectorAll('path[fill="none"][stroke="#fff"]:not([vector-effect])'));
      for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
        pt.x = b.left + (i + .5) * C; pt.y = b.top + (j + .5) * C;
        var q = pt.matrixTransform(m);
        cell.push([].some.call(own, function (p) { return p.isPointInFill(q); }) ? 6 : other.some(function (p) { return p.isPointInFill(q); }) ? 1.5 :
          road.some(function (p) { return p.isPointInStroke(q); }) ? 1 : 0);
      }
      [].concat([].slice.call(svg.querySelectorAll('text, g.isg-wb')), [].slice.call(document.querySelectorAll('.isg-wtabs, .isg-wmap button'))).forEach(function (t) {
        var r = t.getBoundingClientRect();
        if (!r.width) return;
        for (var j = Math.max(0, Math.floor((r.top - b.top - 4) / C)); j < Math.min(ny, (r.bottom - b.top + 4) / C); j++)
          for (var i = Math.max(0, Math.floor((r.left - b.left - 4) / C)); i < Math.min(nx, (r.right - b.left + 4) / C); i++) cell[j * nx + i] += 8;
      });
      ['', ' is-row', ' is-row is-wrap'].forEach(function (shape, si) {
        shape += small;
        key.className = 'isg-wdk' + shape;
        var w = key.offsetWidth, h = key.offsetHeight, X = b.width - w - C, Y = b.height - h - C;
        function test(x, y) {
          var cost = si * .5 + (x > C && x < X ? .6 : 0) + (y > C && y < Y ? .6 : 0) + (y < Y ? .3 : 0);
          for (var j = Math.floor(y / C); j < Math.min(ny, (y + h) / C); j++) for (var i = Math.floor(x / C); i < Math.min(nx, (x + w) / C); i++) cost += cell[j * nx + i];
          if (!best || cost < best.cost - .01) best = { cost: cost, x: x, y: y, cls: 'isg-wdk' + shape };
        }
        if (X < C || Y < C) return;
        for (var y = C; y <= Y; y += C) { test(C, y); test(X, y); }
        for (var x = C; x <= X; x += C) { test(x, Y); test(x, C); }
        test(C, Y); test(X, Y);
      });
      key.className = best ? best.cls : 'isg-wdk is-row';
      key.style.left = (best ? best.x : C) + 'px';
      key.style.top = (best ? best.y : C) + 'px';
      key.setAttribute('data-cost', best ? best.cost.toFixed(1) : '');
    }
    place();
    /* the page finishes its names and crop a little later */
    [600, 1500, 3500].forEach(function (t) { setTimeout(place, t); });
    if (window.ResizeObserver) new ResizeObserver(place).observe(box);
  }
  function wait(n) {
    var W = window.ISG && window.ISG.water, rec = W && W.rec, svg = document.querySelector('.isg-wmap__svg');
    if (!rec || !rec.map || !rec.map.pj || !svg || !svg.querySelector('.isg-wmap__mb')) { if (n) setTimeout(function () { wait(n - 1); }, 100); return; }
    if (svg.querySelector('.isg-wdl')) return;
    get('index.json').then(function (ix) {
      return Promise.all(rec.map.mb.map(function (m) { return String(m[1]); }).filter(function (k, i, a) { return ix && ix[k] && a.indexOf(k) === i; })
        .map(function (k) { return get(k + '.json'); }));
    }).then(function (d) {
      d = d.filter(Boolean);
      if (!d.length || svg.querySelector('.isg-wdl')) return;
      var st = document.createElement('style');
      st.id = 'isg-lakedepth-css';
      st.textContent = '.isg-wdk{position:absolute;z-index:2;max-width:calc(100% - 20px);box-sizing:border-box;width:max-content;background:#fff;border:1.5px solid #0C0F24;padding:6px 8px;color:#0C0F24;font:400 13px/18px Roboto,sans-serif;pointer-events:none;text-align:left}' +
        '.isg-wdk b{display:block;font-weight:500}.isg-wdk small{display:block;font-size:11px;line-height:15px;color:#55535f;max-width:150px}' +
        '.isg-wdk-set{display:flex;flex-direction:column;margin:2px 0 4px}.isg-wdk-set span{display:flex;align-items:center;gap:6px}' +
        '.isg-wdk.is-row .isg-wdk-set{flex-flow:row wrap;gap:0 12px}.isg-wdk.is-row small{max-width:none}.isg-wdk.is-wrap small{max-width:150px}' +
        '.isg-wdk.is-small{padding:3px 6px;font-size:12px;line-height:16px}.isg-wdk.is-small small{font-size:10px;line-height:12px}.isg-wdk.is-small svg{width:24px}.isg-wdk.is-small .isg-wdk-set{margin:1px 0 2px}.isg-wdk.is-small.is-row .isg-wdk-set{gap:0 8px}.isg-wdk.is-small .isg-wdk-set span{gap:4px}';
      document.head.appendChild(st);
      draw(svg, rec.map, d);
    });
  }
  wait(200);
}

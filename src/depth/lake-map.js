/* Area guide lake pages (/wi/{lake}-{wbic}/): the page's own lake on the clickable map gets its depth lines and a small legend.
   Lines are white on the navy lake, under every name, and take no taps, so hover, tap and pinch work as before.
   A lake without a depth file leaves the map as it is. */
function isgLakeMapDepth(get) {
  var NS = 'http://www.w3.org/2000/svg';
  /* by a line's place from shore, never by depth; none is solid */
  var STYLE = [['9 3', 1.1], ['4.5 2.5', 1.1], ['2 2.2', 1.2], ['0.1 3.6', 1.9], ['8 2.5 1.5 2.5', 1.2]];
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

    /* the legend takes the corner, and the shape, that hides the least of the map */
    function place() {
      var b = box.getBoundingClientRect();
      if (b.width < 100) return;
      var m = svg.getScreenCTM().inverse(), pt = svg.createSVGPoint(), other = svg.querySelectorAll('.isg-wmap__ow'), best = null;
      var solid = [].map.call(svg.querySelectorAll('text, g.isg-wb'), function (t) { return t.getBoundingClientRect(); })
        .concat([].map.call(document.querySelectorAll('.isg-wtabs, .isg-wmap button'), function (t) { return t.getBoundingClientRect(); }))
        .filter(function (r) { return r.width; });
      ['', ' is-row'].forEach(function (shape, si) {
        key.className = 'isg-wdk' + shape;
        var w = key.offsetWidth, h = key.offsetHeight;
        ['bl', 'br', 'tl', 'tr'].forEach(function (c, ci) {
          var x = b.left + (c[1] === 'l' ? 10 : b.width - w - 10), y = b.top + (c[0] === 't' ? 10 : b.height - h - 10), cost = ci * .5 + si * .2;
          for (var i = 0; i <= 8; i++) for (var j = 0; j <= 6; j++) {
            pt.x = x - 6 + (w + 12) * i / 8; pt.y = y - 6 + (h + 12) * j / 6;
            var q = pt.matrixTransform(m);
            [].forEach.call(own, function (p) { if (p.isPointInFill(q)) cost += 6; });
            [].forEach.call(other, function (p) { if (p.isPointInFill(q)) cost += .4; });
          }
          solid.forEach(function (r) { if (r.left < x + w + 4 && r.right > x - 4 && r.top < y + h + 4 && r.bottom > y - 4) cost += 8; });
          if (!best || cost < best.cost) best = { cost: cost, cls: 'isg-wdk is-' + c + shape };
        });
      });
      key.className = best.cls;
      key.setAttribute('data-cost', best.cost.toFixed(1));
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
      st.textContent = '.isg-wdk{position:absolute;z-index:2;max-width:calc(100% - 20px);box-sizing:border-box;background:#eee;padding:6px 8px;color:#0C0F24;font:400 13px/18px Roboto,sans-serif;pointer-events:none;text-align:left}' +
        '.isg-wdk b{display:block;font-weight:500}.isg-wdk small{display:block;font-size:11px;line-height:15px;color:#55535f;max-width:150px}' +
        '.isg-wdk-set{display:flex;flex-direction:column;margin:2px 0 4px}.isg-wdk-set span{display:flex;align-items:center;gap:6px}' +
        '.isg-wdk.is-row .isg-wdk-set{flex-flow:row wrap;gap:0 12px}.isg-wdk.is-row small{max-width:none}' +
        '.isg-wdk.is-bl,.isg-wdk.is-br{bottom:10px}.isg-wdk.is-tl,.isg-wdk.is-tr{top:10px}.isg-wdk.is-bl,.isg-wdk.is-tl{left:10px}.isg-wdk.is-br,.isg-wdk.is-tr{right:10px}';
      document.head.appendChild(st);
      draw(svg, rec.map, d);
    });
  }
  wait(200);
}

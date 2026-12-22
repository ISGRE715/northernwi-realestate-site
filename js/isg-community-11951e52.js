(function(){var CSS=".isg-cm{position:relative;overflow:hidden;background:#eee;font-family:Roboto,Arial,sans-serif;color:#0C0F24} .isg-cm .isg-cm__svg{position:absolute;inset:0;width:100%;height:100%!important;display:block;float:none} .isg-cm__svg *{vector-effect:non-scaling-stroke} .isg-cm__con path{fill:none;stroke:#dadade;stroke-width:1} .isg-cm__con .is-hundred{stroke:#c6c6cc;stroke-width:1.4} .isg-cm__con path.isg-cm__water{fill:#0C0F24;stroke:none} .isg-cm__road path{fill:none;stroke:#fff;stroke-width:var(--road,5px);stroke-linejoin:round;stroke-linecap:round} .isg-cm .isg-cm__over{fill:none;stroke:#dcdce0;stroke-width:var(--road,5px);stroke-linejoin:round;pointer-events:none;clip-path:none} .isg-cm__face{fill:#fff} .isg-cm__build{fill:#e4e4e8} .isg-cm__edge{fill:none;stroke:#0C0F24;stroke-width:1.3;stroke-linejoin:round;pointer-events:none} .isg-cm__trees{display:none} .isg-cm.is-near .isg-cm__trees{display:block} .isg-cm__lot.is-live .isg-cm__face,.isg-cm__lot.is-live .isg-cm__build{fill:#0C0F24} .isg-cm__lot.is-live path:not(.isg-cm__face):not(.isg-cm__build){opacity:.35} .isg-cm__bld path{fill:#0C0F24;stroke:none;pointer-events:none} .isg-cm__hit{fill:transparent;stroke:transparent;cursor:pointer;outline:none} .isg-cm__hit:focus-visible{stroke:#283362;stroke-width:4} .isg-cm.is-open .isg-cm__lot:not(.is-on){opacity:.45} .isg-cm__tags{pointer-events:none} .isg-cm__tags text{font:400 12px Roboto,Arial,sans-serif;fill:#0C0F24;paint-order:stroke;stroke:#eee;stroke-width:3px;stroke-linejoin:round} .isg-cm__tags .isg-cm__n{font:800 13px Manrope,Arial,sans-serif;stroke:#e4e4e8} .isg-cm__tags .isg-cm__n.is-live{fill:#fff;stroke:#0C0F24} .isg-cm__tags .isg-cm__z{font-weight:500;stroke:#fff;stroke-width:4px} .isg-cm__tags .isg-cm__z.is-build{stroke:#e4e4e8} .isg-cm__tags .isg-cm__n.is-tag{fill:#fff;stroke:none} .isg-cm__tag{fill:#0C0F24;stroke:#fff;stroke-width:1.5} .isg-cm__tags .isg-cm__n.is-part{stroke:#fff;stroke-width:5px} .isg-cm__tags .isg-cm__w{fill:#fff;stroke:none;font-weight:500;font-size:13px;letter-spacing:.06em} .isg-cm__tags .isg-cm__h{fill:#6d6d76} .isg-cm__flag{position:absolute;left:0;top:0;padding:9px 13px;background:#0C0F24;color:#fff;font:400 13px/1.35 Roboto,Arial,sans-serif;white-space:nowrap;pointer-events:none;visibility:hidden;z-index:3} .isg-cm__flag.is-on{visibility:visible} .isg-cm__flag b{display:block;font:800 14px/1.3 Manrope,Arial,sans-serif} .isg-cm__card{position:absolute;left:0;right:0;bottom:0;background:#fff;display:none;z-index:4;padding:14px 0 0} .isg-cm__card.is-on{display:block} .isg-cm__top{display:flex;align-items:baseline;gap:12px;padding:0 48px 12px 16px;position:relative} .isg-cm__name{font:800 20px/1.2 Manrope,Arial,sans-serif;white-space:nowrap} .isg-cm__addr{font-size:14px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} .isg-cm__x{position:absolute;right:4px;top:-10px;width:44px;height:44px;padding:0;border:0;background:none;color:#0C0F24;cursor:pointer;display:flex;align-items:center;justify-content:center} .isg-cm__grid{display:flex;border-top:1.5px solid #dcdce0} .isg-cm__cell{flex:1 1 0;min-width:0;padding:10px 8px 11px 16px;border-left:1.5px solid #dcdce0} .isg-cm__cell:first-child{border-left:0} .isg-cm__k{font:400 12px/1.3 Roboto,Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em} .isg-cm__v{font:800 17px/1.3 Manrope,Arial,sans-serif;margin-top:2px} .isg-cm__row{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1.5px solid #dcdce0;padding:10px 16px;font-size:14px;line-height:1.35} .isg-cm__row.is-live .isg-cm__say{font:800 16px/1.3 Manrope,Arial,sans-serif} .isg-cm__go{color:#0C0F24!important;font-weight:500;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap} .isg-cm.is-low .isg-cm__card{padding-top:9px} .isg-cm.is-low .isg-cm__top{padding-bottom:7px} .isg-cm.is-low .isg-cm__name{font-size:17px} .isg-cm.is-low .isg-cm__cell{padding:6px 6px 7px 12px} .isg-cm.is-low .isg-cm__k{font-size:12px;letter-spacing:.02em;white-space:nowrap} .isg-cm.is-low .isg-cm__v{font-size:15px;margin-top:0} .isg-cm.is-low .isg-cm__row{padding:7px 12px} /* the two names over the map's right corner, as on the lake pages */ body .isg-sec .isg-cmtabs{position:absolute;right:0;left:auto;top:0;bottom:auto;z-index:70;display:flex;justify-content:flex-end;gap:22px;margin:0;width:auto} body .isg-sec .isg-cmtabs button,body .isg-sec .isg-cmtabs button+button{flex:0 0 auto;width:auto;height:auto;padding:0 0 5px;border:0;background:none;color:#686672;font:400 13px/1.2 Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;box-shadow:none;cursor:pointer} body .isg-sec .isg-cmtabs button.is-on{background:none;color:#000;box-shadow:inset 0 -2px 0 #000} @media (min-width:768px){body .isg-sec-hero .isg-heromap:has(+ .isg-cmtabs){margin-top:30px!important}} .isg-cmhost.isg-cm{margin:0;padding:0;position:absolute;inset:0;z-index:20} .isg-cmin > .isg-cmhost{top:28px} body .isg-sec .isg-cmin.isg-heromap > .isg-maplist-map{top:28px!important;height:calc(100% - 28px)!important} .isg-cmin.isg-maplist-map{background:none!important;overflow:hidden} .isg-cmin.isg-maplist-map > .mapboxgl-canvas-container{position:relative!important;top:28px} .isg-cmin.isg-maplist-map > .mapboxgl-control-container{position:absolute;inset:28px 0 0 0;pointer-events:none} .isg-cmon > *:not(.isg-cmhost):not(.isg-cmtabs){opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:none!important} .isg-cmon .isg-maplist-map *{visibility:hidden!important} .isg-cmlots{padding:25px 0;color:#0C0F24;font-family:Roboto,Arial,sans-serif} .isg-cmlots h2.cb-title{margin-bottom:14px!important} .isg-cmfacts{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 28px} .isg-cmfact{padding:16px 16px 16px 20px;border-left:1.5px solid #dcdce0;border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(3n+1){border-left:0;padding-left:0} .isg-cmfact:nth-child(-n+3){border-top:0} .isg-cmtable{width:100%;border-collapse:collapse;border:0;margin:0;font-size:15px;line-height:1.35} .isg-cmtable th,.isg-cmtable td{border:0;border-top:1.5px solid #dcdce0;padding:11px 14px 11px 0;text-align:left;vertical-align:middle;background:none;color:#0C0F24} .isg-cmtable th{border-top:0;font-weight:400;font-size:12px;text-transform:uppercase;letter-spacing:.08em} .isg-cmtable th,.isg-cmtable td:nth-child(2){white-space:nowrap} .isg-cmtable tbody tr{cursor:pointer} .isg-cmtable tbody tr:hover td{background:#eee} .isg-cmtable tr.is-live .isg-cmst{font-weight:700} .isg-cmlot button{border:0;background:none;padding:0;margin:0 10px 0 0;color:#0C0F24;font:800 16px/1.3 Manrope,Arial,sans-serif;letter-spacing:0;text-transform:none} .isg-cmlot span{font-size:14px} .isg-cmmore{display:block;width:100%;margin:22px 0 0;padding:15px 20px;border:2px solid #0C0F24;background:#fff;color:#0C0F24;font:500 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;cursor:pointer} @media (max-width:767px){ .isg-cmfacts{grid-template-columns:repeat(2,1fr);margin-bottom:20px} .isg-cmfact,.isg-cmfact:nth-child(3n+1){padding:12px 8px 12px 14px;border-left:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+3){border-top:1.5px solid #dcdce0} .isg-cmfact:nth-child(-n+2){border-top:0} .isg-cmfact:nth-child(odd){border-left:0;padding-left:0} .isg-cmfact .isg-cm__k{letter-spacing:.03em} .isg-cmfact .isg-cm__v{font-size:15px} .isg-cmtable .is-wide{display:none} .isg-cmtable{font-size:13px} .isg-cmtable th,.isg-cmtable td{padding:9px 8px 9px 0} .isg-cmtable th{letter-spacing:.02em} .isg-cmtable th:last-child,.isg-cmtable td:last-child{padding-right:0} .isg-cmlot span{display:block;font-size:12px} .isg-cmlot button{font-size:15px} .isg-cmfacts.is-rows{grid-template-columns:1fr} .isg-cmfacts.is-rows .isg-cmfact{display:flex;justify-content:space-between;align-items:baseline;padding:11px 0;border-left:0;border-top:1.5px solid #dcdce0} .isg-cmfacts.is-rows .isg-cmfact:first-child{border-top:0} } /* the Area Map's own row of choices, in the plain capital words the tabs use, on a white band along the map's bottom edge */ .isg-areabar{display:none;position:absolute;left:0;right:0;bottom:0;height:44px;z-index:60;background:#fff;border-top:1.5px solid #dcdce0;align-items:center;justify-content:space-between;gap:20px;padding:0 16px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none} .isg-areabar::-webkit-scrollbar{display:none} body .isg-sec .isg-areabar button,body .isg-sec .isg-areabar button+button{flex:0 0 auto;width:auto;height:44px;margin:0;padding:0;border:0;background:none;color:#686672;font:400 13px/44px Roboto,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;box-shadow:none;cursor:pointer} body .isg-sec .isg-areabar button.is-on{color:#000;box-shadow:inset 0 -3px 0 #000} .isg-areacard{display:none;position:absolute;left:0;bottom:44px;z-index:59;max-width:100%;box-sizing:border-box;background:#fff;color:#0C0F24;padding:10px 16px;font:400 14px/1.35 Roboto,Arial,sans-serif} .isg-areacard b{display:block;font:800 16px/1.3 Manrope,Arial,sans-serif} .isg-areacard span,.isg-areacard i{display:block;font-style:normal} .isg-cmarea > .isg-areabar{display:flex} .isg-cmarea > .isg-areacard.is-on{display:block} .isg-cmarea .isg-maplegend{display:none!important} .isg-cmarea .mapboxgl-ctrl-bottom-left,.isg-cmarea .mapboxgl-ctrl-bottom-right{bottom:46px} .isg-cmarea .isg-maplist-pin{display:none!important}";
/* The community map: a subdivision's own lots, drawn from its recorded surveys and the county's parcels.
   isgCommunityMap(host, data, feed) draws it into host and keeps it fitted to host's size.
   data is community/{slug}.json (metres from data.at, y down). feed is a promise of the page's listings.
   Overview: every lot with its number, its building area and where no building may go; a lot for sale is filled navy with its price.
   A tap on a lot closes in on it: side lengths, each zone named, and a card with its facts, its listing and its sales.
   Zones differ by pattern and label, never by color alone. Names keep their size at every zoom. */
function isgCommunityMap(host, data, feed) {
  var NS = 'http://www.w3.org/2000/svg', FT = 0.3048, uid = 'cm' + Math.random().toString(36).slice(2, 7);
  var W = 0, H = 0, view = null, full = null, open = null, lots = data.lots.map(function (l) { return { l: l, live: null, sold: [] }; });
  var css = getComputedStyle(document.documentElement), meas = document.createElement('canvas').getContext('2d');
  function el(tag, at, parent) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (parent) parent.appendChild(e); return e; }
  function div(cls, parent, text) { var e = document.createElement('div'); e.className = cls; if (text) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function pts(a) { for (var o = [], i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }
  function path(a, shut) { var d = 'M'; for (var i = 0; i < a.length; i += 2) d += (i ? 'L' : '') + a[i] + ' ' + a[i + 1]; return d + (shut ? 'z' : ''); }
  function box(a) { var b = [1e9, 1e9, -1e9, -1e9]; for (var i = 0; i < a.length; i += 2) { b[0] = Math.min(b[0], a[i]); b[2] = Math.max(b[2], a[i]); b[1] = Math.min(b[1], a[i + 1]); b[3] = Math.max(b[3], a[i + 1]); } return b; }
  function inside(p, r) { for (var c = false, i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  function away(p, r) { if (inside(p, r)) return 0; for (var m = 1e9, i = 0, j = r.length - 1; i < r.length; j = i++) { var a = r[j], b = r[i], x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, t = q ? Math.max(0, Math.min(1, ((p[0] - a[0]) * x + (p[1] - a[1]) * y) / q)) : 0; m = Math.min(m, Math.hypot(a[0] + x * t - p[0], a[1] + y * t - p[1])); } return m; }
  function heart(r) { var a = 0, x = 0, y = 0; for (var i = 0, j = r.length - 1; i < r.length; j = i++) { var f = r[j][0] * r[i][1] - r[i][0] * r[j][1]; a += f; x += (r[j][0] + r[i][0]) * f; y += (r[j][1] + r[i][1]) * f; } return a ? [x / 3 / a, y / 3 / a] : r[0]; }
  function acres(n) { return (Math.round(n * 100) / 100).toFixed(2) + (n === 1 ? ' acre' : ' acres'); }
  function comma(n) { return String(Math.round(n)).replace(/([0-9])(?=([0-9]{3})+(?![0-9]))/g, '$1,'); }
  function short(n) { return n >= 1e6 ? '$' + (n / 1e6).toFixed(2).replace(/0$/, '') + 'M' : '$' + Math.round(n / 1000) + 'K'; }
  function day(s) { var d = String(s).slice(0, 10).split('-'); return +d[1] + '/' + +d[2] + '/' + d[0]; }
  function wide(t, font) { meas.font = font; return meas.measureText(t).width; }

  /* the spot in a lot with the most room around it, clear of its lines and buildings */
  function roomy(o) {
    var r = o.ring, b = o.box, mine = (data.bld || []).map(pts).filter(function (q) { return inside(heart(q), r); }), best = null, c = heart(r);
    function rim(p, q) { for (var m = 1e9, i = 0, j = q.length - 1; i < q.length; j = i++) m = Math.min(m, away(p, [q[j], q[i]])); return m; }
    for (var i = 1; i < 14; i++) for (var j = 1; j < 14; j++) {
      var p = [b[0] + (b[2] - b[0]) * i / 14, b[1] + (b[3] - b[1]) * j / 14]; if (!inside(p, r) || mine.some(function (q) { return inside(p, q); })) continue;
      var m = Math.min.apply(0, [rim(p, r)].concat(mine.map(function (q) { return rim(p, q); }))) - Math.hypot(p[0] - c[0], p[1] - c[1]) * .15; if (!best || m > best.m) best = { m: m, p: p };
    }
    return best ? best.p : c;
  }
  lots.forEach(function (o) {
    var z = (o.l.z || []).filter(function (q) { return q[0] === 'B'; })[0];
    o.ring = pts(o.l.r); o.box = box(o.l.r); o.mid = z ? heart(pts(z[1])) : roomy(o); o.name = o.l.n ? (o.l.t || (/&/.test(o.l.n) ? 'Lots' : 'Lot')) + ' ' + o.l.n : o.l.addr || 'Unnumbered lot';
  });

  /* listings onto lots. The survey lots carry recorded acres, so size decides between neighbors; nothing here is kept by hand. */
  function match(x) {
    var p = [(+x.longitude - data.at[1]) * data.k[0], (data.at[0] - +x.latitude) * data.k[1]], ac = +x.lotSize > 0 ? +x.lotSize / 43560 : 0;
    var id = String(x.mlsListingId || '').replace(/[^0-9]/g, ''), known = lots.filter(function (o) { return (o.l.sales || []).some(function (s) { return s[2] === id; }) || (o.l.mls || []).indexOf(id) >= 0; });
    if (known.length) return known;
    if (!isFinite(p[0]) || !+x.latitude) return [];
    var near = lots.map(function (o) { return { o: o, d: away(p, o.ring) }; }).filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
    if (!near.length) return [];
    var num = String(x.streetAddress || '').match(/Lots?[ ]+([0-9]+)/i), house = String(x.streetAddress || '').match(/^([0-9]{4,6})[ ]/);
    if (house) { var h = near.filter(function (n) { return n.o.l.addr && n.o.l.addr.indexOf(house[1] + ' ') === 0; }); if (h.length) return [h[0].o]; }
    if (num) { var m = near.filter(function (n) { return n.o.l.n === num[1]; }); if (m.length) near = m; }
    if (ac) {
      var same = near.filter(function (n) { return Math.abs(n.o.l.ac - ac) < .025; });
      if (same.length) return [same[0].o];
      /* two neighbors sold as one */
      for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) if (near[i].d < 60 && near[j].d < 90 && Math.abs(near[i].o.l.ac + near[j].o.l.ac - ac) < .03) return [near[i].o, near[j].o];
    }
    return near[0].d < 40 ? [near[0].o] : [];
  }
  function state(x) { var s = String(x.listingStatus || ''); return /contract|contingen|pending/i.test(s) ? 'Under contract' : /coming/i.test(s) ? 'Coming soon' : 'For sale'; }

  host.classList.add('isg-cm');
  host.innerHTML = '';
  /* slick-slide: the site's section spacing measures every shape on the page, off the edge of the frame too, and skips these */
  var svg = el('svg', { 'class': 'isg-cm__svg slick-slide', role: 'group', 'aria-label': 'Map of the lots at ' + data.name }, host), defs = el('defs', {}, svg);
  if (matchMedia('(pointer: coarse)').matches) svg.style.touchAction = 'pan-x pan-y';
  function pattern(name, size, turn, draw) { var p = el('pattern', { id: uid + name, width: size, height: size, patternUnits: 'userSpaceOnUse' }, defs); p.turn = turn; draw(p); return p; }
  var pats = [
    pattern('view', 7, 45, function (p) { el('path', { d: 'M0 0V7', stroke: '#9a9aa3', 'stroke-width': 1.3 }, p); }),
    pattern('clear', 7, 135, function (p) { el('path', { d: 'M0 0V3.5', stroke: '#9a9aa3', 'stroke-width': 1.3 }, p); }),
    pattern('land', 5, 0, function (p) { el('circle', { cx: 1.5, cy: 1.5, r: 1, fill: '#77777f' }, p); }),
    pattern('trees', 7, 0, function (p) { el('path', { d: 'M1 5L3.5 1.5L6 5', fill: 'none', stroke: '#8e8e96', 'stroke-width': 1 }, p); }),
    pattern('hold', 8, 45, function (p) { el('rect', { width: 8, height: 8, fill: '#0C0F24' }, p); el('path', { d: 'M1.2 0V8', stroke: '#fff', 'stroke-width': 2 }, p); })
  ];
  var geo = el('g', {}, svg), gCon = el('g', { 'class': 'isg-cm__con' }, geo), gRoad = el('g', { 'class': 'isg-cm__road' }, geo), gLot = el('g', {}, geo), gBld = el('g', { 'class': 'isg-cm__bld' }, geo), gHit = el('g', {}, geo), tags = el('g', { 'class': 'isg-cm__tags' }, svg);
  (data.water || []).forEach(function (w) { el('path', { d: path(w, 1), 'class': 'isg-cm__water' }, gCon); });
  (data.con || []).forEach(function (c) { el('path', { d: path(c[1]), 'class': c[0] % 100 ? '' : 'is-hundred' }, gCon); });
  (data.roads || []).forEach(function (r) { el('path', { d: path(r[2]) }, gRoad); });
  var homes = (data.bld || []).map(function (b) { return heart(pts(b)); });
  var FILL = { V: 'view', N: 'clear', E: 'land' };
  lots.forEach(function (o) {
    o.g = el('g', { 'class': 'isg-cm__lot' }, gLot);
    el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__face' }, o.g);
    (o.l.z || []).forEach(function (z) {
      if (z[0] === 'B') el('path', { d: path(z[1], 1), 'class': 'isg-cm__build' }, o.g);
      else if (FILL[z[0]]) el('path', { d: path(z[1], 1), fill: 'url(#' + uid + FILL[z[0]] + ')' }, o.g);
    });
    o.trees = el('g', { 'class': 'isg-cm__trees' }, o.g);
    (o.l.nc || []).forEach(function (t) { el('path', { d: path(t, 1), fill: 'url(#' + uid + 'trees)' }, o.trees); });
  });
  /* a road that crosses a lot is grey there, white on the ground around */
  var clip = el('clipPath', { id: uid + 'lots' }, defs); lots.forEach(function (o) { el('path', { d: path(o.l.r, 1) }, clip); });
  var gOver = el('g', { 'clip-path': 'url(#' + uid + 'lots)' }, gLot);
  (data.roads || []).forEach(function (r) { el('path', { d: path(r[2]), 'class': 'isg-cm__over' }, gOver); });
  lots.forEach(function (o) { el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__edge' }, gLot); });
  (data.bld || []).forEach(function (b) { el('path', { d: path(b, 1) }, gBld); });
  lots.forEach(function (o) {
    o.hit = el('path', { d: path(o.l.r, 1), 'class': 'isg-cm__hit', tabindex: 0, role: 'button', 'aria-label': o.name + ', ' + acres(o.l.ac) }, gHit);
    o.hit.addEventListener('click', function (e) { if (moved) return; e.stopPropagation(); pick(open === o ? null : o); });
    o.hit.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(open === o ? null : o); } if (e.key === 'Escape') pick(null); });
    if (matchMedia('(hover: hover)').matches) {
      o.hit.addEventListener('mouseenter', function () { flag(o); });
      o.hit.addEventListener('mouseleave', function () { flag(null); });
    }
  });
  svg.addEventListener('click', function () { if (!moved && open) pick(null); });
  var tip = div('isg-cm__flag', host), card = div('isg-cm__card', host), moved = false;

  function status(o) {
    var a = o.live; if (a) return state(a) + ' $' + comma(a.price);
    var s = o.sold[0]; return s ? 'Sold ' + day(s.on) + ', $' + comma(s.price) : '';
  }
  function flag(o) {
    tip.classList.toggle('is-on', !!o && open !== o);
    if (!o || open === o) return;
    tip.innerHTML = ''; var b = document.createElement('b'); b.textContent = o.name; tip.appendChild(b);
    var t = document.createElement('span'); t.textContent = [acres(o.l.ac), status(o)].filter(Boolean).join(' \u00b7 '); tip.appendChild(t);
    var p = at([(o.box[0] + o.box[2]) / 2, o.box[1]]), w = tip.offsetWidth, h = tip.offsetHeight, q = at([0, o.box[3]]);
    var y = p[1] - h - 8; if (y < 6) y = Math.min(H - h - 6, q[1] + 8);
    tip.style.transform = 'translate(' + Math.round(Math.max(6, Math.min(W - w - 6, p[0] - w / 2))) + 'px,' + Math.round(y) + 'px)';
  }
  function at(p) { return [(p[0] - view.x) * view.s + W / 2, (p[1] - view.y) * view.s + H / 2]; }

  function fit(b, l, t, r, m) { var s = Math.min((W - l - r) / (b[2] - b[0]), (H - t - m) / (b[3] - b[1])); return { s: s, x: (b[0] + b[2]) / 2 - (l - r) / 2 / s, y: (b[1] + b[3]) / 2 - (t - m) / 2 / s }; }
  function home() { var b = data.box, p = Math.max(12, Math.min(W, H) * .035); return fit(b, p, p, p, p); }
  function pick(o) {
    open = o; tip.classList.remove('is-on');
    host.classList.toggle('is-open', !!o);
    lots.forEach(function (q) { q.g.classList.toggle('is-on', q === o); q.hit.setAttribute('aria-pressed', q === o); });
    fill(o);
    if (!o) { view = home(); return draw(); }
    var c = card.offsetHeight, m = Math.min(W, H) < 460 ? 26 : 44;
    view = fit(o.box, m, m, m, c + m);
    draw();
  }

  /* the card: the lot's facts in the site's grid, then its listing or its last sales */
  function fill(o) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!o); if (!o) return;
    var l = o.l, top = div('isg-cm__top', card), name = div('isg-cm__name', top, o.name);
    var sub = [l.n ? l.addr : '', l.s ? (/^[0-9]+$/.test(l.s) ? 'Survey map ' + l.s : l.s) : l.where].filter(Boolean).join(', '); if (sub) div('isg-cm__addr', top, sub);
    var x = document.createElement('button'); x.type = 'button'; x.className = 'isg-cm__x'; x.setAttribute('aria-label', 'Show every lot'); x.innerHTML = '<svg viewBox="0 0 14 14" width="14" height="14"><path d="M1 1L13 13M13 1L1 13" stroke="currentColor" stroke-width="1.6"/></svg>';
    x.addEventListener('click', function (e) { e.stopPropagation(); pick(null); }); top.appendChild(x);
    var g = div('isg-cm__grid', card);
    [['Lot size', acres(l.ac)], l.ba ? ['Building area', comma(l.ba) + ' sq ft'] : null, l.up ? [W < 440 ? 'Above lake' : 'Above Lake Superior', comma(l.up) + ' ft'] : null].forEach(function (f) {
      if (!f) return; var c = div('isg-cm__cell', g); div('isg-cm__k', c, f[0]); div('isg-cm__v', c, f[1]);
    });
    var a = o.live, s = o.sold;
    if (a) { var row = div('isg-cm__row is-live', card); div('isg-cm__say', row, state(a) + ', $' + comma(a.price)); link(row, a, 'View Listing'); }
    else if (s.length) s.slice(0, H < 420 ? 1 : 3).forEach(function (q) { var row = div('isg-cm__row', card); div('isg-cm__say', row, 'Sold ' + day(q.on) + ' for $' + comma(q.price) + (q.lots > 1 ? ', with ' + (q.lots - 1) + (q.lots > 2 ? ' other lots' : ' other lot') : '')); if (q.x) link(row, q.x, 'View Sale'); });
  }
  function link(p, x, t) { var a = document.createElement('a'); a.className = 'isg-cm__go'; a.href = x.detailUrl; a.textContent = t; p.appendChild(a); }

  /* names: whole straight lines, never bent, never over one another */
  function draw() {
    if (!view) return;
    var k = view.s; geo.setAttribute('transform', 'translate(' + (W / 2 - view.x * k) + ' ' + (H / 2 - view.y * k) + ') scale(' + k + ')');
    pats.forEach(function (p) { p.setAttribute('patternTransform', 'scale(' + 1 / k + ') rotate(' + p.turn + ')'); });
    svg.style.setProperty('--road', Math.max(3.5, Math.min(12, 9 * k)) + 'px');
    host.classList.toggle('is-near', k * 7.6 > 9); gBld.style.display = k * 12 < 6 ? 'none' : '';
    tags.innerHTML = ''; var used = [];
    function hits(b) { return used.some(function (u) { return b[0] < u[2] && b[2] > u[0] && b[1] < u[3] && b[3] > u[1]; }); }
    function text(p, t, cls, turn) { var e = el('text', { x: p[0].toFixed(1), y: p[1].toFixed(1), 'class': cls, 'text-anchor': 'middle', dy: '.35em' }, tags); if (turn) e.setAttribute('transform', 'rotate(' + turn.toFixed(1) + ' ' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'); e.textContent = t; return e; }
    function spans(p, w, h, turn) { var a = turn * Math.PI / 180, n = Math.max(1, Math.round(w / h)), o = []; for (var i = 0; i < n; i++) { var f = (i + .5) / n * w - w / 2, x = p[0] + f * Math.cos(a), y = p[1] + f * Math.sin(a); o.push([x - h / 2, y - h / 2, x + h / 2, y + h / 2]); } return o; }

    /* where most lots are too small for a number, none shows one and each part of the plat carries its name instead */
    var tight = !open && lots.filter(function (o) { return o.l.n; }).length && lots.filter(function (o) { return o.l.n && Math.min(o.box[2] - o.box[0], o.box[3] - o.box[1]) * k >= 19; }).length < lots.length * .6;
    var tags2 = [];
    lots.forEach(function (o) {
      if (open === o) return;
      var p = at(o.mid), a = o.live, st = a && state(a);
      o.g.classList.toggle('is-live', !!a && st === 'For sale'); o.g.classList.toggle('is-hold', !!a && st !== 'For sale');
      if (p[0] < 8 || p[1] < 8 || p[0] > W - 8 || p[1] > H - 8) return;
      if (tight && a) return tags2.push(o);
      var room = Math.min((o.box[2] - o.box[0]), (o.box[3] - o.box[1])) * k; if (room < 15 && !a) return; if (tight && !a) return;
      var t = a && !open ? short(a.price) : o.l.n, bs = (k * 12 < 6 ? [] : homes).filter(function (b) { return inside(b, o.ring); }).map(at);
      /* a price sits on solid navy that hides the house, so only a lot number steps aside for one */
      if (bs.length && (!a || open)) { var dy = bs.some(function (q) { return Math.abs(q[0] - p[0]) < 16 && Math.abs(q[1] - p[1]) < 14; }); if (dy) { var side = [[0, 20], [0, -20], [22, 0], [-22, 0]].map(function (q) { return [p[0] + q[0], p[1] + q[1]]; }).filter(function (q) { return inside(q, o.ring.map(at)) && !bs.some(function (c) { return Math.hypot(c[0] - q[0], c[1] - q[1]) < 15; }); }); if (side.length) p = side[0]; } }
      /* a price that is wider than its lot turns to run along the lot */
      var w = wide(t, '800 13px Manrope') + 2, deg = 0, ring = o.ring.map(at);
      if (a && !open && ![-1, 1].every(function (q) { return [-6, 6].every(function (h) { return inside([p[0] + q * w / 2, p[1] + h], ring); }); })) {
        var far = 0; ring.forEach(function (q, i) { var n = ring[(i + 1) % ring.length], d = Math.hypot(n[0] - q[0], n[1] - q[1]); if (d > far) { far = d; deg = Math.atan2(n[1] - q[1], n[0] - q[0]) * 180 / Math.PI; } });
        if (deg > 90) deg -= 180; if (deg < -90) deg += 180; p = at(heart(o.ring));
      }
      var s = deg ? spans(p, w, 12, deg) : [[p[0] - w / 2, p[1] - 6, p[0] + w / 2, p[1] + 6]];
      if (s.some(hits) && !a) return; used = used.concat(s); text(p, t, 'isg-cm__n' + (a ? ' is-live' : ''), deg);
    });
    tags2.forEach(price); if (open) zones(open); else if (tight) sections(); if (data.waterName) lake();
    (data.roads || []).forEach(function (r) { road(r); });
    (data.con || []).forEach(function (c) { if (c[0] % 100 || W < 420) return; height(c); });

    function zones(o) {
      o.g.classList.remove('is-live', 'is-hold');
      var l = o.l, c = l.c ? pts(l.c).map(at) : null;
      if (c && l.d) [[0, 1, l.d[0]], [1, 2, l.d[1]], [2, 3, l.d[2]], [3, 0, l.d[3]]].forEach(function (e) {
        var a = c[e[0]], b = c[e[1]], t = e[2] + ' ft', w = wide(t, '400 12px Roboto') + 8, len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < w + 4) return;
        var m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], q = [(c[0][0] + c[2][0]) / 2, (c[0][1] + c[2][1]) / 2], nx = -(b[1] - a[1]) / len, ny = (b[0] - a[0]) / len;
        if ((m[0] - q[0]) * nx + (m[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
        var turn = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; if (turn > 90) turn -= 180; if (turn < -90) turn += 180;
        var p = [m[0] + nx * 11, m[1] + ny * 11]; text(p, t, 'isg-cm__d', turn); used = used.concat(spans(p, w, 14, turn));
      });
      var turn = c ? Math.atan2(c[1][1] - c[0][1], c[1][0] - c[0][0]) * 180 / Math.PI : 0, tries = c ? [turn, turn + 90, 0] : [0];
      function put(r, lines, cls, ways) {
        for (var n = lines.length; n > 0; n--) {
          var t = lines.slice(0, n), w = Math.max.apply(0, t.map(function (s) { return wide(s, '500 12px Roboto'); })) + 6, h = n * 15 + 2, m = heart(r);
          for (var i = 0; i < ways.length; i++) {
            var rot = ways[i]; while (rot > 90) rot -= 180; while (rot <= -90) rot += 180;
            var a = rot * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a);
            if (![[-1, -1], [1, -1], [1, 1], [-1, 1], [0, -1], [0, 1]].every(function (q) { return inside([m[0] + ux * q[0] * w / 2 - uy * q[1] * h / 2, m[1] + uy * q[0] * w / 2 + ux * q[1] * h / 2], r); })) continue;
            t.forEach(function (line, j) { var f = (j - (n - 1) / 2) * 15; text([m[0] - uy * f, m[1] + ux * f], line, cls, rot); });
            used = used.concat(spans(m, w, h, rot)); return;
          }
        }
      }
      (l.z || []).forEach(function (z) {
        var say = { B: ['Building area', comma(l.ba) + ' sq ft'], V: ['View corridor', 'no buildings'], N: ['Clear zone', 'no buildings'], E: ['Landscape easement'] }[z[0]];
        if (say) put(pts(z[1]).map(at), say, 'isg-cm__z' + (z[0] === 'B' ? ' is-build' : ''), z[0] === 'E' ? [turn + 90, turn] : tries);
      });
      (l.nc || []).forEach(function (t) { put(pts(t).map(at), ['25 ft, no cutting'], 'isg-cm__z', [turn]); });
    }
    function free(p, w, h) { var b = [p[0] - w / 2, p[1] - h / 2, p[0] + w / 2, p[1] + h / 2]; return b[0] > 3 && b[1] > 3 && b[2] < W - 3 && b[3] < H - (open ? card.offsetHeight : 0) - 3 && !hits(b) ? b : null; }
    /* on the tight overview a price sits level in its own tag, touching its lot */
    function price(o) {
      var t = short(o.live.price), w = wide(t, '800 13px Manrope') + 12, h = 19, r = o.ring.map(at), b = box([].concat.apply([], r)), c = at(o.mid), best = null;
      [[c[0], c[1]], [c[0], b[1] - h / 2 + 2], [c[0], b[3] + h / 2 - 2], [b[2] + w / 2 - 2, c[1]], [b[0] - w / 2 + 2, c[1]], [b[2] + w / 2 - 2, b[1]], [b[0] - w / 2 + 2, b[1]], [b[2] + w / 2 - 2, b[3]], [b[0] - w / 2 + 2, b[3]]].forEach(function (p, i) {
        var f = free(p, w + 4, h + 4); if (!f) return;
        var on = tags2.filter(function (q) { var e = at(q.mid); return q !== o && e[0] > f[0] && e[0] < f[2] && e[1] > f[1] && e[1] < f[3]; }).length, cost = i + on * 20;
        if (!best || cost < best.cost) best = { cost: cost, p: p, f: f };
      });
      if (!best) return; used.push(best.f);
      el('rect', { x: (best.p[0] - w / 2).toFixed(1), y: (best.p[1] - h / 2).toFixed(1), width: w.toFixed(1), height: h, 'class': 'isg-cm__tag' }, tags); text(best.p, t, 'isg-cm__n is-tag');
    }
    function sections() {
      var by = {}; lots.forEach(function (o) { if (o.l.s) (by[o.l.s] = by[o.l.s] || []).push(at(o.mid)); });
      Object.keys(by).forEach(function (s) {
        var a = by[s], c = [a.reduce(function (t, p) { return t + p[0]; }, 0) / a.length, a.reduce(function (t, p) { return t + p[1]; }, 0) / a.length], w = wide(s, '800 13px Manrope') + 14;
        for (var i = 0; i < 15; i++) { var p = [c[0], c[1] + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 7], b = free(p, w, 16); if (b) { used.push(b); text(p, s, 'isg-cm__n is-part'); return; } }
      });
    }
    function lake() {
      var t = data.waterName, w = wide(t, '500 13px Roboto') + 26, best = null, rings = data.water.map(function (q) { return pts(q).map(at); });
      for (var x = w / 2 + 8; x < W - w / 2 - 6; x += 14) for (var y = 16; y < H - 14; y += 14) {
        if (!rings.some(function (r) { return [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 0]].every(function (q) { return inside([x + q[0] * w / 2, y + q[1] * 13], r); }); }) || !free([x, y], w, 20)) continue;
        var m = Math.min(x, W - x, y, H - y); if (!best || m > best.m) best = { m: m, p: [x, y] };
      }
      if (best) { used.push(free(best.p, w, 20)); text(best.p, t, 'isg-cm__w'); }
    }
    function road(r) {
      if (!r[0]) return;
      var p = pts(r[2]).map(at), t = r[0].replace(/^South County/, 'County').replace(/^State Highway/, 'Highway').replace(/^County Highway/, 'County Hwy').replace(/ (Road|Lane|Trail|Drive|Avenue|Boulevard|Circle)$/, function (m, w) { return ' ' + { Road: 'Rd', Lane: 'Ln', Trail: 'Trl', Drive: 'Dr', Avenue: 'Ave', Boulevard: 'Blvd', Circle: 'Cir' }[w]; }), w = wide(t, '400 12px Roboto') + 6, best = null, seg = [0];
      for (var i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
      var len = seg[seg.length - 1]; if (len < w) return;
      function on(d) { for (var i = 1; i < seg.length - 1 && seg[i] < d; i++); var f = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * f, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * f]; }
      for (var d = w / 2; d <= len - w / 2; d += 8) {
        var a = on(d - w / 2), b = on(d + w / 2), ch = Math.hypot(b[0] - a[0], b[1] - a[1]), turn = Math.atan2(b[1] - a[1], b[0] - a[0]), bow = 0;
        for (var q = 1; q < 6; q++) { var m = on(d - w / 2 + w * q / 6); bow = Math.max(bow, Math.abs(-(m[0] - a[0]) * Math.sin(turn) + (m[1] - a[1]) * Math.cos(turn))); }
        if (bow > 5) continue;
        [-1, 1].forEach(function (side) {
          var off = side * (9 + bow + Math.min(12, 9 * k) / 2), c = [(a[0] + b[0]) / 2 - Math.sin(turn) * off, (a[1] + b[1]) / 2 + Math.cos(turn) * off], deg = turn * 180 / Math.PI; if (deg > 90) deg -= 180; if (deg < -90) deg += 180;
          var s = spans(c, w, 14, deg); if (s.some(function (b) { return b[0] < 3 || b[1] < 3 || b[2] > W - 3 || b[3] > H - (open ? card.offsetHeight : 0) - 3 || hits(b); })) return;
          var over = s.filter(function (b) { var g = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; return lots.some(function (o) { return inside(g, o.ring.map(at)); }); }).length;
          var cost = bow + over * 6 + Math.abs(d - len / 2) / len * 3; if (!best || cost < best.cost) best = { cost: cost, c: c, deg: deg, s: s };
        });
      }
      if (best && !(best.cost > 14 && (open || tight))) { text(best.c, t, 'isg-cm__r', best.deg); used = used.concat(best.s); }
    }
    function height(c) {
      var p = pts(c[1]).map(at), t = comma(c[0]) + ' ft', w = wide(t, '400 12px Roboto') + 4;
      for (var i = 2; i < p.length - 2; i++) {
        var m = p[i]; if (m[0] < 30 || m[1] < 14 || m[0] > W - 30 || m[1] > H - 14) continue;
        var g = Math.atan2(p[i + 1][1] - p[i - 1][1], p[i + 1][0] - p[i - 1][0]) * 180 / Math.PI; if (g > 90) g -= 180; if (g < -90) g += 180;
        var s = spans(m, w, 14, g); if (s.some(hits) || lots.some(function (o) { var r = o.ring.map(at); return s.some(function (b) { return away([(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], r) < 10; }); })) continue;
        text(m, t, 'isg-cm__h', g); used = used.concat(s); return;
      }
    }
  }

  function size() {
    var r = host.getBoundingClientRect(); if (r.width < 40 || r.height < 40 || (Math.abs(r.width - W) < 1 && Math.abs(r.height - H) < 1)) return;
    W = r.width; H = r.height; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); host.classList.toggle('is-low', H < 420);
    pick(open);
  }
  if (window.ResizeObserver) new ResizeObserver(size).observe(host); window.addEventListener('resize', size); size();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

  /* two fingers zoom, the names keep their size; one finger scrolls the page, or moves the map once it is zoomed in */
  var touch = {}, start = null;
  function mids() { var a = Object.keys(touch).map(function (i) { return touch[i]; }), r = svg.getBoundingClientRect(); return { n: a.length, x: a.reduce(function (s, p) { return s + p.x; }, 0) / a.length - r.left, y: a.reduce(function (s, p) { return s + p.y; }, 0) / a.length - r.top, d: a.length > 1 ? Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) : 0 }; }
  svg.addEventListener('pointerdown', function (e) { touch[e.pointerId] = { x: e.clientX, y: e.clientY }; var m = mids(); if (m.n === 1) moved = false; start = { m: m, v: view }; });
  svg.addEventListener('pointermove', function (e) {
    if (!touch[e.pointerId] || !start) return; touch[e.pointerId] = { x: e.clientX, y: e.clientY };
    var m = mids(), h = home(), zoomed = view.s > h.s * 1.03;
    if (m.n < 2 && (e.pointerType === 'touch' || !zoomed)) return;
    if (m.n < 2 && Math.hypot(m.x - start.m.x, m.y - start.m.y) < 4) return;
    moved = true; flag(null);
    var s = m.n > 1 && start.m.d ? Math.max(h.s, Math.min(h.s * 12, start.v.s * m.d / start.m.d)) : start.v.s;
    var g = [start.v.x + (start.m.x - W / 2) / start.v.s, start.v.y + (start.m.y - H / 2) / start.v.s];
    view = { s: s, x: g[0] - (m.x - W / 2) / s, y: g[1] - (m.y - H / 2) / s };
    var hx = W / 2 / h.s, hy = H / 2 / h.s, vx = W / 2 / s, vy = H / 2 / s;
    view.x = Math.max(h.x - hx + vx, Math.min(h.x + hx - vx, view.x)); view.y = Math.max(h.y - hy + vy, Math.min(h.y + hy - vy, view.y));
    draw();
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { svg.addEventListener(n, function (e) { delete touch[e.pointerId]; start = Object.keys(touch).length ? { m: mids(), v: view } : null; if (n !== 'pointerup') setTimeout(function () { moved = false; }, 0); }); });

  function take(list) {
    var past = {};
    lots.forEach(function (o) { (o.l.sales || []).forEach(function (s) { (past[s[2]] = past[s[2]] || []).push(o); o.sold.push({ on: s[0], price: s[1], id: s[2] }); }); });
    (list || []).forEach(function (x) {
      var to = match(x), sold = /sold|closed/i.test(x.listingStatus || ''), id = String(x.mlsListingId || '').replace(/[^0-9]/g, '');
      to.forEach(function (o) {
        if (!sold) { if (!o.live || state(x) === 'For sale') o.live = x; return; }
        var old = o.sold.filter(function (s) { return s.id === id; })[0], s = old || { id: id };
        s.on = String(x.soldDateStr || s.on || '').slice(0, 10); s.price = +x.soldPrice > 0 ? +x.soldPrice : s.price || +x.price; s.x = x; s.lots = to.length;
        if (!old) o.sold.push(s);
      });
    });
    lots.forEach(function (o) { o.sold.forEach(function (s) { if (past[s.id]) s.lots = past[s.id].length; }); o.sold.sort(function (a, b) { return a.on < b.on ? 1 : -1; }); });
    draw(); if (open) pick(open);
    host.dispatchEvent(new CustomEvent('isg-cm-ready', { bubbles: true }));
  }
  take([]); lots.forEach(function (o) { o.sold = []; });
  Promise.resolve(feed).then(take, function () { take([]); });
  return { lots: lots, pick: function (i) { pick(i == null ? null : lots[i]); }, size: size, status: status };
}
/* The Area Map: the page's own Mapbox map, opened out past the community. Listings live on the Community Map, so this one filters
   what is around it instead: drive times to the nearest towns, then groceries, dining and so on. Places and times come live from
   Mapbox when a visitor picks them, so there is no list to keep up. */
function isgAreaMap(hm, d) {
  var TOWNS = [['Bayfield', -90.8182, 46.8108], ['Washburn', -90.8948, 46.6733], ['Ashland', -90.8838, 46.5924], ['Duluth', -92.1005, 46.7867]];
  /* the old Washburn hospital is still in the data but closed; places in Minnesota are across the lake, not close by */
  /* label, Mapbox category, farthest miles, most shown, names to keep, names to drop */
  var KINDS = [
    ['Drive Times'],
    ['Groceries', 'supermarket', 32, 8, null, /dollar|garden|tastes of/i],
    ['Dining', 'restaurant', 18, 12, null, null],
    ['Hospital', 'hospital', 45, 3, /hospital|medical center/i, /emergency|clinic|bayfield county memorial/i],
    ['Gas', 'gas_station', 25, 8, null, null],
    ['Marinas', 'marina', 20, 8, /marina/i, /park|association|storage/i],
    ['Golf', 'golf_course', 30, 6, null, null]
  ];
  var c = [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]];
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken), map = null, el = hm, now = -1;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  var bar = mk('div', 'isg-areabar', hm), card = mk('div', 'isg-areacard', hm); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + d.name);
  var keys = KINDS.map(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); return b; });

  function get(url) {
    var id = 'isg-area:' + url, old = null; try { old = sessionStorage.getItem(id); } catch (e) { }
    if (old) return Promise.resolve(JSON.parse(old));
    return fetch('https://api.mapbox.com/' + url + (url.indexOf('?') < 0 ? '?' : '&') + 'access_token=' + token).then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); }).then(function (j) { try { sessionStorage.setItem(id, JSON.stringify(j)); } catch (e) { } return j; });
  }
  function drive(p) {
    return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full').then(function (j) { return j.routes && j.routes[0]; });
  }
  /* a drive under half an hour to the minute, a longer one to the nearest five */
  function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function miles(m) { m /= 1609.344; return (m < 10 ? m.toFixed(1) : Math.round(m)) + ' miles'; }
  function flat(p) { return Math.hypot((p[0] - home[0]) * d.k[0], (p[1] - home[1]) * d.k[1]) / 1609.344; }
  function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
  function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }

  /* the map is made inside the page's own code; it answers a window resize, and that is where it can be picked up */
  function find() {
    if (map || !window.mapboxgl) return map;
    /* the live map may be made after the tabs are, so its box is looked up now and not before */
    el = hm.classList.contains('mapboxgl-map') ? hm : hm.querySelector('.mapboxgl-map') || hm;
    var P = mapboxgl.Map.prototype, was = P.resize;
    P.resize = function () { if (this.getContainer() === el) map = this; return was.apply(this, arguments); };
    window.dispatchEvent(new Event('resize')); P.resize = was; return map;
  }
  function layers() {
    if (map.getSource('isg-area-pts')) return;
    var font = ['Open Sans Regular', 'Arial Unicode MS Regular'];
    map.getStyle().layers.some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
    var none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
    map.addSource('isg-area-way', none); map.addSource('isg-area-pts', none); map.addSource('isg-area-home', { type: 'geojson', data: pt(home, { name: d.name }) });
    map.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0C0F24', 'line-width': 3 } });
    map.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', paint: { 'circle-radius': 7, 'circle-color': '#0C0F24', 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } });
    map.addLayer({ id: 'isg-area-home', type: 'circle', source: 'isg-area-home', paint: { 'circle-radius': 7, 'circle-color': '#fff', 'circle-stroke-color': '#0C0F24', 'circle-stroke-width': 4 } });
    [['isg-area-homename', 'isg-area-home'], ['isg-area-names', 'isg-area-pts']].forEach(function (q) {
      map.addLayer({ id: q[0], type: 'symbol', source: q[1], layout: { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 13, 'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': 1, 'text-justify': 'auto', 'text-max-width': 11 }, paint: { 'text-color': '#0C0F24', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
    });
    ['isg-area-pts', 'isg-area-names'].forEach(function (id) {
      map.on('click', id, function (e) { if (e.features[0]) tell(e.features[0].properties, e.features[0].geometry.coordinates); });
      map.on('mouseenter', id, function () { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', id, function () { map.getCanvas().style.cursor = ''; });
    });
  }
  function frame(list) {
    var b = new mapboxgl.LngLatBounds(home, home); list.forEach(function (p) { b.extend(p); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: small ? { top: 34, bottom: 90, left: 40, right: 100 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 13, duration: 700 });
  }
  function say(name, sub, row) {
    card.innerHTML = ''; card.classList.toggle('is-on', !!name); if (!name) return;
    mk('b', '', card, name); if (sub) mk('span', '', card, sub); if (row) mk('i', '', card, row);
  }
  function tell(q, at) {
    var turn = now; say(q.title || q.name, q.where || '', q.row || '');
    if (q.row) return;
    drive(at).then(function (r) { if (!r || turn !== now) return; set('isg-area-way', [{ type: 'Feature', geometry: r.geometry, properties: {} }]); say(q.title || q.name, q.where || '', time(r.duration) + ' drive, ' + miles(r.distance)); }).catch(function () { });
  }
  function choose(i) {
    now = i; keys.forEach(function (b, j) { b.classList.toggle('is-on', i === j); b.setAttribute('aria-pressed', i === j); });
    say(); set('isg-area-way', []); set('isg-area-pts', []); var k = KINDS[i];
    if (!k[1]) return Promise.all(TOWNS.map(function (t) { return drive([t[1], t[2]]).catch(function () { return null; }); })).then(function (all) {
      if (now !== i) return; var ok = TOWNS.map(function (t, j) { return [t, all[j]]; }).filter(function (q) { return q[1]; });
      set('isg-area-way', ok.map(function (q) { return { type: 'Feature', geometry: q[1].geometry, properties: {} }; }));
      set('isg-area-pts', ok.map(function (q) { return pt([q[0][1], q[0][2]], { name: q[0][0] + String.fromCharCode(10) + time(q[1].duration), title: q[0][0], row: time(q[1].duration) + ' drive, ' + miles(q[1].distance) }); }));
      frame(TOWNS.map(function (t) { return [t[1], t[2]]; }));
    });
    get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
      if (now !== i) return; var had = {};
      var list = (j.features || []).filter(function (f) { var n = f.properties.name, p = f.geometry.coordinates, a = f.properties.address || n, x = f.properties.context || {}; if (had[n] || had[a] || (x.region && x.region.region_code !== 'WI') || (k[4] && !k[4].test(n)) || (k[5] && k[5].test(n)) || flat(p) > k[2]) return false; had[n] = had[a] = 1; return true; })
        .sort(function (a, b) { return flat(a.geometry.coordinates) - flat(b.geometry.coordinates); }).slice(0, k[3]);
      set('isg-area-pts', list.map(function (f) { return pt(f.geometry.coordinates, { name: f.properties.name, where: [f.properties.address, (f.properties.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }); }));
      if (list.length) frame(list.map(function (f) { return f.geometry.coordinates; })); else say('Nothing close by');
    }).catch(function () { if (now === i) say('Could not load this list'); });
  }
  return {
    open: function () {
      hm.classList.add('isg-cmarea');
      /* a source can only be added once the style is in; asking the map whether it is ready also says no while tiles load */
      var tries = 0; (function go() { try { if (!find()) throw 0; map.setMaxBounds(null); map.setMinZoom(5); layers(); } catch (e) { if (++tries < 80) setTimeout(go, 150); return; } if (now < 0) choose(0); })();
    }
  };
}
/* Subdivision pages: the hero map gets two views, Community Map (the lots) and Area Map (the page's own Mapbox map).
   PAGES names the pages that have a lot file in community/. LIVE false keeps it to browsers that opened a page with #cmap (#cmap-off ends it). */
(function () {
  var LIVE = false, PAGES = { '/wi/bayfield/bolder-pointe': 'bolder-pointe', '/wi/bayfield/apostle-highlands': 'apostle-highlands', '/wi/bayfield/brickyard-creek': 'brickyard-creek', '/wi/cornucopia/sawgrass': 'sawgrass' };
  var here = location.pathname.replace(/[/]+$/, ''), slug = PAGES[here];
  if (!slug) return;
  try {
    if (location.hash === '#cmap') localStorage.setItem('isg-cmap', '1');
    if (location.hash === '#cmap-off') localStorage.removeItem('isg-cmap');
    if (!LIVE && !localStorage.getItem('isg-cmap')) return;
  } catch (e) { if (!LIVE) return; }
  var BASE = window.ISG_COMMUNITY_BASE || (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var data = fetch(BASE + slug + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });

  function listings() {
    var place = ((window.ISG && ISG.PLACES) || {})[here + '/'];
    if (!place || !place.ring) return Promise.resolve([]);
    var q = '&condition=' + encodeURIComponent(JSON.stringify({ location: { mapPath: place.ring } })) + '&pageSize=100&page=1&currPage=1&listingSort=RELEVANCE&timezone=GMT-0500&listingType=';
    return Promise.all(['all-listing', 'sold-listing'].map(function (t) {
      return fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=/search/realTimeListings' + q + t).then(function (r) { return r.json(); }).then(function (r) { var d = r.data || r; return (d.data || d).listings || []; }).catch(function () { return []; });
    })).then(function (a) { return a[0].concat(a[1]); });
  }

  function build(d, hm) {
    var st = document.createElement('style'); st.id = 'isg-community-css'; st.textContent = CSS; document.head.appendChild(st);
    var area = isgAreaMap(hm, d);
    /* a section, because the page stays hidden until its sections, headings and images hold still */
    var host = document.createElement('section'); host.className = 'isg-cmhost'; hm.appendChild(host);
    var tabs = document.createElement('div'); tabs.className = 'isg-wtabs isg-cmtabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', 'Map view');
    /* the live map's pins and key sit above anything laid over them, so they are out of sight while the lots show */
    var on = [['Community Map', true], ['Area Map', false]].map(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = t[0];
      b.addEventListener('click', function () { show(t[1]); }); tabs.appendChild(b); return b;
    });
    function show(lots) {
      host.style.display = lots ? '' : 'none'; hm.classList.toggle('isg-cmon', lots);
      on.forEach(function (b, i) { b.classList.toggle('is-on', !i === lots); b.setAttribute('aria-pressed', !i === lots); });
      if (lots) hm.classList.remove('isg-cmarea'); else area.open();
    }
    var bare = !hm.classList.contains('isg-heromap');
    /* the page's phone fit moves the map between the text and the buttons; the names go with it */
    function seat() {
      var phone = bare || matchMedia('(max-width: 767px)').matches; hm.classList.toggle('isg-cmin', phone);
      if (phone ? tabs.parentNode !== hm : hm.nextSibling !== tabs) { if (phone) hm.appendChild(tabs); else hm.parentNode.insertBefore(tabs, hm.nextSibling); }
    }
    seat(); window.addEventListener('resize', seat);
    new MutationObserver(seat).observe(hm.parentNode, { childList: true });
    show(true);
    var map = window.ISG_COMMUNITY = isgCommunityMap(host, d, listings()), sec = lotList(d, map, function (i) {
      show(true); map.pick(i); hm.scrollIntoView({ block: 'center' });
    });
    if (sec) host.addEventListener('isg-cm-ready', sec);
  }
  /* the same lots as a list, with what the recorded documents say about owning there */
  function lotList(d, map, go) {
    var after = document.querySelector('.isg-sec-forsale') || document.querySelector('.isg-sec-nav'); if (!after) return null;
    function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
    function comma(n) { return String(n).replace(/([0-9])(?=([0-9]{3})+(?![0-9]))/g, '$1,'); }
    var sec = mk('div', 'isg-sec isg-cmlots cbl cbl__block'), box = mk('div', 'cbl__container container', sec); sec.id = 'isg-sec-lots';
    mk('h2', 'cb-title h2', box, (d.heading || 'Lots') + ' in ' + d.name).setAttribute('aria-level', '2');
    if (d.facts) { var g = mk('div', 'isg-cmfacts', box); d.facts.forEach(function (f) { var c = mk('div', 'isg-cmfact', g); if (d.facts.length < 4) g.classList.add('is-rows'); mk('div', 'isg-cm__k', c, f[0]); mk('div', 'isg-cm__v', c, f[1]); }); }
    var built = d.lots.some(function (l) { return l.ba; }), up = d.lots.some(function (l) { return l.up; });
    var tb = mk('table', 'isg-cmtable', box), hr = mk('tr', '', mk('thead', '', tb)), body = mk('tbody', '', tb);
    [[d.lots.some(function (l) { return l.n; }) ? 'Lot' : 'Address', ''], ['Lot size', ''], built ? ['Building area', ''] : null, up ? ['Above lake', 'is-wide'] : null, ['Status', '']].forEach(function (h) { if (h) mk('th', h[1], hr, h[0]).setAttribute('scope', 'col'); });
    var rows = map.lots.map(function (o, i) {
      var l = o.l, tr = mk('tr', '', body), c = mk('td', 'isg-cmlot', tr), b = mk('button', '', c, o.name); b.type = 'button';
      var sub = [l.n ? l.addr : '', l.s ? (/^[0-9]+$/.test(l.s) ? (l.addr ? '' : 'Survey map ' + l.s) : l.s) : ''].filter(Boolean).join(', '); if (sub) mk('span', '', c, sub);
      mk('td', '', tr, l.ac.toFixed(2) + ' ac'); if (built) mk('td', '', tr, l.ba ? comma(l.ba) + ' sq ft' : ''); if (up) mk('td', 'is-wide', tr, l.up ? comma(l.up) + ' ft' : '');
      var st = mk('td', 'isg-cmst', tr); tr.addEventListener('click', function () { go(i); }); return { o: o, tr: tr, st: st, i: i };
    });
    /* a long plat opens on what is for sale and what sold last, the rest behind one button */
    var MOST = 30, FIRST = 12, all = rows.length <= MOST;
    if (!all) { var more = mk('button', 'isg-cmmore', box, 'Show All ' + rows.length + ' Lots'); more.type = 'button'; more.addEventListener('click', function () { all = true; more.remove(); order(); }); }
    after.parentNode.insertBefore(sec, after.nextSibling);
    function order() {
      function last(r) { return r.o.sold[0] ? String(r.o.sold[0].on) : ''; }
      /* for sale first, then the order on the map */
      rows.slice().sort(function (a, b) { return !!b.o.live - !!a.o.live || (all ? 0 : last(b) > last(a) ? 1 : last(b) < last(a) ? -1 : 0) || a.i - b.i; }).forEach(function (r, n) { r.st.textContent = map.status(r.o); r.tr.classList.toggle('is-live', !!r.o.live); r.tr.style.display = all || n < FIRST ? '' : 'none'; body.appendChild(r.tr); });
    }
    return order;
  }
  function start() {
    var n = 0;
    data.then(function (d) {
      if (!d) return;
      (function look() {
        /* the older pages keep their map in its own section, and phones lift it into the hero */
        var hm = document.querySelector('.isg-sec-hero .isg-heromap') || document.querySelector('.isg-sec .isg-maplist-map.mapboxgl-map');
        if (hm) return build(d, hm);
        if (++n < 100) setTimeout(look, 100);
      })();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();

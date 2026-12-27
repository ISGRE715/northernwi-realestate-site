/* The towns and the ZIP code lines of a lake map (Alex 2026-12-27, on Turtle-Flambeau: "you should have a point on the map for mercer proper. your mercer 54547 label is just kind
   of out there randomly and the dotted line on the map is not labeled. this goes for all maps"). A town's name stands at the town itself, beside its point; a ZIP code area is named
   along its line, each side on its own side. Nothing is written in the middle of an area any more.
   Points: the town itself (USGS place names), never the middle of its census area, in the maps' own metres. Barnes has none there, so it has its line only. */
var ISG_TOWNS = 'Almena:360935,551275;Ashland:452300,680261;Barron:375284,549205;Barronett:364672,575638;Bayfield:457577,704464;Birchwood:398794,578161;Brantwood:511010,565469;Bruce:420453,554497;Brule:399143,676700;Butternut:482028,615609;Cable:420326,637970;Cameron:383519,549822;Catawba:478627,562677;Chetek:390589,539170;Clam Lake:450332,632654;Clayton:349858,542059;Clear Lake:341773,533443;Comstock:357808,558114;Conrath:438725,546367;Cornucopia:436000,709507;Couderay:418440,592157;Cumberland:362321,564057;Dallas:377604,533336;Danbury:336408,617515;Drummond:423183,652249;Exeland:423092,577914;Fifield:487245,600768;Foxboro:344435,671991;Frederic:327790,579133;Glen Flora:450149,558419;Glidden:475315,629210;Gordon:381360,643052;Grand View:434752,655477;Grantsburg:311439,592705;Hawkins:463771,560415;Hawthorne:377226,671619;Hayward:405071,616563;Herbster:423833,707312;Hertel:350991,595083;Highbridge:463387,657511;Holcombe:432276,528486;Hurley:505669,664031;Iron Belt:495063,658598;Iron River:412067,677723;Kennan:474157,562153;La Pointe:459952,700917;Lac du Flambeau:528360,610687;Ladysmith:433692,554979;Lake Nebagamon:389600,672663;Maple:388178,681009;Marengo:457229,661316;Mason:438576,662949;Mellen:469118,650426;Mercer:515159,632438;Minong:378948,626710;Montreal:501099,661632;New Auburn:397627,526805;Ogema:496679,552274;Ojibwa:433210,592211;Park Falls:485766,606854;Phillips:488827,580417;Poplar:382165,680487;Port Wing:414141,701061;Prairie Farm:364466,531211;Prentice:497635,563658;Radisson:425039,589096;Rice Lake:384215,560644;Ridgeland:371136,527316;Sarona:379385,583537;Saxon:488198,668942;Sheldon:445061,537888;Shell Lake:370206,586897;Siren:334925,593006;Solon Springs:379789,654917;South Range:368106,683515;Spooner:373233,596062;Springbrook:389158,609722;Stone Lake:400384,598036;Superior:359205,696288;Tony:442428,557087;Trego:378742,604516;Turtle Lake:352309,548997;Upson:488703,655139;Washburn:451551,689249;Webster:336284,603162;Weyerhaeuser:409810,550974;Winter:441400,594513';
/* The counties across the outer lines: the page's record leaves them out, so their side of the line had no name. Boxes in metres, for a spot well over the line; the middle says which side */
var ISG_OUTER = [['Vilas County', 516897, 602938, 603002, 647937], ['Oneida County', 516879, 565719, 594135, 602265], ['Lincoln County', 516854, 516282, 564831, 563654], ['Taylor County', 447528, 506284, 516085, 545354], ['Chippewa County', 389638, 487819, 447072, 536491], ['Dunn County', 349606, 468760, 388853, 528195], ['Polk County', 293058, 528549, 351936, 588112]];
function isgPlaces(svg, map, wtm) {
  var pj = map.pj, W = map.W || map.w, H = map.HH || map.h, me = { towns: [], seen: 0, zips: [], pts: [] }, areas = null;
  function on(x, y) { return [(x - pj[0]) * pj[2], (pj[1] - y) * pj[2]]; }
  ISG_TOWNS.split(';').forEach(function (t) { var a = t.split(':'), q = a[1].split(','), p = on(+q[0], +q[1]); if (p[0] > 0 && p[0] < W && p[1] > 0 && p[1] < H) me.towns.push({ name: a[0], p: p }); });
  function steps(d) {
    return String(d || '').split('M').slice(1).map(function (t) {
      var n = t.replace(/[lz]/g, ' ').replace(/-/g, ' -').trim().split(/[ ,]+/).map(Number), x = 0, y = 0, o = [];
      for (var i = 0; i + 1 < n.length; i += 2) { x += n[i]; y += n[i + 1]; o.push([x, y]); }
      return o;
    });
  }
  /* the ZIP code areas in and around the map, from the county maps the page has loaded, laid on this map as the page lays their lines */
  function load() {
    var rec = window.ISG && ISG.water && ISG.water.rec, all = [], C = window.ISG && ISG.COUNTIES;
    if (!rec || !C || !wtm) return null;
    var ready = (rec.counties || []).map(function (c) { var o = C[c.toLowerCase().replace(/ /g, '-') + '-county']; if (o) o.isgName = c.replace(/ County$/, '') + ' County'; return o; }).filter(function (c) { return c && c.m && c.m.pj; });
    if (!ready.length) return null;
    ready.forEach(function (c) {
      var n = c.m.pj, a = n[3] / 111320;
      function at(p) { var q = wtm(n[1] - (p[1] + n[5] * a) / n[3], (p[0] + n[4] * a) / (n[2] * n[3]) + n[0]); return on(q[0], q[1]); }
      (c.m.z || []).forEach(function (z) {
        var rs = steps(z[2]).map(function (r) { return r.map(at); }), b = [1e9, 1e9, -1e9, -1e9];
        rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
        if (b[0] < W && b[2] > 0 && b[1] < H && b[3] > 0) all.push({ name: z[1], zip: z[0], county: c.isgName, rings: rs, b: b });
      });
    });
    return all;
  }
  function area(p) {
    for (var n = 0; n < areas.length; n++) {
      var z = areas[n], c = false; if (p[0] < z.b[0] || p[0] > z.b[2] || p[1] < z.b[1] || p[1] > z.b[3]) continue;
      z.rings.forEach(function (r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; });
      if (c) return z;
    }
    return null;
  }
  /* the line is drawn as many short pieces: they are joined end to end, and broken where three areas meet */
  function chains(lines) {
    var by = {}, out = [], left = [];
    function key(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
    lines.forEach(function (l) { var e = { l: l }; left.push(e); [l[0], l[l.length - 1]].forEach(function (p) { (by[key(p)] = by[key(p)] || []).push(e); }); });
    function grow(pts) {
      for (;;) {
        var end = pts[pts.length - 1], q = by[key(end)] || [], next = q.length === 2 ? q.filter(function (e) { return !e.done; })[0] : null; if (!next) return pts;
        next.done = 1; var l = key(next.l[0]) === key(end) ? next.l : next.l.slice().reverse(); for (var i = 1; i < l.length; i++) pts.push(l[i]);
      }
    }
    left.forEach(function (e) { if (e.done) return; e.done = 1; out.push(grow(grow(e.l.slice()).reverse())); });
    return out;
  }
  /* once the page has its towns' data and has drawn the lines. Says how many lines there are, so a map laid out before that is laid out again */
  me.count = function () { return svg.querySelectorAll('.isg-wzl').length; };
  me.load = function () {
    var es = [].slice.call(svg.querySelectorAll('.isg-wzl')), had = es.map(function (e) { return e.getAttribute('d').length; }).join(); if (had === me.had) return me;
    areas = areas || load(); if (!areas) return me;
    me.had = had; me.zips = []; me.pts = [];
    me.towns.forEach(function (t) { var z = area(t.p); t.zip = z && z.name === t.name ? z.zip : ''; });
    var by = {}, drawn = '';
    chains([].concat.apply([], es.map(function (e) { return e.getAttribute('d').split('M').slice(1).map(function (t) { return t.replace(/L/g, ' ').trim().split(/[ ,]+/).map(Number).reduce(function (o, n, i) { if (i % 2) o[o.length - 1].push(n); else o.push([n]); return o; }, []); }); }))).forEach(function (l) {
      if (l.length < 2) return;
      me.pts.push(l); drawn += 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L');
      /* what lies on either side: asked at several spots, 150 m off the line */
      var votes = {}, off = 150 * pj[2];
      for (var s = 1; s < 8; s++) {
        var i = Math.min(l.length - 1, Math.max(1, Math.round(l.length * s / 8))), a = l[i - 1], b = l[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
        [1, -1].forEach(function (u) { var z = area([x - (b[1] - a[1]) / d * off * u, y + (b[0] - a[0]) / d * off * u]); if (z) { var n = z.name + ' ' + z.zip; votes[n] = (votes[n] || 0) + 1; } });
      }
      Object.keys(votes).sort(function (p, q) { return votes[q] - votes[p]; }).slice(0, 2).forEach(function (n) { if (votes[n] > 1) (by[n] = by[n] || []).push(l); });
    });
    /* one line, dashed all along. In loose pieces each piece began its own dash, so a winding stretch looked like a creek */
    es.forEach(function (e, i) { e.setAttribute('d', i ? '' : drawn); }); me.had = es.map(function (e) { return e.getAttribute('d').length; }).join();
    Object.keys(by).forEach(function (n) { me.zips.push({ name: n, lines: by[n], holds: function (p) { var z = area(p); return !!z && z.name + ' ' + z.zip === n; } }); });
    return me;
  };
  /* the lines again, without the pieces that found no name (step: 3 px on screen, in the map's units) */
  me.draw = function (bare, step) {
    var key = bare.map(function (l) { return l[0].map(Math.round) + ' ' + l[l.length - 1].map(Math.round); }).join(), e = svg.querySelector('.isg-wzl'); if (!e || !me.pts.length || key === (me.bare || '')) return;
    me.bare = key;
    var gone = {}, g = step * 2;
    function cell(p) { return Math.floor(p[0] / g) + ' ' + Math.floor(p[1] / g); }
    bare.forEach(function (l) { l.forEach(function (p) { (gone[cell(p)] = gone[cell(p)] || []).push(p); }); });
    function hit(p) { for (var x = -1; x < 2; x++) for (var y = -1; y < 2; y++) if ((gone[cell([p[0] + x * g, p[1] + y * g])] || []).some(function (q) { return Math.hypot(q[0] - p[0], q[1] - p[1]) < step * 1.2; })) return true; return false; }
    var d = '';
    me.pts.forEach(function (l) {
      if (!bare.length) { d += 'M' + l.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('L'); return; }
      var pen = false;
      for (var i = 0; i < l.length; i++) {
        var p = l[i], q = l[i + 1] || p, n = q === p ? 1 : Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / step)), was = false;
        for (var j = 0; j < n; j++) { var c = [p[0] + (q[0] - p[0]) * j / n, p[1] + (q[1] - p[1]) * j / n], h = hit(c); if (h) { pen = false; } else if (!pen || j === 0 || was) { d += (pen ? 'L' : 'M') + c[0].toFixed(1) + ' ' + c[1].toFixed(1); pen = true; } was = h; if (!h && j < n - 1 && hit([p[0] + (q[0] - p[0]) * (j + 1) / n, p[1] + (q[1] - p[1]) * (j + 1) / n])) d += 'L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1); }
      }
    });
    e.setAttribute('d', d || 'M0 0'); me.had = [].map.call(svg.querySelectorAll('.isg-wzl'), function (e) { return e.getAttribute('d').length; }).join();
  };
  /* the county a spot lies in, by its ZIP code areas (each county's areas end at its own line). '' where the page has no areas */
  me.county = function (p) { var z = areas && area(p); return z ? z.county : ''; };
  /* the county over an outer line, for a spot well past it */
  me.outer = function (p) { var x = p[0] / pj[2] + pj[0], y = pj[1] - p[1] / pj[2]; return ISG_OUTER.filter(function (o) { return x > o[1] && x < o[3] && y > o[2] && y < o[4]; })[0]; };
  return me;
}

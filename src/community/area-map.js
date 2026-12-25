/* The Area Map: what is around a community. On a computer it opens across the whole row, over the text, with a list and a search box
   beside the map, the same look as What's Nearby on listing pages; the X at its top left closes it. On a phone it is the page's own
   map in place, with the choices under it. Places, drive times and schools are read live with the same tables and rules as
   src/listing-more/area.js: change a rule in both. */
function isgAreaMap(hm, d, back) {
  /* name, lng, lat, 1 = a city of 25,000 or more */
  var TOWNS = [['Bayfield', -90.8182, 46.8108], ['Washburn', -90.8948, 46.6733], ['Ashland', -90.8838, 46.5924], ['Duluth', -92.1005, 46.7867, 1],
    ['Superior', -92.1041, 46.7208], ['Hayward', -91.4846, 46.0130], ['Spooner', -91.8893, 45.8225], ['Rice Lake', -91.7382, 45.5061], ['Barron', -91.8491, 45.4013],
    ['Cumberland', -92.0194, 45.5322], ['Chetek', -91.6510, 45.3141], ['Ladysmith', -91.1040, 45.4630], ['Park Falls', -90.4416, 45.9344], ['Phillips', -90.4005, 45.6966],
    ['Ironwood', -90.1710, 46.4547], ['Medford', -90.3401, 45.1386], ['Minocqua', -89.7112, 45.8713], ['Eagle River', -89.2443, 45.9172], ['Rhinelander', -89.4121, 45.6366],
    ['Tomahawk', -89.7293, 45.4711], ['Merrill', -89.6835, 45.1805], ['Antigo', -89.1523, 45.1402], ['Crandon', -88.9029, 45.5719], ['Grantsburg', -92.6824, 45.7763],
    ['Siren', -92.3810, 45.7858], ['St. Croix Falls', -92.6402, 45.4099], ['Amery', -92.3621, 45.3069], ['Menomonie', -91.9193, 44.8755], ['Chippewa Falls', -91.3929, 44.9369],
    ['Eau Claire', -91.4985, 44.8113, 1], ['Wausau', -89.6301, 44.9591, 1], ['Marshfield', -90.1718, 44.6688], ['Stevens Point', -89.5746, 44.5236, 1], ['Green Bay', -88.0133, 44.5133, 1], ['Minneapolis', -93.2650, 44.9778, 1]];
  /* smaller towns, only for a page whose own town is one of them: the page's own town always leads the list (Alex 2026-12-23: "why is cable not the first town on that drive time thing?") */
  var SMALL = [["Almena",-92.0381,45.4148],["Barnes",-91.4891,46.3107],["Barronett",-91.9938,45.6363],["Birchwood",-91.5507,45.6577],["Brantwood",-90.1146,45.5539],["Bruce",-91.2793,45.4636],["Brule",-91.571,46.5584],["Butternut",-90.4976,46.0133],["Cable",-91.2937,46.2012],["Cameron",-91.7397,45.4037],["Catawba",-90.5335,45.537],["Clam Lake",-90.9037,46.1618],["Clayton",-92.1644,45.3276],["Clear Lake",-92.2679,45.2481],["Comstock",-92.0751,45.4776],["Conrath",-91.0357,45.3841],["Cornucopia",-91.108,46.8567],["Couderay",-91.2966,45.7974],["Dallas",-91.8145,45.2581],["Danbury",-92.3765,46.0096],["Drummond",-91.25,46.3437],["Exeland",-91.2413,45.6675],["Fifield",-90.4221,45.8798],["Foxboro",-92.2881,46.4986],["Frederic",-92.4626,45.6528],["Glen Flora",-90.8934,45.497],["Glidden",-90.5721,46.1346],["Gordon",-91.7994,46.2399],["Grand View",-91.1035,46.3679],["Hawkins",-90.7173,45.5119],["Hawthorne",-91.8608,46.503],["Herbster",-91.242,46.8422],["Hertel",-92.175,45.809],["Highbridge",-90.7343,46.3891],["Holcombe",-91.1189,45.2232],["Hurley",-90.2087,46.4454],["Iron Belt",-90.3192,46.4031],["Iron River",-91.4001,46.5794],["Kennan",-90.5869,45.5301],["La Pointe",-90.7867,46.779],["Lac du Flambeau",-89.8967,45.9624],["Lake Nebagamon",-91.7043,46.4977],["Maple",-91.7207,46.5896],["Marengo",-90.8082,46.422],["Mason",-91.0598,46.4362],["Mellen",-90.6605,46.3241],["Mercer",-90.0416,46.1614],["Minong",-91.8258,46.099],["Montreal",-90.2418,46.4331],["New Auburn",-91.5662,45.1987],["Ogema",-90.3003,45.4567],["Ojibwa",-91.1167,45.7981],["Poplar",-91.7824,46.5818],["Port Wing",-91.3805,46.7757],["Prairie Farm",-91.98,45.2363],["Prentice",-90.2951,45.5417],["Radisson",-91.2172,45.7674],["Ridgeland",-91.8981,45.198],["Sarona",-91.8065,45.7111],["Saxon",-90.4098,46.4941],["Sheldon",-90.9567,45.312],["Shell Lake",-91.9099,45.7264],["Solon Springs",-91.8293,46.3479],["South Range",-91.9835,46.6081],["Springbrook",-91.6889,45.9468],["Stone Lake",-91.552,45.8388],["Tony",-90.9972,45.4803],["Trego",-91.8332,45.9052],["Turtle Lake",-92.15,45.3906],["Upson",-90.407,46.3688],["Webster",-92.3626,45.8798],["Weyerhaeuser",-91.4152,45.4255],["Winter",-91.0129,45.8221]];
  /* airports with airline flights, the same table as What's Nearby on listing pages; the two nearest show, then Minneapolis */
  var AIR = [['Duluth (DLH)', -92.1801, 46.8380], ['Ironwood (IWD)', -90.1350, 46.5246], ['Rhinelander (RHI)', -89.4602, 45.6253],
    ['Eau Claire (EAU)', -91.4812, 44.8606], ['Wausau, Mosinee (CWA)', -89.6718, 44.7843], ['Green Bay (GRB)', -88.1241, 44.4933], ['Minneapolis (MSP)', -93.2107, 44.8831]];
  /* label, Mapbox category, farthest miles, names to keep, names to drop */
  var KINDS = [['Drive Times'], ['Schools'],
    /* Mapbox files BP and Amoco gas stations that take Kroger fuel points as Kroger supermarkets */
    ['Groceries', 'supermarket', 32, null, /dollar|garden|tastes of|^kroger|ice machine|salsa|farm stand|produce stand/i],
    ['Hardware', 'hardware_store', 45, /hardware|hank|true value|do it best|fleet|lumber|building center|home center|harbor freight|northern tool/i, /bissell|rug doctor|menards|home depot|lowe.?s|re-?builders/i],
    ['Dining', 'restaurant', 18, null, null],
    ['Hospital', 'hospital', 45, /hospital|medical center/i, /emergency|animal|veterinar|pet |bayfield county memorial|urgent care|:| md$|stroke|sleep|pathology|behavioral|trauma/i],
    ['Gas', 'gas_station', 25, null, null],
    ['Marinas', 'marina', 20, /marina/i, /park|association|storage/i],
    ['Golf', 'golf_course', 30, null, null]];
  function kind(name) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i][0] === name) return i; }
  /* pins Mapbox drops far from the store's own address, by street number and town. Found 2026-12-23 by checking all 1,042 addresses these lists can show
     in our area against Mapbox's own address lookup; only these three were off. How to run it again: src/listing-more/README. */
  var MOVED = { '5159n|winter': [-91.0117, 45.8217], '11602|presque isle': [-89.7290, 46.2441], '11679|grantsburg': [-92.5835, 45.7714] };
  /* never shown, whatever list they turn up in (Alex 2026-12-22) */
  var NEVER = /smoke ?shop|tobacco|vape|vapor|cigar|liquor/i;
  /* the big home stores, however far, as long as the drive is under two hours (Alex 2026-12-22) */
  var BIG = [['Menards', /^menards/i], ['The Home Depot', /^the home depot/i], ["Lowe's", /^lowe.?s( home improvement)?$/i]], BIGMAX = 7200;
  function calm(a) { return a && a === a.toUpperCase() ? a.replace(/[A-Z]{3,}/g, function (w) { return w.charAt(0) + w.slice(1).toLowerCase(); }) : a; }
  var DPI = 'https://services8.arcgis.com/o4NJgD3NfeHnWy06/arcgis/rest/services/';
  var c = [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]], cos = Math.cos(home[1] * Math.PI / 180);
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
  var row = hm.closest('.cbl__row') || hm.parentNode, calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var maps = {}, map = null, el = null, wide = false, now = -1, mode = '', turn = 0, shown = [], keys = [], ui = null;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function choices(bar) {
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + d.name);
    KINDS.forEach(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); keys.push([i, b]); });
  }
  /* phones and upright tablets: the map, one row of names under it, and the lists as pages the thumb swipes through, all in one screen
     (Alex 2026-12-23: "Make the list of places under the map swipable ... like a carousel", "make map + list 1 viewport or it gets a scroll on the list"). The look is the one he approved on What's Nearby:
     arrows, names, a dot a category, cards */
  var foot = mk('div', 'isg-areafoot', hm), head = mk('div', 'isg-areahead', foot); arrow('Previous category', 'M15 5l-7 7 7 7', -1);
  var bar = mk('div', 'isg-areabar', head); arrow('Next category', 'M9 5l7 7-7 7', 1);
  var dots = mk('div', 'isg-areadots', foot), side = mk('div', 'isg-areapages', foot), pages = []; dots.setAttribute('aria-hidden', 'true'); KINDS.forEach(function () { mk('i', '', dots); }); choices(bar);
  function arrow(say, d, by) {
    var b = mk('button', 'isg-areaarrow', head); b.type = 'button'; b.setAttribute('aria-label', say); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
    b.addEventListener('click', function () { choose((Math.max(0, now) + by + KINDS.length) % KINDS.length); });
  }
  /* one card a category, its neighbors showing at both edges */
  function step() { return pages[1].el.offsetLeft - pages[0].el.offsetLeft; }

  function get(url, abs) {
    var id = 'isg-area:' + url, old = null; try { old = sessionStorage.getItem(id); } catch (e) { }
    if (old) return Promise.resolve(JSON.parse(old));
    return fetch(abs ? url : 'https://api.mapbox.com/' + url + (url.indexOf('?') < 0 ? '?' : '&') + 'access_token=' + token).then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); })
      .then(function (j) { if (j.error) throw Error('service'); try { sessionStorage.setItem(id, JSON.stringify(j)); } catch (e) { } return j; });
  }
  function flat(p) { return Math.hypot((p[0] - home[0]) * 69.17 * cos, (p[1] - home[1]) * 69.05); }
  function drive(p) {
    return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full&exclude=ferry')
      .then(function (j) { return j.routes && j.routes[0] || null; }).catch(function () { return null; });
  }
  function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
  /* drive to each, quickest first; a place across water, near on the map and far by road, is dropped */
  /* Madeline Island is a ferry ride away, which no drive time shows (Mapbox gives La Pointe 14 minutes from Bayfield), so it stays off a mainland list */
  function timed(places) {
    places = places.filter(function (p) { return !/(^|, )La Pointe$/i.test(p.sub || ''); });
    return Promise.all(places.map(function (p) { return drive(p.at).then(function (r) { p.route = r; return p; }); })).then(function (all) {
      var some = all.some(function (p) { return p.route; });
      return all.filter(function (p) { return p.route ? p.own || p.route.distance / 1609.344 < flat(p.at) * 3 + 6 : !some; }).sort(function (a, b) { return (b.own || 0) - (a.own || 0) || (a.route && b.route ? a.route.duration - b.route.duration : flat(a.at) - flat(b.at)); });
    });
  }
  /* One store is one row, at its own address. Mapbox lists many stores two or three times: under their own name and under the co-op, fuel brand
     or old name. Same street number in the same town is the same store, and its own name wins. Restaurants are left alone: two can share a building. */
  function rank(n) { return /^(hardware hank|ace hardware)$/i.test(n) ? 1 : /^true value$/i.test(n) ? 2 : /^do it best/i.test(n) ? 3 : /^(bp|amoco|cenex|citgo.*|mobil|shell|sunoco|exxon|marathon|holiday station.*)$|gas station$|lp gas|^atm/i.test(n) ? 2 : /^flambeau/i.test(n) ? 3 : /^er -|memorial|sacred heart|maintenance|storage/i.test(n) ? 2 : /^(essentia|aspirus|tamarack|marshfield)/i.test(n) ? -1 : 0; }
  function door(p) { var m = String(p.address || '').match(/^[A-Z]*[0-9]+[A-Z]?(?![A-Za-z])/i); return m ? m[0].toLowerCase() + '|' + (p.place_formatted || '').split(',')[0].toLowerCase() : ''; }
  function places(k) {
    return get('search/searchbox/v1/category/' + k[1] + '?proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=25&country=us&language=en').then(function (j) {
      var out = [], had = {};
      (j.features || []).map(function (f) {
        var p = f.properties, d = door(p);
        return { name: String(p.name).replace(/^ER - /, ''), rank: rank(p.name) + (d ? 0 : 4), cat: (p.poi_category || []).slice(0, 1), at: MOVED[d] || f.geometry.coordinates, door: d, sub: [calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') };
      }).filter(function (p) { return !NEVER.test(p.name + ' ' + p.cat) && !(k[3] && !k[3].test(p.name)) && !(k[4] && k[4].test(p.name)) && flat(p.at) <= k[2]; })
        .sort(function (a, b) { return a.rank - b.rank || flat(a.at) - flat(b.at); }).forEach(function (p) {
          var twin = out.some(function (q) {
            var gap = Math.hypot((p.at[0] - q.at[0]) * 48, (p.at[1] - q.at[1]) * 69);
            if (k[0] === 'Dining') return false;
            return (p.door && q.door === p.door) || (!p.door && gap < .04) || (k[0] === 'Hospital' && gap < .3) || (/^(true value|do it best)$/i.test(p.name) && gap < .12);
          });
          if (!twin) out.push(p);
        });
      /* a chain shows once, at its nearest store; hardware brands are many separate stores, so they all stay */
      return out.sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { if (k[0] === 'Hardware') return true; var n = p.name.toLowerCase().replace(/[^a-z0-9]/g, ''); if (had[n]) return false; return had[n] = 1; });
    });
  }
  function stores() { return places(KINDS[kind('Hardware')]); }
  function bigStores() {
    return Promise.all(BIG.map(function (q) {
      return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q[0]) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=5&country=us&types=poi&language=en').then(function (j) {
        return timed((j.features || []).filter(function (f) { return q[1].test(f.properties.name) && flat(f.geometry.coordinates) < 115; })
          .map(function (f) { return { name: q[0], far: 1, at: f.geometry.coordinates, sub: (f.properties.place_formatted || '').split(',').slice(0, 1).join('') }; }).sort(function (a, b) { return flat(a.at) - flat(b.at); }).slice(0, 2));
      }).then(function (L) { return L.filter(function (p) { return p.route && p.route.duration < BIGMAX; }).slice(0, 1); }).catch(function () { return []; });
    })).then(function (q) { return [].concat.apply([], q).sort(function (a, b) { return a.route.duration - b.route.duration; }); });
  }
  function towns() {
    var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), near = by.filter(function (t) { return !t[3]; }).slice(0, 3).filter(function (t, i) { return !i || flat([t[1], t[2]]) < 45; }), big = by.filter(function (t) { return t[3]; }).slice(0, 1);
    var own = d.town && TOWNS.concat(SMALL).filter(function (t) { return t[0].toLowerCase().replace(/[^a-z]+/g, '-') === d.town.toLowerCase().replace(/[^a-z]+/g, '-'); })[0];
    return (own ? [own] : []).concat(near.concat(big).filter(function (t) { return t !== own && flat([t[1], t[2]]) < 160; })).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', own: t === own ? 1 : 0 }; });
  }
  function airports() {
    var by = AIR.slice(0, -1).sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }).slice(0, 2);
    return by.concat(AIR.slice(-1)).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', away: 1 }; });
  }
  function grades(a) { var g = String(a.GRADE_RANGE || '').split('-').map(function (x) { return x === 'PK' || x === 'KG' ? x.replace('KG', 'K') : String(Number(x) || x); }); return g[0] ? 'Grades ' + g.filter(function (x, i) { return !i || x !== g[0]; }).join(' to ') : ''; }
  function schools() {
    return get(DPI + 'Wisconsin_School_Districts/FeatureServer/9/query?f=json&where=1%3D1&outFields=DISTRICT,SDID,TYPE&returnGeometry=false&geometry=' + home.map(function (v) { return v.toFixed(5); }).join(',') + '&geometryType=esriGeometryPoint&inSR=4326&spatialRel=esriSpatialRelIntersects', 1).then(function (d) {
      var ds = (d.features || []).map(function (f) { return f.attributes; }); if (!ds.length) return { ds: [], list: [] };
      var where = 'SDID IN (' + ds.map(function (x) { return "'" + String(x.SDID).replace(/[^0-9]/g, '') + "'"; }).join(',') + ") AND VIRTUAL='No'";
      return get(DPI + 'Wisconsin_Public_Schools/FeatureServer/20/query?f=json&where=' + encodeURIComponent(where) + '&outFields=SCHOOL,SCHOOLTYPE,GRADE_RANGE,CITY,LAT,LON&returnGeometry=false', 1).then(function (s) {
        var n = {}, L = (s.features || []).map(function (f) { var a = f.attributes; return { name: a.SCHOOL, at: [a.LON, a.LAT], sub: [grades(a), a.CITY].filter(Boolean).join(', '), type: a.SCHOOLTYPE }; }).filter(function (p) { return p.at[0] && p.at[1]; })
          .sort(function (a, b) { return flat(a.at) - flat(b.at); }).filter(function (p) { n[p.type] = (n[p.type] || 0) + 1; return n[p.type] <= 3; }).slice(0, 8);
        return { ds: ds, list: L };
      });
    });
  }


  /* ---- the list ---- */
  function line(p, first, list) {
    var b = mk('button', 'isg-amap__row' + (first ? ' is-first' : ''), list), l = mk('span', '', b), r = mk('span', '', b); b.type = 'button';
    mk('b', '', l, p.name); if (p.sub) mk('i', '', l, p.sub);
    if (p.route) { mk('b', 'isg-amap__min', r, time(p.route.duration)); mk('i', '', r, miles(p.route.distance)); }
    p.row = b; b.addEventListener('click', function () { pick(p); });
  }
  function note(s, list) { list.innerHTML = ''; mk('p', '', list, s); }
  /* groups: [heading, places] */
  function draw(list, i, groups, none) {
    var all = [].concat.apply([], groups.map(function (g) { return g[1]; }));
    if (!all.length) note(none, list);
    else {
      list.classList.toggle('is-short', i === 0); list.innerHTML = '';
      groups.forEach(function (g) { if (!g[1].length) return; mk('h4', KINDS[i] && KINDS[i][0] === g[0] ? 'is-same' : '', list, g[0]); g[1].forEach(function (p, n) { line(p, !n, list); }); });
      mk('p', 'isg-amap__src', list, i === 1 ? 'Wisconsin Department of Public Instruction. Confirm the assigned school with the district.' : 'Places and drive times: Mapbox.');
    }
    return all;
  }
  function mark(i) { now = i; keys.forEach(function (q) { q[1].classList.toggle('is-on', q[0] === i); q[1].setAttribute('aria-pressed', q[0] === i); }); }
  /* what a tab holds: its groups, and what to say when there are none */
  function gather(i) {
    var k = KINDS[i];
    /* only what no other tab shows, short enough never to scroll (Alex 2026-12-23) */
    if (i === 0) return Promise.all([timed(towns()), timed(airports())]).then(function (q) {
      return [q[0].some(function (p) { return p.route; }) ? [['Towns', q[0]], ['Airports with airline flights', q[1]]] : [], 'Drive times could not be loaded.'];
    });
    if (i === 1) return schools().then(function (s) { return timed(s.list).then(function (L) { return [[[s.ds.map(function (x) { return x.DISTRICT; }).join(' and ') + ' School District', L]], 'No schools found.']; }); }).catch(function () { return [[], 'Schools could not be loaded.']; });
    if (k[0] === 'Hardware') return Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return []; }), bigStores()]).then(function (q) { return [[['Hardware', q[0]], ['Large home stores', q[1]]], 'None within a two hour drive.']; });
    return places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { return [[[k[0], L]], 'None within ' + k[2] + ' miles.']; }).catch(function () { return [[], 'This list could not be loaded.']; });
  }
  function choose(i) {
    if (!wide) return turnTo(i);
    ui.find.value = ui.find.last = ''; panelList(i, gather(i));
  }
  function panelList(i, job) {
    var t = ++turn; mark(i); shown = []; paint(true); note('Loading', ui.list); ui.list.scrollTop = 0;
    job.then(function (q) { if (t !== turn) return; shown = draw(ui.list, i, q[0], q[1]); paint(); });
  }

  /* ---- the swiped pages ---- */
  function turnTo(i, swiped) {
    mark(i); pages.forEach(function (P, j) { P.el.inert = i !== j; });
    if (!swiped) { var x = i * step(); side.scrollTo({ left: x, behavior: calmMotion || Math.abs(x - side.scrollLeft) > step() * 1.5 ? 'auto' : 'smooth' }); }
    if (!swiped) follow(i, calmMotion ? 'auto' : 'smooth');
    shown = pages[i].shown; paint(!shown.length); load(i);
  }
  /* the names move with the finger, and the dots say where it is */
  function follow(v, how) {
    var n = Math.floor(v), t = v - n, a = bar.children[n], b = bar.children[Math.min(n + 1, KINDS.length - 1)]; if (!a) return;
    var mid = function (e) { return e.offsetLeft + e.offsetWidth / 2; }; bar.scrollTo({ left: mid(a) + (mid(b) - mid(a)) * t - bar.clientWidth / 2, behavior: how || 'auto' });
    [].forEach.call(dots.children, function (e, j) { e.classList.toggle('is-on', j === Math.round(v)); });
    if (!how) keys.forEach(function (q) { if (bar.contains(q[1])) q[1].classList.toggle('is-on', q[0] === Math.round(v)); });
  }
  function load(i, job) {
    var P = pages[i]; if (!P || (P.state && !job)) return; var t = P.turn = (P.turn || 0) + 1; P.state = 1; P.shown = []; note('Loading', P.list);
    (job || gather(i)).then(function (q) { if (t !== P.turn) return; P.state = q[0].length ? 2 : 0; P.shown = draw(P.list, i, q[0], q[1]); if (!wide && now === i) { shown = P.shown; paint(); } });
  }
  KINDS.forEach(function (k, i) { var e = mk('div', 'isg-areapage', side); if (!i) finder(e, function (q) { load(0, q ? find(q) : gather(0)); }); pages.push({ el: e, list: mk('div', 'isg-amap__list', e), shown: [], state: 0 }); });
  /* the page the thumb came to rest on is the one the map shows; its neighbors are filled as soon as a finger lands */
  var rest = 0;
  side.addEventListener('scroll', function () { if (!wide && side.clientWidth) follow(Math.max(0, Math.min(KINDS.length - 1, side.scrollLeft / step()))); clearTimeout(rest); rest = setTimeout(function () { if (wide || !side.clientWidth) return; var i = Math.round(side.scrollLeft / step()); if (i !== now && pages[i]) turnTo(i, true); }, 90); }, { passive: true });
  side.addEventListener('click', function (e) { if (e.target === side) choose(Math.max(0, Math.min(KINDS.length - 1, now + (e.clientX > innerWidth / 2 ? 1 : -1)))); });
  side.addEventListener('touchstart', function () { load(now + 1); load(now - 1); }, { passive: true });
  /* what the site keeps fixed over the top and bottom of the screen: its header, and the Get in Touch bar */
  function covered(top) {
    var most = 0; [40, innerWidth / 2].forEach(function (x) {
      document.elementsFromPoint(x, top ? 3 : innerHeight - 3).forEach(function (e) {
        for (; e && e !== document.body && !hm.contains(e); e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) { [e].concat([].slice.call(e.querySelectorAll('img,a,div'), 0, 60)).forEach(function (c) { var q = c.getBoundingClientRect(), h = top ? q.bottom : innerHeight - q.top; if (q.width && q.height && h < innerHeight * .3) most = Math.max(most, h); }); }
      });
    }); return Math.round(most);
  }
  function fit(go) {
    if (wide || !hm.classList.contains('isg-cmarea')) return; var row = hm.querySelector('.isg-wtabs'), top = covered(true) + (row && row.getBoundingClientRect().top >= hm.getBoundingClientRect().top ? 8 : 44);
    hm.style.setProperty('--area-h', 'clamp(420px,calc(100svh - ' + (top + covered(false) + 8) + 'px),860px)');
    var b = hm.getBoundingClientRect(), left = Math.round(b.left), right = Math.round(document.documentElement.clientWidth - b.right);
    /* the cards run to both edges of the screen where the map fills its width */
    foot.style.setProperty('--out', (Math.abs(left - right) < 6 && left > 0 && left < 60 ? left : 0) + 'px'); if (now > 0) side.scrollLeft = now * step(); follow(Math.max(0, now)); if (map) map.resize();
    if (go !== true) return;
    /* the page can still be settling and cut the first scroll short; one more try, unless a finger is already moving things */
    var from = window.pageYOffset, hand = 0; function to() { window.scrollTo({ top: Math.max(0, hm.getBoundingClientRect().top + window.pageYOffset - top), behavior: calmMotion ? 'auto' : 'smooth' }); }
    window.addEventListener('touchstart', function () { hand = 1; }, { passive: true, once: true });
    to(); setTimeout(function () { if (!hand && !wide && hm.classList.contains('isg-cmarea') && Math.abs(window.pageYOffset - from) < 4) to(); }, 700);
  }
  var turned = 0, was = innerWidth; window.addEventListener('resize', function () { if (innerWidth === was) return; was = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 200); });

  /* any place, store or address, nearest drive first */
  function find(q) {
    return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=8&country=us&types=poi,address,place&language=en').then(function (j) {
      var had = {};
      return timed((j.features || []).filter(function (f) { var p = f.properties, id = p.name + '|' + (p.address || ''); if (had[id] || NEVER.test(p.name + ' ' + (p.poi_category || []).slice(0, 1)) || flat(f.geometry.coordinates) > 200) return false; had[id] = 1; return true; }).slice(0, 6)
        .map(function (f) { var p = f.properties; return { name: p.name, at: f.geometry.coordinates, sub: [p.address !== p.name && calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; }));
    }).then(function (L) { return [[['Results', L]], 'Nothing found within 200 miles.']; }).catch(function () { return [[], 'The search could not be loaded.']; });
  }
  /* the search field; run gets the words, or nothing once the field is emptied */
  function finder(parent, run) {
    var form = mk('form', 'isg-amap__find', parent), f = mk('input', '', form), wait = 0; f.type = 'search'; f.placeholder = 'Search places near here'; f.setAttribute('aria-label', 'Search places near ' + d.name); f.autocomplete = 'off'; f.last = '';
    function go() { clearTimeout(wait); var q = f.value.trim(); if (q === f.last || (q && q.length < 3)) return; f.last = q; run(q); }
    form.addEventListener('submit', function (e) { e.preventDefault(); go(); }); f.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(go, 700); });
    return f;
  }

  /* ---- the map ---- */
  function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
  function way(p) { return { type: 'Feature', geometry: p.route.geometry, properties: {} }; }
  function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }
  function pick(p) {
    shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); });
    if (!map || !p.route) return; set('isg-area-way', [way(p)]); frame([p]);
  }
  var seen = [];
  function frame(L) {
    seen = L; if (!wide && map.getMaxBounds()) { map.setMaxBounds(null); map.setMinZoom(3); }
    var b = new mapboxgl.LngLatBounds(home, home); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (q) { b.extend(q); }); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: !wide ? { top: 48, bottom: foot.offsetHeight + 26, left: 60, right: 90 } : small ? { top: 34, bottom: 90, left: 60, right: 90 } : wide ? { top: 60, bottom: 60, left: 90, right: 120 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 14, duration: calmMotion || (d.veiled && d.veiled()) ? 0 : 700 });
  }
  function paint(still) {
    if (!map) return;
    set('isg-area-way', shown.filter(function (p) { return wide && p.route && (now === 0 || p.far); }).map(way));
    set('isg-area-pts', shown.map(function (p, i) { return pt(p.at, { i: i, name: p.name + (p.route ? String.fromCharCode(10) + time(p.route.duration) : '') }); }));
    /* a phone opens on the towns, with no roads drawn; a tap on a row or a dot draws its own way there. Everything at once was "hard to look at" (Alex 2026-12-23) */
    var near = wide ? shown : shown.filter(function (p) { return !p.away && !p.far; });
    if (!still && shown.length) { frame(near.length ? near : shown); if (d.drawn) { map.once('idle', d.drawn); map.triggerRepaint(); } }
  }
  function pin() {
    var c = document.createElement('canvas'), k = 3 * 1.25, g; c.width = Math.round(28 * k); c.height = Math.round(38 * k); g = c.getContext('2d');
    g.setTransform(k, 0, 0, k, 14 * k, 38 * k); g.fillStyle = '#506caa'; g.fill(new Path2D('M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z'));
    g.beginPath(); g.arc(0, -24.3, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); return g.getImageData(0, 0, c.width, c.height);
  }
  function layers(m) {
    if (m.getSource('isg-area-pts')) return;
    var font = ['Open Sans Regular', 'Arial Unicode MS Regular'];
    (m.getStyle().layers || []).some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
    var none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
    m.addSource('isg-area-way', none); m.addSource('isg-area-pts', none); m.addSource('isg-area-home', { type: 'geojson', data: pt(home, { name: d.name }) });
    m.addLayer({ id: 'isg-area-case', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } });
    m.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#0C0F24', 'line-width': 3 } });
    /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The community is the pin from
       the lake maps, never a dot (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
    m.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', paint: { 'circle-radius': 8, 'circle-color': '#506caa' } });
    if (!m.hasImage('isg-area-pin')) m.addImage('isg-area-pin', pin(), { pixelRatio: 3 });
    [['isg-area-names', 'isg-area-pts'], ['isg-area-homename', 'isg-area-home']].forEach(function (q) {
      var own = q[1] === 'isg-area-home';
      m.addLayer({ id: q[0], type: 'symbol', source: q[1], layout: Object.assign(own ? { 'icon-image': 'isg-area-pin', 'icon-anchor': 'bottom', 'icon-allow-overlap': true, 'text-optional': true } : {}, { 'text-field': ['get', 'name'], 'text-font': font, 'text-size': 13, 'text-variable-anchor': own ? ['left', 'right', 'top'] : ['left', 'right', 'top', 'bottom'], 'text-radial-offset': own ? 1.4 : 1, 'text-justify': 'auto', 'text-max-width': m.getContainer().clientWidth < 600 ? 8 : 11 }), paint: { 'text-color': '#0C0F24', 'text-halo-color': '#fff', 'text-halo-width': 2 } });
    });
    ['isg-area-pts', 'isg-area-names'].forEach(function (id) {
      m.on('click', id, function (e) { var p = e.features[0] && shown[e.features[0].properties.i]; if (!p) return; pick(p); var w = wide ? ui.list : pages[now].el; if (p.row) w.scrollTop += p.row.getBoundingClientRect().top - w.getBoundingClientRect().top - 60; });
      m.on('mouseenter', id, function () { m.getCanvas().style.cursor = 'pointer'; }); m.on('mouseleave', id, function () { m.getCanvas().style.cursor = ''; });
    });
  }
  /* the page's own map is made inside the page's code; it answers a window resize, and that is where it can be picked up */
  function own() {
    if (!window.mapboxgl) return null;
    var box = hm.classList.contains('mapboxgl-map') ? hm : hm.querySelector('.mapboxgl-map') || hm, got = null, P = mapboxgl.Map.prototype, was = P.resize;
    P.resize = function () { if (this.getContainer() === box) got = this; return was.apply(this, arguments); };
    window.dispatchEvent(new Event('resize')); P.resize = was; if (!got) return null;
    /* the page's code fences its map to the community after the first move and whenever its outline or listings arrive; in Area Map the fence comes off again */
    function free() { got.setMaxBounds(null); got.setMinZoom(3); }
    got.on('moveend', function () { setTimeout(function () { if (wide || !hm.classList.contains('isg-cmarea') || !got.getMaxBounds()) return; free(); if (seen.length) frame(seen); }, 0); });
    free(); return got;
  }
  function full() {
    if (!window.mapboxgl || !window.ISG || !ISG.MAP_STYLE) return null; mapboxgl.accessToken = token;
    var m = new mapboxgl.Map({ container: ui.map, style: ISG.MAP_STYLE, center: home, zoom: 9, projection: 'mercator', cooperativeGestures: true, pitchWithRotate: false, dragRotate: false });
    m.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right'); return m;
  }
  function ready() {
    /* a layer can only be added once the style is in; asking the map whether it is ready also says no while tiles load */
    var id = wide ? 'full' : 'own', tries = 0; map = null;
    (function go() {
      if (id !== (wide ? 'full' : 'own')) return;
      try { if (!maps[id]) maps[id] = wide ? full() : own(); if (!maps[id]) throw 0; layers(maps[id]); } catch (e) { if (++tries < 80) setTimeout(go, 150); return; }
      map = maps[id]; el = map.getContainer(); map.resize(); paint();
    })();
    /* each size keeps lists of its own, so a turned tablet fills the one it now shows */
    if (now < 0 || mode !== id) choose(Math.max(now, 0)); mode = id;
  }

  /* ---- opening across the row, and closing ---- */
  function panel() {
    ui = { box: mk('div', 'isg-amap' + (d.tabs ? ' is-steady' : ''), row) }; ui.box.setAttribute('role', 'region'); ui.box.setAttribute('aria-label', 'Area map of ' + d.name);
    var top = mk('div', 'isg-amap__top', ui.box); ui.x = mk('button', 'isg-amap__x', top); ui.x.type = 'button'; ui.x.setAttribute('aria-label', 'Close the area map');
    ui.x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M1.5 1.5L16.5 16.5M16.5 1.5L1.5 16.5" stroke="currentColor" stroke-width="2"/></svg>'; ui.x.addEventListener('click', close);
    choices(mk('div', 'isg-amap__bar', top));
    var pane = mk('div', 'isg-amap__side', ui.box); ui.find = finder(pane, function (q) { if (q) panelList(-2, find(q)); else if (now === -2) choose(0); });
    ui.list = mk('div', 'isg-amap__list', pane); ui.list.setAttribute('aria-live', 'polite'); ui.map = mk('div', '', mk('div', 'isg-amap__map', ui.box));
    ui.box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }
  /* it grows out of the map's own place, and goes back into it */
  function seat() { var a = row.getBoundingClientRect(), b = hm.getBoundingClientRect(), h = ui.box.offsetHeight; return 'inset(' + [b.top - a.top, a.right - b.right, a.top + h - b.bottom, b.left - a.left].map(function (v) { return Math.max(0, Math.round(v)) + 'px'; }).join(' ') + ')'; }
  /* a row shorter than the panel grows with it, and the page below rides down and up instead of hopping; the panel keeps its full height meanwhile, so its map is sized once */
  var rise = 0, held = 0, EASE = 'min-height .56s cubic-bezier(.45,.05,.1,1)';
  function hold(yes) { ui.box.style.height = yes && rise ? row.clientHeight + 'px' : ''; ui.box.style.bottom = yes && rise ? 'auto' : ''; }
  /* large: the height of the page's own map when that is open across the top already; the panel then starts as tall as that and takes over from it */
  var unfold = 0;
  function open(large) {
    if (!ui) panel(); wide = true; if (getComputedStyle(row).position === 'static') row.style.position = 'relative';
    /* where the page has its own two map buttons, they stay where they are: the names share their line and the map starts where the page's map starts */
    if (d.tabs) { var t = Math.round(hm.getBoundingClientRect().top - row.getBoundingClientRect().top) + (d.inset || 0); ui.box.style.setProperty('--top', (t >= 28 && t <= 70 ? t : 56) + 'px'); ui.box.style.setProperty('--keep', d.tabs.offsetWidth + 28 + 'px'); }
    var kid = hm; while (kid.parentElement && kid.parentElement !== row) kid = kid.parentElement; if (row.clientHeight - kid.offsetHeight < 2) row.style.justifyContent = 'flex-start'; /* the row centers its content: without this a short opening hops down when the row grows */
    if (d.ground) ui.box.style.setProperty('--ground', d.ground);
    row.style.transition = 'none'; row.style.minHeight = ''; var low = row.offsetHeight; row.style.minHeight = '600px'; rise = d.grow && !calmMotion ? Math.max(0, row.offsetHeight - low) : 0;
    var midway = ui.box.classList.contains('is-on'); ui.box.classList.add('is-on'); hold(true);
    if (!midway) { ui.box.style.transition = 'none'; ui.box.style.clipPath = large ? 'inset(0px 0px ' + Math.max(0, Math.round(ui.box.offsetHeight - large)) + 'px -20px)' : seat(); ui.box.offsetWidth; ui.box.style.transition = ''; }
    if (rise && !midway) { row.style.minHeight = 600 - rise + 'px'; row.offsetHeight; row.style.transition = EASE; row.style.minHeight = '600px'; clearTimeout(held); held = setTimeout(function () { if (wide) hold(false); }, 600); }
    clearTimeout(unfold); unfold = setTimeout(function () { if (!wide) return; ui.box.style.clipPath = 'inset(0px 0px 0px -20px)'; ui.box.classList.add('is-open'); }, midway ? 0 : d.fade || 0); ready(); ui.x.focus({ preventScroll: true });
  }
  function close(now) {
    if (!wide) return; wide = false; map = null; clearTimeout(unfold); var quick = calmMotion || now === true, wait = d.tabs && !quick ? 160 : 0; ui.box.classList.remove('is-open'); back();
    /* with the page's own buttons the area map fades to the plain ground first, then the plain panel draws in */
    function shrink() { if (wide) return; if (rise && !quick) { hold(true); ui.box.style.clipPath = seat(); row.style.transition = EASE; row.style.minHeight = 600 - rise + 'px'; } else ui.box.style.clipPath = seat(); } if (wait) setTimeout(shrink, wait); else shrink();
    /* the page's own map stands over the panel's last few pixels, so it can start to come back while they settle */
    if (d.near && !quick) setTimeout(function () { if (!wide) d.near(); }, wait + 400);
    setTimeout(function () { if (wide) return; ui.box.classList.remove('is-on'); row.style.transition = row.style.minHeight = row.style.justifyContent = ''; hold(false); if (d.gone) d.gone(); }, quick ? 0 : wait + 580);
  }
  var big = matchMedia('(min-width: 992px)'); (big.addEventListener ? big.addEventListener('change', flip) : big.addListener(flip));
  function flip() { if (wide && !big.matches) close(true); else if (big.matches && hm.classList.contains('isg-cmarea')) back(); }
  return {
    /* true when it opened over the row, so the lots stay where they are underneath */
    open: function (large) { if (big.matches) { open(large); return true; } wide = false; hm.classList.add('isg-cmarea'); ready(); fit(true); return false; },
    close: function () { close(); }
  };
}

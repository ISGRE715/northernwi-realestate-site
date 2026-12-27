/* The Area Map: what is around a community. On a computer it opens across the whole row, over the text, with a list and a search box
   beside the map, the same look as What's Nearby on listing pages; the X at its top left closes it. On a phone it is only ever full
   screen (Alex 2026-12-25), inside a full screen map's frame: into(stage) puts it there, the map on top and the choices under it. Places, drive times and schools are read live with the same tables and rules as
   src/listing-more/area.js: change a rule in both. */
/* The three or four towns people at a place drive to, out of its towns timed by road: the nearest one for groceries, for school and county business, for the hospital and the big stores,
   and the nearest city. One town often does several, so the list is as long as the place needs; a smaller town is left out when a fuller one is hardly farther. An open fourth place goes
   to where the wider area works, within an hour and a quarter, or to a hospital town when that is much nearer (so two lakes side by side get the same one), and a list still under three
   gets the next town of any kind. */
function townsFor(all) {
  var L = all.filter(function (p) { return p.route; }), out = L.filter(function (p) { return p.own; });
  if (!L.length) return all.slice(0, 4);
  function min(p) { return p.route.duration / 60; }
  function first(kind, not) { return L.filter(function (p) { return p.kind >= kind && !(not && not(p)); }).sort(function (a, b) { return min(a) - min(b); })[0]; }
  function add(p) { if (p && out.indexOf(p) < 0) out.push(p); }
  function more(kind, far) { return first(kind, function (p) { return p.kind > 4 || out.indexOf(p) > -1 || min(p) > far; }); }
  [1, 2, 3, 5].forEach(function (k) {
    var p = first(k); if (!p || out.some(function (q) { return q.own && q.kind >= k; })) return;
    if (L.some(function (q) { return q.kind > p.kind && min(q) - min(p) < 6; })) return;
    add(p);
  });
  if (out.length < 4) { var work = more(4, 75), near = more(3, 60); add(work && !(near && min(work) - min(near) >= 15) ? work : near); }
  if (out.length < 3) add(first(1, function (p) { return p.kind > 4 || min(p) > 60 || out.some(function (q) { return q === p || (q.kind > p.kind && Math.abs(min(q) - min(p)) < 3); }); }));
  return out.sort(function (a, b) { return (b.own || 0) - (a.own || 0) || min(a) - min(b); }).slice(0, 4);
}
/* What a page may add to d, all optional (listing pages, src/listing-more/area.js, use them): home [lng, lat] in place of box, at and k; gl() the map library when the page
   has another copy of its own; style the background map; say the words a screen reader hears for the place; wi false outside Wisconsin, whose schools these are; district the
   words shown when the state's school list has nothing; island a home that is reached by ferry; keep a place found with the search box stays in Drive Times for the visit; route the color of the drives and the picked dot (amber when left out).
   Such a page has no map of its own under this one, so there it stands in the page: dock(parent) on a computer, rest(slot, open) on a phone */
function isgAreaMap(hm, d, back) {
  /* Which towns Drive Times lists (Alex 2026-12-26: "they need to have better logic to be more accurate on their own"). The last number is what people drive there for, each kind
     covering the ones below it: 1 groceries, 2 groceries, a high school and county offices or a hospital, 3 a hospital and a big store, 4 where the wider area works, 5 the city.
     Checked 2026-12-26 against the stores and hospitals on the map and the state's list of public schools. A place with only a name on the map is not here. townsFor() does the rest */
  var TOWNS = [["Duluth",-92.1005,46.7867,5], ["Eau Claire",-91.4985,44.8113,5], ["Wausau",-89.6301,44.9591,5], ["Minneapolis",-93.265,44.9778,5], ["Green Bay",-88.0133,44.5133,5],
    ["Superior",-92.1041,46.7208,4], ["Ashland",-90.8838,46.5924,4], ["Rice Lake",-91.7382,45.5061,4], ["Rhinelander",-89.4121,45.6366,4], ["Menomonie",-91.9193,44.8755,4], ["Chippewa Falls",-91.3929,44.9369,4], ["Marshfield",-90.1718,44.6688,4], ["Stevens Point",-89.5746,44.5236,4],
    ["Hayward",-91.4846,46.013,3], ["Ironwood",-90.171,46.4547,3], ["Minocqua",-89.7112,45.8713,3], ["Medford",-90.3401,45.1386,3], ["Merrill",-89.6835,45.1805,3], ["Ladysmith",-91.104,45.463,3], ["St. Croix Falls",-92.6402,45.4099,3], ["Antigo",-89.1523,45.1402,3],
    ["Washburn",-90.8948,46.6733,2], ["Spooner",-91.8893,45.8225,2], ["Barron",-91.8491,45.4013,2], ["Cumberland",-92.0194,45.5322,2], ["Park Falls",-90.4416,45.9344,2], ["Phillips",-90.4005,45.6966,2], ["Amery",-92.3621,45.3069,2], ["Grantsburg",-92.6824,45.7763,2], ["Eagle River",-89.2443,45.9172,2], ["Tomahawk",-89.7293,45.4711,2], ["Chetek",-91.651,45.3141,2], ["Siren",-92.381,45.7858,2], ["Crandon",-88.9029,45.5719,2], ["Pine City",-92.9685,45.826,2], ["Osceola",-92.7049,45.3205,2],
    ["Bayfield",-90.8182,46.8108,1], ["Birchwood",-91.5507,45.6577,1], ["Cable",-91.2937,46.2012,1], ["Danbury",-92.3765,46.0096,1], ["Frederic",-92.4626,45.6528,1], ["Hurley",-90.2087,46.4454,1], ["Iron River",-91.4001,46.5794,1], ["Lac du Flambeau",-89.8967,45.9624,1], ["Mellen",-90.6605,46.3241,1], ["Mercer",-90.0416,46.1614,1], ["Minong",-91.8258,46.099,1], ["Prentice",-90.2951,45.5417,1], ["Solon Springs",-91.8293,46.3479,1], ["Turtle Lake",-92.15,45.3906,1], ["Webster",-92.3626,45.8798,1], ["Winter",-91.0129,45.8221,1], ["Clear Lake",-92.2679,45.2481,1], ["Shell Lake",-91.9099,45.7264,1], ["Luck",-92.4824,45.5764,1], ["Hinckley",-92.9441,46.0111,1], ["Moose Lake",-92.7619,46.4541,1], ["Boulder Junction",-89.6446,46.1116,1], ["Manitowish Waters",-89.8857,46.1391,1]];
  /* smaller towns, only for a page whose own town is one of them: the page's own town always leads the list (Alex 2026-12-23: "why is cable not the first town on that drive time thing?") */
  var SMALL = [["Almena",-92.0381,45.4148],["Barnes",-91.4891,46.3107],["Barronett",-91.9938,45.6363],["Brantwood",-90.1146,45.5539],["Bruce",-91.2793,45.4636],["Brule",-91.571,46.5584],["Butternut",-90.4976,46.0133],["Cameron",-91.7397,45.4037],["Catawba",-90.5335,45.537],["Clam Lake",-90.9037,46.1618],["Clayton",-92.1644,45.3276],["Comstock",-92.0751,45.4776],["Conrath",-91.0357,45.3841],["Cornucopia",-91.108,46.8567],["Couderay",-91.2966,45.7974],["Dallas",-91.8145,45.2581],["Drummond",-91.25,46.3437],["Exeland",-91.2413,45.6675],["Fifield",-90.4221,45.8798],["Foxboro",-92.2881,46.4986],["Glen Flora",-90.8934,45.497],["Glidden",-90.5721,46.1346],["Gordon",-91.7994,46.2399],["Grand View",-91.1035,46.3679],["Hawkins",-90.7173,45.5119],["Hawthorne",-91.8608,46.503],["Herbster",-91.242,46.8422],["Hertel",-92.175,45.809],["Highbridge",-90.7343,46.3891],["Holcombe",-91.1189,45.2232],["Iron Belt",-90.3192,46.4031],["Kennan",-90.5869,45.5301],["La Pointe",-90.7867,46.779],["Lake Nebagamon",-91.7043,46.4977],["Maple",-91.7207,46.5896],["Marengo",-90.8082,46.422],["Mason",-91.0598,46.4362],["Montreal",-90.2418,46.4331],["New Auburn",-91.5662,45.1987],["Ogema",-90.3003,45.4567],["Ojibwa",-91.1167,45.7981],["Poplar",-91.7824,46.5818],["Port Wing",-91.3805,46.7757],["Prairie Farm",-91.98,45.2363],["Radisson",-91.2172,45.7674],["Ridgeland",-91.8981,45.198],["Sarona",-91.8065,45.7111],["Saxon",-90.4098,46.4941],["Sheldon",-90.9567,45.312],["South Range",-91.9835,46.6081],["Springbrook",-91.6889,45.9468],["Stone Lake",-91.552,45.8388],["Tony",-90.9972,45.4803],["Trego",-91.8332,45.9052],["Upson",-90.407,46.3688],["Weyerhaeuser",-91.4152,45.4255]];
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
  var c = d.home ? null : [(d.box[0] + d.box[2]) / 2, (d.box[1] + d.box[3]) / 2], home = d.home || [d.at[1] + c[0] / d.k[0], d.at[0] - c[1] / d.k[1]], cos = Math.cos(home[1] * Math.PI / 180);
  var token = window.ISG_MAP_TOKEN || (window.ISG && ISG.MAP_TOKEN) || (window.mapboxgl && mapboxgl.accessToken);
  function GL() { return d.gl ? d.gl() : window.mapboxgl; }
  var say = d.say || d.name, docked = false, resting = null;
  var row = hm.closest('.cbl__row') || hm.parentNode, calmMotion = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var maps = {}, map = null, el = null, wide = false, now = -1, mode = '', turn = 0, shown = [], keys = [], ui = null;
  function mk(tag, cls, parent, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; }
  function choices(bar) {
    bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'What is around ' + say);
    KINDS.forEach(function (k, i) { var b = mk('button', '', bar, k[0]); b.type = 'button'; b.addEventListener('click', function () { choose(i); }); if (gone && gone[i]) b.style.display = 'none'; keys.push([i, b]); });
  }
  /* phones and upright tablets: the map, one row of names under it, and the lists as pages the thumb swipes through, all in one screen
     (Alex 2026-12-23: "Make the list of places under the map swipable ... like a carousel", "make map + list 1 viewport or it gets a scroll on the list"). The look is the one he approved on What's Nearby:
     arrows, names, a dot a category, cards */
  var shell = mk('div', 'isg-cmarea isg-areafs'), board = mk('div', 'isg-areafs__map', shell), foot = mk('div', 'isg-areafoot', shell), head = mk('div', 'isg-areahead', foot); arrow('Previous category', 'M15 5l-7 7 7 7', -1);
  var bar = mk('div', 'isg-areabar', head); arrow('Next category', 'M9 5l7 7-7 7', 1);
  var dots = mk('div', 'isg-areadots', foot), side = mk('div', 'isg-areapages', foot), pages = []; dots.setAttribute('aria-hidden', 'true'); KINDS.forEach(function () { mk('i', '', dots); }); choices(bar);
  function arrow(say, d, by) {
    var b = mk('button', 'isg-areaarrow', head); b.type = 'button'; b.setAttribute('aria-label', say); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
    b.addEventListener('click', function () { var L = kinds(); choose(L[(at(now) + by + L.length) % L.length]); });
  }
  /* a category with nothing in range is not there at all: no name, no dot, no page (Alex 2026-12-25: "When none just hide the category").
     The numbers of the categories stay; at() says where one stands among those showing */
  var gone = {}, asked = 0;
  function kinds() { return KINDS.map(function (k, i) { return i; }).filter(function (i) { return !gone[i]; }); }
  function at(i) { return Math.max(0, kinds().indexOf(i)); }
  /* a list that could not be loaded has no groups, so it never counts as nothing in range */
  function none(i, q) { return i > 0 && q[0].length > 0 && !q[0].some(function (g) { return g[1].length; }); }
  function drop(i) {
    if (gone[i]) return; var was = at(now), next = kinds()[at(i) + 1]; gone[i] = 1;
    keys.forEach(function (q) { if (q[0] === i) q[1].style.display = 'none'; }); dots.children[i].style.display = pages[i].el.style.display = 'none';
    if (now === i) { now = -1; choose(gone[next] == null && next != null ? next : kinds().pop()); }
    else if (!wide && now >= 0 && side.clientWidth) { if (at(now) !== was) side.scrollLeft = at(now) * step(); follow(side.scrollLeft / step()); }
  }
  /* asked once, as the area map first opens, without drive times */
  function sweep() {
    if (asked) return; asked = 1;
    KINDS.forEach(function (k, i) { if (k[1] && k[0] !== 'Hardware') places(k).then(function (L) { if (!L.length) drop(i); }).catch(function () { }); });
  }
  /* one card a category, its neighbors showing at both edges */
  function step() { var L = kinds(); return pages[L[1]].el.offsetLeft - pages[L[0]].el.offsetLeft; }

  function get(url, abs) {
    var id = 'isg-area:' + url, old = null; try { old = sessionStorage.getItem(id); } catch (e) { }
    if (old) return Promise.resolve(JSON.parse(old));
    return fetch(abs ? url : 'https://api.mapbox.com/' + url + (url.indexOf('?') < 0 ? '?' : '&') + 'access_token=' + token).then(function (r) { if (!r.ok) throw Error(r.status); return r.json(); })
      .then(function (j) { if (j.error) throw Error('service'); try { sessionStorage.setItem(id, JSON.stringify(j)); } catch (e) { } return j; });
  }
  function flat(p) { return Math.hypot((p[0] - home[0]) * 69.17 * cos, (p[1] - home[1]) * 69.05); }
  function drive(p) {
    return get('directions/v5/mapbox/driving/' + home.map(function (v) { return v.toFixed(5); }).join(',') + ';' + (+p[0]).toFixed(5) + ',' + (+p[1]).toFixed(5) + '?geometries=geojson&overview=full' + (d.island ? '' : '&exclude=ferry'))
      .then(function (j) { return j.routes && j.routes[0] || null; }).catch(function () { return null; });
  }
  function time(s) { var m = s / 60; m = m < 30 ? Math.max(1, Math.round(m)) : Math.round(m / 5) * 5; return m < 60 ? m + ' min' : Math.floor(m / 60) + ' hr' + (m % 60 ? ' ' + m % 60 + ' min' : ''); }
  function miles(m) { m /= 1609.344; var t = m < 10 ? m.toFixed(1) : String(Math.round(m)); return t + (t === '1.0' ? ' mile' : ' miles'); }
  /* drive to each, quickest first; a place across water, near on the map and far by road, is dropped */
  /* Madeline Island is a ferry ride away, which no drive time shows (Mapbox gives La Pointe 14 minutes from Bayfield), so it stays off a mainland list */
  function timed(places) {
    places = places.filter(function (p) { return d.island || !/(^|, )La Pointe$/i.test(p.sub || ''); });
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
  /* the visitor's own places (Alex 2026-12-22: "so someone can type in their own address. maybe someone wants to search for their job"): one found with the search box and
     picked stays at the top of Drive Times, on every listing they open, until they close the browser or take it off. Only in this browser, nothing is sent to us */
  var MINE = 'isg-near-mine', mine = []; if (d.keep) try { mine = (JSON.parse(sessionStorage.getItem(MINE)) || []).slice(0, 5); } catch (e) { }
  function save() { try { sessionStorage.setItem(MINE, JSON.stringify(mine.map(function (p) { return { name: p.name, sub: p.sub, at: p.at }; }))); } catch (e) { } }
  function same(a, b) { return a.name === b.name && Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]) < 1e-5; }
  function remember(p) { mine = [p].concat(mine.filter(function (q) { return !same(p, q); })).slice(0, 5); save(); }
  function forget(p) { mine = mine.filter(function (q) { return !same(p, q); }); save(); if (wide) panelList(0, gather(0)); else load(0, gather(0)); }
  function yours() { return Promise.all(mine.map(function (p) { return drive(p.at).then(function (r) { return { name: p.name, sub: p.sub, at: p.at, route: r, mine: 1 }; }); })); }
  /* enough towns of each kind, by the straight line, that the quickest by road is always among them */
  function towns() {
    var by = TOWNS.slice().sort(function (a, b) { return flat([a[1], a[2]]) - flat([b[1], b[2]]); }), use = [];
    [[1, 5], [2, 3], [3, 4], [4, 3], [5, 2]].forEach(function (k) { by.filter(function (t) { return t[3] >= k[0]; }).slice(0, k[1]).forEach(function (t) { if (use.indexOf(t) < 0) use.push(t); }); });
    var own = d.town && TOWNS.concat(SMALL).filter(function (t) { return t[0].toLowerCase().replace(/[^a-z]+/g, '-') === d.town.toLowerCase().replace(/[^a-z]+/g, '-') && flat([t[1], t[2]]) < 60; })[0];
    return (own ? [own] : []).concat(use.filter(function (t) { return t !== own; })).map(function (t) { return { name: t[0], at: [t[1], t[2]], sub: '', kind: t[3] || 0, own: t === own ? 1 : 0 }; });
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
    if (!p.mine) return;
    var w = mk('div', 'isg-amap__mine' + (first ? ' is-first' : ''), list), x; w.appendChild(b); x = mk('button', 'isg-amap__off', w, String.fromCharCode(215)); x.type = 'button'; x.setAttribute('aria-label', 'Remove ' + p.name); x.addEventListener('click', function () { forget(p); });
  }
  function note(s, list) { list.innerHTML = ''; mk('p', '', list, s); }
  /* groups: [heading, places] */
  function draw(list, i, groups, none) {
    var all = [].concat.apply([], groups.map(function (g) { return g[1]; }));
    if (!all.length) note(none, list);
    else {
      list.classList.toggle('is-short', i === 0); list.innerHTML = '';
      groups.forEach(function (g) { if (!g[1].length) return; mk('h4', KINDS[i] && KINDS[i][0] === g[0] ? 'is-same' : '', list, g[0]); g[1].forEach(function (p, n) { line(p, !n, list); }); });
      mk('p', 'isg-amap__src', list, i === 1 ? 'Wisconsin Department of Public Instruction. Confirm the assigned school with the district.' : 'Places and drive times: Mapbox.' + (d.island || (d.keep && all.some(function (p) { return /54850|la pointe/i.test(p.name + ' ' + (p.sub || '')); })) ? ' Allow extra time for the Madeline Island ferry.' : ''));
    }
    return all;
  }
  function mark(i) { now = i; keys.forEach(function (q) { q[1].classList.toggle('is-on', q[0] === i); q[1].setAttribute('aria-pressed', q[0] === i); }); }
  /* what a tab holds: its groups, and what to say when there are none */
  function gather(i) {
    var k = KINDS[i];
    /* only what no other tab shows, short enough never to scroll (Alex 2026-12-23) */
    if (i === 0) return Promise.all([timed(towns()).then(townsFor), timed(airports()), yours()]).then(function (q) {
      return [q[0].concat(q[2]).some(function (p) { return p.route; }) ? [['Your places', q[2]], ['Towns', q[0]], ['Airports with airline flights', q[1]]] : [], 'Drive times could not be loaded.'];
    });
    if (i === 1) return schools().then(function (s) { return timed(s.list).then(function (L) { if (!L.length && d.district) return [[], d.district]; return [[[s.ds.map(function (x) { return x.DISTRICT; }).join(' and ') + ' School District', L]], 'No schools found.']; }); }).catch(function () { return [[], d.district || 'Schools could not be loaded.']; });
    if (k[0] === 'Hardware') return Promise.all([stores().then(function (L) { return timed(L.slice(0, 4)); }).catch(function () { return null; }), bigStores()]).then(function (q) { if (!q[0] && !q[1].length) return [[], 'This list could not be loaded.']; return [[['Hardware', q[0] || []], ['Large home stores', q[1]]], 'None within a two hour drive.']; });
    return places(k).then(function (L) { return timed(L.slice(0, 6)); }).then(function (L) { return [[[k[0], L]], 'None within ' + k[2] + ' miles.']; }).catch(function () { return [[], 'This list could not be loaded.']; });
  }
  function choose(i) {
    if (!wide) return turnTo(i);
    ui.find.value = ui.find.last = ''; panelList(i, gather(i));
  }
  function panelList(i, job) {
    var t = ++turn; mark(i); ui.box.classList.toggle('is-more', i === 0 && mine.length > 0); shown = []; paint(true); note('Loading', ui.list); ui.list.scrollTop = 0;
    job.then(function (q) { if (t !== turn) return; if (none(i, q)) return drop(i); shown = draw(ui.list, i, q[0], q[1]); paint(); });
  }

  /* ---- the swiped pages ---- */
  function turnTo(i, swiped) {
    mark(i); pages.forEach(function (P, j) { P.el.inert = i !== j; });
    if (!swiped) { var x = at(i) * step(); side.scrollTo({ left: x, behavior: calmMotion || Math.abs(x - side.scrollLeft) > step() * 1.5 ? 'auto' : 'smooth' }); }
    if (!swiped) follow(at(i), calmMotion ? 'auto' : 'smooth');
    shown = pages[i].shown; paint(!shown.length); load(i);
  }
  /* the names move with the finger, and the dots say where it is */
  function follow(v, how) {
    var L = kinds(), n = Math.floor(v), t = v - n, a = bar.children[L[n]], b = bar.children[L[Math.min(n + 1, L.length - 1)]], near = L[Math.round(v)]; if (!a) return;
    var mid = function (e) { return e.offsetLeft + e.offsetWidth / 2; }; bar.scrollTo({ left: mid(a) + (mid(b) - mid(a)) * t - bar.clientWidth / 2, behavior: how || 'auto' });
    [].forEach.call(dots.children, function (e, j) { e.classList.toggle('is-on', j === near); });
    if (!how) keys.forEach(function (q) { if (bar.contains(q[1])) q[1].classList.toggle('is-on', q[0] === near); });
  }
  function load(i, job) {
    var P = pages[i]; if (!P || (P.state && !job)) return; var t = P.turn = (P.turn || 0) + 1; P.state = 1; P.shown = []; note('Loading', P.list);
    (job || gather(i)).then(function (q) { if (t !== P.turn) return; if (none(i, q)) return drop(i); P.state = q[0].length ? 2 : 0; P.shown = draw(P.list, i, q[0], q[1]); if (!wide && now === i) { shown = P.shown; paint(); } });
  }
  KINDS.forEach(function (k, i) { var e = mk('div', 'isg-areapage', side); if (!i) finder(e, function (q) { load(0, q ? find(q) : gather(0)); }); pages.push({ el: e, list: mk('div', 'isg-amap__list', e), shown: [], state: 0 }); });
  if (d.wi === false) drop(1);
  /* the page the thumb came to rest on is the one the map shows; its neighbors are filled as soon as a finger lands */
  var rest = 0;
  side.addEventListener('scroll', function () { if (!wide && side.clientWidth) follow(Math.max(0, Math.min(kinds().length - 1, side.scrollLeft / step()))); clearTimeout(rest); rest = setTimeout(function () { if (wide || !side.clientWidth) return; var i = kinds()[Math.round(side.scrollLeft / step())]; if (i !== now && pages[i]) turnTo(i, true); }, 90); }, { passive: true });
  side.addEventListener('click', function (e) { if (e.target !== side) return; var L = kinds(); choose(L[Math.max(0, Math.min(L.length - 1, at(now) + (e.clientX > innerWidth / 2 ? 1 : -1)))]); });
  side.addEventListener('touchstart', function () { var L = kinds(), n = at(now); load(L[n + 1]); load(L[n - 1]); }, { passive: true });
  /* a turned phone keeps its page */
  var turned = 0, was = innerWidth; window.addEventListener('resize', function () { if (innerWidth === was) return; was = innerWidth; clearTimeout(turned); turned = setTimeout(fit, 200); });
  function fit() { if (wide || !shell.isConnected) return; side.scrollLeft = at(now) * step(); follow(at(now)); if (map) map.resize(); }

  /* any place, store or address, nearest drive first */
  function find(q) {
    return get('search/searchbox/v1/forward?q=' + encodeURIComponent(q) + '&proximity=' + home.map(function (v) { return v.toFixed(4); }).join(',') + '&limit=8&country=us&types=poi,address,place&language=en').then(function (j) {
      var had = {};
      return timed((j.features || []).filter(function (f) { var p = f.properties, id = p.name + '|' + (p.address || ''); if (had[id] || NEVER.test(p.name + ' ' + (p.poi_category || []).slice(0, 1)) || flat(f.geometry.coordinates) > 200) return false; had[id] = 1; return true; }).slice(0, 6)
        .map(function (f) { var p = f.properties; return { name: p.name, found: d.keep, at: f.geometry.coordinates, sub: [p.address !== p.name && calm(p.address), (p.place_formatted || '').split(',')[0]].filter(function (s) { return s && !/[0-9]{5}/.test(s); }).join(', ') }; }));
    }).then(function (L) { return [[['Results', L]], 'Nothing found within 200 miles.']; }).catch(function () { return [[], 'The search could not be loaded.']; });
  }
  /* the search field; run gets the words, or nothing once the field is emptied */
  function finder(parent, run) {
    var form = mk('form', 'isg-amap__find', parent), f = mk('input', '', form), wait = 0; f.type = 'search'; f.placeholder = 'Search places near here'; f.setAttribute('aria-label', 'Search places near ' + say); f.autocomplete = 'off'; f.last = '';
    function go() { clearTimeout(wait); var q = f.value.trim(); if (q === f.last || (q && q.length < 3)) return; f.last = q; run(q); }
    form.addEventListener('submit', function (e) { e.preventDefault(); go(); }); f.addEventListener('input', function () { clearTimeout(wait); wait = setTimeout(go, 700); });
    return f;
  }

  /* ---- the map ---- */
  function pt(p, props) { return { type: 'Feature', geometry: { type: 'Point', coordinates: p }, properties: props || {} }; }
  function way(p) { return { type: 'Feature', geometry: p.route.geometry, properties: {} }; }
  function set(id, f) { map.getSource(id).setData({ type: 'FeatureCollection', features: f }); }
  /* the picked place's dot is amber like its route, the others stay blue (Alex 2026-12-25: "make the selected destination point amber as well. all others remain blue") */
  function dotsOn(on) { set('isg-area-pts', shown.map(function (p, i) { return pt(p.at, { i: i, on: p === on, name: p.name + (p.route ? String.fromCharCode(10) + time(p.route.duration) : '') }); })); }
  function pick(p) {
    shown.forEach(function (q) { if (q.row) q.row.classList.toggle('is-on', q === p); }); if (p.found) remember(p);
    if (!map) return; dotsOn(p); if (!p.route) return; set('isg-area-way', [way(p)]); frame([p]);
  }
  var seen = [];
  function frame(L) {
    seen = L;
    var b = new (GL().LngLatBounds)(home, home); if (d.water && L.length !== 1) d.water.box.forEach(function (p) { b.extend(p); }); L.forEach(function (p) { b.extend(p.at); if (L.length === 1 && p.route) p.route.geometry.coordinates.forEach(function (q) { b.extend(q); }); });
    var small = el.clientWidth < 500; map.fitBounds(b, { padding: !wide ? { top: 56, bottom: 34, left: 60, right: 90 } : small ? { top: 34, bottom: 90, left: 60, right: 90 } : wide ? { top: 60, bottom: 60, left: 90, right: 120 } : { top: 45, bottom: 75, left: 80, right: 110 }, maxZoom: 14, duration: calmMotion || resting || (wide ? docked ? !ui.box.classList.contains('is-in') : d.veiled && d.veiled() : !shell.classList.contains('is-in')) ? 0 : 700 });
  }
  function paint(still) {
    if (!map) return;
    set('isg-area-way', shown.filter(function (p) { return wide && p.route && (now === 0 || p.far); }).map(way));
    dotsOn();
    /* a phone opens on the towns, with no roads drawn; a tap on a row or a dot draws its own way there. Everything at once was "hard to look at" (Alex 2026-12-23) */
    var near = wide ? shown : shown.filter(function (p) { return !p.away && !p.far; });
    if (!still && shown.length) { frame(near.length ? near : shown); var then = !wide ? drawn : docked ? settled : d.drawn; if (then) { map.once('idle', then); map.triggerRepaint(); } }
  }
  function pin() {
    var c = document.createElement('canvas'), k = 3 * 1.25, g; c.width = Math.round(28 * k); c.height = Math.round(38 * k); g = c.getContext('2d');
    g.setTransform(k, 0, 0, k, 14 * k, 38 * k); g.fillStyle = '#506caa'; g.fill(new Path2D('M0 0L-10.1 -18.8A11.5 11.5 0 1 1 10.1 -18.8Z'));
    g.beginPath(); g.arc(0, -24.3, 5, 0, 7); g.fillStyle = '#fff'; g.fill(); return g.getImageData(0, 0, c.width, c.height);
  }
  /* a lake page: the pin already carries the lake's name, so the background map does not write it again; a very large lake gets its true shape (homes.js, water) */
  function lake(m) {
    /* the lake's name comes from several places: our own lake names, the background map's, and its nature areas (the Chippewa Flowage is one of those too) */
    m.getStyle().layers.filter(function (l) { return l.type === 'symbol' && (/^our-.*lake-name$/.test(l.id) || /^(natural|poi)_label$/.test(l['source-layer'] || '')); }).forEach(function (l) {
      var id = l.id, f = m.getFilter(id), not = ['!', ['in', ['get', 'name'], ['literal', d.water.names.concat(d.name)]]]; m.setFilter(id, f ? ['all', f, not] : not);
    });
    (function go(n) {
      var g = d.water.shape(); if (!g) { if (n) setTimeout(function () { go(n - 1); }, 500); return; }
      var under = m.getLayer('road-path') ? 'road-path' : (m.getStyle().layers.filter(function (l) { return /^road|^isg-area/.test(l.id) || l.type === 'symbol'; })[0] || {}).id;
      m.addSource('isg-area-lake', { type: 'geojson', data: g, tolerance: .2 });
      [['g', 'fill', { 'fill-color': '#fff', 'fill-antialias': false }], ['r', 'line', { 'line-color': '#9fb0c4', 'line-width': 1.2 }], ['w', 'fill', { 'fill-color': '#0c0f24' }], ['s', 'fill', { 'fill-color': '#0c0f24' }, 10.4]].forEach(function (q) {
        /* closer in, the background map's own water is the finer one; much farther out the lake is a dot either way */
        m.addLayer({ id: 'isg-area-lake-' + q[0], type: q[1], source: 'isg-area-lake', minzoom: q[3] || 8.4, maxzoom: 11.6, filter: ['==', ['get', 'k'], q[0]], paint: q[2] }, under);
      });
    })(20);
  }
  function layers(m) {
    if (m.getSource('isg-area-pts')) return;
    var font = ['Open Sans Regular', 'Arial Unicode MS Regular'];
    (m.getStyle().layers || []).some(function (l) { var f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string' && f[0] !== 'literal') { font = f; return true; } return false; });
    if (d.water) lake(m);
    var none = { type: 'geojson', data: { type: 'FeatureCollection', features: [] } };
    m.addSource('isg-area-way', none); m.addSource('isg-area-pts', none); m.addSource('isg-area-home', { type: 'geojson', data: pt(home, { name: d.name }) });
    /* the drive lies on the roads and lakes and under every name and highway sign (the first of them in the background map, whose slots stand between the signs and the names: Alex 2026-12-25, "dont lets the routes cover up highway indicia"); amber, as blue is lost among the navy lakes (Alex 2026-12-25: "either brand blue or amber depending on visibility against the white") */
    var L = m.getStyle().layers, under = (L.filter(function (l) { return l.type === 'symbol'; })[0] || {}).id;
    m.addLayer({ id: 'isg-area-case', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 6 } }, under);
    m.addLayer({ id: 'isg-area-way', type: 'line', source: 'isg-area-way', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': d.route || '#EF9F27', 'line-width': 3 } }, under);
    /* dots are brand blue, solid, no outline: never navy or white (Alex 2026-12-22). The community is the pin from
       the lake maps, never a dot (Alex: "the subject property and map items need to have different icons"), and its name wins any clash */
    m.addLayer({ id: 'isg-area-pts', type: 'circle', source: 'isg-area-pts', layout: { 'circle-sort-key': ['case', ['get', 'on'], 1, 0] }, paint: { 'circle-radius': 8, 'circle-color': ['case', ['get', 'on'], d.route || '#EF9F27', '#506caa'] } });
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
  function full() {
    var G = GL(), look = d.style || (window.ISG && ISG.MAP_STYLE); if (!G || !look) return null; G.accessToken = token;
    var m = new G.Map({ container: wide ? ui.map : board, style: look, center: home, zoom: 9, projection: 'mercator', cooperativeGestures: wide, pitchWithRotate: false, dragRotate: false, touchPitch: false });
    if (wide) m.addControl(new G.NavigationControl({ showCompass: false }), 'bottom-right');
    else { m.touchZoomRotate.disableRotation(); m.on('moveend', function (e) { if (moved && !wide) moved(!!e.originalEvent || strayed && !e.isgFit); strayed = !!e.originalEvent; }); }
    return m;
  }
  /* ---- a phone: in a full screen frame. on(b): the visitor has moved the map ---- */
  var moved = null, strayed = false, slow = 0;
  function drawn() { clearTimeout(slow); if (wide || !shell.isConnected || shell.classList.contains('is-in')) return; shell.classList.add('is-in'); }
  function into(stage, on) {
    wake(); wide = docked = false; moved = on; strayed = false; shell.classList.remove('is-in', 'is-going'); stage.appendChild(shell); shell.offsetWidth; shell.classList.add('is-here'); ready(); fit();
    /* it shows once its places are on it, or after a while without them */
    clearTimeout(slow); slow = setTimeout(drawn, 1600); if (map && seen.length) { map.once('idle', drawn); map.triggerRepaint(); }
  }
  function hide(ms) { shell.style.setProperty('--fade', ms + 'ms'); shell.classList.add('is-going'); }
  function out() { shell.remove(); shell.classList.remove('is-in', 'is-here', 'is-going'); moved = null; }
  /* ---- standing in the page on a phone (Alex 2026-12-26, listing pages: "it looks like an interactive element but tapping anything should transition it into fullscreen mode"):
     the same map, names and cards, but none of them answers in place. A tap, a long press, two fingers or a sideways drag opens the full screen map, and a tapped name, arrow
     or place is carried out there; a thumb going up or down scrolls the page. open(then): the page puts it full screen, then runs then() ---- */
  var still = null, held0 = 0, from = null;
  function parts(off) { board.inert = foot.inert = off; }
  /* its room in the page changes as a phone is turned, or as the visitor's own places make the list longer */
  var room = null; function track(e) { if (!window.ResizeObserver) return; if (room) room.disconnect(); room = new ResizeObserver(function () { requestAnimationFrame(function () { if (map) map.resize(); }); }); room.observe(e); }
  function standBy(slot, open) {
    var again = still && still.parentNode === slot; wide = docked = false; moved = null; resting = { slot: slot, open: open };
    if (ui) ui.box.remove(); shell.classList.remove('is-going'); shell.classList.add('is-rest', 'is-here'); shell.classList.toggle('is-snap', !!again); shell.classList.toggle('is-in', !!again);
    parts(true); shell.setAttribute('role', 'button'); shell.tabIndex = 0; shell.setAttribute('aria-label', 'Open the map of what is around ' + say + ' in full screen'); board.__isgtapfs = 1;
    slot.insertBefore(shell, slot.firstChild); shell.offsetWidth; shown.forEach(function (q) { if (q.row) q.row.classList.remove('is-on'); }); ready(); fit(); track(board);
    clearTimeout(slow); slow = setTimeout(drawn, 1600);
    if (again) { var s = still, off = function () { if (!s) return; s.style.opacity = 0; var e = s; s = null; if (still === e) still = null; shell.classList.remove('is-snap'); setTimeout(function () { e.remove(); }, 260); }; if (map) { map.once('idle', off); map.triggerRepaint(); } setTimeout(off, 1500); }
    if (window.ISG_PINCH) window.ISG_PINCH();
  }
  function wake() {
    if (!resting) return; resting = null; shell.classList.remove('is-rest', 'is-snap'); parts(false); board.__isgtapfs = 0; ['role', 'tabindex', 'aria-label'].forEach(function (a) { shell.removeAttribute(a); });
  }
  /* a picture of it stays in its place while the map itself is full screen, so the page behind never shows a hole as that one fades in and out */
  function leaveStill(slot) {
    if (still) still.remove(); still = shell.cloneNode(true); still.classList.add('is-still'); still.removeAttribute('tabindex'); still.setAttribute('aria-hidden', 'true'); still.inert = true;
    [].forEach.call(still.querySelectorAll('.isg-pinch'), function (e) { e.remove(); });
    try { var a = map && map.getCanvas(), b = still.querySelector('canvas'); if (a && b) { map.redraw(); b.width = a.width; b.height = a.height; b.getContext('2d').drawImage(a, 0, 0); } } catch (e) { }
    slot.appendChild(still); [[bar, '.isg-areabar'], [side, '.isg-areapages']].forEach(function (q) { still.querySelector(q[1]).scrollLeft = q[0].scrollLeft; });
  }
  function lift(x, y) {
    if (!resting) return; clearTimeout(held0); from = null; var hit = null, go = resting;
    if (x != null) { parts(false); hit = document.elementFromPoint(x, y); parts(true); hit = hit && shell.contains(hit) && hit.closest('.isg-areafoot button, .isg-areafoot input'); }
    leaveStill(go.slot); go.open(function () { if (hit) hit[hit.localName === 'input' ? 'focus' : 'click'](); });
  }
  shell.addEventListener('pointerdown', function (e) { if (!resting || e.button) return; from = [e.clientX, e.clientY]; clearTimeout(held0); held0 = setTimeout(function () { lift(); }, 450); });
  shell.addEventListener('pointermove', function (e) { if (!resting || !from) return; var x = Math.abs(e.clientX - from[0]), y = Math.abs(e.clientY - from[1]); if (x > 12 && x > y * 1.2) lift(); else if (y > 10) { clearTimeout(held0); from = null; } });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (n) { shell.addEventListener(n, function () { clearTimeout(held0); from = null; }); });
  shell.addEventListener('touchstart', function (e) { if (resting && e.touches.length > 1) lift(); }, { passive: true });
  shell.addEventListener('click', function (e) { if (resting) { e.preventDefault(); e.stopPropagation(); lift(e.clientX, e.clientY); } }, true);
  shell.addEventListener('contextmenu', function (e) { if (resting) e.preventDefault(); });
  shell.addEventListener('keydown', function (e) { if (resting && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); lift(); } });
  /* ---- standing in the page on a computer: the same panel, always open ---- */
  function settled() { if (ui) ui.box.classList.add('is-in'); }
  function dock(parent) {
    wake(); if (still) { still.remove(); still = null; } shell.remove(); shell.classList.remove('is-in', 'is-here', 'is-going'); wide = docked = true; if (!ui) panel(true); parent.appendChild(ui.box); ui.box.classList.add('is-on', 'is-open'); ready(); track(ui.map); setTimeout(settled, 4000);
  }
  function ready() {
    /* a layer can only be added once the style is in; asking the map whether it is ready also says no while tiles load */
    var id = wide ? 'full' : 'own', tries = 0; map = null;
    (function go() {
      if (id !== (wide ? 'full' : 'own')) return;
      try { if (!maps[id]) maps[id] = full(); if (!maps[id]) throw 0; layers(maps[id]); } catch (e) { if (++tries < 80) setTimeout(go, 150); return; }
      map = maps[id]; el = map.getContainer(); map.resize(); paint();
    })();
    /* each size keeps lists of its own, so a turned tablet fills the one it now shows */
    if (now < 0 || mode !== id) choose(Math.max(now, 0)); mode = id; sweep();
  }

  /* ---- opening across the row, and closing ---- */
  function panel(still) {
    ui = { box: mk('div', 'isg-amap' + (d.tabs ? ' is-steady' : '') + (still ? ' is-dock' : ''), still ? null : row) }; ui.box.setAttribute('role', 'region'); ui.box.setAttribute('aria-label', 'Area map of ' + say);
    var top = mk('div', 'isg-amap__top', ui.box); ui.x = mk('button', 'isg-amap__x', top); ui.x.type = 'button'; ui.x.setAttribute('aria-label', 'Close the area map');
    ui.x.innerHTML = '<svg viewBox="0 0 18 18" width="18" height="18" aria-hidden="true"><path d="M1.5 1.5L16.5 16.5M16.5 1.5L1.5 16.5" stroke="currentColor" stroke-width="2"/></svg>'; ui.x.addEventListener('click', close); if (still) ui.x.remove();
    choices(mk('div', 'isg-amap__bar', top));
    var pane = mk('div', 'isg-amap__side', ui.box); ui.find = finder(pane, function (q) { if (q) panelList(-2, find(q)); else if (now === -2) choose(0); });
    ui.list = mk('div', 'isg-amap__list', pane); ui.list.setAttribute('aria-live', 'polite'); ui.map = mk('div', '', mk('div', 'isg-amap__map', ui.box));
    ui.box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !docked) close(); });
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
  function flip() { if (wide && !docked && !big.matches) close(true); }
  return {
    /* a computer: across the row, over the text */
    open: function (large) { open(large); },
    into: into, dock: dock, rest: standBy, hide: hide, out: out, reset: function () { if (map && seen.length) { if (moved) moved(false); strayed = false; frame(seen); } },
    close: function () { close(); }
  };
}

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

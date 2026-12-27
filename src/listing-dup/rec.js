/* ISG: does this listing agree with public records? (Alex 2026-12-27.) Two details are checked: zip code and school district.
   A difference is reported only when several sources agree against the listing, because a false flag on another firm's listing is the main risk.
     zip code: the town's usual zip, the Census zip area at the map point, and the county's own record all say the same other zip.
     school district: the parcel carries this address, and most parcels around it are in the same district.
   Acreage is left out on purpose: several lots sold together look like mistakes. No owner names are ever asked for.
   isgRec(info) resolves to null or { diffs: [{ id, k, mine, rec }], src }. No backslashes. */
var isgRec = (function () {
  var PARCEL = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0/query';
  var CENSUS = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/PUMA_TAD_TAZ_UGA_ZCTA/MapServer/1/query';
  /* the zip nearly every listing in a town uses; see README for how it is made */
  var TOWN = /*TOWNS*/{"arbor vitae":"54568","ashland":"54806","barnes":"54873","bayfield":"54814","birchwood":"54817","boulder junction":"54512","brule":"54820","butternut":"54514","cable":"54821","catawba":"54515","cloverland town":"54521","conover":"54519","cornucopia":"54827","couderay":"54828","danbury":"54830","drummond":"54832","eagle river":"54521","exeland":"54835","foxboro":"54836","glidden":"54527","gordon":"54838","grand view":"54839","grantsburg":"54840","harshaw":"54529","hayward":"54843","hazelhurst":"54531","herbster":"54844","hurley":"54534","iron river":"54847","la pointe":"54850","lac du flambeau":"54538","lake nebagamon":"54849","lake tomahawk":"54539","land o lakes":"54540","little rice town":"54487","loretta":"54896","manitowish waters":"54545","maple":"54854","mason":"54856","mellen":"54546","mercer":"54547","minocqua":"54548","minong":"54859","ogema":"54459","ojibwa":"54862","oma":"54534","park falls":"54552","pelican lake":"54463","phelps":"54554","phillips":"54555","poplar":"54864","port wing":"54865","prentice":"54556","presque isle":"54557","radisson":"54867","rhinelander":"54501","sarona":"54870","saxon":"54559","shell lake":"54871","siren":"54872","solon springs":"54873","south range":"54874","spooner":"54801","springbrook":"54875","st germain":"54558","stone lake":"54876","superior":"54880","three lakes":"54562","trego":"54888","tripoli":"54564","upson":"54565","washburn":"54891","webster":"54893","winter":"54896","woodruff":"54568"}/*END*/;
  var OURS = /(alexander|alex) .*dempsey|giselle smith|david shaffer/i; /* our own listings are fixed in the MLS, never flagged to visitors */
  /* only boards whose display rules were read and allow a separate, sourced note: LSAR, GNMLS, Northwestern Wisconsin, Northstar. My State (890) was not read. */
  var BOARDS = { 983: 1, 821: 1, 700: 1, 587: 1 };
  var SHORT = { ROAD: 'RD', STREET: 'ST', AVENUE: 'AVE', DRIVE: 'DR', LANE: 'LN', COURT: 'CT', HIGHWAY: 'HWY', STATE: '', COUNTY: 'CTY', CTH: 'CTY', CO: 'CTY', CR: 'CTY', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W', TRAIL: 'TRL', CIRCLE: 'CIR',
    LAKE: 'LK', LAKES: 'LK', MOUNT: 'MT', SAINT: 'ST', BOULEVARD: 'BLVD', PLACE: 'PL', POINT: 'PT', FIRST: '1ST', SECOND: '2ND', THIRD: '3RD' };
  var PLAIN = {}; 'RD ST AVE DR LN CT HWY CTY TRL CIR BLVD PL PKWY WAY N S E W NE NW SE SW UNIT US WI STH USH LOOP PT TER'.split(' ').forEach(function (w) { PLAIN[w] = 1; });
  function five(z) { return String(z == null ? '' : z).slice(0, 5); }
  function street(s) { /* the street's own name: no house number, direction or road type */
    return String(s || '').toUpperCase().replace(/^ *[NSEW]? *[0-9]+ *[NSEW]?(?=[ -])/, '1 ').replace(/[^A-Z0-9 ]/g, ' ').split(' ').filter(Boolean)
      .map(function (w) { return SHORT[w] == null ? w : SHORT[w]; }).filter(function (w, i) { return w && i > 0 && !PLAIN[w]; }).join('');
  }
  function house(s) { return (String(s || '').match(/[0-9]+/) || [''])[0]; }
  function here(p, addr) { /* is this parcel record for this address? */
    var n = house(addr), k = street(addr), s = street(p.SITEADRESS);
    if (!p.SITEADRESS || !n || Number(n) === 0 || n !== house(p.SITEADRESS) || !k || /^[0-9]+X/i.test(addr)) return false;
    return k === s || k === street('1 ' + (p.STREETNAME || '')) || (k.length > 3 && s.indexOf(k) === 0 && !(/[0-9]$/.test(k) && /^[0-9]/.test(s.slice(k.length))));
  }
  function ask(url, q) {
    q.f = 'json'; q.returnGeometry = 'false';
    function go() { return fetch(url, { method: 'POST', body: new URLSearchParams(q) }).then(function (r) { return r.json(); }).then(function (j) { if (j.error || !j.features) throw 0; return j.features.map(function (f) { return f.attributes; }); }); }
    return go().catch(function () { return new Promise(function (ok) { setTimeout(ok, 500); }).then(go); }); /* these services drop a request now and then */
  }
  function at(me, q, meters) {
    q.geometry = me.longitude + ',' + me.latitude; q.geometryType = 'esriGeometryPoint'; q.inSR = '4326'; q.spatialRel = 'esriSpatialRelIntersects';
    if (meters) { q.distance = meters; q.units = 'esriSRUnit_Meter'; }
    return q;
  }
  function most(list, f) { var c = {}, top = '', n = 0; list.forEach(function (x) { var v = f(x); if (!v) return; n++; c[v] = (c[v] || 0) + 1; if (!top || c[v] > c[top]) top = v; }); return { top: top, share: n ? c[top] / n : 0, n: n, all: c }; }
  function school(s) { return String(s || '').toUpperCase().replace(/[(].*?[)]|#.*/g, ' ').replace(/[^A-Z ]/g, ' ').split(' ').filter(function (w) { return w && !/^(SCHOOLS?|DISTRICT|DIST|AREA|OF|THE|COMMUNITY|UNIFIED|SD)$/.test(w); }).join(''); }
  function name(s) { return String(s || '').toLowerCase().replace(/ school district$/, '').replace(/(^|[ -])[a-z]/g, function (m) { return m.toUpperCase(); }); }

  return function (me) {
    if (!me || !Number(me.latitude) || !/^(WI|Wisconsin)$/i.test(me.state || '') || !BOARDS[me.mlsOrgId] || OURS.test(me.agentName || '')) return Promise.resolve(null);
    var mine = five(me.zipCode), want = TOWN[String(me.city || '').toLowerCase().trim()], addr = me.streetAddress || '', diffs = [], src = [], year = '', county = '', wide = false;
    var F = 'ZIPCODE,SCHOOLDIST,SITEADRESS,STREETNAME,CONAME,TAXROLLYEAR,PARCELID';
    return ask(PARCEL, at(me, { outFields: F })).then(function (list) {
      var p = list.filter(function (x) { return here(x, addr); })[0], c = p || list[0];
      if (c) { county = c.CONAME; year = c.TAXROLLYEAR; }
      function zip() {
        if (!want || want === mine || !mine) return null;
        return ask(CENSUS, at(me, { outFields: 'ZCTA5' })).then(function (z) {
          if (!z[0] || z[0].ZCTA5 !== want) return false;
          if (p) return five(p.ZIPCODE) === want;
          return (county && house(addr) ? ask(PARCEL, { where: "CONAME='" + county + "' AND ADDNUM='" + house(addr) + "'", outFields: F }) : Promise.resolve([])).then(function (r) {
            r = r.filter(function (x) { return here(x, addr); });
            if (r.length && most(r, function (x) { return x.PARCELID; }).share === 1 && five(r[0].ZIPCODE) === want) return true;
            return ask(PARCEL, at(me, { where: 'ZIPCODE IS NOT NULL', outFields: 'ZIPCODE' }, 1500)).then(function (n) {
              var m = most(n, function (x) { return five(x.ZIPCODE); }); wide = true;
              return m.n >= 5 && !m.all[mine] && m.top === want && m.share > 0.9;
            });
          });
        }).then(function (yes) { if (yes) diffs.unshift({ id: 'zip', k: 'Zip code', mine: mine, rec: want }); });
      }
      function district() {
        var a = school(me.schoolDistrict), b = p && school(p.SCHOOLDIST);
        if (!a || !b || a === b || a === 'OTHER' || a === 'SEEREMARKS' || a === 'NONE') return null;
        return ask(PARCEL, at(me, { where: 'SCHOOLDIST IS NOT NULL', outFields: 'SCHOOLDIST' }, 800)).then(function (n) {
          var m = most(n, function (x) { return school(x.SCHOOLDIST); });
          if (m.top === b && m.share > 0.5) diffs.push({ id: 'school', k: 'School district', mine: name(String(me.schoolDistrict).replace(/ *[(].*| *#.*/g, '')), rec: name(p.SCHOOLDIST) });
        });
      }
      return Promise.all([zip(), district()]);
    }).then(function () {
      if (!diffs.length) return null;
      src = name(county) + ' County parcel ' + (wide ? 'records around this property' : 'record') + (year ? ', ' + year + ' tax roll' : '') + (diffs[0].id === 'zip' ? ', and U.S. Census zip code areas' : '');
      return { diffs: diffs, src: src };
    }).catch(function () { return null; });
  };
})();

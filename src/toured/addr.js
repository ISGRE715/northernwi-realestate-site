/* ISG: are two listings the same property? One test for every place that needs it (listing pages, lake maps).
   isgSame(a, b) answers for two; isgTwins(own, list) picks the ones to show for a listing.
   Written with no backslashes: the northernwi.realestate script boxes strip them. */
var isgAddr = (function () {
  var WORDS = { STREET: 'ST', AVENUE: 'AVE', ROAD: 'RD', DRIVE: 'DR', LANE: 'LN', COURT: 'CT', BOULEVARD: 'BLVD', PLACE: 'PL', TRAIL: 'TRL', CIRCLE: 'CIR', PARKWAY: 'PKWY',
    HIGHWAY: 'HWY', TERRACE: 'TER', NORTH: 'N', SOUTH: 'S', EAST: 'E', WEST: 'W', FIRST: '1ST', SECOND: '2ND', THIRD: '3RD', FOURTH: '4TH', FIFTH: '5TH', SIXTH: '6TH', SEVENTH: '7TH',
    EIGHTH: '8TH', NINTH: '9TH', TENTH: '10TH', SAINT: 'ST', MOUNT: 'MT', LK: 'LAKE', RIV: 'RIVER', STATE: 'HWY', STH: 'HWY', US: 'HWY', USH: 'HWY', CTH: 'COUNTY', CTY: 'COUNTY', CO: 'COUNTY', CR: 'COUNTY', AV: 'AVE', TR: 'TRL' };
  var TYPES = { ST: 1, AVE: 1, RD: 1, DR: 1, LN: 1, CT: 1, BLVD: 1, PL: 1, TRL: 1, CIR: 1, PKWY: 1, TER: 1, WAY: 1 }, DIR = { N: 1, S: 1, E: 1, W: 1, NE: 1, NW: 1, SE: 1, SW: 1 };
  var NONE = { TBD: 1, XXX: 1, XXXX: 1, XX: 1, ON: 1, OFF: 1, '0': 1, '00': 1, '000': 1, LT: 1 };
  return function (s) {
    var t = String(s || '').toUpperCase().replace(/#/g, ' UNIT ').replace(/[^A-Z0-9 ]+/g, ' ').split(' ').filter(Boolean).map(function (w) { return WORDS[w] || w; });
    var o = { num: '', dir: [], type: '', unit: '', lot: '', name: '' }, rest = [], i, w, m;
    for (i = 0; i < t.length; i++) {
      w = t[i];
      if (/^(UNIT|APT|SUITE|STE|LOT|LT|LOTS)$/.test(w) && t[i + 1]) { o[/^L/.test(w) ? 'lot' : 'unit'] = t[++i]; continue; }
      if (!rest.length && !o.num && (m = w.match(/^([NSEW]?)([0-9]+)([A-Z]?)$/)) && Number(m[2]) && t.length > 1) { o.num = m[2] + m[3]; if (m[1]) o.dir.push(m[1]); continue; }
      if (NONE[w]) continue;
      if (DIR[w] && !(rest.length && rest[rest.length - 1] === 'COUNTY')) { o.dir.push(w); continue; }
      if (w === rest[rest.length - 1]) continue; /* STATE HWY and US HWY are both HWY now */
      rest.push(w);
    }
    /* COUNTY HWY A, COUNTY RD A and CTH A are one road */
    if (rest[0] === 'COUNTY') rest = rest.filter(function (x, n) { return n === 0 || (x !== 'HWY' && x !== 'RD'); });
    else if (rest[0] === 'HWY') rest = rest.filter(function (x) { return x !== 'RD'; });
    if (rest.length > 1 && TYPES[rest[rest.length - 1]]) o.type = rest.pop();
    o.name = rest.join(' ');
    return o;
  };
})();

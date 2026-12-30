window.__p=(async()=>{const SITE = 'https://idx.inter-state.realestate';
const ORGS = [983, 821, 700];
const SLUGS = ['bayfield-county', 'ashland-county', 'douglas-county', 'sawyer-county', 'iron-county', 'price-county', 'rusk-county', 'washburn-county', 'barron-county', 'burnett-county'];
const repo = ('' || '').replace('kj7dvj2k/', 'ISGRE715/'), OUT = 'stats/wi-stats.json';
const HDR = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36', Accept: 'application/json, text/plain, */*', Referer: SITE + '/listing/', 'X-Requested-With': 'XMLHttpRequest' };
const GH = { Authorization: 'Bearer ' + ''.trim(), Accept: 'application/vnd.github+json', 'User-Agent': 'isg-wi-stats' };
const api = p => 'https://api.github.com/repos/' + repo + '/contents/' + p;

const getJson = async url => { for (let i = 0; i < 3; i++) { try { const r = await fetch(url, {}); if (r.ok) return await r.json(); } catch (e) {} await new Promise(r => setTimeout(r, 1000 * (i + 1))); } throw new Error('feed fetch failed'); };
const now = Date.now(), YR = 365 * 86400000;
const nm = s => s.replace('-county', '').split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const fsIs = (l, k) => { const pt = String(l.propertyType || ''), pr = String(l.primaryType || '');
  if (k === 'condo') return /condo|townho/i.test(pt);
  if (k === 'land') return /vacant|land/i.test(pt) || /land/i.test(pr);
  if (k === 'commercial') return /commercial|business/i.test(pt) || /commercial/i.test(pr);
  return false; };
const TY = { waterfront: l => /^(true|yes|y)$/i.test(String(l.waterfrontFlag)), homes: l => !fsIs(l, 'condo') && !fsIs(l, 'land') && !fsIs(l, 'commercial'), land: l => fsIs(l, 'land') };
const FS_GRP = l => { const st = String(l.listingStatus || 'Active').trim(); return (!st || /^active$|coming/i.test(st)) ? 'f' : 'u'; };
const hidden=(()=>{
  var NOT=/(not|no|never|isn.?t|non)[ -]+(a |an |just a )?(timeshares?|time[ -]shares?|fractional)( ownership)?([, ]+(or|and|nor) (a )?(timeshares?|time[ -]shares?|fractional)( ownership)?)?/g;
  var IS=/(^|[^a-z-])time[ -]?shares?([^a-z]|$)|fractional(ly)?[ -]+(owner|owned|interest|vacation|deed)|interval[ -]+owner|1[/][0-9]+(th)?[ -]+(fractional|deeded)/;
  var WEEKS=/[0-9]+ weeks? (of use|of ownership|per year|each year|every year|a year|annually)/,PART=/(^|[^a-z])shares?([^a-z]|$)|1[/][0-9]+|ownership/;
  var FLOOR=200000,MOBILE=/^(mobile|manufactured)( home)?$/i;
  var LOTNOT=/(no|not on|not a|without|never|why)[ -]+(a |any |more |pay |paying |monthly )*(lot|land|site|space|ground)?[ -]*(rent|rental|leased|lease|rented)([ -]+(lot|land|site|fees?))?/g;
  var LOT=/(^|[^a-z-])(lot[ -]+(rent|lease|rental)([^a-z]|$)|(site|space|pad)[ -]+(rent|lease)([^a-z]|$)|(leased|rented|rental)[ -]+(lot|land|site|pad)([^a-z]|$)|land[ -]+(lease|rent)([^a-z]|$))/;
  var OWNLOT=/lot rental|(leased|rented) (land|lot)|(land|lot|ground) lease/i;
  function words(l){return String(l.detailsDescribe||'').toLowerCase().replace(/<[^>]*>/g,' ').replace(/[^!-~]+/g,' ');}
  function share(l){
    if(/time[ -]?share|fractional|interval/i.test([l.propertyType,l.secondaryType,l.primaryType].join(' ')))return true;
    var t=words(l).replace(NOT,' ');
    return IS.test(t)||(WEEKS.test(t)&&PART.test(t));
  }
  function money(v){return typeof v==='number'?v:Number(String(v||'').replace(/[^0-9.]/g,''))||0;}
  function mobile(l){return String(l.propertyType||'').split(',').some(function(t){return MOBILE.test(t.trim());});}
  function cheap(l){var p=money(l.price);return mobile(l)&&p>0&&p<FLOOR;}
  function rented(l){
    if(OWNLOT.test(l.ownerShip||''))return true;
    if(!l.propertyType||/land|commercial|business|farm/i.test(l.propertyType))return false;
    if(!mobile(l)&&money(l.lotSize)>0)return false;
    return LOT.test(words(l).replace(LOTNOT,' '));
  }
  function why(l){return !l||typeof l!=='object'?'':share(l)?'t':rented(l)?'l':cheap(l)?'p':'';}
  return why;
})();
const once = function(){var t,n,r,e,i=(t={STREET:"ST",AVENUE:"AVE",ROAD:"RD",DRIVE:"DR",LANE:"LN",COURT:"CT",BOULEVARD:"BLVD",PLACE:"PL",TRAIL:"TRL",CIRCLE:"CIR",PARKWAY:"PKWY",HIGHWAY:"HWY",TERRACE:"TER",NORTH:"N",SOUTH:"S",EAST:"E",WEST:"W",FIRST:"1ST",SECOND:"2ND",THIRD:"3RD",FOURTH:"4TH",FIFTH:"5TH",SIXTH:"6TH",SEVENTH:"7TH",EIGHTH:"8TH",NINTH:"9TH",TENTH:"10TH",SAINT:"ST",MOUNT:"MT",LK:"LAKE",RIV:"RIVER",STATE:"HWY",STH:"HWY",US:"HWY",USH:"HWY",CTH:"COUNTY",CTY:"COUNTY",CO:"COUNTY",CR:"COUNTY",AV:"AVE",TR:"TRL"},n={ST:1,AVE:1,RD:1,DR:1,LN:1,CT:1,BLVD:1,PL:1,TRL:1,CIR:1,PKWY:1,TER:1,WAY:1},r={N:1,S:1,E:1,W:1,NE:1,NW:1,SE:1,SW:1},e={TBD:1,XXX:1,XXXX:1,XX:1,ON:1,OFF:1,0:1,"00":1,"000":1,LT:1},function(i){var u,l,a,o=String(i||"").toUpperCase().replace(/#/g," UNIT ").replace(/[^A-Z0-9 ]+/g," ").split(" ").filter(Boolean).map(function(n){return t[n]||n}),s={num:"",dir:[],type:"",unit:"",lot:"",name:""},T=[];for(u=0;u<o.length;u++)l=o[u],/^(UNIT|APT|SUITE|STE|LOT|LT|LOTS)$/.test(l)&&o[u+1]?s[/^L/.test(l)?"lot":"unit"]=o[++u]:!T.length&&!s.num&&(a=l.match(/^([NSEW]?)([0-9]+)([A-Z]?)$/))&&Number(a[2])&&o.length>1?(s.num=a[2]+a[3],a[1]&&s.dir.push(a[1])):e[l]||(!r[l]||T.length&&"COUNTY"===T[T.length-1]?l!==T[T.length-1]&&T.push(l):s.dir.push(l));return"COUNTY"===T[0]?T=T.filter(function(t,n){return 0===n||"HWY"!==t&&"RD"!==t}):"HWY"===T[0]&&(T=T.filter(function(t){return"RD"!==t})),T.length>1&&n[T[T.length-1]]&&(s.type=T.pop()),s.name=T.join(" "),s});function u(t){var n=function(t){return Math.max(0,Number(String(null==t?"":t).replace(/[^0-9.-]/g,""))||0)},r=(t.propertyType||"")+" "+(t.secondaryType||"");return{id:String(t.id||t.listingId||""),mls:String(t.mlsOrgId||""),no:String(t.mlsListingId||""),price:n(t.price),lot:n(t.lotSize),sqft:n(t.sqft),zip:String(t.zipCode||"").slice(0,5),lat:Number(t.latitude)||0,lng:Number(t.longitude)||0,kind:r.toUpperCase().trim(),land:/land|lot/i.test(r)&&!n(t.sqft),lease:/lease|rent/i.test(t.purchaseType||""),a:i(t.streetAddress)}}function l(t,n){var r=t.a?t:u(t),e=n.a?n:u(n),i=function(t,n,r){return t&&n?Math.abs(t-n)<=r*Math.max(t,n):null};if(!r.id||r.id===e.id||!r.price||!e.price||r.lease!==e.lease)return!1;var l=r.a,a=e.a,o=r.price===e.price,s=i(r.lot,e.lot,.05),T=r.mls===e.mls;if(!l.name||l.name!==a.name||l.type&&a.type&&l.type!==a.type)return!1;if(l.dir.length&&a.dir.length&&!l.dir.some(function(t){return a.dir.indexOf(t)>=0}))return!1;if(l.unit&&a.unit&&l.unit!==a.unit||l.lot&&a.lot&&l.lot!==a.lot)return!1;if(r.zip!==e.zip&&!(l.num&&l.num===a.num&&o&&!1!==s&&r.lat&&e.lat&&Math.abs(r.lat-e.lat)<.02&&Math.abs(r.lng-e.lng)<.03))return!1;if(l.num&&a.num)return!(l.num!==a.num||l.unit!==a.unit&&!o)&&(T?o&&!1!==s&&r.kind!==e.kind:!!o||!!i(r.price,e.price,.15)&&r.land===e.land&&(!0===s||null===s&&!!i(r.sqft,e.sqft,.02)));if(l.num||a.num||T||!o||!i(r.lot,e.lot,.03))return!1;if(!r.lat||!e.lat)return!!l.lot&&l.lot===a.lot;var c=111.2*(r.lat-e.lat),f=111.2*(r.lng-e.lng)*Math.cos(r.lat*Math.PI/180);return Math.sqrt(f*f+c*c)<.7}function a(t){return/^active$|coming/i.test(String(t.listingStatus||"Active").trim())?0:1}function o(t){return Date.parse(String(t.soldDateStr||"").slice(0,10))}return function(t,n){try{if(!t||t.length<2)return t||[];if(n)return function(t){var n={};return t.filter(function(t){var r=parseInt(t.streetAddress,10)||0,e=t.soldPrice+"|"+(r||Math.round(200*t.latitude)+","+Math.round(200*t.longitude)),i=n[e]=n[e]||[];return!i.some(function(n){return Math.abs(n-o(t))<=12096e5})&&(i.push(o(t)),!0)})}(t);var r={},e={};return t.forEach(function(t){var n,e={},u=i(t.streetAddress).name;for(n in t)e[n]=t[n];e.secondaryType=(t.secondaryType||"")+" "+(t.primaryType||""),u&&(r[u]=r[u]||[]).push(e)}),Object.keys(r).forEach(function(t){var n=r[t].sort(function(t,n){return a(t)-a(n)});n.length<2||n.forEach(function(t){e[t.id]||function(t,n){var r=u(t),e=n.map(function(t){var n=u(t);return n.l=t,n}).filter(function(t){return t.id!==r.id}),i={},a=[];return e.forEach(function(t){l(r,t)&&(i[t.mls]=i[t.mls]||[]).push(t)}),Object.keys(i).forEach(function(t){var n=i[t],u=function(t,n){return t.lot&&n.lot&&Math.abs(t.lot-n.lot)<=.01*Math.max(t.lot,n.lot)};n.length>1&&(n=n.filter(function(t){return u(r,t)})),n.length>1&&(n=n.filter(function(t){return t.kind===r.kind})),1===n.length&&(t!==r.mls&&e.some(function(t){return t.mls===r.mls&&!l(r,t)&&l(t,n[0])&&(!u(r,n[0])||u(t,n[0]))})||a.push(n[0].l))}),a}(t,n).forEach(function(t){e[t.id]=1})})}),t.filter(function(t){return!e[t.id]})}catch(n){return t}}}();
const forSale = L => { const seen = {}; return L.filter(x => { if (seen[x.id]) return false; seen[x.id] = 1; const pt = String(x.primaryType || ''); return !(/lease|rent/i.test(pt) || (/income/i.test(pt) && Number(x.price) < 10000)) && FS_GRP(x) === 'f' && !hidden(x); }); };
const sdt = l => Date.parse(String(l.soldDateStr || '').slice(0, 10)) || 0;
const isN = x => x.mlsListDateL && now / 1000 - x.mlsListDateL <= 90 * 86400;
const ours = l => ORGS.includes(Number(l.mlsOrgId));
const page = (c, type, n) => getJson(SITE + '/api-site/search/realTimeListings?condition=' + encodeURIComponent(JSON.stringify(c)) + '&pageSize=100&page=' + n + '&currPage=' + n + '&listingSort=RELEVANCE&listingType=' + type)
  .then(j => { const d = (j && j.data) || j; if (!d || !Array.isArray(d.listings)) throw new Error('feed: ' + type); return d.listings; });
const all = async (c, type) => { let out = []; for (let n = 1; n <= 40; n++) { const L = await page(c, type, n); out = out.concat(L); if (L.length < 100) return out; } throw new Error('over 40 pages'); };

// counties are read in parallel (about 7 seconds), then counted in a fixed order so zip totals match the old job
const raw = await Promise.all(SLUGS.map(async s => { const n0 = nm(s), c = { location: { county: [n0 + ' County, WI', n0 + ', WI'] } };
  const [a, b] = await Promise.all([all(c, 'all-listing'), all(Object.assign({ soldDate: '366' }, c), 'sold-listing')]); return [s, a, b]; }));
const T1=Date.now(); window.__f=[T1-now,raw.map(r=>r[1].length+'/'+r[2].length).join(' ')];
const d = {}, z = {}, seenZ = {}, zc = {}, seenC = {};
for (const [s, a, b] of raw) {
  const f = once(forSale(a.filter(ours)));
  const ss = {}, sy = once(b.filter(ours).filter(x => { if (ss[x.id] || !(Number(x.soldPrice) > 0)) return false; ss[x.id] = 1; return now - sdt(x) <= YR; }), 1);
  d[s] = { t: f.length, h: f.filter(TY.homes).length, l: f.filter(TY.land).length, w: f.filter(TY.waterfront).length, n: f.filter(isN).length, s: sy.length };
  const zo = x => { const k = String(x.zipCode || '').slice(0, 5); if (!k || seenZ[x.id]) return null; seenZ[x.id] = 1; return z[k] || (z[k] = { t: 0, h: 0, l: 0, w: 0, n: 0, s: 0 }); };
  f.forEach(x => { const o = zo(x); if (!o) return; o.t++; if (TY.homes(x)) o.h++; if (TY.land(x)) o.l++; if (TY.waterfront(x)) o.w++; if (isN(x)) o.n++; });
  sy.forEach(x => { const o = zo(x); if (o) o.s++; });
  const zk = x => { const k = String(x.zipCode || '').slice(0, 5); if (!k || seenC[s + '|' + x.id]) return null; seenC[s + '|' + x.id] = 1; const kk = s + '|' + k; return zc[kk] || (zc[kk] = { t: 0, h: 0, l: 0, w: 0, n: 0, s: 0 }); };
  f.forEach(x => { const o = zk(x); if (!o) return; o.t++; if (TY.homes(x)) o.h++; if (TY.land(x)) o.l++; if (TY.waterfront(x)) o.w++; if (isN(x)) o.n++; });
  sy.forEach(x => { const o = zk(x); if (o) o.s++; });
}
if (Object.values(d).every(x => x.t === 0)) throw new Error('feed returned no listings; file not written');


window.__r={count:Date.now()-T1,d};window.__raw=raw;})().catch(e=>{window.__e=String(e)});
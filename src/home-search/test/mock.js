/* The site's answers, acted out, and a page with the real search box code. Used by check.js and check-safari.js. */
const fs=require('fs'),path=require('path'),R=f=>fs.readFileSync(path.join(__dirname,f),'utf8'),HOMES=require('./homes.js');
const words=s=>s.toUpperCase().replace(/[^A-Z0-9]+/g,' ').trim().split(' '),AB={AVENUE:'AVE',ROAD:'RD'},nm=s=>words(s).map(w=>AB[w]||w).join(' ');
const log=[];
function api(u){const q=u.searchParams,p=q.get('path');
  if(q.get('action')==='lofty_idx'){const k=q.get('key'),w=words(k),types=['city','subdivision','streetAddress'],T={city:'City',subdivision:'Subdivision',streetAddress:'Address'};
    const adr=[...new Set(HOMES.filter(h=>h.listingStatus!=='Sold'&&(' '+nm(h.address)).includes(' '+nm(k))).map(h=>h.address))];
    const L={city:/^cab/i.test(k)?['Cable, WI']:[],subdivision:/^cab/i.test(k)?['Pineview Plat, Cable, WI','Wilde River, Cable, WI']:[],streetAddress:adr};
    return types.map(t=>({type:t,typeText:T[t],list:L[t].map(x=>({label:x,value:x}))}));}
  const c=JSON.parse(q.get('condition')),so=q.get('listingType')==='sold-listing';log.push((so?'s ':'a ')+q.get('condition'));
  const ls=HOMES.filter(h=>(h.listingStatus==='Sold')===so).filter(h=>c.mlsListingId?c.mlsListingId.includes(h.mlsListingId):c.location.streetAddress?c.location.streetAddress.some(a=>nm(a)===nm(h.address)):
    c.location.none.some(v=>{const W=words(h.streetAddress+' '+h.mlsListingId).map(w=>AB[w]||w);return words(v).every(w=>W.includes(AB[w]||w));}));
  return {data:{counts:ls.length,listings:ls}};}
const page0=`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;font-family:Roboto,Arial;background:#9fb4c8}${R('bundle.css')}
 .isg-hx__row{position:relative;margin:90px auto!important;width:calc(100% - 32px);max-width:760px;background:#eee}.isg-hx__s{border:0!important;background:#eee!important}</style></head>
 <body class="home isgpv4"><div class="isg-wi is-home"><div class="isg-hx__row"><form class="isg-hx__s" role="search" autocomplete="off"><svg class="isg-hx__ic" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/></svg><input type="text" class="isg-hx__i"><button type="submit" class="isg-hx__b">Search</button><div class="isg-hx__l" hidden></div></form></div></div>
 <script>(function(){var e=document.querySelector('.isg-wi'),c,d,p;var o=e;${R('bundle-form.js')}})()</script><script>${R('homesec-suggestions.js')}</script>${R('../isg-hsearch.html')}</body></html>`;
const GUIDES={asOf:'2026-12-28T00:00:00',guides:[['/wi/cable/','Cable','Town in Bayfield County'],['/wi/cable-lake-1/','Cable Lake','Lake near Cable, 159 acres']]};
module.exports={api,page0,log,GUIDES};

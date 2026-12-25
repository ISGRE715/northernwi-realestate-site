/* TOWN PAGE MAPS, FULL SCREEN (2026-12-23, Alex: "please make them go fullscreeen when tapped on mobile same as the clickable maps where the
   accordions are at the bottom"). Works like the county maps (src/county-map-fs):
   1. On the page the map is only the map: no filter box, no zoom buttons, no cards. A finger tap opens it full screen; a mouse is left alone.
   2. Full screen: one finger moves, two zoom, Reset and Close at the top. For Sale, Lakes, Rivers, Places and Filter sit along the bottom, one
      open at a time. A pick moves the map there: a home opens the site's own card, a water a card with a button to its page.
   3. One layout or the other (fs() is the only test; the prompt and the tap both read it): always under 992px, and on a wider touch screen
      only when the map does not fit on the first screen.
   4. County pages have two maps, Area and Listings. This file does their Listings map; the Area map and the switch between them in full screen
      are the county block's (src/county-map-fs).
   The page's own map is moved into the full screen frame and back, never a second map: same homes, same filters, no second map load. */
(function(){
if(window.__isgTmfs){return}window.__isgTmfs=1;
var D=document,W=window,TCH=W.matchMedia('(hover: none) and (pointer: coarse)'),mapEl=null,county=null,F=null,ON=null,at='',till=Date.now()+15000,ptr='',ptrT=0;
var css=D.createElement('style');css.id='isg-tmfs-css';css.textContent="/* Town page listing maps on phones and touch screens. The full screen frame, bar and lists are the county maps' (isg-cmfs), so the two feel like one feature. */html.tmf-on :is(.isg-heromap,.isg-cmap__lmap) .isg-maplegend,html.tmf-on :is(.isg-heromap,.isg-cmap__lmap) .mapboxgl-ctrl-top-right,html.tmf-on :is(.isg-heromap,.isg-cmap__lmap) .isg-mappop-wrap,html.tmf-on :is(.isg-heromap,.isg-cmap__lmap) .isg-wflag,html.tmf-on :is(.isg-heromap,.isg-cmap__lmap) .mapboxgl-touch-pan-blocker,html.tmf-on .isg-cmap__fslot{display:none !important;}/* On the page a finger only opens the map: nothing under it answers or lights up */html.tmf-on :is(.isg-heromap,.isg-cmap__lmap)>.tmf-map{-webkit-tap-highlight-color:transparent;touch-action:pan-x pan-y;}html.tmf-on.cmf-fin :is(.isg-heromap,.isg-cmap__lmap)>.tmf-map *:not(.mapboxgl-ctrl-attrib):not(.mapboxgl-ctrl-attrib *):not(.mapboxgl-ctrl-logo){pointer-events:none !important;}.cmf.is-on{display:flex;flex-direction:column;position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;animation:cmfin .18s ease;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-text-size-adjust:100%;text-size-adjust:100%;}.cmf.is-swap{animation:none;}.cmf.is-out{z-index:2147483001;pointer-events:none;animation:none;background:none;}.cmf.is-out .cmf__st{background:#fff;}.cmf.is-gone .cmf__st,.cmf.is-gone .cmf__bar{opacity:0;transition:opacity .2s ease;}@keyframes cmfin{from{opacity:0}to{opacity:1}}html.isg-mapfs a.isg-ham,html.isg-mapfs .mdp-readabler-trigger-button-box,html.isg-mapfs .rev_cta_container,html.isg-mapfs .awesome-frontend-nav{display:none !important;}.cmf{outline:0;}.cmf *{box-sizing:border-box;}.cmf button{border:0;border-radius:0;margin:0;cursor:pointer;touch-action:manipulation;}.cmf__st{flex:1 1 0;min-height:0;position:relative;overflow:hidden;touch-action:none;}.cmf__st>.isg-maplist-map{position:absolute !important;left:0;top:0;width:100% !important;height:100% !important;min-height:0 !important;aspect-ratio:auto !important;margin:0 !important;isolation:isolate;z-index:0;}.cmf:not(.is-desk) .mapboxgl-ctrl-top-right{display:none !important;}.cmf__bar{flex:none;position:relative;z-index:4;display:flex;background:#fff;border-top:1px solid #000;padding-bottom:env(safe-area-inset-bottom,0px);}.cmf__tab{flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:9px;height:54px;padding:0 6px;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;}.cmf__tab+.cmf__tab{border-left:1px solid #d6d6d6 !important;}.cmf__tab:after{content:\"\";flex:none;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease;}.cmf__tab[aria-expanded=\"true\"]{background:#0C0F24;color:#fff;}.cmf__tab[aria-expanded=\"true\"]:after{transform:translateY(-2px) rotate(45deg);}@media (max-width:374px){.cmf__tab{font-size:12px;letter-spacing:.03em;gap:6px;padding:0 3px;}}.cmf__bar.is-5 .cmf__tab{font-size:12px;letter-spacing:.03em;padding:0 3px;}.cmf__bar.is-5 .cmf__tab:after{display:none;}.cmf__pn{position:absolute;left:0;right:0;bottom:100%;margin-bottom:1px;background:#fff;max-height:46vh;max-height:46dvh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;visibility:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s;}.cmf__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s;}.cmf button.cmf__r{display:flex;width:100%;align-items:center;gap:10px;min-height:46px;padding:6px 16px;background:#fff;color:#000;font:400 16px/1.3 Roboto,Arial,sans-serif;text-align:left;border-bottom:1px solid #eeeeee;touch-action:pan-y;}.cmf__r span{flex:1 1 auto;min-width:0;}.cmf__r em{flex:none;font-style:normal;font-size:13px;color:#686672;}.cmf__r i{flex:none;min-width:26px;padding:2px 5px;background:#14304A;color:#fff;font:600 12px/17px Roboto,Arial,sans-serif;text-align:center;}.cmf__r i.is-0{background:none;}.cmf__r b{display:block;font:600 16px/1.3 Manrope,sans-serif;}.cmf__r small{display:block;font-size:13px;line-height:1.35;color:#686672;}.cmf button.cmf__r.is-on{background:#14304A;color:#fff;}.cmf__r.is-on em,.cmf__r.is-on small{color:#fff;}.cmf__no{padding:16px;font:400 16px/1.4 Roboto,Arial,sans-serif;}.cmf__card{position:absolute;left:10px;bottom:10px;z-index:80;min-width:190px;max-width:min(300px,calc(100% - 20px));background:#0C0F24;color:#fff;padding:12px 14px;font:400 13px/1.35 Roboto,Arial,sans-serif;visibility:hidden;opacity:0;transition:opacity .18s ease;}.cmf__card.is-on{visibility:visible;opacity:1;}.cmf__cs{font-size:12px;opacity:.75;}.cmf__ch{font:600 18px/1.25 Manrope,sans-serif;}.cmf__cr{display:flex;justify-content:space-between;gap:18px;padding-top:4px;}.cmf__cr b{font:600 13px/1.35 Manrope,sans-serif;text-align:right;}.cmf a.cmf__go{display:block;margin-top:12px;background:#fff;color:#0C0F24 !important;font:600 13px/1.25 Manrope,sans-serif;letter-spacing:1.5px;text-transform:uppercase;text-align:center;text-decoration:none !important;padding:13px 14px;touch-action:manipulation;}/* .999 on purpose: a solid list over the map made Chrome drop the map's picture behind it */.cmf__pn{opacity:.999;}.cmf .isg-wflag__t{background:#fff !important;color:#000 !important;}.cmf .isg-wflag__p{border-top-color:#fff !important;}/* the page's own filter box, laid open in the Filter menu */.cmf__pn .isg-maplegend{position:static !important;width:100% !important;max-width:none !important;min-width:0 !important;margin:0 !important;padding:6px 16px 14px !important;background:#fff !important;box-shadow:none !important;border:0 !important;display:flex !important;flex-direction:column !important;align-items:stretch !important;gap:0 !important;}.cmf__pn .isg-maplegend .isg-mapmore{display:flex !important;animation:none !important;max-height:none !important;overflow:visible !important;padding:0 0 8px !important;margin:0 0 6px !important;gap:0 !important;}.cmf__pn .isg-maplegend .isg-maplegend__item{display:flex !important;align-items:center;gap:10px;min-height:40px;padding:0 !important;font-size:13px !important;touch-action:pan-y;}html .cmf__pn .isg-maplegend .isg-maplegend__more,html .cmf__pn .isg-maplegend .isg-maplegend__comm,html .cmf__pn .isg-maplegend .isg-maplegend__list{display:none !important;}.cmf__pn .isg-maplegend .isg-maplegend__dot{display:block !important;flex:0 0 12px;width:12px;height:12px;border-radius:50%;}.cmf__pn .isg-maplegend .isg-maplegend__item--off{opacity:.45;}.cmf__pn .isg-maplegend .isg-mapmore__h{margin:10px 0 2px !important;font-size:14px !important;}.cmf__pn .isg-maplegend .isg-mm-rng{flex:none !important;height:34px !important;margin:0 11px;}.cmf__pn .isg-maplegend .isg-mm-rng:before,.cmf__pn .isg-maplegend .isg-mm-fill{top:16px !important;}.cmf__pn .isg-maplegend .isg-mm-rng input[type=range]{height:34px !important;}.cmf__pn .isg-maplegend .isg-mm-tx{height:40px !important;font-size:16px !important;user-select:text;-webkit-user-select:text;}@media (prefers-reduced-motion:reduce){.cmf,.cmf *{animation:none !important;transition:none !important;}}/* a phone on its side has no room for the card's photo: a strip of it stays, with the status on it */@media (max-height:500px){.cmf .isg-mc .isg-mc__photo{height:36px !important;min-height:0 !important;}.cmf .isg-mc .isg-mc__photo .isg-chip{top:6px !important;}.cmf .isg-mc .isg-mc__body{padding-top:8px !important;}}/* the page's \"Tap for full screen\" prompt must not turn up in a map that is already full screen */.cmf .isg-maplist-map>.isg-pinch{display:none !important;}";D.head.appendChild(css);
function el(t,c,p,x){var e=D.createElement(t);if(c){e.className=c}if(x!=null){e.textContent=x}if(p){p.appendChild(e)}return e}
function pins(){return [].filter.call(mapEl.querySelectorAll('.isg-maplist-pin'),function(e){return e.__l&&e.__ll})}
function theMap(){var w=W.ISG&&W.ISG.water&&W.ISG.water.__map,p=pins()[0];p=p&&p.__map;return p||(w&&w.getContainer&&w.getContainer()===mapEl?w:null)}
/* the homes can be on the map before the map itself has finished loading. A county map is not touched until the site has drawn the county's outline and set its own
   view and limits, or both would be overwritten a moment later (seen on the live page: the first tap on Listings stayed on the Area map) */
var seenAt=0;
function ready(){var m=theMap();if(!m){return false}if(!county){return true}seenAt=seenAt||Date.now();
  try{if(m.getSource('isg-poly')){return true}}catch(e){}return Date.now()-seenAt>5000}
var asking=0;
function ask(){if(asking||F){return}var n=0;(function go(){asking=0;if(F||!fs()){return}if(ready()){open();return}if(++n<80){asking=setTimeout(go,75)}})()}
function money(n){return '$'+Math.round(n).toLocaleString('en-US')}
function reduced(){return W.matchMedia('(prefers-reduced-motion:reduce)').matches}

/* the one test. Once the page has settled, a phone's address bar sliding away does not ask again; a turn of the screen does. */
function fs(){
  if(F){return true}
  if(!mapEl){return false}
  /* a county page: its own block has already decided, for both of its maps */
  if(county){ON=county.classList.contains('cmf-on');D.documentElement.classList.toggle('tmf-on',ON);return ON}
  var iw=W.innerWidth,ih=W.innerHeight,k=at.split('x');
  if(at&&Date.now()>till&&+k[0]===iw&&Math.abs(k[1]-ih)<130){return ON}
  if(at&&(+k[0]!==iw||Math.abs(k[1]-ih)>=130)){till=Date.now()+1500}
  at=iw+'x'+ih;
  if(iw<992){ON=true}else if(!TCH.matches){ON=false}
  else{var r=mapEl.getBoundingClientRect();ON=r.bottom+W.pageYOffset>ih+1}
  D.documentElement.classList.toggle('tmf-on',ON);return ON}

var DESK=function(){return W.isgMapDesk&&W.isgMapDesk.on};
function open(swap,view){
  var map=theMap(),desk=DESK();if(F||!fs()&&!desk||!map){return}
  if(!W.isgMapBar){clearTimeout(open.w);open.w=setTimeout(function(){open(swap,view)},120);return}
  var ISG=W.ISG||{},GL=W.__isgGL||W.mapboxgl,home=mapEl.parentNode,mark=D.createComment('map'),sy=W.pageYOffset,foc=D.activeElement;
  var h1=D.querySelector('.isg-sec-hero h1'),name=((h1&&h1.textContent.trim())||'Map').split(',')[0];
  /* all the page shows, corner to corner: getBounds() leaves out any padding an earlier move left behind */
  function seen(){var w=mapEl.clientWidth,h=mapEl.clientHeight,a=map.unproject([0,h]),b=map.unproject([w,0]);return [[a.lng,a.lat],[b.lng,b.lat]]}
  var NOPAD={top:0,bottom:0,left:0,right:0};
  var was={c:map.getCenter(),z:map.getZoom(),b:seen(),pd:map.getPadding(),mb:map.getMaxBounds(),mz:map.getMinZoom(),co:map.getCooperativeGestures()};
  /* a small page map can be at the site's lowest zoom and still cut a tall county, so a county opens fitted to its own outline, with a margin */
  var gm=county&&W.ISG_MAPLIST_CFG&&W.ISG_MAPLIST_CFG.polys;
  if(gm&&gm.length){var bb=box4([].concat.apply([],gm.map(function(q){return q[0]}))),mx=(bb[2]-bb[0])*.05,my=(bb[3]-bb[1])*.05;was.b=[[bb[0]-mx,bb[1]-my],[bb[2]+mx,bb[3]+my]];
    /* opened from the Area map: the county sits exactly where that map had it, so only the drawing changes */
    if(swap&&W.__isgMapFs.area.ground()){was.b=W.__isgMapFs.area.ground()}}
  var cc=map.getCanvasContainer(),blk=['mapboxgl-touch-pan-blocker-override','mapboxgl-scrollable-page'].filter(function(c){return cc.classList.contains(c)});
  var box=el('div','cmf',D.body);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',name+' map');
  var R=W.__isgMapFs,sw=W.isgMapBar(box,{title:name==='Map'?name:name+', WI',reset:function(){reset()},close:function(){close()},modes:county&&R&&R.modes?R.modes():null,cur:'list',go:function(w){if(F){R.swapTo(w,sw,st)}}});sw.cur='list';
  var st=el('div','cmf__st',box),card=el('div','cmf__card',st),bar=el('div','cmf__bar cmf-legend',box);/* 'legend': the site puts a card away on any tap outside it, except on a legend */card.setAttribute('aria-live','polite');
  if(desk){W.isgMapDesk.seat(box,function(){close()})}else{D.documentElement.classList.add('isg-mapfs')}box.classList.add('is-on');if(swap){box.classList.add('is-swap')}
  F={shut:function(){shut()}};closePops();home.insertBefore(mark,mapEl);st.insertBefore(mapEl,card);
  map.setCooperativeGestures(false);blk.forEach(function(c){cc.classList.remove(c)});
  var lg=mapEl.querySelector('.isg-maplegend'),lgMark=null,openTab='',tabs={},sel=null,flag=null,job=0,lastEl=null;

  /* a filter refits the map to what is left: into the part the open menu leaves clear, not behind it */
  map.fitBounds=function(b,o){if(!desk&&(openTab==='f'||openTab==='h'&&low())&&o&&(typeof o.padding==='number'||o.padding&&o.padding.right===300)){o=Object.assign({},o,{padding:{top:50,left:40,right:40,bottom:tabs[openTab].p.offsetHeight+30}})}return Object.getPrototypeOf(map).fitBounds.call(map,b,o)};
  function closePops(){[].forEach.call(mapEl.querySelectorAll('.isg-mappop-wrap:not(.isg-fading) .mapboxgl-popup-close-button'),function(b){b.click()})}
  function light(k){sel=k;[].forEach.call(bar.querySelectorAll('.cmf__r'),function(r){r.classList.toggle('is-on',!!k&&r.__k===k)})}
  function hideCard(){card.classList.remove('is-on');if(flag){flag.remove();flag=null}}
  function clear(){job++;light(null);hideCard();closePops()}
  function rest(ms){map.fitBounds(was.b,{padding:NOPAD,duration:reduced()?0:ms})}
  /* run f when the map has come to rest, unless something else was picked meanwhile */
  function then(f){var j=++job,go=function(){if(F&&j===job){f()}};if(map.isMoving()){map.once('moveend',function(){setTimeout(go,30)})}else{setTimeout(go,30)}}

  /* the For Sale list and a home's card stay open together (Alex 2026-12-24): the list keeps to the lower third, and the card sits above it.
     low() is the list's height, or 0 on a screen too short for both, where one still replaces the other */
  function low(){if(desk){return 0}var h=st.clientHeight,n=Math.floor(Math.min(h*.36,h-297));return n<105?0:n}
  function popNow(){var a=(map._popups||[]).filter(function(p){return p.isOpen()});return a[a.length-1]||null}
  /* the open card, all of it, into the part of the map the list leaves clear; a photo too tall for that gets shorter */
  function above(pop){var n=low(),b=pop&&pop.getElement&&pop.getElement();if(!n||openTab!=='h'||!b||!b.isConnected){return}
    var ph=b.querySelector('.isg-mc__photo'),room=st.clientHeight-n-52,h;
    if(ph){ph.style.removeProperty('height');h=ph.offsetHeight;if(b.offsetHeight>room){ph.style.setProperty('height',Math.max(36,h-b.offsetHeight+room)+'px','important')}}
    var p=map.project(pop.getLngLat()),w=b.offsetWidth/2+8,x=Math.max(w,Math.min(st.clientWidth-w,p.x)),y=Math.min(st.clientHeight-n-18,Math.max(p.y,b.offsetHeight+34));
    if(Math.abs(p.x-x)>1||Math.abs(p.y-y)>1){roam();map.panBy([p.x-x,p.y-y],{duration:reduced()?0:300})}}
  /* a card has opened: its row in the list lights up with it, and goes out with it */
  function carded(pop){var q=pop.getLngLat(),e=pins().filter(function(e){return e.__ll[0]===q.lng&&e.__ll[1]===q.lat});if(e.indexOf(sel)<0&&e.length===1){light(e[0]);show()}
    var on=sel;pop.once('close',function(){if(F&&sel===on){light(null)}});above(pop)}
  function show(){var p=tabs.h&&tabs.h.p,r=p&&p.querySelector('.cmf__r.is-on');if(!r||openTab!=='h'){return}
    var a=r.offsetTop,b=a+r.offsetHeight;if(a<p.scrollTop||b>p.scrollTop+p.clientHeight){p.scrollTop=a-(p.clientHeight-r.offsetHeight)/2}}
  var fit0=ISG.popFit,seenPop=null;
  ISG.popFit=function(m,pop){if(m!==map){return fit0&&fit0.apply(this,arguments)}seenPop=pop;carded(pop);if(!(openTab==='h'&&low())&&fit0){fit0.apply(this,arguments)}};
  /* a number of homes at one spot opens its own list without asking popFit */
  st.addEventListener('pointerup',function(){setTimeout(function(){var p=F&&popNow();if(p&&p!==seenPop){seenPop=p;above(p)}},120)},true);

  /* a home: the map glides to it, then its own bubble is pressed, so the card is the site's own. Pressed as a finger (touchend), never as a click: some
     Android phones say they can hover, and there a click leaves for the listing page */
  function home1(e){var n=openTab==='h'?low():0;
    if(!n){tab('')}clear();light(e);if(n){roam()}
    map.easeTo({center:e.__ll,padding:NOPAD,zoom:Math.max(map.getZoom(),Math.min(14,map.getMaxZoom())),offset:[0,n?st.clientHeight/2-n-20:Math.min(150,st.clientHeight*(desk?.16:.22))],duration:reduced()?0:600});
    then(function(){setTimeout(function(){if(!F||sel!==e){return}var m=e.classList.contains('is-many');e.classList.remove('is-many');var t=new Event('touchend',{cancelable:true});e.__tx=e.__ty=0;t.touches=[];t.changedTouches=[{clientX:0,clientY:0}];e.dispatchEvent(t);if(m){e.classList.add('is-many')}},60)})}

  /* a water: fitted above its card, with the site's name flag on it */
  function box4(r){var b=[180,90,-180,-90];r.forEach(function(p){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1])});return b}
  function linkOf(r){var a=r.tr&&r.tr.querySelector('a[href]');return (a&&a.getAttribute('href'))||r.href||''}
  function size(r){return r.acres?(r.acres>=1e6?(r.acres/1e6).toFixed(1)+'M':Number(r.acres).toLocaleString('en-US'))+' ac':r.mi?(r.mi>=10?Math.round(r.mi):Math.round(r.mi*10)/10)+' mi':''}
  /* the page's pan limit and lowest zoom are cut for a square map; a tall or a wide screen needs more room around it, or the map is forced in closer */
  function roam(){map.setMaxBounds(null);map.setMinZoom(0);var q=map.cameraForBounds(was.b,{padding:NOPAD});map.setMinZoom(Math.min(was.mz,q?q.zoom-.01:was.mz));if(!was.mb){return}var s=was.mb.getSouth(),n=was.mb.getNorth(),w=was.mb.getWest(),e=was.mb.getEast(),h=n-s,v=e-w,b=was.b,need=(b[1][1]-b[0][1])/Math.cos(b[0][1]*Math.PI/180)*st.clientWidth/Math.max(1,st.clientHeight),x=Math.max(v*.25,(need*1.2-v)/2);map.setMaxBounds([[w-x,s-h],[e+x,n+h]])}
  function wide(b){var m=map.getMaxBounds();if(m&&!(m.contains([b[0],b[1]])&&m.contains([b[2],b[3]]))){m.extend([[b[0]-.02,b[1]-.02],[b[2]+.02,b[3]+.02]]);map.setMaxBounds(m)}}
  function water(r){
    tab('');clear();light(r);card.textContent='';
    if(r.river||r.sup){el('div','cmf__cs',card,r.river?'River':'Great Lake')}el('div','cmf__ch',card,r.name);
    var q=size(r),go=linkOf(r);
    if(q){row(r.mi&&!r.acres?'Miles here':'Acres',q.replace(/ (ac|mi)$/,''))}
    if(r.fs!=null){row('For sale',String(r.fs))}
    if(go){el('a','cmf__go',card,/[/]listing[/?]/.test(go)?'See homes':'View '+r.name).href=go}
    card.classList.add('is-on');
    if(!r.ll){rest(500);return}
    var b=box4(r.ll);wide(b);
    map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:{top:70,left:30,right:30,bottom:Math.min(card.offsetHeight+30,st.clientHeight*.55)},maxZoom:14,duration:reduced()?0:600});
    if(!r.river){var d=el('div','isg-wflag');el('div','isg-wflag__t',d,r.name);el('div','isg-wflag__p',d);flag=new GL.Marker({element:d,anchor:'bottom'}).setLngLat(r.at||mid(r.ll,b)).addTo(map)}}
  function row(a,b){var r=el('div','cmf__cr',card);el('span','',r,a);el('b','',r,b)}
  /* a point on the water: the middle of the widest stretch at the middle height */
  function mid(p,b){var y=(b[1]+b[3])/2,x=[],i,j;for(i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>y)!==(p[j][1]>y)){x.push(p[i][0]+(y-p[i][1])*(p[j][0]-p[i][0])/(p[j][1]-p[i][1]))}}
    x.sort(function(m,n){return m-n});var o=(b[0]+b[2])/2,w=0;for(i=0;i+1<x.length;i+=2){if(x[i+1]-x[i]>w){w=x[i+1]-x[i];o=(x[i]+x[i+1])/2}}return [o,y]}

  /* the menus along the bottom */
  function line(p,k,f){var r=el('button','cmf__r',p);r.type='button';r.__k=k;if(k===sel){r.classList.add('is-on')}r.addEventListener('click',f);return r}
  function price(l){return Number(l.__sold&&Number(l.soldPrice)>0?l.soldPrice:l.price)||0}
  function fillHomes(p){p.textContent='';
    var a=pins().filter(function(e){return e.style.display!=='none'}).sort(function(x,y){return !!x.__l.__sold-!!y.__l.__sold||price(y.__l)-price(x.__l)});
    if(!a.length){el('div','cmf__no',p,'Nothing matches the filters.')}
    a.forEach(function(e){var l=e.__l,r=line(p,e,function(){home1(e)}),s=el('span','',r),f=[],ac=Number(l.lotSize)/43560,t=String(l.listingStatus||'').trim();
      if(l.bedrooms>0){f.push(l.bedrooms+' bd')}if(l.bathrooms>0){f.push(l.bathrooms+' ba')}if(ac>0){f.push((ac>=10?Math.round(ac):Math.round(ac*100)/100)+' ac')}
      el('b','',s,price(l)?money(price(l)):'Price not listed');el('small','',s,[l.streetAddress].concat(f.join(', ')).filter(Boolean).join(' \u00b7 '));
      if(l.__sold){el('em','',r,'Sold')}else if(e.__g&&e.__g!=='ACTIVE'){el('em','',r,/active/i.test(t)||!t?'Contingent':t)}})}
  function fillWater(p,riv){p.textContent='';waters(riv).forEach(function(r){var b=line(p,r,function(){water(r)}),n;el('span','',b,r.name);if(size(r)){el('em','',b,size(r))}
    if(r.fs!=null){n=el('i',r.fs?'':'is-0',b,r.fs||'');if(r.fs){n.setAttribute('aria-label',r.fs+' for sale')}}})}
  function waters(riv){return ((ISG.water&&ISG.water.__rows)||[]).filter(function(r){return !!r.river===riv&&(r.ll||r.sup)})}
  function places(){return lg?[].slice.call(lg.querySelectorAll('.isg-maplegend__row')):[]}
  function fillPlaces(p){p.textContent='';places().forEach(function(a){line(p,a,function(){tab('');clear();light(a);a.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}))}).appendChild(el('span','',null,a.textContent))})}
  function add(k,t,fill){var b=el('button','cmf__tab',bar,t),p=el('div','cmf__pn',bar);b.type='button';b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){tab(openTab===k?'':k,true)});tabs[k]={b:b,p:p,fill:fill}}
  function tab(k,own){if(k===openTab||desk&&!k&&!own){return}
    if(k){hint(true);if(tabs[k].fill){tabs[k].fill(tabs[k].p)}hideCard();if(k!=='h'||!low()){closePops()}job++}
    if(k==='h'){tabs.h.p.style.maxHeight=low()?low()+'px':''}
    var a=D.activeElement;if(!k&&a&&a.tagName==='INPUT'){a.blur()}
    openTab=k;Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',q===k)});
    if(k==='h'){show();above(popNow())}}
  if(pins().length){add('h','For Sale',fillHomes)}
  if(waters(false).length){add('l','Lakes',function(p){fillWater(p,false)})}
  if(waters(true).length){add('r','Rivers',function(p){fillWater(p,true)})}
  if(places().length){add('p','Places',fillPlaces)}
  if(lg&&pins().length){add('f','Filter');lgMark=D.createComment('filter');lg.parentNode.insertBefore(lgMark,lg);tabs.f.p.appendChild(lg)}
  bar.classList.toggle('is-5',Object.keys(tabs).length>4);if(!bar.firstChild){bar.style.display='none'}

  /* a touch on the map puts an open menu or a water's card away; the For Sale list stays until its own button closes it */
  function onMap(e){if(e.target.closest('.cmf__card')){return}if(e.touches.length>1){open.pinched=1;hint(true)}if(openTab&&!(openTab==='h'&&low())){tab('')}}
  function onTap(e){if(e.target.closest('.cmf__card')||!e.isTrusted){return}if(card.classList.contains('is-on')){clear()}else{light(null)}}
  st.addEventListener('touchstart',onMap,{passive:true,capture:true});st.addEventListener('click',onTap,true);
  box.addEventListener('touchmove',function(e){var p=e.target.closest('.cmf__pn');if(e.target.type==='range'||st.contains(e.target)){return}if((!p||p.scrollHeight<=p.clientHeight)&&e.cancelable){e.preventDefault()}},{passive:false});

  var hi=null;
  function hint(off){if(off){if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}return}
    if(open.pinched||desk){return}hi=el('span','isg-pinch isg-pinch--lt',st);hi.setAttribute('aria-hidden','true');
    hi.innerHTML='<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
    var me=hi;setTimeout(function(){me.classList.add('is-on')},350);setTimeout(function(){if(hi===me){hint(true)}},4350)}

  /* Reset shows once the map has left its opening view */
  var home0=null;
  function eye(){return {q:map.getCenter(),z:map.getZoom()}}
  function moved(){if(!home0||!F){return}var p=map.project(home0.q),w=st.clientWidth/2,h=st.clientHeight/2;sw.moved(Math.abs(map.getZoom()-home0.z)>.03||Math.hypot(p.x-w,p.y-h)>12)}
  function reset(){tab('');clear();roam();rest(450)}
  function onKey(e){if(e.key==='Escape'){close()}else if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('button,a[href],input,[tabindex="0"]'),function(x){return x.offsetParent&&getComputedStyle(x).visibility!=='hidden'}),i=f.indexOf(D.activeElement);if(f.length&&(e.shiftKey?i<=0:i===f.length-1)){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}}
  function onSize(){if(openTab==='h'){tab('')}setTimeout(function(){if(F&&home0){var q=map.cameraForBounds(was.b,{padding:NOPAD});if(q){home0={q:q.center,z:q.zoom};if(q.center.lng===undefined){home0=null}else{moved()}}}},300);if(desk){if(!W.isgMapDesk.fit(box)){shut();W.isgMapDesk.drop()}else{map.resize()}}else if(W.innerWidth>=992&&!TCH.matches){close()}}
  function shut(){if(!F){return}
    tab('');clear();hint(true);map.stop();map.off('move',moved);delete map.fitBounds;ISG.popFit=fit0;
    if(lgMark){lgMark.parentNode.replaceChild(lg,lgMark)}
    mark.parentNode.replaceChild(mapEl,mark);F=null;
    map.setCooperativeGestures(was.co);blk.forEach(function(c){cc.classList.add(c)});
    map.resize();map.setMaxBounds(was.mb||null);map.setMinZoom(was.mz);map.jumpTo({center:was.c,zoom:was.z,padding:was.pd});
    W.removeEventListener('popstate',bye);W.removeEventListener('resize',onSize);D.removeEventListener('keydown',onKey);box.remove();D.documentElement.classList.toggle('isg-mapfs',!!D.querySelector('.cmf.is-on'));fs();
    if(Math.abs(W.pageYOffset-sy)>1){W.scrollTo(0,sy)}if(foc&&foc.focus&&foc!==D.body){foc.focus({preventScroll:true})}}
  function close(){if(!F){return}if(history.state&&history.state.isgMap){history.back();setTimeout(bye,250)}else{bye()}}
  function bye(){if(!F){return}if(desk){W.isgMapDesk.leave(box,shut)}else{shut()}}
  if(!swap){history.pushState({isgMap:1},'')}W.addEventListener('popstate',bye);W.addEventListener('resize',onSize);D.addEventListener('keydown',onKey);
  map.resize();roam();rest(0);home0=eye();map.on('move',moved);if(view){map.fitBounds(view,{padding:NOPAD,duration:0})}
  if(county&&R){R.list.box=function(){return box};R.list.ground=function(){return F&&home0&&map.getZoom()>home0.z+.03?seen():null};
    /* drawn once its tiles are in, or after .7 s, and the bubbles have had a moment to sort themselves */
    R.list.settled=function(f){var t0=Date.now(),drawn=0;map.once('render',function(){drawn=1});map.triggerRepaint();(function look(){if(!F){return}if(drawn&&map.areTilesLoaded()||Date.now()-t0>700){setTimeout(f,80)}else{setTimeout(look,30)}})()}}
  if(desk&&tabs.h){tab('h')}
  box.tabIndex=-1;box.focus({preventScroll:true});if(!swap){hint()}
}

/* TAPS ON THE PAGE. The finger decides. Caught on window, ahead of the site's own bubbles and the map library. */
function finger(e){return e.pointerType?e.pointerType!=='mouse':(ptr&&ptr!=='mouse'&&Date.now()-ptrT<1200)}
function onPage(t){return !F&&mapEl&&t&&t.nodeType===1&&mapEl.contains(t)&&fs()&&theMap()}
function fin(on){D.documentElement.classList.toggle('cmf-fin',on)}
fin(W.matchMedia('(pointer: coarse)').matches);
W.addEventListener('pointerdown',function(e){ptr=e.pointerType;ptrT=Date.now();fin(ptr!=='mouse')},{capture:true,passive:true});
['pointerdown','pointerup','touchstart','touchmove','touchend','mousedown','mouseup','mouseover','mousemove','mouseenter','mouseleave'].forEach(function(n){W.addEventListener(n,function(e){
  if(!onPage(e.target)){return}
  if(/^mouse/.test(n)?!(ptr&&ptr!=='mouse'):(/^pointer/.test(n)&&e.pointerType==='mouse')){return}
  e.stopPropagation();if(n==='touchstart'&&e.touches.length===2){ask()}
},{capture:true,passive:true})});
W.addEventListener('click',function(e){if(!onPage(e.target)||!finger(e)||(e.target.closest('.mapboxgl-ctrl-attrib,.mapboxgl-ctrl-logo'))){return}e.preventDefault();e.stopPropagation();ask()},true);

var n=0,iv=setInterval(function(){var m=D.querySelector('.isg-heromap > .isg-maplist-map,.isg-cmap__lmap > .isg-maplist-map');
  if(m){clearInterval(iv);mapEl=m;county=m.closest('.isg-cmap');m.classList.add('tmf-map');
    if(county){var R=W.__isgMapFs=W.__isgMapFs||{};R.list={ready:ready,open:function(view){open(true,view)},isOpen:function(){return !!F},shut:function(){if(F){F.shut()}},ground:function(){return null}}}
    /* a town page's corner button on a computer; a county page's is the county block's */
    if(!county){var corner=function(){if(corner.on||!W.isgMapDesk){return}corner.on=1;W.isgMapDesk.button(m.parentNode,'Full screen',function(){if(F||!ready()){return}
      W.isgMapDesk.open({host:m,row:m.closest('.cbl__row')||m.parentNode,start:function(){history.pushState({isgMap:1},'');open(true)}})})};corner();W.addEventListener('isg-mapdesk',corner)}
    Object.defineProperty(m,'__isgtapfs',{configurable:true,get:function(){return fs()?1:0}});fs();
    W.addEventListener('resize',function(){fs();setTimeout(fs,1600)});[1000,3000,6000,10000,14900].forEach(function(t){setTimeout(fs,t)});return}
  if(++n>600){clearInterval(iv)}},100);
})();

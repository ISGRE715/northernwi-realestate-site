/* FULL SCREEN ON PHONES for the Lake Superior page map (Alex 2026-12-24: "also the map has a full screen mode for mobile?"). Same feel as the county and town
   maps (isgdev-agentfire maps rules 131, 140, 142): on the page a finger only opens the map; full screen has the shared top bar, one finger moves it, and
   For Sale and Filter sit along the bottom, one open at a time. The page's own map, home row and buttons are moved into the frame and back, never copied.
   A LONG SHORE, NOT A SQUARE TOWN (Alex 2026-12-25: "is there some optimization for this since its a long shoreline"): it opens with the whole shore on top and the
   homes under it, where an upright phone only had inland Wisconsin; the homes run west to east, so a swipe travels along the shore; and a row of shore
   stretches under the title jumps from one to the next and follows the map.
   PLACES (Alex 2026-12-25: "show landmarks and poi along the shore"): lighthouses, falls, caves, beaches, parks and museums (sights.json, sources in
   SIGHTS.md). KEPT QUIET (Alex the same day on the first look, with pictures in boxes, labels and nearby lines: "Seems kind of busy and hokey"): a place is
   its name and a small square, never a picture in a box, and none shows until the map is close in. Dots stay homes only (isgdev-mapbox rule 2).
   MD: 1 names on the map only, 2 places behind their own tab, 3 homes and places in one row.
   HOW THE ROW IS SHARED: the page's code thinks child k of the row is home k. Sights are added after the homes and placed by CSS order; the row's scrollLeft
   is answered in the page's own terms while full screen is open, and its scroll listener only hears of homes.
   Runs only where the water module shows its phone map (.isg-gmb). No backslashes in this file. */
(function(){
if(location.pathname.replace(/[/]+$/,'')!=='/wi/lake-superior'||window.__isgSupFs)return;window.__isgSupFs=1;
var MD=1,D=document,W=window,O=null,ptr='',ptrT=0;
function w(){return (W.ISG&&W.ISG.water)||{}}
function el(t,c,p,x){var e=D.createElement(t);e.className=c;if(t==='button')e.type='button';if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
var css=`
.isg-gmb:not(.is-full) .isg-gmb__map{touch-action:pan-x pan-y;-webkit-tap-highlight-color:transparent}
/* A STILL MAP ON THE PAGE (Alex 2026-12-25: "take off our old features. We made it full screen esque. But why bother now that we have real full screen. When not
   in full screen just make it like more of a static map"): the page's own drawing of the shore, homes and town names, and a tap or click anywhere opens the live
   map. The live map (its library, tiles, home cards, drive times) waits until the page has finished, because it was 1.2 MB and the largest share of a phone's work;
   then it loads quietly in the background, or at once on a tap.
   Its height comes from the width, so it never changes size when a phone's address bar slides (maps rule 141). */
.isg-gband.is-stack,.isg-gband.is-stack.is-mb{height:min(73.1vw,62vh) !important;height:min(73.1vw,62svh) !important;visibility:visible !important;overflow:hidden !important;cursor:pointer;touch-action:pan-x pan-y;-webkit-tap-highlight-color:transparent}
.isg-gband.is-stack>svg{width:100% !important;height:100% !important;pointer-events:none}.isg-gband.is-stack>svg *{pointer-events:none !important}
.isg-gband.is-stack .isg-gzb,.isg-gband.is-stack .isg-greset,.isg-gband.is-stack .isg-wibox{display:none !important}
.isg-gmb:not(.is-full){display:none !important}
/* the drawing at phone size: home dots big enough to read, no print too small to read, Superior's name clear of the dots */
.isg-gband.is-stack .isg-sx text,.isg-gband.is-stack .isg-sx-sg,.isg-gband.is-stack g.m text,.isg-gband.is-stack text.m{display:none !important}
.isg-gband.is-stack .isg-gall circle.isg-gpt__d{r:6px !important}.isg-gband.is-stack .isg-gpt--n circle.isg-gpt__d{r:9.5px !important}
.isg-gband.is-stack .isg-gpt__c{font-size:13px !important;transform:translateY(3.4px)}.isg-gband.is-stack .isg-gtown[data-cx="256.9"]{transform:translateY(11px)}
/* while it starts it is laid out unseen at the size it will have, so what it fetches is what the visitor gets */
html.sfs-wake .isg-gmb:not(.is-full){display:flex !important;position:fixed !important;left:0;top:0;width:100%;height:100vh !important;height:100svh !important;visibility:hidden;pointer-events:none !important;z-index:-1}
.isg-gmb .mapboxgl-ctrl-top-right,.isg-gmb .isg-gmb__reset{display:none !important}
/* the wait after the first tap: the frame at once, with the site's loading logo where the map will be, as from one full screen map to the next */
.sfs__w{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483001;display:flex;flex-direction:column;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;touch-action:none;animation:sfsin .16s ease}
.sfs__wm{flex:1 1 0;position:relative;background:#eee}
.sfs{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;display:flex;flex-direction:column;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;outline:0;animation:sfsin .18s ease;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;text-size-adjust:100%}
@keyframes sfsin{from{opacity:0}}
html.isg-mapfs a.isg-ham,html.isg-mapfs .mdp-readabler-trigger-button-box,html.isg-mapfs .rev_cta_container,html.isg-mapfs .awesome-frontend-nav{display:none !important}
.sfs .isg-gmb{flex:1 1 0;min-height:0;height:auto !important}
.sfs .isg-gmb__map{touch-action:none}
.sfs .isg-gmb__slot{position:relative;z-index:4;display:flex;padding:0 0 env(safe-area-inset-bottom,0px);border-top:1px solid #000}
.sfs__tab{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:9px;height:54px;margin:0;padding:0 6px;border:0;border-radius:0;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;cursor:pointer;touch-action:manipulation}
.sfs__tab+.sfs__tab{border-left:1px solid #d6d6d6}
.sfs__tab:after{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease}
.sfs__tab[aria-expanded="true"]{background:#283362;color:#fff}.sfs__tab[aria-expanded="true"]:after{transform:translateY(-2px) rotate(45deg)}
.sfs__pn{position:absolute;left:0;right:0;bottom:100%;margin-bottom:1px;padding:10px 0 12px;background:#fff;opacity:.999;visibility:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s}
.sfs__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s}
.sfs__sh{flex:none;display:flex;gap:0;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid #d6d6d6;background:#fff;touch-action:pan-x;overscroll-behavior-x:contain}.sfs__sh::-webkit-scrollbar{display:none}
.sfs__st{flex:none;height:44px;margin:0;padding:0 13px;border:0;border-radius:0;background:none;color:#55586a;font:600 14px/44px Manrope,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:none;touch-action:manipulation}
.sfs__st[aria-current="true"]{color:#000;box-shadow:inset 0 -3px 0 #0C0F24}
.sfs .isg-gmb__car:after{order:9999;flex-basis:max(0px,calc(100% - var(--isg-iw,62%) - 10px))}.sfs .isg-gmb__car.has-s .isg-gmb__none{display:none}
.sfs__si{cursor:pointer}.sfs__sc{flex:1 1 auto;display:flex;flex-direction:column;background:#fff;box-shadow:0 0 0 1px rgba(12,15,36,.3);color:#0C0F24;margin:1px}
.sfs__sp{position:relative;aspect-ratio:10/7;background:#0C0F24 center/cover no-repeat;overflow:hidden;flex:none}.sfs__sp>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sfs__sb{padding:11px 12px 12px;display:flex;flex-direction:column;flex:1 1 auto}.sfs__sb b{font:600 17px/1.2 Manrope,sans-serif}.sfs__sb p{margin:5px 0 8px;font:400 13px/1.4 Roboto,sans-serif;color:#333}
.sfs__sl{margin-top:auto}.sfs__sl a{display:inline-block;padding:8px 0 2px;color:#0C0F24 !important;font:500 12.5px/1.2 Roboto,sans-serif;text-decoration:underline;text-underline-offset:3px}
.sfs__lc{display:block !important;margin:0 !important;padding:0 !important;opacity:1 !important;animation:none !important;grid-template-columns:100% !important}.sfs__lc .cbw-slider__slide{width:100% !important;max-width:none !important;display:block !important;margin:0 !important;float:none !important}
.isg-gmb__car{--isg-iw:80% !important;--isg-ih:0px !important}/* View Listing sits in the middle of the photo that is left once the card is up, and stands still while the photo slides up 60px behind it (Alex 2026-12-25:
   "The view listing button should be centered on the image space. Not slide up off center when tapped") */.sfs__lc .cbw-slider-listing .isg-cv{align-items:center!important;padding-top:60px!important}.sfs__lc .cbw-slider-listing .isg-cv__btn{height:36px;transform:translateY(-60px);transition:transform .3s ease}.sfs__lc .cbw-slider-listing.is-tap .isg-cv__btn{transform:none}
.sfs__lk{height:0 !important;overflow:hidden}
/* the prompt stands out from the white land (Alex 2026-12-26: "Tap for full screen box on the lake Superior map should be eeeeee background to show up") */
.isg-gmb .isg-pinch--lt,.isg-gband .isg-pinch--lt{background:#eee}
/* no name over the row for the whole shore (Alex 2026-12-25: "'lake Superior shore' is hokey"), only the count; a town picked on the map keeps its name and link */
.isg-gmb__hd>b:first-child:nth-last-child(2){display:none}
.sfs .isg-gmb__map{background:#eee}
/* the Filter menu, laid out as on the lake, town and community maps (src/list-controls): plain rows with a check box, never loose boxes
   (Alex 2026-12-26: "that filters page is ugly"). The page's own chips stay in the menu, hidden: they are what the page redraws. */
.sfs__pn .isg-gmb__chips{display:none}
.sfs__pn.is-f{padding:0 0 10px;max-height:52vh;max-height:52dvh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y}
.sfs__fh{padding:14px 16px 2px;font:700 14px/1.3 Manrope,sans-serif;color:#0C0F24}
.sfs .sfs__ck{display:flex;width:100%;height:40px;align-items:center;gap:11px;margin:0;padding:0 16px;border:0;border-radius:0;background:none;box-shadow:none;color:#0C0F24;font:400 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:0;text-align:left;text-transform:none;cursor:pointer;touch-action:pan-y}
.sfs__ck i{flex:none;width:14px;height:14px;background:#d6d6da}.sfs__ck i.is-dot{border-radius:50%}
.sfs__ck span{flex:1 1 auto}.sfs__ck em{flex:none;font-style:normal;font-size:13px;color:#686672}
.sfs__ck[aria-checked="true"] i{background:var(--c,#0C0F24) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E") center/14px no-repeat}
.sfs__ck[aria-checked="true"] i.is-for{--c:#EF9F27;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M3 7.2l2.8 2.8L11 4.4' fill='none' stroke='%230C0F24' stroke-width='2'/%3E%3C/svg%3E")}
.sfs__ck i.is-held{--c:#283362}.sfs__ck i.is-sold{--c:#686672}
.sfs__ck.is-0{opacity:.45}
.sfs__or{display:flex;margin:8px 16px 4px;background:#eee}
.sfs .sfs__ob{flex:1 1 0;height:44px;margin:0;padding:0 8px;border:0;border-radius:0;background:none;box-shadow:none;color:#0C0F24;font:500 14px/1 Roboto,Arial,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer;touch-action:manipulation}
.sfs .sfs__ob[aria-checked="true"]{background:#0C0F24;color:#fff}
/* room after the last home, so every home can come to the front: without it a tap on one of the last homes ended on a different one */
.isg-gmb__car:after{content:"";flex:0 0 max(0px,calc(100% - var(--isg-iw,62%) - 34px))}
@media (max-height:500px){.sfs .isg-gmb__it{min-height:0}.sfs__pn{padding:4px 0 6px}.sfs .isg-gmb__tr{padding-top:3px}.sfs .isg-gmb__card .cbw-slider-listing__cover,.sfs .isg-glc__p{aspect-ratio:auto !important;height:36px !important}.sfs__sp{aspect-ratio:auto;height:36px}.sfs__sb{padding:6px 10px}.sfs__sb p{display:none}.sfs__pn .isg-gmb__hd,.sfs__sl a{display:none}.sfs__sb b{font-size:14px}.sfs__tab{height:44px}.sfs__st{height:36px;line-height:36px}}
@media (prefers-reduced-motion:reduce){.sfs,.sfs *{animation:none !important;transition:none !important}}`;
var st=el('style','',D.head);st.textContent=css;
/* the shore from west to east: name, the box the map shows, and the line its homes are put in order along */
/*SIGHTS*/var SI=(SIGHTS);
var SH=[['Superior',[-92.12,46.6,-91.72,46.79],[[-92.1,46.75],[-92.0,46.69],[-91.72,46.745]]],['Port Wing',[-91.72,46.7,-91.3,46.88],[[-91.72,46.745],[-91.38,46.79],[-91.3,46.82]]],
 ['Cornucopia',[-91.32,46.79,-90.98,46.93],[[-91.3,46.82],[-91.1,46.86],[-90.93,46.95]]],['Bayfield',[-90.97,46.72,-90.7,46.99],[[-90.93,46.95],[-90.75,46.9],[-90.82,46.8],[-90.85,46.73]]],['Apostle Islands',[-90.99,46.84,-90.38,47.1],[]],
 ['Madeline Island',[-90.82,46.74,-90.55,46.9],[[-90.79,46.77],[-90.7,46.8],[-90.57,46.88]]],['Washburn',[-91.03,46.6,-90.75,46.75],[[-90.85,46.73],[-90.89,46.67],[-90.93,46.62]]],
 ['Ashland',[-90.98,46.54,-90.62,46.7],[[-90.93,46.6],[-90.88,46.6],[-90.75,46.65],[-90.62,46.63]]],['Saxon',[-90.64,46.5,-90.36,46.63],[[-90.62,46.63],[-90.44,46.56],[-90.38,46.57]]]];
/* where a spot falls along the shore: stretch number plus how far through it */
function along(x,y){var best=1e9,at=0;SH.forEach(function(t,i){var q=t[2],n=q.length-1;for(var k=0;k<n;k++){var ax=(q[k+1][0]-q[k][0])*.685,ay=q[k+1][1]-q[k][1],px=(x-q[k][0])*.685,py=y-q[k][1],u=Math.max(0,Math.min(1,(px*ax+py*ay)/(ax*ax+ay*ay||1))),d=Math.hypot(px-u*ax,py-u*ay);if(d<best-1e-6){best=along.d=d;at=i+(k+u)/n*.999}}});return at}
/* order along the shore; the islands run west to east on their own */
SI.forEach(function(q){q.k=q[6]||(q[4]===4)?q[6]||4+(q[2]+91)/.7*.99:Math.max(q[4],Math.min(q[4]+.998,along(q[2],q[3])))});
/* a place on the map: a small square and its name, dark with a white edge like the town names, so it reads on land and on water */
function pic(name,big){var c=D.createElement('canvas'),x=c.getContext('2d'),f=(big?'600 14px':'500 12px')+' Manrope,sans-serif',m=big?5:3.5,w=2*m+4,h=2*m+4,l=0;x.font=f;if(name){l=Math.ceil(x.measureText(name).width)+8;w=Math.max(w,l);h+=20}
 c.width=w*3;c.height=h*3;x=c.getContext('2d');x.scale(3,3);x.fillStyle='#fff';x.fillRect(w/2-m-1.5,.5,2*m+3,2*m+3);x.fillStyle=big?'#0C0F24':'#686672';x.fillRect(w/2-m,2,2*m,2*m);
 if(name){x.font=f;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=4;x.strokeStyle='#fff';x.strokeText(name,w/2,2*m+13);x.fillStyle=big?'#000':'#44464f';x.fillText(name,w/2,2*m+13)}
 return x.getImageData(0,0,w*3,h*3)}
function band(){return D.querySelector('.isg-gband.is-stack')}
/* THE HOLD. The water module starts the live map through ISG.water.__gmb, again and again, whenever the page is laid out or homes come in. That one call is kept back on
   the phone layout until a tap (wake); at computer width it goes through untouched. __gpf is the module's own mark for "drive times of every home are fetched":
   set early it stops those 36 requests, and each card still asks for its own when it is near the front. */
var real=null,awake=false,cov=null;
function gate(){var b=band();if(b&&!awake){if(!(W.__isgMapGo&&W.__isgMapGo.came)){still(b);return}still(b);wake();return}var r=real.apply(this,arguments);groups(w().__gmm);return r}
function hold(){var n=w();if(!n.version||n.__isgHeld)return;n.__isgHeld=1;if(W.innerWidth<992)n.__gpf=1;real=n.__gmb||null;
  Object.defineProperty(n,'__gmb',{configurable:true,enumerable:true,get:function(){return real?gate:undefined},set:function(f){real=f}})}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',hold);else hold();
function still(b){if(b.__sfs)return;b.__sfs=1;var v=b.querySelector('svg');if(v)v.__isgtapfs=1;/* the site's prompt then reads "Tap for full screen" (isg-pinch) */
  b.tabIndex=0;b.setAttribute('role','button');b.setAttribute('aria-label','Open the Lake Superior map in full screen');b.addEventListener('keydown',function(e){if(band()&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go()}})}
function wake(){if(awake)return;awake=true;D.documentElement.classList.add('sfs-wake');try{w().__gmb()}catch(e){}
  var n=0,iv=setInterval(function(){groups(w().__gmm);var b=w().__gmw;if(b){clearInterval(iv);b.querySelector('.isg-gmb__map').__isgPin=1;/* the live map is only seen full screen, which has its own hint */
    /* the module pulls the page until this box fills the screen: the box answers from far away, so that never starts */
    b.getBoundingClientRect=function(){return new DOMRect(0,1e6,b.offsetWidth,b.offsetHeight)};cards(b)}else if(++n>1500)clearInterval(iv)},40)}
/* a tap: the frame and the logo at once, the map as soon as it is drawn */
function go(){if(O||cov)return;if(awake&&w().__gml){open();return}
  if(!W.isgMapBar){clearTimeout(go.t);go.n=(go.n||0)+1;if(go.n<60)go.t=setTimeout(go,100);return}go.n=0;
  var c=cov=el('div','sfs__w',D.body),t0=Date.now(),up=false;c.setAttribute('role','status');c.setAttribute('aria-label','Opening the Lake Superior map');
  function off(ms){if(cov!==c)return;cov=null;W.removeEventListener('popstate',gone);if(!ms||!c.animate){c.remove();return}c.style.pointerEvents='none';c.animate([{opacity:1},{opacity:0}],{duration:ms,easing:'ease',fill:'both'});setTimeout(function(){c.remove()},ms+20)}
  function gone(){off(0)}
  W.isgMapBar(c,{title:'Lake Superior',close:function(){off(0);if(O)O.close();else if(history.state&&history.state.isgMap)history.back()}});
  var m=el('div','sfs__wm',c),x=(D.getElementById('isg-wait')||{}).textContent||'',a=x.indexOf('<svg'),z=x.indexOf('</svg>'),k=D.getElementById('isg-wait-css');
  if(k&&k.media==='not all')k.media='all';
  if(a>0&&z>a){var g=el('div','isg-wait',m);g.setAttribute('aria-hidden','true');g.innerHTML='<div class="isg-wait__in">'+x.slice(a,z+6)+'</div>'}
  history.pushState({isgMap:1},'');W.addEventListener('popstate',gone);wake();
  (function look(){if(cov!==c)return;var q=w().__gmm,n=Date.now()-t0;
    if(!up&&q&&w().__gml&&box()){up=true;open();t0=Date.now();n=0}
    if(up){var ok=true;try{ok=n>250&&q.loaded()&&!q.isMoving()}catch(e){}if(ok||n>5000){off(200);return}}
    else if(n>25000){off(0);if(history.state&&history.state.isgMap)history.back();return}/* no map came: back to the page */
    setTimeout(look,50)})()}
function box(){var b=w().__gmw;return b&&b.isConnected&&b.style.display!=='none'&&band()?b:null}
function open(){
  var g=box(),map=w().__gmm;if(O||!g||!map)return;
  if(!W.isgMapBar){clearTimeout(open.t);open.n=(open.n||0)+1;if(open.n<60)open.t=setTimeout(open,100);return}open.n=0;
  var slot=g.querySelector('.isg-gmb__slot'),hd=g.querySelector('.isg-gmb__hd'),chips=g.querySelector('.isg-gmb__chips'),car=g.querySelector('.isg-gmb__car');
  var mark=D.createComment('map'),sy=W.pageYOffset,foc=D.activeElement,left=car.scrollLeft,cur='',home=null,tabs={},calm=W.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var f=el('div','sfs',D.body);f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label','Lake Superior map');f.tabIndex=-1;
  g.parentNode.insertBefore(mark,g);
  var bar=W.isgMapBar(f,{title:'Lake Superior',reset:reset,close:close});
  var up=W.innerHeight>500,strip=el('div','sfs__sh',f),part=-2;strip.setAttribute('role','group');strip.setAttribute('aria-label','Parts of the shore, west to east');
  var sts=[['Wisconsin']].concat(SH).map(function(t,i){var b=el('button','sfs__st',strip,t[0]);b.addEventListener('click',function(){go(i-1)});return b});
  /* THE ROW IS THE STRETCH THAT IS PICKED, NEWEST FIRST (Alex 2026-12-25: "I like your east to west nav but we should do newest to oldest by default"): the names
     along the top stay in shore order, a tap on one shows its own homes, and Filter can put the homes in shore order. The page keeps its own order. */
  var ss=S(),kept=ss.list,ord='new';Object.defineProperty(ss,'list',{configurable:true,enumerable:true,get:function(){return kept},set:function(v){
    kept=v.filter(function(e){return part<0||where(e)===part}).sort(ord==='new'?function(a,b){return born(b)-born(a)}:function(a,b){return along(a[0],a[1])-along(b[0],b[1])})}});
  function born(e){var t=e[7]||{};return t.ld||t.pu||t.su||0}
  function where(e){var a=Math.floor(along(e[0],e[1])),b=SH[4][1];return along.d>.045&&e[0]>b[0]&&e[0]<b[2]&&e[1]>b[1]&&e[1]<b[3]?4:a}
  function mark1(i){if(i===part)return;part=i;sts.forEach(function(b,k){if(k===i+1)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});var b=sts[i+1];strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'})}
  /* a stretch: the map shows all of it and the row holds its homes */
  function go(i){at=null;hint(true);mark1(i);clear();if(S().town){var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null}else rows();
    still=Date.now()+1300;weave();front(0);pick(-1);if(i<0)whole(450);else fit(SH[i][1],650)}
  g.classList.add('is-full');D.documentElement.classList.remove('sfs-wake');f.appendChild(g);D.documentElement.classList.add('isg-mapfs');
  /* the lake's whole Wisconsin shore, Superior to Hurley: the view the page itself opens on */
  var ALL=[-92.104,46.475,-90.33,47.1],NO={top:0,bottom:0,left:0,right:0},still=0;
  function my(v){return Math.log(Math.tan(Math.PI/4+v*Math.PI/360))*180/Math.PI}
  /* the box as large as it goes in the part of the map that no menu covers */
  function fit(b,ms){var q=pad(),wd=g.querySelector('.isg-gmb__map').clientWidth-28,ht=g.querySelector('.isg-gmb__map').clientHeight-q.bottom-16,y0=my(b[1]),y1=my(b[3]),z=Math.log2(Math.min(wd/(b[2]-b[0]),ht/(y1-y0))*360/512),ym=(y0+y1)/2;
    map.easeTo({center:[(b[0]+b[2])/2,Math.atan(Math.exp(ym*Math.PI/180))*360/Math.PI-90],zoom:z,padding:q,duration:calm?0:ms})}
  function whole(ms){fit(ALL,ms)}
  /* A HOME IN FRONT IS SEEN CLOSE UP, WITH ITS LOCAL ROADS (Alex 2026-12-25: "These need to zoom in way closer on the dots so the local roads are visible" and "The top
     area buttons can be wider but when scrolling listings it should be close"). A home already in view is glided to. One further off is not flown to, because the
     newest homes lie all along the shore: the map fades, moves, and fades back once it is drawn, which also asks a phone for one place's tiles only. */
  var NEAR=14,trip=0,mute=0,cv=map.getCanvas();
  function clear(){trip++;cv.style.transition='opacity .25s ease';cv.style.opacity='1'}
  function visit(c){if(Date.now()<mute)return;var z=Math.max(map.getZoom(),NEAR),o={center:c,zoom:z,padding:pad()},p=map.project(c),b=map.getContainer();
    clear();if(calm){map.jumpTo(o);return}
    if(p.x>-b.clientWidth*.6&&p.x<b.clientWidth*1.6&&p.y>-b.clientHeight*.4&&p.y<b.clientHeight*1.2){o.duration=z-map.getZoom()>2?1300:700;o.easing=function(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2};map.easeTo(o);return}
    var me=trip;cv.style.transition='opacity .18s ease';cv.style.opacity='0';map.stop();
    setTimeout(function(){if(me!==trip||!O)return;map.jumpTo(o);var t0=Date.now();(function look(){if(me!==trip)return;var ok=false;try{ok=map.areTilesLoaded()}catch(e){}if(ok&&Date.now()-t0>60||Date.now()-t0>1200)clear();else setTimeout(look,40)})()},190)}
  /* the page's own code asks for the move when a home comes to the front */
  map.flyTo=function(o){if(o&&Array.isArray(o.center))visit(o.center);/* a fit to the whole shore comes through here too, and this frame makes that move itself */return map};
  function kind(e){var t=String((e[7]||{}).ty||'').toLowerCase();return t.indexOf('commerc')>-1?'Commercial':t.indexOf('land')>-1?'Land':'Homes'}
  /* the counts speak for the stretch that is picked */
  function counts(){marks();if(part<0||S().town)return;var L=(w().__gmg||[]).filter(function(e){return where(e)===part}),n=L.filter(function(e){return !e[5]}).length,sp=hd.querySelector('span'),s=S();if(sp)sp.textContent=n+' for sale';}
  function add(k,t,kids){var b=el('button','sfs__tab',slot,t),p=el('div','sfs__pn',slot);kids.forEach(function(e){p.appendChild(e)});b.setAttribute('aria-expanded','false');b.addEventListener('click',function(e){e.stopPropagation();tab(cur===k?'':k)});tabs[k]={b:b,p:p}}
  
  /* THE SHARED ROW */
  var real=Object.getOwnPropertyDescriptor(Element.prototype,'scrollLeft'),items=[],want=null,aim=-1,pass=0,sel=-1,setT=0,at=null,sig='',none=0,set='h',token='';
  try{token=map._requestManager&&map._requestManager._customAccessToken||(W.mapboxgl||{}).accessToken||''}catch(e){}
  function step(){var e=(items[0]||{}).el||car.firstElementChild;return e?e.offsetWidth+10:1}
  function front(i,smooth){if(items[i])at=items[i].q||S().list[items[i].h];if(items[i])car.scrollTo({left:i*step(),behavior:smooth&&!calm?'smooth':'instant'})}
  function first(p){if(MD===1)return 0;var a=items.findIndex(function(t){return t.q===null&&t.k>=p&&(!p||t.k<p+1)});return a>-1?a:Math.max(0,items.findIndex(function(t){return t.k>=p}))}
  function shown(q){if(MD===1||none||(MD===2&&set==='h'))return false;
    var b=S().town&&(w().__gmz||{})[S().town];return !b||(q[2]>=b[0][0]-.01&&q[2]<=b[1][0]+.01&&q[3]>=b[0][1]-.01&&q[3]<=b[1][1]+.01)}
  function plain(){at=null;var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null}
  function card(q){var it=el('div','isg-gmb__it sfs__si'),c=el('div','sfs__sc',it),p=el('div','sfs__sp',c);
    if(token){var im=el('img','',p);im.alt='';im.loading='lazy';im.onerror=function(){im.remove()};im.src='https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/'+q[2]+','+q[3]+',15.2,0/500x350@2x?access_token='+token}
    var b=el('div','sfs__sb',c);el('b','',b,q[0]);el('p','',b,q[5]);
    var a=el('a','',el('div','sfs__sl',b),'Directions');a.href='https://www.google.com/maps/dir/?api=1&destination='+q[3]+','+q[2];a.target='_blank';a.rel='noopener';a.addEventListener('click',function(e){e.stopPropagation()});
    it.addEventListener('click',function(){toSight(q)});return it}
  /* homes keep their places as the first children; sights follow them and CSS order lines both up from west to east */
  var mo=new MutationObserver(function(){weave()});
  function weave(){mo.disconnect();[].slice.call(car.querySelectorAll('.sfs__si')).forEach(function(e){e.remove()});
    var L=S().list,ch=[].slice.call(car.querySelectorAll('.isg-gmb__it'));items=L.map(function(e,i){return {k:along(e[0],e[1]),q:null,h:i,el:ch[i]}}).filter(function(t){return t.el});
    items.forEach(function(t){t.el.style.display=set==='p'?'none':''});if(set==='p')items=[];
    var si=SI.filter(shown);si.forEach(function(q){var c=card(q);car.appendChild(c);items.push({k:q.k,q:q,h:-1,el:c})});items.sort(function(a,b){return MD===1?a.h-b.h:a.k-b.k});counts();items.forEach(function(t,i){t.el.style.order=i});car.classList.toggle('has-s',!!si.length);
    draw();mo.takeRecords();mo.observe(car,{childList:true});var s2=JSON.stringify([S().town,S().ty,S().pend,S().sold,none,set,part,ord]),v=want;want=null;
    /* the page rebuilds its row when late listings arrive: the visitor stays on the card they were on */
    if(v!==null){var a=s2===sig&&at?items.findIndex(function(t){return (t.q||L[t.h])===at}):-1;if(a>-1&&items[a].h!==v){front(a);if(items[a].q){S().act=-1;try{map.getSource('isg-h').setData({type:'FeatureCollection',features:[]})}catch(e){}}else{mute=Date.now()+700;tell(items[a].h)}}else if(part>-1&&s2!==sig&&sig&&JSON.parse(sig)[0]===S().town)front(first(part));/* a filter keeps the stretch */else land(v)}sig=s2}
  function land(i){var a=S().list.length?items.findIndex(function(t){return t.h===i}):0;if(a>-1)front(a)}
  Object.defineProperty(car,'scrollLeft',{configurable:true,get:function(){return Math.max(0,aim>-1?aim:S().act)*step()},set:function(v){var i=Math.round(v/step());if(items.length&&items.every(function(t){return t.el.isConnected}))land(i);else want=i}});
  /* tell the page's code that home i is in front: it lights the dot, glides the map and asks for the drive times */
  function tell(i){aim=i;pick(-1);pass=1;car.dispatchEvent(new Event('scroll'));setTimeout(function(){aim=-1},400)}
  function slid(e){if(e.target!==car)return;if(pass){pass=0;return}e.stopPropagation();clearTimeout(setT);setT=setTimeout(function(){if(!O||Date.now()<still)return;var t=items[Math.max(0,Math.min(items.length-1,Math.round(real.get.call(car)/step())))];if(!t)return;at=t.q||S().list[t.h];
    if(t.q)see(t.q);else if(t.h!==S().act||sel>-1){if(S().act===t.h)S().act=-1;tell(t.h)}},110)}
  f.addEventListener('scroll',slid,true);
  function pick(i){if(sel===i)return;sel=i;draw()}
  function see(q){var i=SI.indexOf(q);if(sel===i)return;S().act=-1;try{map.getSource('isg-h').setData({type:'FeatureCollection',features:[]})}catch(e){}pick(i);map.easeTo({center:[q[2],q[3]],zoom:Math.max(map.getZoom(),q[4]===4?10.3:10.8),padding:pad(),duration:calm?0:900})}
  function toSight(q){if(MD===1)return;hint(true);if(S().town)plain();none=0;chipsUp();show(MD===2?'p':'h');weave();var a=items.findIndex(function(t){return t.q===q});still=Date.now()+900;front(a,true);see(q)}
  /* names on the map, under the homes; the one in front is larger. Close in only, except that the Places tab marks them all */
  function feat(q,i){return {type:'Feature',properties:{i:i,o:q[1]==='beach'?2:/light|cave|falls/.test(q[1])?0:1},geometry:{type:'Point',coordinates:[q[2],q[3]]}}}
  function draw(){if(!map.getLayer('isg-pc'))return;var A={type:'FeatureCollection',features:SI.map(feat).filter(function(e,i){return i!==sel&&(MD===1||shown(SI[i]))})},B={type:'FeatureCollection',features:sel>-1?[feat(SI[sel],sel)]:[]};
    if(map.getSource('sfs-s')){map.getSource('sfs-s').setData(A);map.getSource('sfs-b').setData(B);return}
    var put=function(n,im){if(map.hasImage(n))map.removeImage(n);map.addImage(n,im,{pixelRatio:3})};
    put('sfs-q',pic());SI.forEach(function(q,i){put('sfs-n'+i,pic(q[0]));put('sfs-b'+i,pic(q[0],1))});
    map.addSource('sfs-s',{type:'geojson',data:A});map.addSource('sfs-b',{type:'geojson',data:B});
    [['sfs-s','sfs-s','sfs-q',-5.5,0],['sfs-st','sfs-s',['concat','sfs-n',['get','i']],-5.5,8.7],['sfs-b','sfs-b',['concat','sfs-b',['get','i']],-7,0]].forEach(function(l){
      map.addLayer({id:l[0],type:'symbol',source:l[1],minzoom:l[4],layout:{'visibility':l[0]==='sfs-s'&&MD!==2?'none':'visible','icon-image':l[2],'icon-anchor':'top','icon-offset':[0,l[3]],'icon-padding':4,'icon-allow-overlap':l[0]!=='sfs-st','symbol-sort-key':['get','o']}},'isg-pc')})}
  function undraw(){['sfs-s','sfs-b'].forEach(function(k){[k,k+'t'].forEach(function(z){if(map.getLayer(z))map.removeLayer(z)});if(map.getSource(k))map.removeSource(k)})}
  function near(e){if(MD===1||!e.target.closest('.mapboxgl-canvas-container'))return;var r=map.getContainer().getBoundingClientRect(),z={point:{x:e.clientX-r.left,y:e.clientY-r.top}};if(hits(z,'isg-pt')||hits(z,'isg-pc'))return;var h=[];try{h=map.queryRenderedFeatures([[z.point.x-10,z.point.y-10],[z.point.x+10,z.point.y+10]],{layers:['sfs-b','sfs-st','sfs-s']})}catch(x){}
    if(h[0]){e.stopPropagation();toSight(SI[h[0].properties.i])}}
  f.addEventListener('click',near,true);
  /* THE FILTER MENU: order, status and kind. It sets what the page's own code reads (pend and sold: 0 off, 1 with the homes for sale, 2 without them;
     ty: nothing picked means every kind), then has the page draw its homes again. */
  var ks=el('div','sfs__f'),cks=[],obs=[],KD=[['home','Homes'],['land','Land'],['com','Commercial']];
  function st3(){var s=S(),t=s.pend===2||s.sold===2;return [!t,t?s.pend===2:s.pend>0,t?s.sold===2:s.sold>0]}
  function here(){return (w().__gmg||[]).filter(function(e){return S().town?e[8]===S().town:part<0||where(e)===part})}
  function kinds(){var t=S().ty||{};return KD.map(function(k){return !KD.some(function(q){return t[q[0]]})||!!t[k[0]]})}
  function redo(){rows();marks()}
  function setSt(i){var a=st3();a[i]=!a[i];if(!a[0]&&!a[1]&&!a[2])return;/* the last one stays on */S().pend=a[1]?(a[0]?1:2):0;S().sold=a[2]?(a[0]?1:2):0;redo()}
  function setKind(i){var a=kinds(),n=cks.slice(3).map(function(c){return c.n});a[i]=!a[i];
    if(!a.some(function(v,k){return v&&n[k]}))return;var all=a.every(function(v,k){return v||!n[k]});KD.forEach(function(k,q){S().ty[k[0]]=!all&&a[q]&&n[q]?1:0});redo()}
  function head(t){el('div','sfs__fh',ks,t)}
  function check(t,dot,fn){var b=el('button','sfs__ck',ks);b.setAttribute('role','checkbox');el('i',dot?'is-dot '+dot:'',b);el('span','',b,t);var c={b:b,em:el('em','',b),n:0};b.addEventListener('click',function(e){e.stopPropagation();fn()});cks.push(c)}
  head('Order');var or=el('div','sfs__or',ks);or.setAttribute('role','radiogroup');or.setAttribute('aria-label','Order');
  [['new','Newest First'],['shore','West to East']].forEach(function(o){var b=el('button','sfs__ob',or,o[1]);b.setAttribute('role','radio');b.addEventListener('click',function(e){e.stopPropagation();if(ord===o[0])return;ord=o[0];marks();go(part)});obs.push([o[0],b])});
  head('Status');[['For sale','is-for'],['Contingent or pending','is-held'],['Sold','is-sold']].forEach(function(q,i){check(q[0],q[1],function(){setSt(i)})});
  head('Property type');KD.forEach(function(k,i){check(k[1],'',function(){setKind(i)})});
  function marks(){if(!cks.length)return;var L=here(),a=st3(),k=kinds(),of=function(e){return e[5]===2?2:e[5]===1?1:0},on=L.filter(function(e){return a[of(e)]});
    cks.forEach(function(c,i){c.n=i<3?L.filter(function(e){return of(e)===i&&k[['Homes','Land','Commercial'].indexOf(kind(e))]}).length:on.filter(function(e){return kind(e)===KD[i-3][1]}).length;
      var v=i<3?a[i]:k[i-3]&&!!c.n;c.b.setAttribute('aria-checked',v?'true':'false');c.b.classList.toggle('is-0',!c.n);c.em.textContent=c.n});
    obs.forEach(function(o){o[1].setAttribute('aria-checked',ord===o[0]?'true':'false')})}
  function chipsUp(){marks()}
  add('h',MD===3?'Homes & Places':'Homes',[hd,car]);if(MD===2){add('p','Places',[]);tabs.p.p.remove();tabs.p.p=tabs.h.p}add('f','Filter',[chips,ks]);tabs.f.p.classList.add('is-f');marks();
  function pad(){return {top:0,left:0,right:0,bottom:room()}}
  /* the Filter menu too, so the dots are seen to change; a phone on its side has no room for that */
  function room(){if(!cur)return 0;var h=tabs[cur].p.offsetHeight;if(cur==='f'&&g.clientHeight-h<140)return 0;return Math.min(h,g.clientHeight*.7)}
  function tab(k){if(k===cur)return;cur=k;Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',!!k&&tabs[q].p===tabs[k].p)});turn(k);
    if(k==='h'||k==='p')hint(true);if(part===-1&&home&&Math.abs(map.getZoom()-home.z)<.6){whole(250);return}map.easeTo({center:map.getCenter(),zoom:map.getZoom(),padding:pad(),duration:calm?0:250})}
  /* the row holds homes or places when they have their own tabs */
  function turn(k){if(MD!==2||(k!=='h'&&k!=='p')||set===k)return;set=k;hd.style.display=k==='p'?'none':'';sel=-1;weave();front(first(Math.max(0,part)))}
  function allOn(){var s=S();s.ty={home:0,land:0,com:0};s.pend=0;s.sold=0}
  function reset(){at=null;clear();mark1(-1);allOn();var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null;if(up)show();else tab('');none=0;ord='new';chipsUp();rows();weave();pick(-1);still=Date.now()+900;front(0);whole(450)}
  function moved(){if(!home)return;var p=map.project(home.c),q=map.project(map.getCenter());bar.moved(Math.abs(map.getZoom()-home.z)>.03||Math.hypot(p.x-q.x,p.y-q.y)>12)}
  /* The page's own tap code runs first (it picks the home or the town and starts the glide). Then: a home or a town opens the list on it, clear of the menu;
     a tap on open water puts an open menu away. */
  var town=S().town;
  function S(){return w().__gmS||{list:[]}}
  function hits(e,l){try{return map.queryRenderedFeatures([[e.point.x-8,e.point.y-8],[e.point.x+8,e.point.y+8]],{layers:[l]}).length}catch(x){return 0}}
  function tapped(e){hint(true);var t=S().town,l=S().list[S().act],b=(w().__gmz||{})[t];
    if(hits(e,'isg-pt')&&l){if(part>-1&&where(l)!==part){mark1(-1);rows();weave()}show();var k=S().list.indexOf(l);still=Date.now()+600;land(k);mute=0;if(S().act!==k)tell(k);else visit([l[0],l[1]])}
    else if(hits(e,'isg-pc')){if(cur==='f')tab('')}
    else if(t&&t!==town&&b){if(part>-1){mark1(-1);rows();weave()}clear();show();var q=map.cameraForBounds(b,{padding:{top:30,left:30,right:30,bottom:30+pad().bottom},maxZoom:12});map.easeTo({center:q.center,zoom:q.zoom,padding:pad(),duration:calm?0:600})}
    else if(cur)tab('');
    town=t}
  function show(k){cur=k=k||'h';Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',tabs[q].p===tabs[k].p)});turn(k)}
  var hi=null;
  function hint(off){if(off){if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}return}if(open.pinched)return;
    hi=el('span','isg-pinch isg-pinch--lt',g.querySelector('.isg-gmb__map'));hi.setAttribute('aria-hidden','true');
    hi.innerHTML='<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
    var me=hi;setTimeout(function(){me.classList.add('is-on')},350);setTimeout(function(){if(hi===me)hint(true)},4350)}
  function two(e){if(e.touches.length>1){open.pinched=1;hint(true)}}
  function key(e){if(e.key==='Escape')close()}
  function size(){if(!w().__gmw||!D.querySelector('.isg-gband.is-stack'))close()}
  function shut(){if(!O)return;O=null;hint(true);tab('');map.stop();f.removeEventListener('touchstart',two,true);map.off('move',moved);delete map.flyTo;clear();cv.style.transition='';map.off('click',tapped);mo.disconnect();clearTimeout(setT);f.removeEventListener('scroll',slid,true);undraw();delete car.scrollLeft;[].slice.call(car.querySelectorAll('.sfs__si')).forEach(function(e){e.remove()});car.classList.remove('has-s');hd.style.display='';
    slot.insertBefore(hd,slot.firstChild);slot.insertBefore(chips,hd.nextSibling);slot.insertBefore(car,chips.nextSibling);Object.keys(tabs).forEach(function(q){tabs[q].b.remove();tabs[q].p.remove()});
    g.classList.remove('is-full');mark.parentNode.replaceChild(g,mark);f.remove();D.documentElement.classList.toggle('isg-mapfs',!!D.querySelector('.cmf.is-on'));
    delete ss.list;ss.list=kept;allOn();/* the next visit starts unfiltered */rows();
    map.resize();map.setPadding(NO);car.scrollLeft=left;
    W.removeEventListener('popstate',shut);W.removeEventListener('resize',size);D.removeEventListener('keydown',key);
    if(Math.abs(W.pageYOffset-sy)>1)W.scrollTo(0,sy);if(foc&&foc.focus&&foc!==D.body)foc.focus({preventScroll:true})}
  function close(){if(!O)return;if(history.state&&history.state.isgMap){history.back();setTimeout(shut,250)}else shut()}
  O={f:f,close:close};if(!(history.state&&history.state.isgMap))history.pushState({isgMap:1},'');W.addEventListener('popstate',shut);W.addEventListener('resize',size);D.addEventListener('keydown',key);
  function rows(){try{w().__gmbuild()}catch(e){}}
  nums(map);roads(map);rows();weave();map.resize();if(up)show();whole(0);mark1(-1);front(first(0));still=Date.now()+600;home={c:map.getCenter(),z:map.getZoom()};map.on('move',moved);map.on('click',tapped);f.addEventListener('touchstart',two,{capture:true,passive:true});f.focus({preventScroll:true});if(!up)hint();
}
/* THE REGULAR LISTING CARD (Alex 2026-12-25: "make it like a regular listing cards where it just shows that basic information and then when you tap on it the
   card slides up to reveal some additional specs and the listing image then says view listing"; the specs under the photo were "all just crammed in"). The row
   already holds copies of the site's own cards; the water module's styles for .isg-gmb__card forced their specs open. Without that class they are the site's
   card again, and the site's own tap code (Head block isg-card-view) lifts them. The empty stand-in keeps the class in the map's box, because the water
   module builds the row again whenever it finds none. */
function regular(g){var c=[].slice.call(g.querySelectorAll('.isg-gmb__card:not(.sfs__lk)'));c.forEach(function(e){e.classList.add('sfs__lc');e.classList.remove('isg-gmb__card')});
 var any=g.querySelector('.sfs__lc'),k=g.querySelector('.sfs__lk');if(any&&!k)el('div','isg-gmb__card sfs__lk',g.querySelector('.isg-gmb__slot')).setAttribute('aria-hidden','true');else if(!any&&k)k.remove()}
function cards(g){regular(g);new MutationObserver(function(){regular(g)}).observe(g.querySelector('.isg-gmb__car'),{childList:true,subtree:true})}
/* the numbers sat a pixel high in their dots (Alex 2026-12-25) */
/* WHAT COLOR A NUMBER IS. The module knows only that some home in a group is not for sale, and painted it blue: sold homes looked contingent (Alex 2026-12-26).
   Amber: at least one is for sale. Blue: none is, and at least one is contingent or pending. Grey: all are sold. */
function groups(m){if(!m||m.__sfsg)return;m.__sfsg=1;var src=m.addSource,lay=m.addLayer;
  function v(n,d){return getComputedStyle(D.documentElement).getPropertyValue('--isg-bub'+n).trim()||d}
  function by(sale,held,sold){return ['case',['<',['get','x'],['get','point_count']],sale,['==',['get','d'],['get','point_count']],sold,held]}
  m.addSource=function(id,o){if(id==='isg-p'&&o.clusterProperties)o.clusterProperties.d=['+',['case',['==',['get','s'],2],1,0]];return src.apply(m,arguments)};
  m.addLayer=function(l){var r=lay.apply(m,arguments);try{
    if(l.id==='isg-pc')m.setPaintProperty('isg-pc','circle-color',by(v('','#EF9F27'),v('-held','#283362'),v('-sold','#686672')));
    if(l.id==='isg-pn')m.setPaintProperty('isg-pn','text-color',by(v('-ink','#0c0f24'),v('-held-ink','#fff'),v('-sold-ink','#fff')))}catch(e){}return r}}
function nums(m){try{m.setPaintProperty('isg-pn','text-translate',[0,1.2])}catch(e){}}
/* Alex 2026-12-26: a picked home is close enough "so the local roads are visible": darker local roads, named more often */
function roads(m){[['road-local','p','line-color','#cfcfcf'],['road-path','p','line-color','#cfcfcf'],['road-name','p','text-color','#333'],['road-name','l','symbol-spacing',120],['road-name','l','text-size',13]].forEach(function(r){try{m[r[1]==='p'?'setPaintProperty':'setLayoutProperty'](r[0],r[2],r[3])}catch(e){}})}
/* IN THE BACKGROUND (Alex 2026-12-26: "can you load it in the background? so the page loads and then it loads the map that way there is a change it doesn't need to
   show the logo unless someone immediately taps the map?"): once the page has finished, the library is fetched, then run, then the map is made, each in its own
   quiet moment: nothing touched or scrolled for a second and a half, the page in view and the browser idle. A tap before that starts it at once, with the logo.
   Someone who asked their phone to save data gets the map on the tap only. */
var last=Date.now(),down=false,LIB='https://api.mapbox.com/mapbox-gl-js/v3.27.0/mapbox-gl';
['touchstart','touchmove','touchend','touchcancel','pointerdown','wheel','scroll','keydown'].forEach(function(k){W.addEventListener(k,function(e){last=Date.now();if(k.indexOf('touch')===0)down=!!(e.touches&&e.touches.length)},{capture:true,passive:true})});
function quiet(fn){(function look(){if(awake)return;if(!down&&Date.now()-last>1500&&D.visibilityState==='visible'){var run=function(){if(awake)return;if(down||Date.now()-last<1500)setTimeout(look,300);else fn()};if(W.requestIdleCallback)W.requestIdleCallback(run,{timeout:3000});else setTimeout(run,60)}else setTimeout(look,300)})()}
function tag(n,o){var e=D.createElement(n);for(var k in o)e.setAttribute(k,o[k]);D.head.appendChild(e);return e}
/* the shared map look leaves a stand-in under this name until the library is in */
function lib(){var t=W.__isgGL||W.mapboxgl;return !!(t&&t.Map)}
function early(){var c=navigator.connection||{};if(!band()||c.saveData||String(c.effectiveType||'').indexOf('2g')>-1)return;
  var make=function(){last=Date.now();quiet(function(){if(band())wake()})};
  quiet(function(){if(lib()){make();return}
    if(!D.querySelector('link[href*="mapbox-gl.css"]'))tag('link',{rel:'stylesheet',href:LIB+'.css'});
    var p=tag('link',{rel:'preload',as:'script',href:LIB+'.js',fetchpriority:'low'}),went=false,next=function(){if(went)return;went=true;
      quiet(function(){if(lib()||D.querySelector('script[src*="mapbox-gl.js"]')){make();return}var t=tag('script',{src:LIB+'.js'});t.onload=make;t.onerror=function(){t.remove()}})};
    p.onload=next;setTimeout(next,8000)})}
function loaded(){setTimeout(early,1500)}
if(D.readyState==='complete')loaded();else W.addEventListener('load',loaded);
/* a finger or a mouse opens it; a click with no press before it (a script) does not */
function onMap(t){if(O||cov||!t||t.nodeType!==1)return false;var a=band(),b=box();return !!(a&&a.contains(t)||b&&b.querySelector('.isg-gmb__map').contains(t))}
W.addEventListener('pointerdown',function(e){ptr=e.pointerType;ptrT=Date.now()},{capture:true,passive:true});
W.addEventListener('touchstart',function(e){if(e.touches.length===2&&onMap(e.target))go()},{capture:true,passive:true});
W.addEventListener('click',function(e){if(!onMap(e.target)||!ptr||Date.now()-ptrT>1500||e.target.closest('.mapboxgl-ctrl-attrib,.mapboxgl-ctrl-logo'))return;e.preventDefault();e.stopPropagation();go()},true);
})();

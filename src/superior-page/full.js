/* FULL SCREEN ON PHONES for the Lake Superior page map (Alex 2026-12-24: "also the map has a full screen mode for mobile?"). Same feel as the county and town
   maps (isgdev-agentfire maps rules 131, 140, 142): on the page a finger only opens the map; full screen has the shared top bar, one finger moves it, and
   For Sale and Filter sit along the bottom, one open at a time. The page's own map, home row and buttons are moved into the frame and back, never copied.
   A LONG SHORE, NOT A SQUARE TOWN (Alex 2026-12-25: "is there some optimization for this since its a long shoreline"): it opens with the whole shore on top and the
   homes under it, where an upright phone only had inland Wisconsin; the homes run west to east, so a swipe travels along the shore; and a row of shore
   stretches under the title jumps from one to the next and follows the map.
   SIGHTS (Alex 2026-12-25: "Not jsut fit but capitalize on. Both when there are many listings and when there are few, as to show landmarks and poi along the
   shore"): lighthouses, falls, caves, beaches, parks and museums (sights.json, sources in SIGHTS.md) sit on the map as small square pictures and in the same
   row as the homes, west to east. Each home names its nearest sight and each sight its nearby homes. Dots stay homes only (isgdev-mapbox rule 2).
   HOW THE ROW IS SHARED: the page's code thinks child k of the row is home k. Sights are added after the homes and placed by CSS order; the row's scrollLeft
   is answered in the page's own terms while full screen is open, and its scroll listener only hears of homes.
   Runs only where the water module shows its phone map (.isg-gmb). No backslashes in this file. */
(function(){
if(location.pathname.replace(/[/]+$/,'')!=='/wi/lake-superior'||window.__isgSupFs)return;window.__isgSupFs=1;
var D=document,W=window,O=null,ptr='',ptrT=0;
function w(){return (W.ISG&&W.ISG.water)||{}}
function el(t,c,p,x){var e=D.createElement(t);e.className=c;if(t==='button')e.type='button';if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
var css=`
.isg-gmb:not(.is-full) .isg-gmb__map{touch-action:pan-x pan-y;-webkit-tap-highlight-color:transparent}
html.sfs-fin .isg-gmb:not(.is-full) .isg-gmb__map *:not(.mapboxgl-ctrl-attrib):not(.mapboxgl-ctrl-attrib *):not(.mapboxgl-ctrl-logo){pointer-events:none !important}
.isg-gmb .mapboxgl-ctrl-top-right,html.sfs-fin .isg-gmb .isg-gmb__reset{display:none !important}
.sfs{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;display:flex;flex-direction:column;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;outline:0;animation:sfsin .18s ease;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;text-size-adjust:100%}
@keyframes sfsin{from{opacity:0}}
html.isg-mapfs a.isg-ham,html.isg-mapfs .mdp-readabler-trigger-button-box,html.isg-mapfs .rev_cta_container,html.isg-mapfs .awesome-frontend-nav{display:none !important}
.sfs .isg-gmb{flex:1 1 0;min-height:0;height:auto !important}
.sfs .isg-gmb__map{touch-action:none}
.sfs .isg-gmb__slot{position:relative;z-index:4;display:flex;padding:0 0 env(safe-area-inset-bottom,0px);border-top:1px solid #000}
.sfs__tab{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:9px;height:54px;margin:0;padding:0 6px;border:0;border-radius:0;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;cursor:pointer;touch-action:manipulation}
.sfs__tab+.sfs__tab{border-left:1px solid #d6d6d6}
.sfs__tab:after{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease}
.sfs__tab[aria-expanded="true"]{background:#0C0F24;color:#fff}.sfs__tab[aria-expanded="true"]:after{transform:translateY(-2px) rotate(45deg)}
.sfs__pn{position:absolute;left:0;right:0;bottom:100%;margin-bottom:1px;padding:10px 0 12px;background:#fff;opacity:.999;visibility:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s}
.sfs__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s}
.sfs__sh{flex:none;display:flex;gap:0;overflow-x:auto;scrollbar-width:none;border-bottom:1px solid #d6d6d6;background:#fff;touch-action:pan-x;overscroll-behavior-x:contain}.sfs__sh::-webkit-scrollbar{display:none}
.sfs__st{flex:none;height:44px;margin:0;padding:0 13px;border:0;border-radius:0;background:none;color:#55586a;font:600 14px/44px Manrope,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:none;touch-action:manipulation}
.sfs__st[aria-current="true"]{color:#000;box-shadow:inset 0 -3px 0 #0C0F24}
.sfs__ks{display:flex;align-items:center;gap:8px;overflow-x:auto;scrollbar-width:none;padding:10px 12px 0}.sfs__ks::-webkit-scrollbar{display:none}.sfs__ks .isg-gmb__chip{font-size:14px;padding:13px 12px;touch-action:manipulation}
.sfs .isg-gmb__car:after{order:9999;flex-basis:max(0px,calc(100% - var(--isg-iw,62%) - 10px))}.sfs .isg-gmb__car.has-s .isg-gmb__none{display:none}
.sfs__si{cursor:pointer}.sfs__sc{flex:1 1 auto;display:flex;flex-direction:column;background:#fff;box-shadow:0 0 0 1px rgba(12,15,36,.3);color:#0C0F24;margin:1px}
.sfs__sp{position:relative;aspect-ratio:10/7;background:#0C0F24 center/cover no-repeat;color:#fff;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none}.sfs__sp>svg{width:38%;height:auto;opacity:.9}.sfs__sp>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.sfs__sk{position:absolute;left:0;top:0;padding:7px 9px;background:#686672;color:#fff;font:500 11px/1 Roboto,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.sfs__sb{padding:11px 12px 12px;display:flex;flex-direction:column;flex:1 1 auto}.sfs__sb b{font:600 17px/1.2 Manrope,sans-serif}.sfs__sb p{margin:5px 0 8px;font:400 13px/1.4 Roboto,sans-serif;color:#333}
.sfs__sl{display:flex;justify-content:space-between;gap:8px;margin-top:auto}.sfs__sl>*{margin:0;padding:8px 0 2px;border:0;background:none;color:#0C0F24 !important;font:500 12.5px/1.2 Roboto,sans-serif;text-decoration:underline;text-underline-offset:3px;text-align:left;cursor:pointer;box-shadow:none}
.sfs__nr{display:flex;align-items:center;gap:6px;margin:0;padding:7px 0 0;border:0;background:none;color:#0C0F24;font:400 12px/1.2 Roboto,sans-serif;text-align:left;cursor:pointer;box-shadow:none;white-space:nowrap;overflow:hidden}.sfs__nr svg{flex:none;width:18px;height:18px;padding:1px;background:#686672;color:#fff}.sfs__nr span{overflow:hidden;text-overflow:ellipsis}
.sfs__pn .isg-gmb__chips{padding:2px 12px;gap:8px}.sfs__pn .isg-gmb__chip{font-size:14px;padding:13px 12px;touch-action:manipulation}
/* room after the last home, so every home can come to the front: without it a tap on one of the last homes ended on a different one */
.isg-gmb__car:after{content:"";flex:0 0 max(0px,calc(100% - var(--isg-iw,62%) - 34px))}
@media (max-height:500px){/* a phone on its side: the home row had left the map no height at all, so it goes under the map */.isg-gmb:not(.is-full){height:auto !important}.isg-gmb:not(.is-full) .isg-gmb__map{flex:none;height:calc(100vh - var(--isg-hh,82px));height:calc(100dvh - var(--isg-hh,82px))}.sfs .isg-gmb__it{min-height:0}.sfs__pn{padding:4px 0 6px}.sfs .isg-gmb__tr{padding-top:3px}.sfs .isg-gmb__card .cbw-slider-listing__cover,.sfs .isg-glc__p{aspect-ratio:auto !important;height:36px !important}.sfs__sp{aspect-ratio:auto;height:36px}.sfs__sp>svg{height:28px;width:auto}.sfs__sb{padding:6px 10px}.sfs__sb p{display:none}.sfs__sk{display:none}.sfs__nr,.sfs__pn .isg-gmb__hd,.sfs__sl a{display:none}.sfs__sl>*{white-space:nowrap}.sfs__sb b{font-size:14px}.sfs__tab{height:44px}.sfs__st{height:36px;line-height:36px}}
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
var KD={light:['Lighthouse','M9 20l1.2-10.500h3.600L15 20zM9.500 9.500h5v-3h-5zM8 20h8M12 4v2.500M7 7L5 6M17 7l2-1'],beach:['Beach','M5 12a7 7 0 0 1 14 0zM12 5v12M4 20c1.300-1.2 2.700-1.2 4 0s2.700 1.2 4 0 2.700-1.2 4 0 2.700 1.2 4 0'],
 falls:['Waterfall','M5 5h14M8 5v9M12 5v11M16 5v9M5 19c1.2-1.100 2.300-1.100 3.500 0s2.300 1.100 3.500 0 2.300-1.100 3.500 0 2.300 1.100 3.500 0'],cave:['Sea Caves','M4 19V9l4-4h8l4 4v10M8.500 19v-3.500a3.500 3.500 0 0 1 7 0V19M3 19h18'],
 park:['Park','M12 4l5 7h-2.500l3.500 5H6l3.500-5H7zM12 16v4'],museum:['Museum','M4 9l8-5 8 5zM6 9v8M10 9v8M14 9v8M18 9v8M4 19.500h16'],boat:['Harbor','M4 14h16l-2.500 5h-11zM7 14V9h10v5M12 9V5'],dock:['Landmark','M3 8h18M3 12h18M6 8v11M10 8v11M14 8v11M18 8v11']};
var GR=[['Beaches',['beach']],['Lighthouses',['light']],['Falls & Caves',['falls','cave']],['Parks & Landmarks',['park','museum','boat','dock']]];
function kind(q){return q[0].indexOf('Ferry')>0?'Ferry':q[0].indexOf('Visitor Center')>0?'Visitor Center':KD[q[1]][0]}
function miles(a,b,c,d){var r=Math.PI/180,x=(c-a)*r*Math.cos((b+d)/2*r),y=(d-b)*r;return Math.sqrt(x*x+y*y)*3958.8}
function mi(v){return v<10?v.toFixed(1):String(Math.round(v))}
/* order along the shore; the islands run west to east on their own */
SI.forEach(function(q){q.k=q[6]||(q[4]===4)?q[6]||4+(q[2]+91)/.7*.99:Math.max(q[4],Math.min(q[4]+.998,along(q[2],q[3])))});
/* the marker: white on Moss Grey; the one in front is larger, navy on white, so it stands out on land and on water. A name is drawn into the picture as a
   white tag, so a name never shows without its own marker, or beside another one's */
function pic(k,big,name){var c=D.createElement('canvas'),n=big?36:22,f='600 '+(big?13:12)+'px Manrope,sans-serif',x=c.getContext('2d'),w=n,h=n,l;x.font=f;if(name){l=Math.ceil(x.measureText(name).width)+12;w=Math.max(n,l);h=n+22}c.width=w*3;c.height=h*3;x=c.getContext('2d');x.scale(3,3);
 if(name){x.fillStyle='#fff';x.fillRect((w-l)/2,n+2,l,20);x.fillStyle='#0C0F24';x.font=f;x.textAlign='center';x.textBaseline='middle';x.fillText(name,w/2,n+12.5)}
 x.translate((w-n)/2,0);[['#fff',0],[big?'#0C0F24':'#686672',1.5]].concat(big?[['#fff',4]]:[]).forEach(function(q){x.fillStyle=q[0];x.fillRect(q[1],q[1],n-2*q[1],n-2*q[1])});
 var m=big?6:2.5,g=(n-2*m)/24;x.translate(m,m);x.scale(g,g);x.strokeStyle=big?'#0C0F24':'#fff';x.lineWidth=big?1.8:2;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(KD[k][1]));return x.getImageData(0,0,w*3,h*3)}
function fin(on){D.documentElement.classList.toggle('sfs-fin',on)}
fin(W.matchMedia('(pointer: coarse)').matches);
function box(){var b=w().__gmw;return b&&b.isConnected&&b.style.display!=='none'&&b.offsetHeight?b:null}
function open(){
  var g=box(),map=w().__gmm;if(O||!g||!map)return;
  if(!W.isgMapBar){clearTimeout(open.t);open.n=(open.n||0)+1;if(open.n<60)open.t=setTimeout(open,100);return}open.n=0;
  var slot=g.querySelector('.isg-gmb__slot'),hd=g.querySelector('.isg-gmb__hd'),chips=g.querySelector('.isg-gmb__chips'),car=g.querySelector('.isg-gmb__car');
  var mark=D.createComment('map'),sy=W.pageYOffset,foc=D.activeElement,left=car.scrollLeft,was={c:map.getCenter(),z:map.getZoom()},cur='',home=null,tabs={},calm=W.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var hold=D.createElement('div');hold.style.height=g.offsetHeight+'px';/* keeps the page still behind the frame */
  var f=el('div','sfs',D.body);f.setAttribute('role','dialog');f.setAttribute('aria-modal','true');f.setAttribute('aria-label','Lake Superior map');f.tabIndex=-1;
  g.parentNode.insertBefore(mark,g);g.parentNode.insertBefore(hold,g);
  var bar=W.isgMapBar(f,{title:'Lake Superior',reset:reset,close:close});
  var up=W.innerHeight>500,strip=el('div','sfs__sh',f),part=-2,free=0;strip.setAttribute('role','group');strip.setAttribute('aria-label','Parts of the shore, west to east');
  var sts=[['Whole Shore']].concat(SH).map(function(t,i){var b=el('button','sfs__st',strip,t[0]);b.addEventListener('click',function(){go(i-1)});return b});
  /* full screen runs the homes west to east; the page keeps its own order */
  var ss=S(),kept=ss.list;Object.defineProperty(ss,'list',{configurable:true,enumerable:true,get:function(){return kept},set:function(v){kept=v.slice().sort(function(a,b){return along(a[0],a[1])-along(b[0],b[1])})}});
  function mark1(i){if(i===part)return;part=i;sts.forEach(function(b,k){if(k===i+1)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});var b=sts[i+1];strip.scrollTo({left:b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2,behavior:calm?'auto':'smooth'})}
  /* a stretch: the map goes there and the row of homes moves to its first one */
  function go(i){at=null;hint(true);if(S().town){var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null}
    if(i<0){mark1(-1);whole(450);front(first(0));pick(-1);return}
    mark1(i);free=Date.now()+1300;fit(SH[i][1],650);still=Date.now()+1300;front(first(i));pick(-1)}
  g.classList.add('is-full');f.appendChild(g);D.documentElement.classList.add('isg-mapfs');
  /* the lake's whole Wisconsin shore, Superior to Hurley: the view the page itself opens on */
  var ALL=[-92.104,46.475,-90.33,47.1],NO={top:0,bottom:0,left:0,right:0},still=0;
  function my(v){return Math.log(Math.tan(Math.PI/4+v*Math.PI/360))*180/Math.PI}
  /* the box as large as it goes in the part of the map that no menu covers */
  function fit(b,ms){var q=pad(),wd=g.querySelector('.isg-gmb__map').clientWidth-28,ht=g.querySelector('.isg-gmb__map').clientHeight-q.bottom-16,y0=my(b[1]),y1=my(b[3]),z=Math.log2(Math.min(wd/(b[2]-b[0]),ht/(y1-y0))*360/512),ym=(y0+y1)/2;
    map.easeTo({center:[(b[0]+b[2])/2,Math.atan(Math.exp(ym*Math.PI/180))*360/Math.PI-90],zoom:z,padding:q,duration:calm?0:ms})}
  function whole(ms){free=Date.now()+ms+150;fit(ALL,ms)}
  function follow(){if(Date.now()<free||!home)return;if(map.getZoom()<home.z+.6){mark1(-1);return}var c=map.getCenter(),a=Math.floor(along(c.lng,c.lat)),b=SH[4][1];mark1(along.d>.045&&c.lng>b[0]&&c.lng<b[2]&&c.lat>b[1]?4:a)}
  function add(k,t,kids){var b=el('button','sfs__tab',slot,t),p=el('div','sfs__pn',slot);kids.forEach(function(e){p.appendChild(e)});b.setAttribute('aria-expanded','false');b.addEventListener('click',function(e){e.stopPropagation();tab(cur===k?'':k)});tabs[k]={b:b,p:p}}
  
  /* THE SHARED ROW */
  var svg=function(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+KD[k][1]+'"/></svg>'};
  var real=Object.getOwnPropertyDescriptor(Element.prototype,'scrollLeft'),items=[],want=null,aim=-1,pass=0,sel=-1,setT=0,at=null,sig='',kinds={},none=0,token='';
  try{token=map._requestManager&&map._requestManager._customAccessToken||(W.mapboxgl||{}).accessToken||''}catch(e){}
  function step(){var e=car.firstElementChild;return e?e.offsetWidth+10:1}
  function front(i,smooth){if(items[i])at=items[i].q||S().list[items[i].h];if(items[i])car.scrollTo({left:i*step(),behavior:smooth&&!calm?'smooth':'instant'})}
  function first(p){var a=items.findIndex(function(t){return t.q===null&&t.k>=p&&(!p||t.k<p+1)});return a>-1?a:Math.max(0,items.findIndex(function(t){return t.k>=p}))}
  function live(){return (w().__gmg||[]).filter(function(e){return e[5]!==2})}
  function shown(q){if(none)return false;var on=GR.filter(function(g,i){return kinds[i]});if(on.length&&!on.some(function(g){return g[1].indexOf(q[1])>-1}))return false;
    var b=S().town&&(w().__gmz||{})[S().town];return !b||(q[2]>=b[0][0]-.01&&q[2]<=b[1][0]+.01&&q[3]>=b[0][1]-.01&&q[3]<=b[1][1]+.01)}
  function toHome(e){var i=S().list.indexOf(e);if(i<0){plain();i=S().list.indexOf(e)}weave();var a=items.findIndex(function(t){return t.q===null&&t.h===i});if(a>-1){front(a,true);tell(i)}}
  function plain(){at=null;var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null}
  function card(q){var it=el('div','isg-gmb__it sfs__si'),c=el('div','sfs__sc',it),p=el('div','sfs__sp',c);p.innerHTML=svg(q[1]);
    if(token){var im=el('img','',p);im.alt='';im.loading='lazy';im.onerror=function(){im.remove()};im.src='https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/'+q[2]+','+q[3]+',15.2,0/500x350@2x?access_token='+token}
    el('span','sfs__sk',p,kind(q));var b=el('div','sfs__sb',c);el('b','',b,q[0]);el('p','',b,q[5]);var l=el('div','sfs__sl',b),near=live().map(function(e){return [miles(q[2],q[3],e[0],e[1]),e]}).sort(function(a,b){return a[0]-b[0]}),n=near.filter(function(e){return e[0]<=5}).length;
    if(near.length){var h=el('button','',l,n?n+(n>1?' homes':' home')+' within 5 mi':'Nearest home '+mi(near[0][0])+' mi');h.addEventListener('click',function(e){e.stopPropagation();toHome(near[0][1])})}
    var a=el('a','',l,'Directions');a.href='https://www.google.com/maps/dir/?api=1&destination='+q[3]+','+q[2];a.target='_blank';a.rel='noopener';a.addEventListener('click',function(e){e.stopPropagation()});
    it.addEventListener('click',function(){toSight(q)});return it}
  /* homes keep their places as the first children; sights follow them and CSS order lines both up from west to east */
  var mo=new MutationObserver(function(){weave()});
  function weave(){mo.disconnect();[].slice.call(car.querySelectorAll('.sfs__si')).forEach(function(e){e.remove()});
    var L=S().list,ch=[].slice.call(car.querySelectorAll('.isg-gmb__it'));items=L.map(function(e,i){return {k:along(e[0],e[1]),q:null,h:i,el:ch[i]}}).filter(function(t){return t.el});
    items.forEach(function(t){if(!up||t.el.querySelector('.sfs__nr'))return;var e=L[t.h],p=Math.floor(t.k),n=SI.filter(function(q){return q[4]!==4&&(p===5)===(q[4]===5)}).map(function(q){return [miles(q[2],q[3],e[0],e[1]),q]}).sort(function(a,b){return a[0]-b[0]})[0];if(!n||n[0]>10)return;
      var b=el('button','sfs__nr',t.el);b.innerHTML=svg(n[1][1]);el('span','',b,n[1][0]+' '+mi(n[0])+' mi');b.addEventListener('click',function(x){x.preventDefault();x.stopPropagation();toSight(n[1])})});
    var si=SI.filter(shown);si.forEach(function(q){var c=card(q);car.appendChild(c);items.push({k:q.k,q:q,h:-1,el:c})});items.sort(function(a,b){return a.k-b.k});items.forEach(function(t,i){t.el.style.order=i});car.classList.toggle('has-s',!!si.length);
    draw();mo.takeRecords();mo.observe(car,{childList:true});var s2=JSON.stringify([S().town,S().ty,S().pend,S().sold,none,kinds]),v=want;want=null;
    /* the page rebuilds its row when late listings arrive: the visitor stays on the card they were on */
    if(v!==null){var a=s2===sig&&at?items.findIndex(function(t){return (t.q||L[t.h])===at}):-1;if(a>-1&&items[a].h!==v){front(a);if(items[a].q){S().act=-1;try{map.getSource('isg-h').setData({type:'FeatureCollection',features:[]})}catch(e){}}else if(part>-1)tell(items[a].h)}else land(v)}sig=s2}
  function land(i){var a=S().list.length?items.findIndex(function(t){return t.h===i}):0;if(a>-1)front(a)}
  Object.defineProperty(car,'scrollLeft',{configurable:true,get:function(){return Math.max(0,aim>-1?aim:S().act)*step()},set:function(v){var i=Math.round(v/step());if(items.length&&items.every(function(t){return t.el.isConnected}))land(i);else want=i}});
  /* tell the page's code that home i is in front: it lights the dot, glides the map and asks for the drive times */
  function tell(i){aim=i;pick(-1);if(part>-1||S().act!==i)free=Date.now()+1500;pass=1;car.dispatchEvent(new Event('scroll'));setTimeout(function(){aim=-1},400)}
  function slid(e){if(e.target!==car)return;if(pass){pass=0;return}e.stopPropagation();clearTimeout(setT);setT=setTimeout(function(){if(!O||Date.now()<still)return;var t=items[Math.max(0,Math.min(items.length-1,Math.round(real.get.call(car)/step())))];if(!t)return;at=t.q||S().list[t.h];
    if(t.q)see(t.q);else if(t.h!==S().act||sel>-1){if(S().act===t.h)S().act=-1;tell(t.h);mark1(Math.floor(t.k))}},110)}
  f.addEventListener('scroll',slid,true);
  function pick(i){if(sel===i)return;sel=i;draw()}
  function see(q){var i=SI.indexOf(q);if(sel===i)return;S().act=-1;try{map.getSource('isg-h').setData({type:'FeatureCollection',features:[]})}catch(e){}pick(i);mark1(q[4]);free=Date.now()+1300;map.easeTo({center:[q[2],q[3]],zoom:Math.max(map.getZoom(),q[4]===4?10.3:10.8),padding:pad(),duration:calm?0:900})}
  function toSight(q){hint(true);if(S().town&&!shown(q))plain();none=0;if(!shown(q)){kinds={}}chipsUp();weave();var a=items.findIndex(function(t){return t.q===q});show();still=Date.now()+900;front(a,true);see(q)}
  /* small square pictures on the map, under the homes; the one in front is larger and always named */
  function feat(q,i){return {type:'Feature',properties:{i:i,p:'sfs-'+q[1],n:q[0],o:q[1]==='light'||q[1]==='cave'||q[1]==='falls'?0:q[1]==='beach'?2:1},geometry:{type:'Point',coordinates:[q[2],q[3]]}}}
  function draw(){if(!map.getLayer('isg-pc'))return;var A={type:'FeatureCollection',features:SI.map(feat).filter(function(e,i){return i!==sel&&shown(SI[i])})},B={type:'FeatureCollection',features:sel>-1?[feat(SI[sel],sel)]:[]};
    if(map.getSource('sfs-s')){map.getSource('sfs-s').setData(A);map.getSource('sfs-b').setData(B);return}
    var put=function(n,im){if(map.hasImage(n))map.removeImage(n);map.addImage(n,im,{pixelRatio:3})};
    Object.keys(KD).forEach(function(k){put('sfs-'+k,pic(k))});SI.forEach(function(q,i){put('sfs-n'+i,pic(q[1],0,q[0]));put('sfs-b'+i,pic(q[1],1,q[0]))});
    map.addSource('sfs-s',{type:'geojson',data:A});map.addSource('sfs-b',{type:'geojson',data:B});
    /* close in, a sight with room for its name takes the named picture (placed first); the plain one stands in where the name has no room */
    [['sfs-s','sfs-s',['get','p'],-11,0],['sfs-st','sfs-s',['concat','sfs-n',['get','i']],-11,10],['sfs-b','sfs-b',['concat','sfs-b',['get','i']],-18,0]].forEach(function(l){
      map.addLayer({id:l[0],type:'symbol',source:l[1],minzoom:l[4],layout:{'icon-image':l[2],'icon-anchor':'top','icon-offset':[0,l[3]],'icon-padding':1,'icon-allow-overlap':l[0]==='sfs-b','symbol-sort-key':['get','o']}},'isg-pc')})}
  function undraw(){['sfs-s','sfs-b'].forEach(function(k){[k,k+'t'].forEach(function(z){if(map.getLayer(z))map.removeLayer(z)});if(map.getSource(k))map.removeSource(k)})}
  function near(e){if(!e.target.closest('.mapboxgl-canvas-container'))return;var r=map.getContainer().getBoundingClientRect(),z={point:{x:e.clientX-r.left,y:e.clientY-r.top}};if(hits(z,'isg-pt')||hits(z,'isg-pc'))return;var h=[];try{h=map.queryRenderedFeatures([[z.point.x-10,z.point.y-10],[z.point.x+10,z.point.y+10]],{layers:['sfs-b','sfs-st','sfs-s']})}catch(x){}
    if(h[0]){e.stopPropagation();toSight(SI[h[0].properties.i])}}
  f.addEventListener('click',near,true);
  var ks=el('div','sfs__ks');function chipsUp(){ks.textContent='';GR.forEach(function(q,i){var n=SI.filter(function(z){return q[1].indexOf(z[1])>-1}).length;chip(q[0]+' '+n,!none&&kinds[i],function(){none=0;kinds[i]=!kinds[i]})});chip('Homes Only',none,function(){none=!none;kinds={}})}
  function chip(t,on,fn){var b=el('button','isg-gmb__chip'+(on?' is-on':''),ks,t);b.setAttribute('aria-pressed',on?'true':'false');b.addEventListener('click',function(e){e.stopPropagation();fn();sel=-1;chipsUp();weave();front(first(Math.max(0,part)))})}
  chipsUp();
  add('h','Along the Shore',[hd,car]);add('f','Filter',[chips,ks]);
  function pad(){return {top:0,left:0,right:0,bottom:cur==='h'?Math.min(tabs.h.p.offsetHeight,g.clientHeight*.7):0}}
  function tab(k){if(k===cur)return;cur=k;Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',q===k)});
    if(k==='h')hint(true);if(part===-1&&home&&Math.abs(map.getZoom()-home.z)<.6){whole(250);return}map.easeTo({center:map.getCenter(),zoom:map.getZoom(),padding:pad(),duration:calm?0:250})}
  function reset(){at=null;var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();town=null;if(up)show();else tab('');kinds={};none=0;chipsUp();weave();pick(-1);still=Date.now()+900;front(first(0));mark1(-1);whole(450)}
  function moved(){if(!home)return;var p=map.project(home.c),q=map.project(map.getCenter());bar.moved(Math.abs(map.getZoom()-home.z)>.03||Math.hypot(p.x-q.x,p.y-q.y)>12)}
  /* The page's own tap code runs first (it picks the home or the town and starts the glide). Then: a home or a town opens the list on it, clear of the menu;
     a tap on open water puts an open menu away. */
  var town=S().town;
  function S(){return w().__gmS||{list:[]}}
  function hits(e,l){try{return map.queryRenderedFeatures([[e.point.x-8,e.point.y-8],[e.point.x+8,e.point.y+8]],{layers:[l]}).length}catch(x){return 0}}
  function tapped(e){hint(true);var t=S().town,l=S().list[S().act],b=(w().__gmz||{})[t];
    if(hits(e,'isg-pt')&&l){show();map.easeTo({center:[l[0],l[1]],zoom:Math.max(map.getZoom(),10.5),padding:pad(),duration:calm?0:700})}
    else if(hits(e,'isg-pc')){if(cur==='f')tab('')}
    else if(t&&t!==town&&b){show();var q=map.cameraForBounds(b,{padding:{top:30,left:30,right:30,bottom:30+pad().bottom},maxZoom:12});map.easeTo({center:q.center,zoom:q.zoom,padding:pad(),duration:calm?0:600})}
    else if(cur)tab('');
    town=t}
  function show(){cur='h';Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q==='h'?'true':'false');tabs[q].p.classList.toggle('is-on',q==='h')})}
  var hi=null;
  function hint(off){if(off){if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}return}if(open.pinched)return;
    hi=el('span','isg-pinch isg-pinch--lt',g.querySelector('.isg-gmb__map'));hi.setAttribute('aria-hidden','true');
    hi.innerHTML='<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
    var me=hi;setTimeout(function(){me.classList.add('is-on')},350);setTimeout(function(){if(hi===me)hint(true)},4350)}
  function two(e){if(e.touches.length>1){open.pinched=1;hint(true)}}
  function key(e){if(e.key==='Escape')close()}
  function size(){if(!w().__gmw||!D.querySelector('.isg-gband.is-stack'))close()}
  function shut(){if(!O)return;O=null;hint(true);tab('');map.stop();f.removeEventListener('touchstart',two,true);map.off('move',moved);map.off('move',follow);map.off('click',tapped);mo.disconnect();clearTimeout(setT);f.removeEventListener('scroll',slid,true);undraw();delete car.scrollLeft;[].slice.call(car.querySelectorAll('.sfs__si,.sfs__nr')).forEach(function(e){e.remove()});car.classList.remove('has-s');
    slot.insertBefore(hd,slot.firstChild);slot.insertBefore(chips,hd.nextSibling);slot.insertBefore(car,chips.nextSibling);Object.keys(tabs).forEach(function(q){tabs[q].b.remove();tabs[q].p.remove()});
    g.classList.remove('is-full');mark.parentNode.replaceChild(g,mark);hold.remove();f.remove();D.documentElement.classList.toggle('isg-mapfs',!!D.querySelector('.cmf.is-on'));
    delete ss.list;ss.list=kept;rows();
    map.resize();map.setPadding(NO);map.jumpTo({center:was.c,zoom:was.z});car.scrollLeft=left;
    W.removeEventListener('popstate',shut);W.removeEventListener('resize',size);D.removeEventListener('keydown',key);
    if(Math.abs(W.pageYOffset-sy)>1)W.scrollTo(0,sy);if(foc&&foc.focus&&foc!==D.body)foc.focus({preventScroll:true})}
  function close(){if(!O)return;if(history.state&&history.state.isgMap){history.back();setTimeout(shut,250)}else shut()}
  O={f:f};history.pushState({isgMap:1},'');W.addEventListener('popstate',shut);W.addEventListener('resize',size);D.addEventListener('keydown',key);
  function rows(){try{w().__gmbuild()}catch(e){}}
  rows();weave();map.resize();if(up)show();whole(0);mark1(-1);front(first(0));still=Date.now()+600;home={c:map.getCenter(),z:map.getZoom()};map.on('move',moved);map.on('move',follow);map.on('click',tapped);f.addEventListener('touchstart',two,{capture:true,passive:true});f.focus({preventScroll:true});if(!up)hint();
}
/* the site's prompt on this map then reads "Tap for full screen" (isg-pinch) */
var n=0,iv=setInterval(function(){var b=w().__gmw;if(b){clearInterval(iv);b.querySelector('.isg-gmb__map').__isgtapfs=1}else if(++n>1500)clearInterval(iv)},40);
/* the finger decides; a mouse keeps the page as it was */
function onMap(t){var b=!O&&box();return b&&t&&t.nodeType===1&&b.querySelector('.isg-gmb__map').contains(t)}
W.addEventListener('pointerdown',function(e){ptr=e.pointerType;ptrT=Date.now();fin(ptr!=='mouse')},{capture:true,passive:true});
W.addEventListener('touchstart',function(e){if(e.touches.length===2&&onMap(e.target))open()},{capture:true,passive:true});
W.addEventListener('click',function(e){if(!onMap(e.target)||!ptr||ptr==='mouse'||Date.now()-ptrT>1500||e.target.closest('.mapboxgl-ctrl-attrib,.mapboxgl-ctrl-logo'))return;e.preventDefault();e.stopPropagation();open()},true);
})();

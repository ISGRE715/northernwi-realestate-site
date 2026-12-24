/* FULL SCREEN ON PHONES for the Lake Superior page map (Alex 2026-12-24: "also the map has a full screen mode for mobile?"). Same feel as the county and town
   maps (isgdev-agentfire maps rules 131, 140, 142): on the page a finger only opens the map; full screen has the shared top bar, one finger moves it, and
   For Sale and Filter sit along the bottom, one open at a time. The page's own map, home row and buttons are moved into the frame and back, never copied.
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
.sfs__pn .isg-gmb__chips{padding:2px 12px;gap:8px}.sfs__pn .isg-gmb__chip{font-size:14px;padding:13px 12px;touch-action:manipulation}
/* room after the last home, so every home can come to the front: without it a tap on one of the last homes ended on a different one */
.isg-gmb__car:after{content:"";flex:0 0 max(0px,calc(100% - var(--isg-iw,62%) - 34px))}
@media (max-height:500px){/* a phone on its side: the home row had left the map no height at all, so it goes under the map */.isg-gmb:not(.is-full){height:auto !important}.isg-gmb:not(.is-full) .isg-gmb__map{flex:none;height:calc(100vh - var(--isg-hh,82px));height:calc(100dvh - var(--isg-hh,82px))}.sfs .isg-gmb__it{min-height:0}.sfs__pn{padding:4px 0 6px}.sfs .isg-gmb__tr{padding-top:3px}.sfs .isg-gmb__card .cbw-slider-listing__cover,.sfs .isg-glc__p{aspect-ratio:auto !important;height:36px !important}.sfs__tab{height:44px}}
@media (prefers-reduced-motion:reduce){.sfs,.sfs *{animation:none !important;transition:none !important}}`;
var st=el('style','',D.head);st.textContent=css;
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
  g.classList.add('is-full');f.appendChild(g);D.documentElement.classList.add('isg-mapfs');
  /* the lake's whole Wisconsin shore, Superior to Hurley: the view the page itself opens on */
  var ALL=[[-92.104,46.475],[-90.33,47.166]],NO={top:0,bottom:0,left:0,right:0};
  function whole(ms){map.setPadding(NO);map.fitBounds(ALL,{padding:6,duration:calm?0:ms})}
  function add(k,t,kids){var b=el('button','sfs__tab',slot,t),p=el('div','sfs__pn',slot);kids.forEach(function(e){p.appendChild(e)});b.setAttribute('aria-expanded','false');b.addEventListener('click',function(e){e.stopPropagation();tab(cur===k?'':k)});tabs[k]={b:b,p:p}}
  add('h','For Sale',[hd,car]);add('f','Filter',[chips]);
  function pad(){return {top:0,left:0,right:0,bottom:cur==='h'?Math.min(tabs.h.p.offsetHeight,g.clientHeight*.7):0}}
  function tab(k){if(k===cur)return;cur=k;Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',q===k)});
    if(k==='h')hint(true);map.easeTo({center:map.getCenter(),zoom:map.getZoom(),padding:pad(),duration:calm?0:250})}
  function reset(){tab('');var r=g.querySelector('.isg-gmb__reset');if(r)r.click();map.stop();whole(450)}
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
  function shut(){if(!O)return;O=null;hint(true);tab('');map.stop();f.removeEventListener('touchstart',two,true);map.off('move',moved);map.off('click',tapped);
    slot.insertBefore(hd,slot.firstChild);slot.insertBefore(chips,hd.nextSibling);slot.insertBefore(car,chips.nextSibling);Object.keys(tabs).forEach(function(q){tabs[q].b.remove();tabs[q].p.remove()});
    g.classList.remove('is-full');mark.parentNode.replaceChild(g,mark);hold.remove();f.remove();D.documentElement.classList.toggle('isg-mapfs',!!D.querySelector('.cmf.is-on'));
    map.resize();map.setPadding(NO);map.jumpTo({center:was.c,zoom:was.z});car.scrollLeft=left;
    W.removeEventListener('popstate',shut);W.removeEventListener('resize',size);D.removeEventListener('keydown',key);
    if(Math.abs(W.pageYOffset-sy)>1)W.scrollTo(0,sy);if(foc&&foc.focus&&foc!==D.body)foc.focus({preventScroll:true})}
  function close(){if(!O)return;if(history.state&&history.state.isgMap){history.back();setTimeout(shut,250)}else shut()}
  O={f:f};history.pushState({isgMap:1},'');W.addEventListener('popstate',shut);W.addEventListener('resize',size);D.addEventListener('keydown',key);
  map.resize();whole(0);home={c:map.getCenter(),z:map.getZoom()};map.on('move',moved);map.on('click',tapped);f.addEventListener('touchstart',two,{capture:true,passive:true});f.focus({preventScroll:true});hint();
}
/* the site's prompt on this map then reads "Tap for full screen" (isg-pinch) */
var n=0,iv=setInterval(function(){var b=w().__gmw;if(b){clearInterval(iv);b.querySelector('.isg-gmb__map').__isgtapfs=1}else if(++n>1500)clearInterval(iv)},40);
/* the finger decides; a mouse keeps the page as it was */
function onMap(t){var b=!O&&box();return b&&t&&t.nodeType===1&&b.querySelector('.isg-gmb__map').contains(t)}
W.addEventListener('pointerdown',function(e){ptr=e.pointerType;ptrT=Date.now();fin(ptr!=='mouse')},{capture:true,passive:true});
W.addEventListener('touchstart',function(e){if(e.touches.length===2&&onMap(e.target))open()},{capture:true,passive:true});
W.addEventListener('click',function(e){if(!onMap(e.target)||!ptr||ptr==='mouse'||Date.now()-ptrT>1500||e.target.closest('.mapboxgl-ctrl-attrib,.mapboxgl-ctrl-logo'))return;e.preventDefault();e.stopPropagation();open()},true);
})();

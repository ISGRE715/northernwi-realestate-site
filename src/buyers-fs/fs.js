/* THE BUYERS AND OUR SALES MAPS, FULL SCREEN ON PHONES (2026-12-26). Alex: "Let's make the /buyers/ map follow our full screen rules on mobile. Any map on a scrollable
   page should behave that way." Goes inside the page's own code (build.py), so it reads that code's short names:
     t root, e our-sales, a ISG, o places, V what is picked, Ht the map, Kt its markers, ae the open sale card, mt the sales, f property types,
     yt() draw the page, ot(0,place,1) buyers there, R(place) has buyers, G(place) out of our area, re() zips lit, Q money, Ft() the address bar.
   At rest a finger only opens it. Full screen: the shared top bar (src/map-bar); Counties, Zip Codes and Filter (or Sales and Filter) along the bottom, one open at a time.
   A tap on a number or an area lights it and shows a card with its buyers; View buyers closes the map on the list for that place. The page's own map is moved into the
   frame and back, never a second map. Close and the phone's Back both clear what was tapped; filters stay. */
var BF=(function(){
var W=window,D=document,me={on:false,still:false},box=null,st,card,bar,sw,tabs={},openTab='',base='',was,mark,sy=0,home0=null,hi=null,pinched=false,sel=null,until=0,down=null,NOPAD={top:0,bottom:0,left:0,right:0};
function el(n,k,p,x){var q=D.createElement(n);if(k){q.className=k}if(x!=null){q.textContent=x}if(n==='button'){q.type='button'}if(p){p.appendChild(q)}return q}
function touch(){return W.matchMedia('(hover: none), (pointer: coarse)').matches}
function map(){return D.querySelector('.isgb-mapbox')}
function calm(){return W.matchMedia('(prefers-reduced-motion:reduce)').matches}
/* the one test, the same as the town and county maps': a touch screen under 992px always, a wider one only when the map runs past the first screen. A mouse never */
function rule(){if(me.on){return true}var m=map();if(!m||!touch()){return false}return W.innerWidth<992||m.getBoundingClientRect().bottom+W.pageYOffset>W.innerHeight+1}
function plain(){D.documentElement.classList.toggle('bfs-on',!me.on&&rule())}
me.touch=touch;

/* before its first use: the shared bar, which other pages load themselves */
function bring(){if(W.isgMapBar||bring.on||!touch()){return}bring.on=1;var s=D.createElement('script');s.async=true;s.src='__MAPBAR__';s.onerror=function(){bring.on=0};D.head.appendChild(s)}

/* numbers never lie on each other: the largest first, a lit place's own before all */
me.sort=function(){if(!touch()||!Ht){return}var lit=re().concat(V.place),got=[];
  Kt.map(function(m){var q=m.getElement();return {m:m,q:q,b:q.classList.contains('isgb-bub')}}).filter(function(x){return x.b}).map(function(x){x.p=Ht.project(x.m.getLngLat());x.w=x.q.offsetWidth||30;x.n=lit.indexOf(x.q.__k)>=0?1e9:x.q.__n||0;return x})
    .sort(function(x,y){return y.n-x.n}).forEach(function(x){var hit=got.some(function(g){return Math.abs(g.p.x-x.p.x)<(g.w+x.w)/2-1&&Math.abs(g.p.y-x.p.y)<29});x.q.classList.toggle('is-under',hit);if(!hit){got.push(x)}})};
var sT=0;function sortSoon(){if(!sT){sT=setTimeout(function(){sT=0;me.sort()},90)}}

/* the box, before the map is in it: the shared prompt asks this as soon as it sees a map, which can be before the map has loaded */
me.box=function(m){Object.defineProperty(m,'__isgtapfs',{configurable:true,get:function(){return rule()?1:0}});return m};
/* the map has just been made */
me.made=function(){var m=map();
  if(touch()){Ht.dragRotate.disable();Ht.touchZoomRotate.disableRotation();Ht.touchPitch.disable()}
  Ht.on('zoom',sortSoon);Ht.on('moveend',me.sort);Ht.on('move',moved);Ht.on('click',function(ev){if(me.on){tap(ev)}});
  rest(m);plain();bring();
  /* the site's own "Tap for full screen" prompt stops looking for new maps after 30 seconds, and this one is made late */
  if(W.ISG_PINCH){W.ISG_PINCH()}
  [1000,3000,6000].forEach(function(n){setTimeout(plain,n)});W.addEventListener('resize',plain)};

/* AT REST: a tap, a long press, two fingers or a sideways drag opens it. A swipe up or down is the page's */
function rest(m){
  var x=0,y=0,far=false,live=false,q={passive:true};
  m.addEventListener('touchstart',function(ev){if(me.on||!rule()){live=false;return}if(ev.target.closest('.mapboxgl-ctrl')){live=false;return}
    if(ev.touches.length>1){if(ev.cancelable){ev.preventDefault()}live=false;open();return}live=true;far=false;x=ev.touches[0].clientX;y=ev.touches[0].clientY},{passive:false});
  m.addEventListener('touchmove',function(ev){if(!live||me.on){return}var h=Math.abs(ev.touches[0].clientX-x),v=Math.abs(ev.touches[0].clientY-y);if(h>10||v>10){far=true}
    if(v>24&&v>h/2){live=false}else if(h>40&&x>30&&x<W.innerWidth-30){live=false;open()}},q);
  m.addEventListener('touchcancel',function(){live=false},q);
  m.addEventListener('touchend',function(ev){if(live&&!far&&!me.on){live=false;if(ev.cancelable){ev.preventDefault()}open()}live=false},{passive:false});
  /* a press made by a screen reader or a keyboard */
  m.addEventListener('click',function(ev){if(!me.on&&rule()&&ev.pointerType!=='mouse'&&!ev.target.closest('.mapboxgl-ctrl')){ev.preventDefault();ev.stopPropagation();open()}},true)}
/* a finger that lands in the moment after an opening does not reach into the large map */
['touchstart','touchend','pointerdown','pointerup','click'].forEach(function(n){W.addEventListener(n,function(ev){if(ev.isTrusted&&Date.now()<until){ev.stopImmediatePropagation();if(ev.cancelable){ev.preventDefault()}}},{capture:true,passive:false})});

/* what the list under the map is showing: the visitor's page of it is kept when nothing changed */
function sig(){return JSON.stringify([V.place,V.type,V.price,V.beds,V.baths,V.sold])}
function sold(){return !!(V.sold&&mt.length)}
function open(){
  if(me.on||!Ht||!Dt){return}
  if(!W.isgMapBar){bring();clearTimeout(open.w);if((open.n=(open.n||0)+1)<60){open.w=setTimeout(open,120)}return}
  open.n=0;var m=map();me.on=true;until=Date.now()+450;base=V.place;sy=W.pageYOffset;sel=null;openTab='';tabs={};
  if(ae){ae.remove()}[].forEach.call(m.querySelectorAll('.isg-pinch'),function(q){q.remove()});
  was={mz:Ht.getMinZoom(),page:V.page,sig:sig(),fit:a.popFit};
  /* the site nudges every card on a phone back into view, which would undo me.card's own centering */
  a.popFit=function(m){if(m!==Ht&&was.fit){return was.fit.apply(this,arguments)}};
  var name=V.place&&o[V.place]?(o[V.place].kind==='zip'||o[V.place].kind==='water'?o[V.place].name:o[V.place].name+', WI'):'Northern Wisconsin';
  box=el('div','cmf',D.body);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',(e?'Our sales':'Buyers')+' map');
  sw=W.isgMapBar(box,{title:name,reset:reset,close:close});
  st=el('div','cmf__st',box);card=el('div','cmf__card',st);card.setAttribute('aria-live','polite');bar=el('div','cmf__bar',box);
  D.documentElement.classList.remove('bfs-on');D.documentElement.classList.add('isg-mapfs');box.classList.add('is-on');
  mark=D.createComment('map');m.parentNode.insertBefore(mark,m);st.insertBefore(m,card);
  if(sold()){add('s','Sales',fillSales)}else{add('c','Counties',function(p){fillPlaces(p,'county')});add('z','Zip Codes',function(p){fillPlaces(p,'zip')})}
  add('f','Filter',fillFilter);
  st.addEventListener('pointerdown',function(ev){down=[ev.clientX,ev.clientY]},true);
  st.addEventListener('touchstart',function(ev){if(ev.target.closest('.cmf__card')){return}if(ev.touches.length>1){pinched=true;hint(true)}if(openTab){tab('')}},{passive:true,capture:true});
  box.addEventListener('touchmove',function(ev){var p=ev.target.closest('.cmf__pn');if(st.contains(ev.target)){return}if((!p||p.scrollHeight<=p.clientHeight)&&ev.cancelable){ev.preventDefault()}},{passive:false});
  history.pushState({isgMap:1},'');W.addEventListener('popstate',bye);W.addEventListener('resize',onSize);D.addEventListener('keydown',onKey);
  Ht.setMinZoom(0);Ht.resize();Qt='';yt();
  /* the map is drawn again a moment after yt() by the page itself; the opening view is what it then shows */
  settle();box.tabIndex=-1;box.focus({preventScroll:true});hint()}
function settle(){setTimeout(function(){if(!me.on){return}Ht.resize();home0={q:Ht.getCenter(),z:Ht.getZoom()};Ht.setMinZoom(Math.max(0,home0.z-1));moved()},120)}
/* where the page fits the map: its own numbers at rest, clear of the card and the bubbles in full screen */
me.fit=function(b,op){if(!me.on){return Ht.fitBounds(b,op)}
  if(me.still){me.still=false;return}
  Ht.fitBounds(b,{padding:{top:34,left:24,right:24,bottom:sel?Math.min(card.offsetHeight+34,st.clientHeight*.55):34},maxZoom:op.maxZoom,duration:sel&&!calm()?600:0})};
function moved(){if(!me.on||!home0){return}var p=Ht.project(home0.q);sw.moved(Math.abs(Ht.getZoom()-home0.z)>.03||Math.hypot(p.x-st.clientWidth/2,p.y-st.clientHeight/2)>12)}
function reset(){tab('');clear();if(home0){Ht.easeTo({center:home0.q,zoom:home0.z,padding:NOPAD,duration:calm()?0:450})}}

/* A PLACE: lit on the map, its buyers on a card */
me.pick=function(k,ev){place(k,ev)};
function place(k,ev){
  tab('');if(ae){ae.remove()}sel=k;V.place=k;V.page=1;me.still=!!ev;var n=ot(0,k,1).length,town=o[k].kind==='zip'&&o[k].town&&o[o[k].town];
  card.textContent='';el('div','cmf__cs',card,o[k].kind==='zip'?'Zip Code':'County');el('div','cmf__ch',card,o[k].name+(town?' '+town.name:''));
  var r=el('div','cmf__cr',card);el('span','',r,'Active buyers');el('b','',r,n.toLocaleString('en-US'));
  if(n){el('button','cmf__go',card,n===1?'View buyer':'View buyers').addEventListener('click',function(){leaveTo(k)})}
  card.classList.add('is-on');
  /* picked from a list: the map goes there. Tapped: it holds still, and moves only to bring the spot out from behind the card */
  Qt=ev?Qt:'';yt();
  if(ev){me.still=false;var top=st.clientHeight-card.offsetHeight-26;if(ev.y>top&&ev.x<card.offsetWidth+26){Ht.panBy([0,ev.y-top],{duration:calm()?0:300})}}}
function clear(){card.classList.remove('is-on');if(ae){ae.remove()}
  if(sel!==null){sel=null;V.place=base;V.page=1;me.still=true;yt();me.still=false}}
function leaveTo(k){base=k;sel=null;close(function(){var h=t.querySelector('.lofty-listing-top')||t.querySelector('.lofty-result-listing'),s=D.querySelector('.sp-header'),c=s&&/fixed|sticky/.test(getComputedStyle(s).position)?s.getBoundingClientRect().height:0;
  W.scrollTo(0,Math.max(0,h.getBoundingClientRect().top+W.pageYOffset-c-12))})}
/* the map's own tap: on an area with buyers, or on nothing */
function tap(ev){
  if(down&&ev.originalEvent&&Math.hypot(ev.originalEvent.clientX-down[0],ev.originalEvent.clientY-down[1])>10){return}
  if(sold()){light(null);return}
  var h=Ht.queryRenderedFeatures(ev.point,{layers:['isgb-zf']})[0],k=h&&h.properties.k;
  if(k&&o[k]&&R(k)&&k!==sel){place(k,ev.point)}else if(sel!==null){clear()}}

/* A SALE: its card in the middle of the map, its point straight below */
me.card=function(){var b=ae.getElement(),ph=b.querySelector('.isg-mc__photo'),room=st.clientHeight-46;card.classList.remove('is-on');
  ae.options.anchor='bottom';if(ph){ph.style.removeProperty('height');if(b.offsetHeight>room){ph.style.setProperty('height',Math.max(36,ph.offsetHeight-b.offsetHeight+room)+'px','important')}}
  ae.setOffset(ae.options.offset);var h=b.offsetHeight,q=Ht.project(ae.getLngLat()),x=st.clientWidth/2,y=Math.max(8,(st.clientHeight-h-30)/2)+h+16;
  light(ae.__l);Ht.panBy([q.x-x,q.y-y],{duration:calm()?0:600})};
function light(k){[].forEach.call(bar.querySelectorAll('.cmf__r'),function(r){r.classList.toggle('is-on',!!k&&r.__k===k)})}
function pinOf(l){return Kt.filter(function(m){return m.getElement().__l===l})[0]}

/* THE MENUS */
function add(k,name,fill){var b=el('button','cmf__tab',bar,name),p=el('div','cmf__pn',bar);b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){tab(openTab===k?'':k)});tabs[k]={b:b,p:p,fill:fill}}
function tab(k){if(k===openTab){return}if(k){hint(true);tabs[k].fill(tabs[k].p);tabs[k].p.scrollTop=0;if(k!=='f'){card.classList.remove('is-on')}if(ae){ae.remove()}}
  var q=D.activeElement;if(!k&&q&&q.tagName==='INPUT'){q.blur()}openTab=k;
  Object.keys(tabs).forEach(function(n){tabs[n].b.setAttribute('aria-expanded',n===k?'true':'false');tabs[n].p.classList.toggle('is-on',n===k)});
  if(!k&&sel!==null){card.classList.add('is-on')}
  var r=k&&tabs[k].p.querySelector('.cmf__r.is-on');if(r&&k!=='f'){tabs[k].p.scrollTop=r.offsetTop-60}}
function line(p,k,g){var r=el('button','cmf__r',p);r.__k=k;r.addEventListener('click',g);return r}
function fillPlaces(p,kind){p.textContent='';var n={};
  Object.keys(o).filter(function(k){return o[k].kind===kind&&!G(k)&&$t&&(kind==='county'?$t.c:$t.z)[k]&&(kind==='county'?$t.c:$t.z)[k].length&&(n[k]=ot(0,k,1).length)}).sort(function(x,y){return o[x].name<o[y].name?-1:1}).forEach(function(k){
    var r=line(p,k,function(){place(k)}),w=kind==='zip'&&o[k].town&&o[o[k].town],q;el('span','',r,o[k].name);if(w){el('em','',r,w.name)}q=el('i','',r,n[k]);q.setAttribute('aria-label',n[k]+' buyers');if(V.place===k){r.classList.add('is-on')}});
  if(!p.firstChild){el('div','cmf__no',p,'Nothing matches the filters.')}}
function fillSales(p){p.textContent='';var fix=W.ISG_addrCase||function(x){return x};
  _t().filter(pinOf).forEach(function(l){var r=line(p,l,function(){tab('');/* the site closes every card just after a finger lifts */setTimeout(function(){var m=pinOf(l);if(me.on&&m){Ht.jumpTo({zoom:Math.max(Ht.getZoom(),Math.min(12,Ht.getMaxZoom()))});m.getElement().__open()}},40)}),s=el('span','',r),v=+(l.soldPrice||l.price||0),ac=Number(l.lotSize)/43560,x;
    el('b','',s,v?'$'+Math.round(v).toLocaleString('en-US'):'Price not listed');x=el('small','isg-facts',s);
    [fix(String(l.streetAddress||'')),l.bedrooms>0?l.bedrooms+' bd':'',l.bathrooms>0?l.bathrooms+' ba':'',ac>0?(ac>=10?Math.round(ac):Math.round(ac*100)/100)+' ac':''].forEach(function(q){el('span','',x,q)});
    el('em','isg-st is-sold',r,'Sold')});
  if(!p.firstChild){el('div','cmf__no',p,'Nothing matches the filters.')}}
function fillFilter(p){p.textContent='';
  function chips(name,key,list,say){el('div','bfs-h',p,name);var c=el('div','bfs-c',p);list.forEach(function(v){var b=el('button','',c,say(v)),on=key==='type'?(v?V.type.indexOf(v)>=0:!V.type.length):V[key]===v;b.classList.toggle('is-on',on);b.setAttribute('aria-pressed',on?'true':'false');
    b.addEventListener('click',function(){if(key==='type'){V.type=!v?[]:on?V.type.filter(function(q){return q!==v}):V.type.concat(v)}else{V[key]=v;if(key==='price'){t.querySelector('.isgb-price').value=''}}
      V.page=1;me.still=true;yt();me.still=false;var y=p.scrollTop;fillFilter(p);p.scrollTop=y;count()})})}
  chips('Property Type','type',[''].concat(f),function(v){return v||'Any'});if(sold()){return}
  chips('Price','price',[0,1e5,15e4,2e5,3e5,4e5,6e5,1e6],function(v){return v?Q(v):'Any'});
  chips('Beds','beds',[0,1,2,3,4,5],function(v){return v||'Any'});chips('Baths','baths',[0,1,2,3,4,5],function(v){return v||'Any'})}
/* a filter changes the number on an open card too */
function count(){var b=card.querySelector('.cmf__cr b');if(sel!==null&&b&&!sold()){b.textContent=ot(0,sel,1).length.toLocaleString('en-US')}}

function hint(off){if(off){if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}return}
  if(pinched){return}hi=el('span','isg-pinch isg-pinch--lt',st);hi.setAttribute('aria-hidden','true');
  hi.innerHTML='<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
  var mine=hi;setTimeout(function(){mine.classList.add('is-on')},350);setTimeout(function(){if(hi===mine){hint(true)}},4350)}
function onKey(ev){if(ev.key==='Escape'){close()}}
function onSize(){setTimeout(function(){if(me.on){Ht.resize();moved()}},60)}
var after=null;
function close(f){if(!me.on){return}after=typeof f==='function'?f:null;if(history.state&&history.state.isgMap){history.back();setTimeout(bye,250)}else{bye()}}
function bye(){if(!me.on){return}tab('');hint(true);sel=null;if(ae){ae.remove()}Ht.stop();
  var m=map(),to=after;after=null;mark.parentNode.replaceChild(m,mark);me.on=false;home0=null;
  W.removeEventListener('popstate',bye);W.removeEventListener('resize',onSize);D.removeEventListener('keydown',onKey);box.remove();box=null;D.documentElement.classList.remove('isg-mapfs');a.popFit=was.fit;
  Ht.setMinZoom(was.mz);Ht.resize();V.place=base;V.page=sig()===was.sig?was.page:1;Qt='';yt();plain();
  W.scrollTo(0,sy);if(to){to();setTimeout(to,450)}}
var css=el('style');css.id='isg-bfs-css';css.textContent='__CSS__';D.head.appendChild(css);
return me})();

/* THE TOP BAR OF EVERY FULL SCREEN MAP (2026-12-23). Alex: "this goes for all full screen maps, the top part feels a bit crude. all the
   buttons and the title and whatnot". One file for the county, town and /wi/ maps; its look is changed here and nowhere else.
   isgMapBar(box, {title, close, reset, modes:[[key,label],...], cur, go}) puts the bar at the top of box and gives back
     el        the bar
     moved(b)  shows Reset only once the map has left its opening view
     mark(k)   moves the line to that map's name */
(function(){
var W=window,D=document;if(W.isgMapBar){return}
var st=D.createElement('style');st.id='isg-mapbar-css';st.textContent='__CSS__';D.head.appendChild(st);
function el(t,c,p,x){var e=D.createElement(t);e.className=c;if(x!=null){e.textContent=x}p.appendChild(e);if(t==='button'){e.type='button'}return e}
var DRAW={close:'M4 4 18 18M18 4 4 18',reset:'M4.2 8.2A7.4 7.4 0 1 1 3.6 12M4 3.6v4.8h4.8'};
function icon(k,label,p,f){var b=el('button','isg-mbar__i is-'+k,p);b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 22 22" aria-hidden="true"><path d="'+DRAW[k]+'"/></svg>';
  b.addEventListener('click',function(e){e.stopPropagation();f()});return b}
W.isgMapBar=function(box,o){
  var bar=el('div','isg-mbar',box),me={el:bar},btn={},s=null,on=o.cur;box.insertBefore(bar,box.firstChild);
  var t=el('div','isg-mbar__t',bar,o.title);
  /* the name stays on one line and is as big as that line allows, up to 30px (Alex 2026-12-24) */
  function size(){t.style.fontSize='20px';var g=D.createRange();g.selectNodeContents(t);var w=g.getBoundingClientRect().width,cap=W.innerHeight<=480?24:30;
    if(w&&t.clientWidth){t.style.fontSize=Math.max(14,Math.min(cap,Math.floor(20*(t.clientWidth-6)/w)))+'px'}}
  function slide(still){if(!s||!bar.isConnected){return}var b=btn[on],w=b.offsetWidth-parseFloat(getComputedStyle(b).letterSpacing||0);if(!b.offsetWidth){return}
    s.classList.toggle('is-still',!!still);s.style.setProperty('--x',b.offsetLeft+'px');s.style.setProperty('--w',w+'px')}
  me.mark=function(k,still){on=k;Object.keys(btn).forEach(function(q){btn[q].classList.toggle('is-on',q===k);btn[q].setAttribute('aria-pressed',q===k?'true':'false')});slide(still)};
  if(o.modes&&o.modes.length>1){s=D.createElement('div');s.className='isg-mbar__s';s.setAttribute('role','group');s.setAttribute('aria-label','Map');bar.classList.add('is-two');
    o.modes.forEach(function(m){btn[m[0]]=el('button','isg-mbar__m',s,m[1]);btn[m[0]].addEventListener('click',function(e){e.stopPropagation();o.go(m[0])})})}
  var r=icon('reset','Show the whole map',bar,o.reset);icon('close','Close the map',bar,o.close);r.classList.add('is-off');
  if(s){bar.appendChild(s);order();me.mark(on,true)}size();
  function lay(){if(s){order()}size();slide(true)}
  if(W.ResizeObserver){new ResizeObserver(lay).observe(bar)}if(D.fonts&&D.fonts.ready){D.fonts.ready.then(lay)}
  /* on one line the names come before the icons, for the eye and for the keyboard */
  function order(){var wide=W.innerWidth>=600,at=wide?r:null;if(s.nextSibling!==at){bar.insertBefore(s,at)}}
  me.moved=function(b){r.classList.toggle('is-off',!b)};
  return me};

/* FULL SCREEN ON A COMPUTER (2026-12-25, Alex on the lake maps: "lets let all clickable maps go fullscreen like this"). The map grows in place over the top of the page,
   the header left clear, the way the lake maps do: it fades to plain #EEEEEE, the plain sheet alone grows, the large map fades in, and the same backwards.
     can()               a computer with a mouse, 992px or wider
     button(host,label,f) the corner button on the small map
     open(o)             o.host the small map, o.top what the large one's top lines up with, o.row the page's column, o.start() builds the full screen box
     seat(box)           called by the map's own file as it builds its box: gives it its place
     leave(box,done)     fades it away and shrinks back; done() takes the box down and puts the page's map back */
var EASE='cubic-bezier(.45,.05,.1,1)',FADE=160,GROW=560,NEAR=400,K=W.isgMapDesk={on:false},dim=null,sheet=null,now=null,tm=[];
function calm(){return W.matchMedia('(prefers-reduced-motion:reduce)').matches||!D.body.animate}
function later(f,ms){tm.push(setTimeout(f,calm()?0:ms))}
function run(e,f,o){if(calm()){return}return e.animate(f,Object.assign({fill:'both',easing:'ease'},o))}
K.can=function(){return W.innerWidth>=992&&!W.matchMedia('(hover: none)').matches};
K.button=function(host,label,f){var b=el('button','isg-mgo',host);b.title=label;b.setAttribute('aria-label',label);
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5"/><path d="M15 4h5v5"/><path d="M9 20H4v-5"/><path d="M15 20h5v-5"/></svg>';
  ['mousedown','pointerdown','dblclick'].forEach(function(n){b.addEventListener(n,function(e){e.stopPropagation()})});
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();f()});tone(host,b);return b};
/* over dark water the button is only its white corners, no box; anywhere else it keeps its white box (Alex 2026-12-27, Iron County with Lake Superior under it: "should just be
   white instead of getting that box"). The drawing itself is asked what lies under the button's middle and four corners, again whenever the map zooms or the window changes */
function tone(host,b){var t=0,k=0,m;
  function dark(x,y){var l=D.elementsFromPoint(x,y),i,e,c;for(i=0;i<l.length;i++){e=l[i];if(!host.contains(e)||b.contains(e)||!e.ownerSVGElement||/^text|tspan|^g$/i.test(e.tagName)){continue}
    c=getComputedStyle(e);if(c.fill==='none'||+c.fillOpacity<.5||+c.opacity<.5){continue}c=c.fill.match(/[\d.]+/g);if(!c||(c.length>3&&+c[3]<.5)){continue}return .21*c[0]+.72*c[1]+.07*c[2]<110}return false}
  function look(){t=0;var r=b.getBoundingClientRect();if(!r.width||host.classList.contains('is-lmap')||r.top<0||r.bottom>W.innerHeight){return}
    var w=b.offsetWidth,h=b.offsetHeight,x=r.left+r.width/2+(b.classList.contains('is-w')?k:0),y=r.top+r.height/2,p=w/2-2,q=h/2-2,n,ok=false;
    /* where the water stops short of the map's side (Douglas County), the button moves in, up to 40px, to stand on it whole */
    for(n=0;n<=40&&!ok;n+=n?4:10){ok=[[0,0],[-p,-q],[p,-q],[-p,q],[p,q]].every(function(o){return dark(x-n+o[0],y+o[1])});if(ok){k=n;b.style.setProperty('--in',n+'px')}}
    b.classList.toggle('is-w',ok)}
  function soon(){if(!t){t=setTimeout(look,120)}}
  look();if(W.IntersectionObserver){new IntersectionObserver(soon,{threshold:1}).observe(b)}W.addEventListener('resize',soon);
  if(W.MutationObserver){m=new MutationObserver(soon);m.observe(host,{childList:true,attributes:true,attributeFilter:['class']});[].forEach.call(host.querySelectorAll('svg'),function(s){if(!b.contains(s)){m.observe(s,{attributes:true,attributeFilter:['viewBox']})}})}}
/* its place on the screen: the page's column wide, its map level with where the small one's top stands with the page scrolled up, down to the bottom of the screen */
/* where the small map's top stands. Town and county maps are the page's own map, moved into the large box while it is open, so then it is read from
   the place they left: read from the map itself, every resize event moved the large map 48px down (Iron River, 2026-12-25) */
function stand(){var h=now.host;if(!now.spot){now.spot=h.parentNode;now.off=h.getBoundingClientRect().top-now.spot.getBoundingClientRect().top}
  return h.parentNode===now.spot?h.getBoundingClientRect().top:now.spot.getBoundingClientRect().top+now.off}
function place(){var r=now.row.getBoundingClientRect(),cs=getComputedStyle(now.row),l=r.left+parseFloat(cs.paddingLeft),w=r.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),
  /* a map with names above it: the bar takes their line. One without: the bar starts where the small map does */
  t=stand()+W.pageYOffset-(now.names?38:-10),bar=38,i,b;
  /* a map further down its page (Brickyard Creek, below a photo): right under the header, or it would open below the window */
  if(t>W.innerHeight*.4){i=D.querySelector('.sp-header img');b=i?i.getBoundingClientRect().bottom:0;t=Math.min(t,(b>0&&b<260?b:158)+10)}return {l:l,t:t,w:w,h:Math.max(360,W.innerHeight-t-20),bar:bar}}
function box4(e){var r=e.getBoundingClientRect();return {left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'}}
function big(){var p=now.at;return {left:p.l+'px',top:p.t+p.bar+'px',width:p.w+'px',height:p.h-p.bar+'px'}}
function put(e,m){Object.keys(m).forEach(function(k){e.style[k]=m[k]})}
K.open=function(o){
  if(K.on||!K.can()){return}K.on=true;now=o;now.at=place();
  dim=el('div','isg-mdim',D.body);sheet=el('div','isg-msheet',D.body);put(sheet,box4(o.host));
  dim.addEventListener('click',function(){if(now&&now.close){now.close()}});dim.addEventListener('wheel',function(e){e.preventDefault()},{passive:false});
  run(dim,[{opacity:0},{opacity:1}],{duration:FADE});run(sheet,[{opacity:0},{opacity:1}],{duration:FADE});
  later(function(){var a=box4(o.host),b=big();put(sheet,b);run(sheet,[a,b],{duration:GROW,easing:EASE});K.fresh=true;o.start()},FADE)};
K.seat=function(box,close){
  if(!K.on){return false}now.close=close;box.classList.add('is-desk');var p=now.at;put(box,{left:p.l+'px',top:p.t+'px',width:p.w+'px',height:p.h+'px'});box.style.setProperty('--bar',p.bar+'px');
  box.addEventListener('wheel',function(e){if(!e.target.closest('.cmf__bar')){e.preventDefault()}},{passive:false});
  if(K.fresh){K.fresh=false;if(!calm()){box.style.pointerEvents='none';run(box,[{opacity:0},{opacity:1}],{duration:420,delay:NEAR});later(function(){box.style.pointerEvents=''},NEAR+200)}}
  return true};
/* the window changed size: false when the large map has to go */
K.fit=function(box){if(!now||!K.can()){return false}now.at=place();var p=now.at;put(box,{left:p.l+'px',top:p.t+'px',width:p.w+'px',height:p.h+'px'});put(sheet,big());return true};
K.leave=function(box,done){
  if(!K.on||K.off){return}K.off=true;tm.forEach(clearTimeout);tm=[];sheet.getAnimations().forEach(function(a){a.cancel()});put(sheet,big());
  var op=getComputedStyle(box).opacity;box.getAnimations().forEach(function(a){a.cancel()});box.style.pointerEvents='none';run(box,[{opacity:op},{opacity:0}],{duration:FADE});
  later(function(){box.style.visibility='hidden';done();var a=big(),b=box4(now.host);put(sheet,b);run(sheet,[a,b],{duration:GROW,easing:EASE});
    run(sheet,[{opacity:1},{opacity:0}],{duration:420,delay:NEAR});run(dim,[{opacity:1},{opacity:0}],{duration:340,delay:540-FADE});
    later(function(){sheet.remove();dim.remove();sheet=dim=now=null;K.on=K.off=false},FADE+GROW+260)},FADE)};
/* on to another map of the page that is large itself: the plain sheet stays while that one opens under it, then clears */
K.swap=function(box,done){if(!K.on||K.off){return}K.off=true;tm.forEach(clearTimeout);tm=[];put(sheet,big());box.style.pointerEvents='none';run(box,[{opacity:1},{opacity:0}],{duration:FADE});
  later(function(){/* done may hand back a test for the next map being drawn; the sheet leaves as soon as it is, 900 at most */var ready=done(),at=Date.now();(function look(){if(Date.now()-at<900&&!(ready&&ready()))return later(look,30);run(sheet,[{opacity:1},{opacity:0}],{duration:420});run(dim,[{opacity:1},{opacity:0}],{duration:420});later(function(){sheet.remove();dim.remove();sheet=dim=now=null;K.on=K.off=false},430)})()},FADE)};
/* taken down with no motion */
K.drop=function(){tm.forEach(clearTimeout);tm=[];if(sheet){sheet.remove();dim.remove()}sheet=dim=now=null;K.on=K.off=K.fresh=false};
W.dispatchEvent(new Event('isg-mapdesk'));
})();

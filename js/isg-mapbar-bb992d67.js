/* THE TOP BAR OF EVERY FULL SCREEN MAP (2026-12-23). Alex: "this goes for all full screen maps, the top part feels a bit crude. all the
   buttons and the title and whatnot". One file for the county, town and /wi/ maps; its look is changed here and nowhere else.
   isgMapBar(box, {title, close, reset, modes:[[key,label],...], cur, go}) puts the bar at the top of box and gives back
     el        the bar
     moved(b)  shows Reset only once the map has left its opening view
     mark(k)   moves the line to that map's name */
(function(){
var W=window,D=document;if(W.isgMapBar){return}
var st=D.createElement('style');st.id='isg-mapbar-css';st.textContent=".isg-mbar,.isg-mbar *{box-sizing:border-box;}.isg-mbar{flex:none;position:relative;z-index:5;display:flex;flex-wrap:wrap;align-items:center;background:#fff;color:#000;border-bottom:1px solid #d6d6d6;padding:env(safe-area-inset-top,0px) calc(6px + env(safe-area-inset-right,0px)) 0 calc(16px + env(safe-area-inset-left,0px));touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;-webkit-text-size-adjust:100%;text-size-adjust:100%;}.isg-mbar .isg-mbar__t{flex:1 1 0;min-width:0;margin:0;font:800 20px/56px Manrope,sans-serif;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}.isg-mbar button.isg-mbar__i{flex:none;display:flex;align-items:center;justify-content:center;width:44px;height:56px;margin:0;padding:0;border:0;border-radius:0;background:none;color:#000;cursor:pointer;touch-action:manipulation;box-shadow:none;transition:opacity .18s ease,visibility 0s;}.isg-mbar .isg-mbar__i svg{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;}.isg-mbar .isg-mbar__i.is-off{opacity:0;visibility:hidden;transition:opacity .18s ease,visibility 0s linear .18s;}.isg-mbar .isg-mbar__s{flex:1 0 100%;pointer-events:none;position:relative;display:flex;justify-content:flex-end;gap:22px;margin-top:-6px;padding-right:15px;}.isg-mbar button.isg-mbar__m{pointer-events:auto;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;color:#686672;font:600 13px/40px Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;touch-action:manipulation;transition:color .2s ease;}.isg-mbar button.isg-mbar__m.is-on{color:#000;}.isg-mbar .isg-mbar__s:after{content:\"\";position:absolute;left:0;bottom:-1px;width:var(--w,0);height:3px;background:#000;transform:translateX(var(--x,0));transition:transform .26s ease,width .26s ease;}.isg-mbar .isg-mbar__s.is-still:after{transition:none;}@media (max-width:599px){.isg-mbar.is-two{display:grid;grid-template-columns:minmax(0,1fr) auto 44px;}.isg-mbar.is-two .isg-mbar__t{grid-column:1;grid-row:1/3;line-height:72px;margin-right:12px;letter-spacing:-.02em;}.isg-mbar.is-two button.isg-mbar__i{height:38px;}.isg-mbar.is-two .is-reset{grid-column:2;grid-row:1;justify-self:end;}.isg-mbar.is-two .is-close{grid-column:3;grid-row:1;}.isg-mbar.is-two .isg-mbar__s{grid-column:2/4;grid-row:2;gap:20px;margin:0;}.isg-mbar.is-two button.isg-mbar__m{line-height:34px;}}@media (max-width:359px){.isg-mbar.is-two .isg-mbar__s{gap:14px;}.isg-mbar.is-two button.isg-mbar__m{font-size:12px;letter-spacing:.08em;}}@media (min-width:600px){.isg-mbar .isg-mbar__s{flex:0 0 auto;margin:0 0 0 24px;}.isg-mbar button.isg-mbar__m{line-height:56px;}}@media (max-height:480px){.isg-mbar .isg-mbar__t{line-height:46px;}.isg-mbar button.isg-mbar__i{height:46px;}}@media (min-width:600px) and (max-height:480px){.isg-mbar button.isg-mbar__m{line-height:46px;}}.isg-mbar button:focus-visible{outline:2px solid #3d6a9e;outline-offset:-4px;}@media (prefers-reduced-motion:reduce){.isg-mbar *,.isg-mbar .isg-mbar__s:after{transition:none !important;}}.isg-mdim{position:fixed;inset:0;z-index:92;background:rgba(255,255,255,.94);}.isg-msheet{position:fixed;z-index:93;background:#eee;pointer-events:none;}.cmf.is-on.is-desk{z-index:94;display:grid;grid-template-columns:minmax(250px,27%) minmax(0,1fr);grid-template-rows:var(--bar) minmax(0,1fr);animation:none;touch-action:auto;box-shadow:0 0 0 7px #fff;}.cmf.is-desk.is-out{z-index:95;}.cmf.is-desk .isg-mbar{grid-column:1/3;grid-row:1;height:var(--bar);flex-wrap:nowrap;padding:0;border:0;}.cmf.is-desk .isg-mbar .isg-mbar__t{order:2;font-size:18px !important;line-height:30px;margin-top:-8px;}.cmf.is-desk .isg-mbar button.isg-mbar__i{height:30px;width:30px;margin-top:-8px;}.cmf.is-desk .isg-mbar .is-close{order:1;justify-content:flex-start;}.cmf.is-desk .isg-mbar .is-close svg{width:17px;height:17px;stroke-width:2.6;}.cmf.is-desk .isg-mbar .is-reset{order:3;}.cmf.is-desk .isg-mbar .isg-mbar__s{order:4;align-self:flex-start;margin:8px 0 0 24px;padding:0;}.cmf.is-desk .isg-mbar .isg-mbar__s:after{height:2px;bottom:0;}.cmf.is-desk .isg-mbar button.isg-mbar__m{font:500 13px/15.6px Roboto,sans-serif;letter-spacing:.1em;height:21px;padding:0 0 5px;}.cmf.is-desk .cmf__st{grid-column:2;grid-row:2;background:#fff;touch-action:auto;cursor:grab;}.cmf.is-desk .cmf__st.is-drag,.cmf.is-desk .cmf__st.is-drag *{cursor:grabbing !important;}.cmf.is-desk .cmf__bar{grid-column:1;grid-row:2;display:flex;flex-direction:column;min-height:0;background:#eee;border:0;padding:6px 0 0;overflow:hidden;}.cmf.is-desk .cmf__tab{flex:none;justify-content:space-between;height:48px;padding:0 20px;background:none;color:#000;font:700 15px/1 Manrope,sans-serif;letter-spacing:0;text-transform:none;}.cmf.is-desk .cmf__tab+.cmf__tab,.cmf.is-desk .cmf__pn+.cmf__tab{border-left:0 !important;border-top:1px solid #d0d0d4;}.cmf.is-desk .cmf__tab[aria-expanded=\"true\"]{background:none;color:#000;}.cmf.is-desk .cmf__tab:after{transform:translateY(-2px) rotate(45deg);}.cmf.is-desk .cmf__tab[aria-expanded=\"true\"]:after{transform:translateY(2px) rotate(-135deg);}.cmf.is-desk .cmf__bar.is-5 .cmf__tab{font-size:15px;padding:0 20px;}.cmf.is-desk .cmf__bar.is-5 .cmf__tab:after{display:block;}.cmf.is-desk .cmf__pn{position:static;display:none;margin:0;max-height:none !important;flex:1 1 0;min-height:0;background:none;clip-path:none;transition:none;}.cmf.is-desk .cmf__pn.is-on{display:block;}.cmf.is-desk button.cmf__r{min-height:36px;padding:6px 20px;background:none;font-size:15px;border-bottom:1px solid #dedee1;}.cmf.is-desk button.cmf__r:hover{background:#fff;}.cmf.is-desk button.cmf__r.is-on{background:#14304A;color:#fff;}.cmf.is-desk .cmf__pn .isg-maplegend{background:none !important;padding:6px 20px 14px !important;}.cmf.is-desk .cmf__pn{scrollbar-width:thin;scrollbar-color:#b9b9c0 transparent;}.cmf__zm{position:absolute;right:8px;top:8px;z-index:4;display:flex;flex-direction:column;background:#fff;}.cmf .cmf__zm button{width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;background:#fff;color:#0C0F24;}.cmf__zm svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;}.cmf .cmf__zm button:disabled{color:#b9b9c0;cursor:default;}@media (min-width:992px) and (hover:hover){:not(.isg-cmap__stage):has(>.isg-mgo) .isg-maplist-map .mapboxgl-ctrl-top-right{top:40px;}}body button.isg-mgo{position:absolute;right:6px;top:6px;left:auto;bottom:auto;z-index:8;width:36px;height:36px;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:#fff;color:#0C0F24;display:none;align-items:center;justify-content:center;box-shadow:none;cursor:pointer;transition:transform .25s cubic-bezier(.3,.7,.2,1);}body button.isg-mgo:hover,body button.isg-mgo:focus-visible{background:#fff;color:#0C0F24;transform:scale(1.15);}body button.isg-mgo:focus:not(:focus-visible){outline:0 !important;}.isg-mgo svg{overflow:visible;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:miter;}@media (min-width:992px) and (hover:hover){body button.isg-mgo{display:flex;}:hover>.isg-mgo path{animation:isg-mgout .9s ease-in-out 3;}}.isg-mgo path:nth-child(1){--x:-4px;--y:-4px}.isg-mgo path:nth-child(2){--x:4px;--y:-4px}.isg-mgo path:nth-child(3){--x:-4px;--y:4px}.isg-mgo path:nth-child(4){--x:4px;--y:4px}@keyframes isg-mgout{45%{transform:translate(var(--x),var(--y))}}@media (prefers-reduced-motion:reduce){.isg-mgo path{animation:none !important;}}";D.head.appendChild(st);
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
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();f()});return b};
/* its place on the screen: the page's column wide, its map level with where the small one's top stands with the page scrolled up, down to the bottom of the screen */
function place(){var r=now.row.getBoundingClientRect(),cs=getComputedStyle(now.row),l=r.left+parseFloat(cs.paddingLeft),w=r.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),
  /* a map with names above it: the bar takes their line. One without: the bar starts where the small map does */
  t=now.host.getBoundingClientRect().top+W.pageYOffset-(now.names?38:-10),bar=38;return {l:l,t:t,w:w,h:Math.max(360,W.innerHeight-t-20),bar:bar}}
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
/* taken down with no motion */
K.drop=function(){tm.forEach(clearTimeout);tm=[];if(sheet){sheet.remove();dim.remove()}sheet=dim=now=null;K.on=K.off=K.fresh=false};
W.dispatchEvent(new Event('isg-mapdesk'));
})();

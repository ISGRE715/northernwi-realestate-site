/* COUNTY MAPS ON PHONES (2026-12-23, Alex). One layout or the other, never a mix ("If the desktop layout fits perfectly we stick
   with that. Imperfectly we do the alternative"): fs() is the one test, and the plain map, the prompt and the tap all read it.
   Yes under 992px, and on a two-column touch screen where the desktop map would run off the bottom. Then:
   1. The page shows the whole county, uncut and no taller than the screen, with town names only. The Zip Codes, Lakes and
      Rivers lists sit under it on their own; a row goes straight to its page.
   2. A finger tap on the map opens it full screen (a mouse click still follows the map's links, as on /wi/).
   3. Full screen: one finger moves, two zoom, Reset and Close at the top. Zip Codes, Lakes and Rivers sit along the bottom,
      one open at a time; a pick moves the map there and shows a card with a View button. The phone's Back closes it.
   The full screen map is a copy of the page's map, so the bundle's own hover, tap and zoom code never runs on it. */
(function(){
if(window.__isgCmfs){return}window.__isgCmfs=1;
var st0=document.createElement('style');st0.id='isg-cmfs-css';st0.textContent="/* County maps on phones, and on touch screens whose two-column map runs off the screen (class cmf-on). Everything else is untouched.\n   Look copied from: /wi/ full screen buttons (.isg-wi__fsb), /wi/ tap card (.isg-wibox), the county map's own switcher and lists. */\n.cmf-lay{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none;display:block;}\n.cmf-lay text{text-anchor:middle;stroke:#eeeeee;stroke-width:3px;stroke-linejoin:round;paint-order:stroke;fill:#000;}\n.cmf-lay .cmf-t{font:600 13px Manrope,sans-serif;}.cmf-lay .cmf-z{font:400 11px Roboto,Arial,sans-serif;fill:#55535f;}\n.cmf-lay .is-bare .cmf-z{display:none;}.cmf-lay .cmf-l{font:400 12px Roboto,Arial,sans-serif;fill:#14304A;}\n.cmf-lay .cmf-nb{font:600 9.5px Manrope,sans-serif;letter-spacing:.12em;text-transform:uppercase;fill:#686672;stroke:#fff;}\n.cmf-lay .cmf-s{font:500 13px Manrope,sans-serif;fill:#fff;stroke:#0C0F24;}\n.cmf-lay .isg-cmap__sh text{stroke:none;fill:#fff;}.cmf-lay .isg-cmap__sh-CTH text{fill:#000;}\n.cmf-lay .cmf-g{transition:opacity .2s ease;}.cmf-lay .cmf-g.is-h{opacity:0;}\n.cmf-lay .is-sel .cmf-t,.cmf-lay .is-sel .cmf-z{fill:#fff;stroke:#2f4b62;}\n.cmf-lay .is-sel .cmf-s{stroke:#3d6a9e;}.cmf-lay .is-sel .cmf-l{font-weight:600;fill:#000;stroke:#fff;stroke-width:4px;}\n.cmf{display:none;}\n@media (max-width:991px){.isg-cmap.cmf-on .isg-cmap__stage{margin-right:auto !important;}}\n.isg-cmap.cmf-on .isg-cmap__stage{max-width:var(--cmfw,none) !important;margin-left:auto !important;}\n.isg-cmap.cmf-on .isg-cmap__tg,.isg-cmap.cmf-on .isg-cmap__reset{display:none !important;}\n.isg-cmap.cmf-on .isg-cmap__svg .isg-cmap__labs,.isg-cmap.cmf-on .isg-cmap__svg .isg-cmap__sh,.isg-cmap.cmf-on .isg-cmap__svg .isg-cmap__nb text,.isg-cmap.cmf-on .isg-cmap__svg .isg-cmap__supl,.isg-cmap.cmf-on .isg-cmap__svg .isg-cmap__tag{display:none;}\n.isg-cmap.cmf-on .isg-cmap__stage.is-lmap .cmf-lay{visibility:hidden;}\n@media (max-width:991px){\n.isg-cmap.cmf-on .isg-cmap__dir{display:block;margin-top:32px;}\n.isg-cmap.cmf-on .isg-cmap__sec{margin:0 0 18px !important;}\n.isg-cmap.cmf-on .isg-cmap__cols{display:none;}.isg-cmap.cmf-on .isg-cmap__sec.cmf-open .isg-cmap__cols{display:flex;}\n.isg-cmap.cmf-on .isg-cmap__sec .isg-cmap__col{display:block;}\n.isg-cmap.cmf-on .isg-cmap__sec .isg-cmap__h:after{transform:translateY(-3px) rotate(45deg);}.isg-cmap.cmf-on .isg-cmap__sec.cmf-open .isg-cmap__h:after{transform:translateY(1px) rotate(-135deg);}\n.isg-cmap.cmf-on .isg-cmap__list a,.isg-cmap.cmf-on .isg-cmap__row{padding:9px 8px;}\n}\n.cmf.is-on{display:flex;flex-direction:column;position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;background:#fff;color:#000;overflow:hidden;overscroll-behavior:none;touch-action:none;animation:cmfin .18s ease;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-text-size-adjust:100%;text-size-adjust:100%;}\n@keyframes cmfin{from{opacity:0}to{opacity:1}}\nhtml.isg-mapfs a.isg-ham,html.isg-mapfs .mdp-readabler-trigger-button-box,html.isg-mapfs .rev_cta_container,html.isg-mapfs .awesome-frontend-nav{display:none !important;}\n.cmf.is-swap{animation:none;}.cmf.is-out{z-index:2147483001;pointer-events:none;animation:none;background:none;}.cmf.is-out .cmf__st{background:#fff;}.cmf.is-gone .cmf__st,.cmf.is-gone .cmf__bar{opacity:0;transition:opacity .2s ease;}\n.cmf{outline:0;}.cmf *{box-sizing:border-box;}\n.cmf button{border:0;border-radius:0;margin:0;cursor:pointer;touch-action:manipulation;}\n.cmf__st{flex:1 1 0;min-height:0;position:relative;overflow:hidden;touch-action:none;}\n.cmf__st>svg.isg-cmap__svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;}\n.cmf .isg-cmap__zips path{mix-blend-mode:normal;}.cmf:not(.is-desk) .isg-cmap__zips a:not(.is-on):hover path{fill:transparent;}.cmf:not(.is-desk) .isg-cmap__lake:not(.is-on):hover{fill:#0C0F24;}.cmf:not(.is-desk) .isg-cmap__rivera:not(.is-on):hover{fill:#0C0F24;}.cmf:not(.is-desk) .isg-cmap__river:not(.is-on):hover{stroke:#9fb0c4;stroke-width:1.3px;}\n.cmf.is-desk :is(.isg-cmap__zips a,.isg-cmap__lake,.isg-cmap__rivera,.isg-cmap__river){cursor:pointer;}\n.cmf .isg-cmap__lake,.cmf .isg-cmap__rivera,.cmf .isg-cmap__zips path{transition:none;}\n.cmf__bar{flex:none;position:relative;z-index:4;display:flex;background:#fff;border-top:1px solid #000;padding-bottom:env(safe-area-inset-bottom,0px);}\n.cmf__tab{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:9px;height:54px;background:#fff;color:#000;font:600 13px/1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;}\n.cmf__tab+.cmf__tab{border-left:1px solid #d6d6d6 !important;}\n.cmf__tab:after{content:\"\";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease;}\n.cmf__tab[aria-expanded=\"true\"]{background:#0C0F24;color:#fff;}.cmf__tab[aria-expanded=\"true\"]:after{transform:translateY(-2px) rotate(45deg);}\n.cmf__pn{position:absolute;left:0;right:0;bottom:100%;margin-bottom:1px;background:#fff;max-height:46vh;max-height:46dvh;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;visibility:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .25s ease,visibility 0s linear .25s;}\n.cmf__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .25s ease,visibility 0s;}\n.cmf button.cmf__r{display:flex;width:100%;align-items:center;gap:10px;min-height:46px;padding:6px 16px;background:#fff;color:#000;font:400 16px/1.3 Roboto,Arial,sans-serif;text-align:left;border-bottom:1px solid #eeeeee;touch-action:pan-y;}\n.cmf__r span{flex:1 1 auto;min-width:0;}.cmf__r em{flex:none;font-style:normal;font-size:13px;color:#686672;}\n.cmf__r i{flex:none;min-width:26px;padding:2px 5px;background:#14304A;color:#fff;font:600 12px/17px Roboto,Arial,sans-serif;text-align:center;}.cmf__r i.is-0{background:none;}\n.cmf button.cmf__r.is-on{background:#14304A;color:#fff;}.cmf__r.is-on em{color:#fff;}\n.cmf__card{position:absolute;left:10px;bottom:10px;z-index:3;min-width:190px;max-width:min(300px,calc(100% - 20px));background:#0C0F24;color:#fff;padding:12px 14px;font:400 13px/1.35 Roboto,Arial,sans-serif;visibility:hidden;opacity:0;transition:opacity .18s ease;}\n.cmf__card.is-on{visibility:visible;opacity:1;}\n.cmf__cs{font-size:12px;opacity:.75;}.cmf__ch{font:600 18px/1.25 Manrope,sans-serif;}\n.cmf__cr{display:flex;justify-content:space-between;gap:18px;padding-top:4px;}.cmf__cr b{font:600 13px/1.35 Manrope,sans-serif;text-align:right;}\n.cmf a.cmf__go{display:block;margin-top:12px;background:#fff;color:#0C0F24 !important;font:600 13px/1.25 Manrope,sans-serif;letter-spacing:1.5px;text-transform:uppercase;text-align:center;text-decoration:none !important;padding:13px 14px;touch-action:manipulation;}\n/* the page's own Area and Listings tabs, inside full screen (.isg-cmap__mode copied) */\n.cmf__wait{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;background:#fff;color:#000;font:500 16px/1 Manrope,sans-serif;padding:18px 22px;white-space:nowrap;}\n/* On the page, a finger only opens the map: nothing under it lights up (a phone paints a tapped link, and keeps it hovered) */\n.isg-cmap.cmf-on .isg-cmap__stage{-webkit-tap-highlight-color:transparent;}\n.isg-cmap.cmf-on .isg-cmap__svg{touch-action:pan-x pan-y;}\nhtml.cmf-fin .isg-cmap.cmf-on .isg-cmap__svg *{pointer-events:none !important;}\n@media (prefers-reduced-motion:reduce){.cmf,.cmf *{animation:none !important;transition:none !important;}}\n";document.head.appendChild(st0);
var D=document,W=window,NS='http://www.w3.org/2000/svg',MQ=W.matchMedia('(max-width:991px)'),TCH=W.matchMedia('(hover: none) and (pointer: coarse)'),ON=null,at='',till=0;
var LAKES='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@b12cbba2a3cf5382b3d2fe57bf9922706edece03/isg-wi-lakes-bb08acfd.json',lakes=null,lakeP=null;
var wrap,stage,svg,dir,F=null,ptr='',ptrT=0,ctx=D.createElement('canvas').getContext('2d');
function el(t,c,p,x){var e=D.createElement(t);if(c){e.className=c}if(x!=null){e.textContent=x}if(p){p.appendChild(e)}return e}
function sv(t,c,p,x){var e=D.createElementNS(NS,t);if(c){e.setAttribute('class',c)}if(x!=null){e.textContent=x}if(p){p.appendChild(e)}return e}
function tw(s,f,sp){ctx.font=f;return ctx.measureText(s).width+(sp||0)*s.length}
function vbOf(s){return s.getAttribute('viewBox').split(' ').map(Number)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}

/* MAP NAMES at a fixed size on screen. Each is placed once per resting view and only moves with the map in between. */
function Names(host,src,full){
  var L=sv('svg','cmf-lay',host),items=[];L.setAttribute('aria-hidden','true');
  function add(k,x,y,pr,build,w,h,o){var g=sv('g','cmf-g is-h',L);build(g);items.push(Object.assign({k:k,x:x,y:y,pr:pr,g:g,w:w,h:h,dx:0,dy:0,on:false},o||{}))}
  [].forEach.call(src.querySelectorAll('.isg-cmap__nb text'),function(t){
    var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)\s*rotate\(([-\d.]+)\)/.exec(t.getAttribute('transform')||'');if(!m){return}
    var s=t.textContent,w=tw(s.toUpperCase(),'600 9.5px Manrope',1.14),a=+m[3],up=Math.abs(a)>45;
    add('nb',+m[1],+m[2],90,function(g){var e=sv('text','cmf-nb',g,s);e.setAttribute('transform','rotate('+a+')');e.setAttribute('dy','3.3')},up?12:w,up?w:12,{slide:up?'y':'x',must:1})});
  var sp=src.querySelector('.isg-cmap__supl');
  if(sp){add('sup',+sp.getAttribute('x'),+sp.getAttribute('y'),80,function(g){sv('text','cmf-s',g,'Lake Superior').setAttribute('dy','4.5')},tw('Lake Superior','500 13px Manrope')+6,16)}
  [].forEach.call(src.querySelectorAll('.isg-cmap__labs text'),function(t){
    var k=t.getAttribute('data-cx')||'',a=t.querySelector('.isg-cmap__lt'),b=t.querySelector('.isg-cmap__ln');if(!a||k.charAt(0)!=='z'){return}
    var n=a.textContent,z=b?b.textContent:'',p=src.querySelector('a[data-cx="'+k+'"] path'),ar=0;try{var bb=p.getBBox();ar=bb.width*bb.height}catch(e){}
    add(k,+t.getAttribute('x'),+t.getAttribute('y')+(b?6:0),60+Math.min(9,ar/40000),function(g){sv('text','cmf-t',g,n).setAttribute('dy',full?'0':'4.5');if(full){sv('text','cmf-z',g,z).setAttribute('dy','13')}},Math.max(tw(n,'600 13px Manrope'),full?34:0)+4,full?28:16,{off:1,full2:full})});
  if(full){
    [].forEach.call(src.querySelectorAll('.isg-cmap__sh'),function(s,i){
      var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(s.getAttribute('transform')||'');if(!m){return}
      add('sh'+i,+m[1],+m[2],20,function(g){var c=s.cloneNode(true);c.setAttribute('transform','scale(.9)');g.appendChild(c)},24,24)});
    [].forEach.call(src.querySelectorAll('.isg-cmap__lake[data-cx]'),function(p){
      var k=p.getAttribute('data-cx'),t=p.querySelector('title'),n=t&&t.textContent.replace(/ \([\d,.]+M? ac(res)?\)$/,''),b;if(!n){return}try{b=p.getBBox()}catch(e){return}
      add(k,b.x+b.width/2,b.y+b.height,30+Math.min(20,Math.sqrt(b.width*b.height)/4),function(g){sv('text','cmf-l',g,n).setAttribute('dy','13')},tw(n,'400 12px Roboto')+4,15,{lake:b,oy:8.5})});
    [].forEach.call(src.querySelectorAll('.isg-cmap__river[data-cx]'),function(p){
      var k=p.getAttribute('data-cx'),t=p.querySelector('title'),n=t&&t.textContent,b,q;if(!n){return}try{q=p.getPointAtLength(p.getTotalLength()/2)}catch(e){return}
      add(k,q.x,q.y,10,function(g){sv('text','cmf-l',g,n).setAttribute('dy','-7')},tw(n,'600 12px Roboto')+4,15,{oy:-11,selOnly:1})});
  }
  function move(v){for(var i=0;i<items.length;i++){var o=items[i];if(o.on||o.was){o.g.setAttribute('transform','translate('+((o.x-v.x)*v.s+o.dx).toFixed(1)+' '+((o.y-v.y)*v.s+o.dy).toFixed(1)+')')}}}
  function place(v,sel,keep){
    var B=[];function hits(a){for(var i=0;i<B.length;i++){var b=B[i];if(a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]){return true}}return false}
    /* a card or a pick never takes a name or a highway sign off the map: everything is placed as if nothing were picked, then the picked
       name, if the view does not carry it already, finds a free spot by its own shape, or stays off, since the card names it (Alex 2026-12-24) */
    var late=null;
    items.slice().sort(function(a,b){return b.pr-a.pr}).concat([null]).forEach(function(o){
      var last=!o;if(last){o=late;if(!o){return}if(keep){B.push(keep)}}
      var me=last,mine=o.k===sel,px=(o.x-v.x)*v.s,py=(o.y-v.y)*v.s,got=null;
      var want=!(o.selOnly&&!me)&&!(o.lake&&!me&&Math.max(o.lake.width,o.lake.height)*v.s<26);
      /* neighbour names slide along their border to stay in view while zoomed */
      var sx=0,sy=0;
      if(o.slide==='y'&&full){sy=clamp(py,o.h/2+6,v.h-o.h/2-6)-py;if(Math.abs(sy)>v.h||px<6||px>v.w-6){want=want&&px>=6&&px<=v.w-6}}
      if(o.slide==='x'&&full){sx=clamp(px,o.w/2+6,v.w-o.w/2-6)-px}
      var bare=false;for(var ps=0;want&&!got&&ps<(o.full2&&!me?2:1);ps++){bare=ps===1;
        var c=o.off?[[0,0],[0,-12],[0,12],[0,-22],[0,22],[-20,0],[20,0],[-24,-14],[24,-14],[-24,14],[24,14],[0,-32],[0,32],[38,0],[-38,0],[38,16],[38,-16],[-38,16],[-38,-16]]:[[sx,sy]];
        if(me&&!o.off){var lw=o.lake?o.lake.width*v.s/2:0,lh=o.lake?o.lake.height*v.s:0,sd=lw+o.w/2+5;c=c.concat(o.lake?[[0,-lh-18],[sd,-lh/2-8],[-sd,-lh/2-8],[sd,4],[-sd,4],[sd,-lh-14],[-sd,-lh-14],[0,14],[0,-lh-32]]:[[0,24],[o.w/2+8,12],[-o.w/2-8,12],[0,-14],[0,38]])}
        for(var i=0;i<c.length&&!got;i++){var x=px+c[i][0],y=py+c[i][1]+(o.oy||0)+(o.full2?(bare?-4:3):0),hh=bare?15:o.h,r=[x-o.w/2,y-hh/2,x+o.w/2,y+hh/2];
          var e0=full?2:-12;if(!me&&(r[0]<e0||r[2]>v.w-e0||(full&&(r[1]<2||r[3]>v.h-2)))){if(!o.off){if(full){continue}}else{
            var ex=Math.max(0,e0+2-r[0])-Math.max(0,r[2]-v.w+e0+2);if(Math.abs(ex)>60||(full&&(r[1]<2||r[3]>v.h-2))){continue}c[i]=[c[i][0]+ex,c[i][1]];r[0]+=ex;r[2]+=ex}}
          if(!hits(r)&&(!me||(r[0]>=2&&r[2]<=v.w-2&&r[1]>=2))){got=c[i];B.push(r)}}}
      if(!got&&mine&&!me){late=o}
      o.on=!!got;if(got){o.dx=got[0];o.dy=got[1]}o.was=true;
      o.g.setAttribute('class','cmf-g'+(got?'':' is-h')+(mine?' is-sel':'')+(bare?' is-bare':''));if(mine){L.appendChild(o.g)}});
    move(v)}
  return {move:move,place:place,el:L,items:items};
}

/* 1. ON THE PAGE */
var pageN=null,pageW=0,own=null,theirs='';
/* The bundle cuts the strip east of some counties off in one column (room for buttons that are gone here), and land and
   names with it. This is the county's own full extent: its land, its lake and every name on it. */
function fs(){return !!ON}
/* The desktop map fits when all of it is on the first screen and it fills its box (on an upright tablet the bundle pads the box, and
   the map floats halfway down). It is measured as the bundle would draw it. A phone's address bar changes the height a little, so once the page has
   settled only a new width or a real change of height asks again. */
function decide(){
  var iw=W.innerWidth,ih=W.innerHeight,k=at.split('x'),was=ON;
  if(at&&Date.now()>till&&+k[0]===iw&&Math.abs(k[1]-ih)<130){return}
  if(at&&(+k[0]!==iw||Math.abs(k[1]-ih)>=130)){till=Date.now()+1500}
  at=iw+'x'+ih;
  if(iw<992){ON=true}
  else if(!TCH.matches){ON=false}
  else{
    if(!own){own=whole();theirs=svg.getAttribute('viewBox')}
    var v=theirs.split(' ').map(Number),c=stage.parentElement.clientWidth;if(!c){at='';return}
    var mw=parseFloat(stage.style.maxWidth)||c,r=stage.getBoundingClientRect();
    ON=r.top+W.pageYOffset+Math.min(c,mw)*v[3]/v[2]>ih+1||v[3]>own.split(' ')[3]*1.12;
  }
  if(ON!==was){svg.__isgtapfs=ON?1:0;wrap.classList.toggle('cmf-on',ON);pageW=0;if(!ON&&pageN){stage.querySelector('.cmf-lay').remove();pageN=null}}}
function whole(){
  var b=null,add=function(x0,y0,x1,y1){b=b?[Math.min(b[0],x0),Math.min(b[1],y0),Math.max(b[2],x1),Math.max(b[3],y1)]:[x0,y0,x1,y1]};
  ['.isg-cmap__land','.isg-cmap__sup'].forEach(function(q){var e=svg.querySelector(q),q2;if(!e||!e.getAttribute('d')){return}q2=e.getBBox();if(q2.width){add(q2.x,q2.y,q2.x+q2.width,q2.y+q2.height)}});
  [].forEach.call(svg.querySelectorAll('.isg-cmap__nb text'),function(t){var m=/translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(t.getAttribute('transform')||'');if(m){add(+m[1]-14,+m[2]-14,+m[1]+14,+m[2]+14)}});
  return [b[0],b[1],b[2]-b[0],b[3]-b[1]].map(function(n){return Math.round(n*10)/10}).join(' ')}
function frame(){
  if(!own){own=whole();theirs=svg.getAttribute('viewBox');svg.setAttribute=function(a,v){if(a==='viewBox'){theirs=v;if(fs()){return}}Element.prototype.setAttribute.call(svg,a,v)}}
  var v=fs()?own:theirs;if(svg.getAttribute('viewBox')!==v){Element.prototype.setAttribute.call(svg,'viewBox',v)}}
function pageFit(){
  if(!wrap||F){return}decide();if(ON===null){return}frame();if(!fs()){pageW=0;return}
  var v=vbOf(svg),h=D.querySelector('.sp-header'),hh=h&&/fixed|sticky/.test(getComputedStyle(h).position)?h.offsetHeight:0,cw=wrap.clientWidth;if(!cw){return}
  /* the whole county on one screen: header, the Area and Listings tabs and a little air come off the height */
  if(W.innerWidth>=992){hh=Math.round(stage.getBoundingClientRect().top+W.pageYOffset)-30}
  if(cw+'/'+hh!==pageW){pageW=cw+'/'+hh;var room=Math.max(320,W.innerHeight-hh-30-24),w=Math.min(cw,Math.floor(room*v[2]/v[3]));wrap.style.setProperty('--cmfw',w+'px')}
  if(!pageN){pageN=Names(stage,svg,false)}
  var r=svg.getBoundingClientRect();pageN.place({x:v[0],y:v[1],s:r.width/v[2],w:r.width,h:r.height},'')
}
function openSec(s,on){s.classList.toggle('cmf-open',on);var h=s.querySelector('.isg-cmap__h');if(h){h.setAttribute('aria-expanded',on?'true':'false')}}

/* 2 and 3. FULL SCREEN */
function rowsOf(k){return [].slice.call(dir.querySelectorAll('.isg-cmap__sec[data-s="'+k+'"] [data-cx]'))}
function info(row){
  var n='',v=row.querySelector('.isg-cmap__v')||row.querySelector(':scope > span:not(.isg-cmap__nc)'),b=row.querySelector('.isg-cmap__n');
  [].forEach.call(row.childNodes,function(c){if(c.nodeType===3){n+=c.textContent}});
  return {k:row.getAttribute('data-cx'),n:n.trim(),v:v?v.textContent.trim():'',c:b?+b.textContent:0,u:row.getAttribute('href')||row.getAttribute('data-href')||''};
}
function getLakes(){if(!lakeP){lakeP=fetch(LAKES).then(function(r){return r.json()}).then(function(j){lakes=j}).catch(function(){lakeP=null})}return lakeP||Promise.resolve()}
function key(s){return s.toLowerCase().replace(/[^a-z0-9 ]/g,'').split(' ').filter(function(w){return w&&w!=='lake'&&w!=='of'}).sort().join(' ')}
function lakeRec(o,county){if(!lakes){return null}var k=key(o.n),c=county.replace(/ County.*/,'');
  return (o.u&&lakes.filter(function(r){return r[0]===o.u})[0])||lakes.filter(function(r){return key(r[1])===k&&String(r[2]).indexOf(c)>=0})[0]||null}

var DESK=function(){return W.isgMapDesk&&W.isgMapDesk.on};
function open(startKey,swap,view){
  if(F||!fs()&&!DESK()){return}
  if(!W.isgMapBar){clearTimeout(open.w);open.w=setTimeout(function(){open(startKey,swap,view)},120);return}
  getLakes();
  var sy=W.pageYOffset,foc=D.activeElement,name=(wrap.querySelector('.isg-cmap__svg').getAttribute('aria-label')||'').replace(/ map of.*/,'').replace(/, WI.*/,'')||'County map';
  if(!/County$/.test(name)){name=location.pathname.split('/').filter(Boolean).pop().split('-').map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(' ')}
  var desk=DESK(),map=desk&&own?own.split(' ').map(Number):vbOf(svg),X0=map[0],Y0=map[1],MW=map[2],MH=map[3];
  var box=el('div','cmf',D.body);box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label',name+' map');
  var sw=W.isgMapBar(box,{title:name==='County map'?name:name+', WI',reset:function(){reset()},close:function(){close()},modes:REG.modes(),cur:'area',go:function(w){if(F){swapTo(w,sw,st)}}});sw.cur='area';
  var st=el('div','cmf__st',box),card=el('div','cmf__card',st),bar=el('div','cmf__bar',box);card.setAttribute('aria-live','polite');
  /* the copy: its own clip ids, no names (drawn at screen size above it), no links to follow by accident */
  var s=svg.cloneNode(true),idm=s.querySelectorAll('clipPath');
  [].forEach.call(idm,function(c){c.id=c.id+'-fs'});
  [].forEach.call(s.querySelectorAll('[clip-path]'),function(g){var id=/#([^)]+)\)/.exec(g.getAttribute('clip-path'))[1];if(g.classList.contains('isg-cmap__zips')){id=idm[0].id.replace(/-fs$/,'')}g.setAttribute('clip-path','url(#'+id+'-fs)')});
  [].forEach.call(s.querySelectorAll('.is-on'),function(e){e.classList.remove('is-on')});
  [].forEach.call(s.querySelectorAll('.isg-cmap__zips a'),function(a){a.removeAttribute('href')});
  s.removeAttribute('style');s.setAttribute('preserveAspectRatio','none');st.insertBefore(s,card);
  if(desk){W.isgMapDesk.seat(box,function(){close()})}else{D.documentElement.classList.add('isg-mapfs')}box.classList.add('is-on');if(swap){box.classList.add('is-swap')}
  var names=Names(st,s,true);st.insertBefore(names.el,card);
  ['.isg-cmap__labs','.isg-cmap__tag','.isg-cmap__supl','.isg-cmap__twl','.isg-cmap__twp'].forEach(function(q){var e=s.querySelector(q);if(e){e.parentNode.removeChild(e)}});
  [].forEach.call(s.querySelectorAll('.isg-cmap__sh,.isg-cmap__nb a,.isg-cmap__nb g'),function(e){e.parentNode.removeChild(e)});

  var V={x:0,y:0,s:1,w:0,h:0},rest=1,sel='',an=0,fr=0,inset=0,openTab='',I={};
  ['z','l','r'].forEach(function(k){rowsOf(k).forEach(function(r){var o=info(r);o.t=o.k==='sup'?'l':k;if(!I[o.k]){I[o.k]=o}})});
  function restV(){V.w=st.clientWidth;V.h=st.clientHeight;rest=Math.min((V.w-20)/MW,(V.h-12)/MH);return {s:rest,x:X0+MW/2-V.w/rest/2,y:Y0+MH/2-V.h/rest/2}}
  /* the map never leaves the screen: its edge stops at the screen's edge once it is larger than the screen */
  function lim(o){var w=V.w/o.s,h=(V.h-inset)/o.s,m=6/o.s;
    if(desk){m=Math.max(m,40/o.s)}o.x=w>=MW+2*m?X0+MW/2-w/2:clamp(o.x,X0-m,X0+MW+m-w);
    o.y=h>=MH+2*m?Y0+MH/2-(inset?h:V.h/o.s)/2:clamp(o.y,Y0-m,Y0+MH+m-h);return o}
  function draw(){fr=0;sw.moved(V.s>rest*1.01||card.classList.contains('is-on'));s.setAttribute('viewBox',V.x.toFixed(2)+' '+V.y.toFixed(2)+' '+(V.w/V.s).toFixed(2)+' '+(V.h/V.s).toFixed(2));names.move(V)}
  function put(o){V.x=o.x;V.y=o.y;V.s=o.s;if(!fr){fr=requestAnimationFrame(draw)}}
  function settle(){if(fr){cancelAnimationFrame(fr)}draw();names.place(V,sel,card.classList.contains('is-on')?[card.offsetLeft-4,card.offsetTop-4,card.offsetLeft+card.offsetWidth+4,V.h]:null)}
  function stop(){if(an){cancelAnimationFrame(an);an=0}}
  /* glide: the middle of the view and the zoom travel together */
  function glide(to,ms){stop();var a={s:V.s,cx:V.x+V.w/V.s/2,cy:V.y+V.h/V.s/2},b={s:to.s,cx:to.x+V.w/to.s/2,cy:to.y+V.h/to.s/2},t0=0;
    if(W.matchMedia('(prefers-reduced-motion:reduce)').matches){put(to);settle();return}
    (function step(t){if(t){if(!t0){t0=t}var k=Math.min(1,(t-t0)/ms),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,sc=a.s*Math.pow(b.s/a.s,e),p=Math.abs(b.s-a.s)<1e-4?e:(1/sc-1/a.s)/(1/b.s-1/a.s);
      V.s=sc;V.x=a.cx+(b.cx-a.cx)*p-V.w/sc/2;V.y=a.cy+(b.cy-a.cy)*p-V.h/sc/2;draw();if(k>=1){an=0;V.s=to.s;V.x=to.x;V.y=to.y;settle();return}}
      an=requestAnimationFrame(step)})()}
  function shapes(k){return [].slice.call(s.querySelectorAll('[data-cx="'+k+'"]'))}
  function boxOf(k){var r=null;shapes(k).forEach(function(e){var p=e.tagName.toLowerCase()==='a'?e.querySelector('path'):e;if(!p||!p.getBBox){return}var b=p.getBBox();
    r=r?[Math.min(r[0],b.x),Math.min(r[1],b.y),Math.max(r[2],b.x+b.width),Math.max(r[3],b.y+b.height)]:[b.x,b.y,b.x+b.width,b.y+b.height]});
    return r&&[clamp(r[0],X0,X0+MW),clamp(r[1],Y0,Y0+MH),clamp(r[2],X0,X0+MW),clamp(r[3],Y0,Y0+MH)]}
  function light(k){[].forEach.call(s.querySelectorAll('.is-on'),function(e){e.classList.remove('is-on')});sel=k;if(k){shapes(k).forEach(function(e){e.classList.add('is-on')})}
    [].forEach.call(bar.querySelectorAll('.cmf__r'),function(r){r.classList.toggle('is-on',!!k&&r.getAttribute('data-k')===k)})}
  function hideCard(){card.classList.remove('is-on');inset=0}
  function fill(k,nb){card.textContent='';var o=nb||I[k],go,rows=[];if(!o){return false}
    if(nb){el('div','cmf__ch',card,nb.n)}
    else{
      var rec=o.t==='l'?lakeRec(o,name):null;go=o.u||(rec&&rec[0]);o.go=go;
      el('div','cmf__cs',card,rec&&o.k!=='sup'?rec[2]:name);el('div','cmf__ch',card,o.n);
      if(o.t==='z'){el('div','cmf__cs',card,o.v)}
      if(o.t==='l'){if(o.v){rows.push(['Acres',o.v.replace(/ ?ac$/,'')])}if(rec&&rec[4]){rows.push(['Deepest point',Number(rec[4]).toLocaleString('en-US')+' ft'])}if(rec&&rec[5]){rows.push(['Common fish',rec[5]])}}
      if(o.c||o.t==='z'){rows.push(['For sale',o.c])}
      rows.forEach(function(q){var r=el('div','cmf__cr',card);el('span','',r,q[0]);el('b','',r,String(q[1]))})}
    if(nb){go=nb.u}
    if(go){var a=el('a','cmf__go',card,'View '+o.n);a.href=go}
    card.classList.add('is-on');return true}
  function pick(k,move){
    var o=I[k];if(!o){return}hint(true,true);tab('');light(k);fill(k);
    if(o.t==='l'&&!lakes){getLakes().then(function(){if(F&&sel===k){fill(k)}})}
    if(!move){settle();ease(k);return}
    aim(k)}
  /* a place picked from a menu fills the room above its card; one tapped on the map moves only if the card would cover it, and only until it clears the card (Alex 2026-12-24: "Placement was fine before") */
  function aim(k){var b=k==='sup'?null:boxOf(k);if(!b){hideInset();glide(restV(),500);return}
    inset=Math.min(card.offsetHeight+10,V.h*.5);
    var t=I[k].t,pad=t==='z'?1.12:t==='l'?1.9:1.15,h=V.h-inset,w=Math.max(b[2]-b[0],MW/9),hh=Math.max(b[3]-b[1],MW/9),sc=clamp(Math.min(V.w/(w*pad),h/(hh*pad)),rest,rest*9);
    glide(lim({s:sc,x:(b[0]+b[2])/2-V.w/sc/2,y:(b[1]+b[3])/2-h/sc/2}),600)}
  function hideInset(){inset=0}
  function ease(k){var b=boxOf(k);if(!b||k==='sup'){return}var o={s:V.s,x:V.x,y:V.y},cy=((b[1]+b[3])/2-V.y)*V.s,cx=((b[0]+b[2])/2-V.x)*V.s;inset=Math.min(card.offsetHeight+10,V.h*.5);
    if(cy>V.h-inset-8&&cx<card.offsetWidth+30){o.y+=(cy+24-(V.h-inset))/V.s;glide(lim(o),400)}}

  /* the menus along the bottom */
  var tabs={};[['z','Zip Codes'],['l','Lakes'],['r','Rivers']].forEach(function(q){
    var rs=rowsOf(q[0]).map(function(r){return I[r.getAttribute('data-cx')]});if(!rs.length){return}
    var b=el('button','cmf__tab',bar,q[1]),p=el('div','cmf__pn',bar);b.type='button';b.setAttribute('aria-expanded','false');
    var any=rs.some(function(o){return o.c});
    rs.forEach(function(o){var r=el('button','cmf__r',p);r.type='button';r.setAttribute('data-k',o.k);el('span','',r,o.n);if(o.v){el('em','',r,o.v)}if(any){var c=el('i',o.c?'':'is-0',r,o.c||'');if(o.c){c.setAttribute('aria-label',o.c+' for sale')}}
      r.addEventListener('click',function(){pick(o.k,true)})});
    b.addEventListener('click',function(){tab(openTab===q[0]?'':q[0],true)});tabs[q[0]]={b:b,p:p}});
  function tab(k,own){if(desk&&!k&&!own){return}if(k){hint(true,true)}openTab=k;Object.keys(tabs).forEach(function(q){tabs[q].b.setAttribute('aria-expanded',q===k?'true':'false');tabs[q].p.classList.toggle('is-on',q===k)});if(k&&!desk&&card.classList.contains('is-on')){hideCard()}}

  /* what is under the finger: a neighbour's name, a lake, a river, then the zip */
  var riv=null;
  function rivers(){if(!riv){riv=[].map.call(s.querySelectorAll('.isg-cmap__river[data-cx]'),function(p){var n=p.getTotalLength(),a=[];for(var i=0;i<=n;i+=8){var q=p.getPointAtLength(i);a.push(q.x,q.y)}return {k:p.getAttribute('data-cx'),a:a}})}return riv}
  function inside(p,x,y){var q=s.createSVGPoint();q.x=x;q.y=y;try{return p.isPointInFill(q)}catch(e){return false}}
  function hit(px,py){
    var x=V.x+px/V.s,y=V.y+py/V.s,i,j,o;
    for(i=0;i<names.items.length;i++){o=names.items[i];if(o.k==='nb'&&o.on){var nx=(o.x-V.x)*V.s+o.dx,ny=(o.y-V.y)*V.s+o.dy;if(Math.abs(px-nx)<o.w/2+12&&Math.abs(py-ny)<o.h/2+12){var t=o.g.textContent;return {nb:t}}}}
    for(i=0;i<names.items.length;i++){o=names.items[i];if(o.on&&o.lake){var lx=(o.x-V.x)*V.s,ly=(o.y-V.y)*V.s+o.oy;if(Math.abs(px-lx)<o.w/2+2&&Math.abs(py-ly)<11){return {k:o.k}}}}
    var lk=[].slice.call(s.querySelectorAll('.isg-cmap__lake[data-cx],.isg-cmap__rivera[data-cx]')),R=[0,5,10];
    for(j=0;j<R.length;j++){for(var a=0;a<(j?8:1);a++){var qx=x+Math.cos(a*Math.PI/4)*R[j]/V.s,qy=y+Math.sin(a*Math.PI/4)*R[j]/V.s;
      for(i=0;i<lk.length;i++){if(inside(lk[i],qx,qy)){return {k:lk[i].getAttribute('data-cx')}}}}}
    var bd=Math.pow(9/V.s,2),bk='';rivers().forEach(function(r){for(var i=0;i<r.a.length;i+=2){var d=Math.pow(r.a[i]-x,2)+Math.pow(r.a[i+1]-y,2);if(d<bd){bd=d;bk=r.k}}});if(bk){return {k:bk}}
    var land=s.querySelector('.isg-cmap__land');
    if(inside(land,x,y)){var z=s.querySelectorAll('.isg-cmap__zips a');for(i=0;i<z.length;i++){if(inside(z[i].querySelector('path'),x,y)){return {k:z[i].getAttribute('data-cx')}}}}
    var su=s.querySelector('.isg-cmap__sup');if(su&&su.getAttribute('d')&&inside(su,x,y)){return {k:'sup'}}
    return null}
  function tap(px,py){
    if(openTab&&!desk){tab('');return}
    var h=hit(px,py);
    if(h&&h.nb){light('');var a=[].filter.call(svg.querySelectorAll('.isg-cmap__nb a'),function(q){return q.textContent===h.nb})[0];if(a){fill('',{n:h.nb,u:a.getAttribute('href')})}else{hideCard()}settle();return}
    if(h&&I[h.k]&&h.k!==sel){pick(h.k,false);return}
    light('');hideCard();glide(lim({s:V.s,x:V.x,y:V.y}),200)}

  /* fingers */
  var g=null,vel=[0,0],tm=0,P=[];
  function pts(e){var r=st.getBoundingClientRect();return [].map.call(e.touches,function(t){return [t.clientX-r.left,t.clientY-r.top]})}
  function base(p){var c=p.length>1?[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]:p[0];g=Object.assign(g||{mv:false,x0:c[0],y0:c[1]},{n:p.length,c:c,d:p.length>1?Math.max(20,Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])):0,s:V.s,mx:V.x+c[0]/V.s,my:V.y+c[1]/V.s})}
  function ctl(e){return e.target.closest&&e.target.closest('.cmf__card')}
  st.addEventListener('touchstart',function(e){if(ctl(e)){return}stop();P=pts(e);vel=[0,0];if(e.touches.length===1){g=null}base(P);if(P.length>1){g.mv=true;hint(true)}},{passive:true});
  st.addEventListener('touchmove',function(e){if(e.cancelable){e.preventDefault()}if(!g){return}var p=pts(e);
    if(!g.mv){if(Math.hypot(p[0][0]-g.x0,p[0][1]-g.y0)<8){return}g.mv=true;base(p);if(openTab){tab('')}}
    var c=p.length>1?[(p[0][0]+p[1][0])/2,(p[0][1]+p[1][1])/2]:p[0],sc=p.length>1&&g.d?clamp(g.s*Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/g.d,rest,rest*12):V.s;
    var n=performance.now(),o=lim({s:sc,x:g.mx-c[0]/sc,y:g.my-c[1]/sc}),dt=Math.max(1,n-tm);if(p.length===1&&tm){vel=[vel[0]*.6+(V.x-o.x)*V.s/dt*.4,vel[1]*.6+(V.y-o.y)*V.s/dt*.4]}tm=n;put(o)},{passive:false});
  function up(e){if(!g){return}if(e.touches.length){base(pts(e));vel=[0,0];return}
    var was=g;g=null;if(ctl(e)){return}if(e.cancelable){e.preventDefault()}
    if(!was.mv){if(e.type==='touchend'){tap(was.x0,was.y0)}return}
    if(performance.now()-tm>60||Math.hypot(vel[0],vel[1])<.15){settle();return}
    var l=0;(function fl(t){if(t){var dt=l?Math.min(32,t-l):16;l=t;var o=lim({s:V.s,x:V.x-vel[0]*dt/V.s,y:V.y-vel[1]*dt/V.s});V.x=o.x;V.y=o.y;draw();var q=Math.pow(.996,dt);vel=[vel[0]*q,vel[1]*q];if(Math.hypot(vel[0],vel[1])<.03){an=0;settle();return}}an=requestAnimationFrame(fl)})()}
  st.addEventListener('touchend',up,{passive:false});st.addEventListener('touchcancel',up,{passive:false});
  box.addEventListener('touchmove',function(e){var p=e.target.closest&&e.target.closest('.cmf__pn');if((!p||p.scrollHeight<=p.clientHeight)&&e.cancelable){e.preventDefault()}},{passive:false});
  st.addEventListener('click',function(e){if(ctl(e)){return}var r=st.getBoundingClientRect();tap(e.clientX-r.left,e.clientY-r.top)});

  /* a mouse: the wheel zooms where it points, a drag moves the map, and the two buttons zoom on the middle */
  function mouse(){
    var d=null,moved=false,gl=0,to=null,zm=el('div','cmf__zm',st),bs=[['Zoom in','M12 5v14M5 12h14',1.8],['Zoom out','M5 12h14',1/1.8]].map(function(q){var b=el('button','',zm);b.type='button';b.title=q[0];b.setAttribute('aria-label',q[0]);
      b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+q[1]+'"/></svg>';b.addEventListener('click',function(e){e.stopPropagation();zoom(q[2],V.w/2,V.h/2)});return b});
    function zoom(by,px,py){var f=to||V,sc=clamp(f.s*by,rest,rest*12);to=lim({s:sc,x:f.x+px/f.s-px/sc,y:f.y+py/f.s-py/sc});stop();inset=0;if(!gl){gl=requestAnimationFrame(step)}}
    function step(){gl=0;if(!to||!F){return}var k=.32,near=Math.abs(to.s/V.s-1)<.004&&Math.abs(to.x-V.x)*V.s<.6&&Math.abs(to.y-V.y)*V.s<.6;
      if(near){V.s=to.s;V.x=to.x;V.y=to.y;to=null;settle();return}
      /* corner by corner, so the point under the mouse stays put */
      var w0=V.w/V.s,w1=V.w/to.s,w=w0+(w1-w0)*k;V.x+=(to.x-V.x)*k;V.y+=(to.y-V.y)*k;V.s=V.w/w;draw();gl=requestAnimationFrame(step)}
    st.addEventListener('wheel',function(e){if(ctl(e)){return}e.preventDefault();var r=st.getBoundingClientRect(),n=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?400:1);zoom(Math.exp(-clamp(n,-240,240)*(e.ctrlKey?.01:.0022)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
    st.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType==='touch'||e.button||ctl(e)||e.target.closest('.cmf__zm')){return}stop();to=null;d={x:e.clientX,y:e.clientY,vx:V.x,vy:V.y}});
    function mv(e){if(!d||!F){return}var x=e.clientX-d.x,y=e.clientY-d.y;if(!moved&&Math.hypot(x,y)<5){return}moved=true;inset=0;st.classList.add('is-drag');put(lim({s:V.s,x:d.vx-x/V.s,y:d.vy-y/V.s}))}
    function up1(){if(!d){return}d=null;st.classList.remove('is-drag');if(moved&&F){settle()}if(!F){W.removeEventListener('pointermove',mv);W.removeEventListener('pointerup',up1)}}
    W.addEventListener('pointermove',mv);W.addEventListener('pointerup',up1);
    st.addEventListener('click',function(e){if(moved){moved=false;e.stopPropagation();e.preventDefault()}},true);st.addEventListener('dragstart',function(e){e.preventDefault()})}

  /* "Pinch to zoom", the site's own prompt, until the visitor has pinched */
  var hi=null;
  function hint(off,soft){if(off){if(!soft){open.pinched=1}if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}return}
    if(open.pinched||startKey||desk){return}hi=el('span','isg-pinch isg-pinch--lt',st);hi.setAttribute('aria-hidden','true');
    hi.innerHTML='<svg viewBox="0 0 28 28"><circle class="isg-pf1" cx="14" cy="14" r="3.5" fill="currentColor"/><circle class="isg-pf2" cx="14" cy="14" r="3.5" fill="currentColor"/></svg><span>Pinch to zoom</span>';
    setTimeout(function(){if(hi){hi.classList.add('is-on')}},350);setTimeout(function(){if(hi){var q=hi;hi=null;q.classList.remove('is-on');setTimeout(function(){q.remove()},300)}},4350)}

  function reset(){tab('');light('');hideCard();glide(restV(),450)}
  var lw=0,lh=0;
  function size(){if(desk){if(!W.isgMapDesk.fit(box)){shut();W.isgMapDesk.drop();return}}else{decide();if(!fs()){close();return}}if(st.clientWidth===lw&&st.clientHeight===lh){return}var first=!lw,k=V.s/rest,cx=V.x+V.w/V.s/2,cy=V.y+V.h/V.s/2;lw=st.clientWidth;lh=st.clientHeight;stop();var o=restV();
    if(!first&&k>1.02){o={s:rest*k,x:cx-V.w/(rest*k)/2,y:cy-V.h/(rest*k)/2};lim(o)}put(o);settle()}
  function onKey(e){if(e.key==='Escape'){close()}else if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('button,a[href]'),function(x){return getComputedStyle(x).visibility!=='hidden'}),i=f.indexOf(D.activeElement);if(e.shiftKey?i<=0:i===f.length-1){e.preventDefault();f[e.shiftKey?f.length-1:0].focus()}}}
  function shut(){if(!F){return}asked++;stop();F=null;W.removeEventListener('resize',size);W.removeEventListener('popstate',onPop);D.removeEventListener('keydown',onKey);box.remove();D.documentElement.classList.toggle('isg-mapfs',!!D.querySelector('.cmf.is-on'));
    if(Math.abs(W.pageYOffset-sy)>1){W.scrollTo(0,sy)}if(foc&&foc.focus&&foc!==D.body){foc.focus({preventScroll:true})}pageFit()}
  /* on a computer the large map fades and shrinks back first; going to the other map takes this one down at once */
  function bye(){if(!F){return}if(desk){W.isgMapDesk.leave(box,shut)}else{shut()}}
  function close(){if(!F){return}if(history.state&&history.state.isgMap){history.back();setTimeout(bye,250)}else{bye()}}
  function onPop(){bye()}
  F={close:close,shut:shut};if(!swap){history.pushState({isgMap:1},'')}W.addEventListener('popstate',onPop);W.addEventListener('resize',size);D.addEventListener('keydown',onKey);
  size();if(D.fonts&&D.fonts.ready){D.fonts.ready.then(function(){if(F&&!an&&!g){settle()}})}
  if(desk){mouse();if(tabs.z){tab('z')}}
  box.tabIndex=-1;box.focus({preventScroll:true});if(!swap){hint()}
  /* the other map's view, if the visitor had moved it: the same ground stays on screen. Homes are looked at far closer than this drawing holds up, so it stops at 4 times */
  if(view&&PJ()){var a=toMap(view[0]),b=toMap(view[1]),k0=V.w/(b[0]-a[0]);if(k0>rest*1.02){var o0=lim({s:Math.min(k0,rest*4),x:0,y:0});o0.x=(a[0]+b[0]-V.w/o0.s)/2;o0.y=(a[1]+b[1]-V.h/o0.s)/2;put(lim(o0));settle()}}
  REG.area.isOpen=function(){return !!F};REG.area.box=function(){return box};
  /* the ground on screen, corner to corner, west-south then east-north: as it opens, or as it is now if it has been moved */
  REG.area.ground=function(now){if(!F||!PJ()){return null}var o=now?V:restV();if(now&&!(V.s>rest*1.02)){return null}return [toLL(o.x,o.y+V.h/o.s),toLL(o.x+V.w/o.s,o.y)]};
  if(startKey){setTimeout(function(){if(F){pick(startKey,true)}},220)}
}

/* AREA AND LISTINGS IN FULL SCREEN (2026-12-23, Alex: "Let me switch to the listings map in the full screen view"). The listings map's full
   screen is the town maps' own file (isg-tmfs), which signs in here as REG.list. A tap on the other tab presses the page's own tab, so the page
   holds the same map when full screen closes, waits for that map if it has not loaded yet, opens it over this one and puts this one away.
   One step in the phone's history for both, so Back closes whichever is open. */
var REG=W.__isgMapFs=W.__isgMapFs||{},asked=0;
REG.area={ready:function(){return !!svg},open:function(view){open('',true,view)},shut:function(){if(F){F.shut()}},ground:function(){return null},settled:function(f){requestAnimationFrame(function(){requestAnimationFrame(f)})}};
/* the county drawing's own scale, from the site's map data: longitude and latitude to drawing units and back */
function PJ(){var c=(W.ISG&&W.ISG.COUNTIES||{})[location.pathname.split('/').filter(Boolean).pop()];return c&&c.m&&c.m.pj||null}
function toMap(p){var q=PJ(),c=q[3]/111320;return [(p[0]-q[0])*q[2]*q[3]-q[4]*c,(q[1]-p[1])*q[3]-q[5]*c]}
function toLL(x,y){var q=PJ(),c=q[3]/111320;return [q[0]+(x+q[4]*c)/(q[2]*q[3]),q[1]-(y+q[5]*c)/q[3]]}
/* the corner button on a computer: the open map, Area or Listings, grows in place */
function corner(){if(corner.on||!W.isgMapDesk||!stage){return}corner.on=1;
  W.isgMapDesk.button(stage,'Full screen',function(){if(F){return}var list=stage.classList.contains('is-lmap');if(list&&!(REG.list&&REG.list.ready())){return}
    W.isgMapDesk.open({names:true,host:stage,row:wrap.closest('.cbl__row')||wrap,start:function(){history.pushState({isgMap:1},'');REG[list?'list':'area'].open()}})})}
W.addEventListener('isg-mapdesk',corner);
REG.modes=function(){return both()?[['area','Area'],['list','Listings']]:null};
function modes(){var a=stage?stage.querySelectorAll('.isg-cmap__mode button'):[];return a.length===2?{area:a[0],list:a[1]}:null}
function both(){return !!(REG.list&&modes())}
REG.swapTo=swapTo;
/* THE SWITCH (2026-12-24, Alex: "When switching the whole thing fades out for a moment"). The new map opens underneath and draws itself while the old one
   still covers it; then the old one fades away over it. The page behind never shows, the bar stays put and only its line slides. */
function swapTo(k,sw,st){
  if(REG.fin){REG.fin()}
  var me=sw.cur,m=modes(),to=REG[k],n=0,id=++asked,w=null;if(!m||!to){return}
  if(st.__wait){st.__wait.remove();st.__wait=null}
  sw.mark(k);m[k].click();if(k===me){return}
  function over(view){sw.moved(!!view);var old=st.parentNode,nu=to.box(),t=0,done=0;old.classList.add('is-out');
    REG.fin=function(){if(done){return}done=1;clearTimeout(t);REG.fin=null;REG[me].shut();if(nu.isConnected&&!nu.contains(D.activeElement)){nu.focus({preventScroll:true})}};
    to.settled(function(){if(done){return}old.classList.add('is-gone');t=setTimeout(function(){if(REG.fin){REG.fin()}},280)})}
  (function go(){
    if(id!==asked||!st.isConnected){return}
    try{if(to.ready()){var view=REG[me].ground(true);to.open(view);if(to.isOpen()){over(view);return}}}catch(e){}
    if(++n===9){w=st.__wait=el('div','cmf__wait',st,'Loading homes')}
    if(n>200){if(w){w.remove();st.__wait=null}sw.mark(me);m[me].click();return}
    setTimeout(go,75)})()}

/* TAPS ON THE PAGE. The finger decides, never the phone's word on hover support. Caught on window, ahead of the bundle. */
function finger(e){return e.pointerType?e.pointerType!=='mouse':(ptr&&ptr!=='mouse'&&Date.now()-ptrT<1200)}
function onMap(t){return t&&t.closest&&svg&&t.closest('.isg-cmap__svg')===svg}
function onRow(t){var r=t&&t.closest&&dir&&t.closest('.isg-cmap__dir [data-cx]');return r&&dir.contains(r)?r:null}
function fin(on){D.documentElement.classList.toggle('cmf-fin',on)}
fin(W.matchMedia('(pointer: coarse)').matches);
W.addEventListener('pointerdown',function(e){ptr=e.pointerType;ptrT=Date.now();fin(ptr!=='mouse')},{capture:true,passive:true});
['pointerdown','pointerup','touchstart','touchmove','touchend','mouseover','mouseenter','mouseleave'].forEach(function(n){W.addEventListener(n,function(e){
  if(!wrap||F||!fs()||!(onMap(e.target)||onRow(e.target))){return}
  if(/^mouse/.test(n)&&!(ptr&&ptr!=='mouse')){return}
  if(/^pointer/.test(n)&&e.pointerType==='mouse'){return}
  e.stopPropagation();
  if(n==='touchstart'&&e.touches.length===2&&onMap(e.target)){open()}
},{capture:true,passive:true})});
W.addEventListener('click',function(e){
  if(!wrap||F||!fs()||e.defaultPrevented){return}
  var h=e.target.closest&&e.target.closest('.isg-cmap__h');
  if(h&&dir.contains(h)&&W.innerWidth<992){e.stopPropagation();var s=h.closest('.isg-cmap__sec');openSec(s,!s.classList.contains('cmf-open'));return}
  if(!finger(e)){return}
  if(onMap(e.target)){e.preventDefault();e.stopPropagation();open();return}
  var r=onRow(e.target);if(r){e.stopPropagation();var u=r.getAttribute('href')||r.getAttribute('data-href');if(!u){e.preventDefault();open(r.getAttribute('data-cx'))}else if(!r.getAttribute('href')){location.href=u}}
},true);
W.addEventListener('keydown',function(e){var h=(e.key==='Enter'||e.key===' ')&&fs()&&W.innerWidth<992&&e.target.closest&&e.target.closest('.isg-cmap__h');if(h&&dir&&dir.contains(h)&&!F){e.preventDefault();e.stopPropagation();h.click()}},true);

var n=0,iv=setInterval(function(){
  var w=D.querySelector('.isg-cmap'),d=D.querySelector('.isg-cmap__dir');
  if(w&&d&&w.querySelector('.isg-cmap__svg')){clearInterval(iv);wrap=w;dir=d;stage=w.querySelector('.isg-cmap__stage');svg=w.querySelector('.isg-cmap__svg');
    till=Date.now()+4000;corner();var z=dir.querySelector('.isg-cmap__sec[data-s="z"]');[].forEach.call(dir.querySelectorAll('.isg-cmap__sec'),function(s){openSec(s,s===z)});
    pageFit();if(W.ResizeObserver){new ResizeObserver(function(){pageFit()}).observe(wrap)}W.addEventListener('resize',function(){pageFit();setTimeout(pageFit,400);setTimeout(pageFit,1200)});[500,1500,3000].forEach(function(m){setTimeout(pageFit,m)});
    if(D.fonts&&D.fonts.ready){D.fonts.ready.then(pageFit)}return}
  if(++n>400){clearInterval(iv)}},50);
})();

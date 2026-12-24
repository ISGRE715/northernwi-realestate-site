/* Lake Superior page (/wi/lake-superior/): highways, county lines and island names on the page's own map.
   Drawn into the band's svg, under its town names and homes. No depth lines (Alex 2026-12-24). Phones: nothing added.
   Data: data.py. No backslashes in this file. __DATA__ is filled in by build.py. */
(function(){
if(location.pathname.replace(/[/]+$/,'')!=='/wi/lake-superior'||window.__isgSup)return;window.__isgSup=1;
var D=__DATA__,NS='http://www.w3.org/2000/svg',NAVY='#0C0F24',KX=.692773*449.2745710571165,KY=449.2745710571165;
var ROOM=[['2',[[571,260],[510,251],[447,243.6],[418,251.6]]],['2',[[703,228],[690,228],[760,266]]],['13',[[531,124],[445,157],[401,207],[480,150]]],['13',[[627,209],[640,190],[641,155],[650,275]]],['53',[[336,262],[341,275]]],['63',[[585,285],[585,276]]]];
var BAY=[['Chequamegon Bay',[[650,205],[645,212],[655,200]]]];
var LAND=[['Douglas County',[[330,262],[300,258],[395,225],[290,262]]],['Bayfield County',[[545,200],[540,215],[560,185],[520,215]]],['Ashland County',[[705,262],[700,272],[690,255],[715,275]]],['Iron County',[[778,262],[775,285]]]];
var css='@keyframes isgsx{from{opacity:0}}.isg-sx{pointer-events:none}.isg-sx-in .isg-sx{animation:isgsx .3s ease both}.isg-sx text{font-family:Roboto,sans-serif;letter-spacing:.02em}.isg-sx .m{font-family:Manrope,sans-serif}'+
 '.isg-sx-sg{transition:opacity .15s}.isg-gband svg:has(.isg-grt>*) .isg-sx-sg,.isg-gband svg:has(.isg-gqr>*) .isg-sx-sg{opacity:0}'+
 'body .isg-gband .isg-grt>*,body .isg-gband .isg-gqr>*{animation-timing-function:ease}.isg-sx-is{transition:opacity .15s;animation:isgsx .15s ease backwards}';
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function path(q){var s='M';for(var i=0;i<q.length;i+=2)s+=(i?'L':'')+q[i]+' '+q[i+1];return s}
function hit(b,L){return L.some(function(o){return b[0]<o[2]&&b[2]>o[0]&&b[1]<o[3]&&b[3]>o[1]})}
var last='',st;
function draw(svg){
 var band=svg.parentNode,sup=svg.querySelector('.isg-gsup'),cut=svg.querySelector('.isg-gcut'),dot=svg.querySelector('circle.isg-gdot');
 if(!sup||!dot||band.classList.contains('is-stack')||!svg.clientWidth)return;
 var v=svg.viewBox.baseVal,o=svg.clientWidth/v.width,towns=[].slice.call(svg.querySelectorAll('text.isg-gtown'));
 var pts=svg.querySelectorAll('.isg-gpt'),bg=document.querySelector('.isg-sec-hero .isg-gbg');
 var key=[v.x,v.y,v.width,v.height,svg.clientWidth,pts.length,bg?bg.offsetHeight:0,cut?cut.getAttribute('d'):'',towns.map(function(t){return t.getAttribute('x')+t.getAttribute('y')+(t.style.fontSize||t.getAttribute('font-size'))}).join()].join('|');
 if(key===last)return;last=key;
 [].forEach.call(svg.querySelectorAll('.isg-sx'),function(e){e.remove()});
 var px=function(n){return n/o},R=function(n){return Math.round(n*100)/100};
 // under the town dots and names
 band.classList.toggle('isg-sx-in',!draw.n&&!document.documentElement.classList.contains('isg-gwait'));draw.n=1;// drawn late: fades in once
 var g=el('g',{'class':'isg-sx'}),land=el('g',{'class':'isg-sx'}),top=el('g',{'class':'isg-sx'});
 svg.insertBefore(land,cut||sup);svg.insertBefore(g,dot);svg.insertBefore(top,dot);
 D.c.forEach(function(q){el('path',{d:path(q),fill:'none',stroke:'#b9bac2','stroke-width':px(1)},land)});
 ['63','53','13','2'].forEach(function(k){el('path',{d:D.r[k].map(path).join(''),fill:'none',stroke:'#6f7280','stroke-width':px(k==='2'?1.7:1.4),'stroke-linejoin':'round','stroke-linecap':'round'},land)});
 // what may not be covered
 var busy=[],pad=function(e,p){try{var b=e.getBBox();if(b.width)busy.push([b.x-px(p),b.y-px(p),b.x+b.width+px(p),b.y+b.height+px(p)])}catch(x){}};
 towns.forEach(function(t){pad(t,4)});[].forEach.call(svg.querySelectorAll('circle.isg-gdot'),function(c){pad(c,4)});
 [].forEach.call(pts,function(c){pad(c,5)});
 if(bg&&bg.offsetWidth){var s=svg.getBoundingClientRect(),b=bg.getBoundingClientRect();busy.push([v.x+(b.left-s.left)/o-px(8),v.y-900,v.x+(b.right-s.left)/o+px(8),v.y+(b.bottom-s.top)/o+px(8)])}
 var hd=document.querySelector('.sp-header'),y0=v.y+px(8);if(hd&&window.pageYOffset<5){y0=v.y+(hd.getBoundingClientRect().bottom-svg.getBoundingClientRect().top)/o+px(8)}
 var fr=[v.x+px(8),y0,v.x+v.width-px(8),v.y+v.height-px(6)],free=function(b){return b[0]>fr[0]&&b[1]>fr[1]&&b[2]<fr[2]&&b[3]<fr[3]&&!hit(b,busy)};
 var pt=svg.createSVGPoint(),wet=function(x,y){pt.x=x;pt.y=y;return sup.isPointInFill(pt)||!!(cut&&cut.isPointInFill(pt))};
 var box=function(b){var n=0,i,j;for(i=0;i<=6;i++)for(j=0;j<=2;j++)n+=wet(b[0]+(b[2]-b[0])*i/6,b[1]+(b[3]-b[1])*j/2)?1:0;return n};// 0 all land, 21 all water
 // highway signs: one each
 var sg=el('g',{'class':'isg-sx-sg'},top);
 ROOM.forEach(function(m){var k=m[0],W=px(k.length>1?26:22),H=px(17);
  m[1].some(function(c){var x=c[0],y=c[1],bd=1e9;D.r[k].forEach(function(q){for(var i=0;i+3<q.length;i+=2)for(var j=0;j<=4;j++){var a=q[i]+(q[i+2]-q[i])*j/4,e=q[i+1]+(q[i+3]-q[i+1])*j/4,dd=Math.abs(a-c[0])+Math.abs(e-c[1]);if(dd<bd){bd=dd;x=a;y=e}}});
   var b=[x-W/2-px(3),y-H/2-px(3),x+W/2+px(3),y+H/2+px(3)];if(!free(b))return false;busy.push(b);
   el('rect',{x:x-W/2,y:y-H/2,width:W,height:H,rx:px(k==='13'?3:7),fill:'#fff',stroke:NAVY,'stroke-width':px(1.5)},sg);
   el('text',{x:x,y:y+px(4),'font-size':px(11.5),'font-weight':700,fill:NAVY,'text-anchor':'middle'},sg).textContent=k;return true})});
 // names: on their own land where they fit, else in the water beside it
 var put=function(t,x,y,a,cls){var e=el('text',a,top);e.textContent=t;if(cls)e.setAttribute('class',cls);var n=e.getComputedTextLength(),h=+a['font-size'];e.remove();
  return {e:e,n:n,h:h,at:function(x,y){e.setAttribute('x',R(x));e.setAttribute('y',R(y+h*.35));top.appendChild(e)},box:function(x,y,p){p=px(p||2);return[x-n/2-p,y-h*.5-p,x+n/2+p,y+h*.5+p]}}};
 LAND.forEach(function(c){var t=put(c[0].toUpperCase(),0,0,{'font-size':px(12),'font-weight':800,style:'letter-spacing:.14em',fill:'#686672','text-anchor':'middle'},'m');
  c[1].some(function(p){var b=t.box(p[0],p[1],5);if(!free(b)||box(b)>0)return false;busy.push(b);t.at(p[0],p[1]);return true})});
 BAY.forEach(function(c){var t=put(c[0],0,0,{'font-size':px(12),'font-weight':400,fill:'#fff','text-anchor':'middle'});c[1].some(function(p){var b=t.box(p[0],p[1],3);if(!free(b)||box(b)<21)return false;busy.push(b);t.at(p[0],p[1]);return true})});
 isle={svg:svg,o:o,top:top,put:put,free:free,box:box,at:{}};show(null);hear(svg);
}
// island names: only while the pointer is on the island (Alex 2026-12-24: "fuck it just show the names on hover only. eagle isalnd too")
var isle,on=null;
function away(q,x,y){var m=1e9,i,j,In=false;for(i=0,j=q.length-2;i<q.length;j=i,i+=2){var a=q[j],b=q[j+1],c=q[i],d=q[i+1],w=c-a,h=d-b,l=w*w+h*h,t=l?Math.max(0,Math.min(1,((x-a)*w+(y-b)*h)/l)):0;
  m=Math.min(m,Math.hypot(x-a-t*w,y-b-t*h));if((b>y)!==(d>y)&&x<(a-c)*(y-d)/(b-d)+c)In=true!==In}return In?0:m}
function show(u){var k=isle;if(on&&(!u||on.u!==u)){on.g.style.opacity=0;(function(g){setTimeout(function(){g.remove()},160)})(on.g);on=null}
 if(!u||on)return;var px=function(n){return n/k.o},g=el('g',{'class':'isg-sx-is'},k.top),t=k.put(u[0],0,0,{'font-size':px(13),'font-weight':500,fill:'#fff',stroke:NAVY,'stroke-width':px(4),'paint-order':'stroke','stroke-linejoin':'round','text-anchor':'middle'});
 var c=k.at[u[0]];if(!c){var q=u[1],X=q.filter(function(v,i){return i%2===0}),Y=q.filter(function(v,i){return i%2}),B=[Math.min.apply(0,X),Math.min.apply(0,Y),Math.max.apply(0,X),Math.max.apply(0,Y)],mx=(B[0]+B[2])/2,my=(B[1]+B[3])/2,n=t.n/2+px(7),h=t.h/2+px(5);
  // the open water nearest its own island that stays clear of every other one; Madeline's never goes under, where the La Pointe card opens
  var L=[],i,j;for(i=0;i<=12;i++)for(j=0;j<=12;j++){var x=B[0]-n+(B[2]-B[0]+2*n)*i/12,y=B[1]-h-px(4)+(B[3]-B[1]+2*h+px(8))*j/12,b=t.box(x,y,2),own=1e9,oth=1e9;
   if(!k.free(b)||(u[0]==='Madeline Island'&&y>my))continue;
   for(var e=0;e<=6;e++)for(var f=0;f<=2;f++){var X1=b[0]+(b[2]-b[0])*e/6,Y1=b[1]+(b[3]-b[1])*f/2;own=Math.min(own,away(q,X1,Y1));D.i.forEach(function(w){if(w!==u)oth=Math.min(oth,away(w[1],X1,Y1))})}
   if(own<px(3))continue;L.push([own*k.o+Math.max(0,9-oth*k.o)*5+Math.abs(x-mx)*k.o*.12,x,y,b])}
  L.sort(function(m,w){return m[0]-w[0]});var bs=1e9;c=[mx,B[1]-h];
  for(i=0;i<L.length&&i<60&&L[i][0]<bs;i++){var sc=L[i][0]+(21-k.box(L[i][3]))*12;if(sc<bs){bs=sc;c=[L[i][1],L[i][2]]}}
  k.at[u[0]]=c}
 t.at(c[0],c[1]);g.appendChild(t.e);on={u:u,g:g}}
function hear(svg){if(svg.__isgIs)return;svg.__isgIs=1;
 // what a town leaves behind (reservation, roads, labels) goes at the same time and pace as its shade: the shared map file holds it back
 // 220ms for shared roads, and it was left standing on bare land (Alex 2026-12-24: "why to the reservation boundaries fade out at a different rate")
 new MutationObserver(function(l){l.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1&&n.classList.contains('isg-fading')&&n.getAnimations)n.getAnimations().forEach(function(a){a.effect.updateTiming({delay:0,duration:250,easing:'ease'})})})})}).observe(svg,{childList:true});
 svg.addEventListener('pointermove',function(e){if(!isle||isle.svg!==svg)return;if(e.target.closest&&e.target.closest('.isg-gpt'))return show(null);
  var r=svg.getBoundingClientRect(),v=svg.viewBox.baseVal,x=v.x+(e.clientX-r.left)/isle.o,y=v.y+(e.clientY-r.top)/isle.o,best=null,m=7/isle.o;
  D.i.forEach(function(u){var a=away(u[1],x,y);if(a<m||a===0){m=a;best=u}});show(best)});
 svg.addEventListener('pointerleave',function(){if(isle)show(null)})}
function tick(){try{if(!st){st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}
 var s=document.querySelector('.isg-gband:not(.is-mb)>svg');if(s)draw(s)}catch(e){window.__isgSupErr=String(e&&e.stack||e)}}
var n=0;(function go(){tick();if(++n<240)setTimeout(go,n<160?125:1000)})();
window.addEventListener('resize',function(){clearTimeout(tick.t);tick.t=setTimeout(function(){tick();setTimeout(tick,900)},300)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){last='';tick()});
window.__isgSupDraw=function(){last='';tick()};
})();

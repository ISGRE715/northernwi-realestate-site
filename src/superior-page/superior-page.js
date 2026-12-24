/* Lake Superior page (/wi/lake-superior/): depth lines, highways, county lines and island names on the page's own map.
   Computers: drawn into the band's svg, under its town names and homes. Phones: depth lines on the Mapbox map.
   Data: data.py. No backslashes in this file. __DATA__ is filled in by build.py. */
(function(){
if(location.pathname.replace(/[/]+$/,'')!=='/wi/lake-superior'||window.__isgSup)return;window.__isgSup=1;
var D=__DATA__,NS='http://www.w3.org/2000/svg',NAVY='#0C0F24',KX=.692773*449.2745710571165,KY=449.2745710571165;
var ROOM=[['2',[[571,260],[510,251],[447,243.6],[418,251.6]]],['2',[[703,228],[690,228],[760,266]]],['13',[[531,124],[445,157],[401,207],[480,150]]],['13',[[627,209],[640,190],[641,155],[650,275]]],['53',[[336,262],[341,275]]],['63',[[585,285],[585,276]]]];
var BAY=[['Chequamegon Bay',[[650,205],[645,212],[655,200]]]];
var LAND=[['Douglas County',[[330,262],[300,258],[395,225],[290,262]]],['Bayfield County',[[545,200],[540,215],[560,185],[520,215]]],['Ashland County',[[705,262],[700,272],[690,255],[715,275]]],['Iron County',[[778,262],[775,285]]]];
var css='@keyframes isgsx{from{opacity:0}}.isg-sx{pointer-events:none}.isg-sx-in .isg-sx{animation:isgsx .3s ease both}.isg-sx text{font-family:Roboto,sans-serif;letter-spacing:.02em}.isg-sx .m{font-family:Manrope,sans-serif}'+
 '.isg-sx-sg{transition:opacity .15s}.isg-gband svg:has(.isg-grt>*) .isg-sx-sg,.isg-gband svg:has(.isg-gqr>*) .isg-sx-sg{opacity:0}';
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
 var df=el('defs',{'class':'isg-sx'}),cp=el('clipPath',{id:'isg-sx-w'},df);el('path',{d:sup.getAttribute('d')},cp);if(cut)el('path',{d:cut.getAttribute('d')},cp);
 var lg=el('linearGradient',{id:'isg-sx-f',gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1:-40,y2:-24},df);el('stop',{offset:0,'stop-color':'#000'},lg);el('stop',{offset:1,'stop-color':'#fff'},lg);
 var mk=el('mask',{id:'isg-sx-m',maskUnits:'userSpaceOnUse',x:0,y:-300,width:1200,height:900},df);el('rect',{x:0,y:-300,width:1200,height:900,fill:'url(#isg-sx-f)'},mk);
 svg.insertBefore(df,svg.firstChild);
 band.classList.toggle('isg-sx-in',!draw.n&&!document.documentElement.classList.contains('isg-gwait'));draw.n=1;// drawn late: fades in once
 var g=el('g',{'class':'isg-sx'}),land=el('g',{'class':'isg-sx'}),top=el('g',{'class':'isg-sx'});
 svg.insertBefore(land,cut||sup);svg.insertBefore(g,dot);svg.insertBefore(top,dot);
 D.c.forEach(function(q){el('path',{d:path(q),fill:'none',stroke:'#b9bac2','stroke-width':px(1)},land)});
 var w=el('g',{'clip-path':'url(#isg-sx-w)',mask:'url(#isg-sx-m)',fill:'none',stroke:'#fff','stroke-width':px(1),'stroke-dasharray':px(5)+' '+px(3.4),'stroke-opacity':.5},g);
 var deps=Object.keys(D.d).filter(function(k){return +k>20});
 deps.forEach(function(k){el('path',{d:D.d[k].map(path).join('')},w)});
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
 // how far a name's box is from an island's own land
 var gap=function(b,u){if(!u[5]){u[5]=[];for(var i=0;i<=10;i++)for(var j=0;j<=10;j++){var x=u[3][0]+(u[3][2]-u[3][0])*i/10,y=u[3][1]+(u[3][3]-u[3][1])*j/10;if(!wet(x,y))u[5].push([x,y])}}
  return u[5].reduce(function(m,p){return Math.min(m,Math.hypot(Math.max(0,b[0]-p[0],p[0]-b[2]),Math.max(0,b[1]-p[1],p[1]-b[3])))},1e9)};
 var isl=function(i,name,water){var t=put(name,0,0,{'font-size':px(11),'font-weight':400,fill:NAVY,'text-anchor':'middle'}),b,B=i[3],c=[(B[0]+B[2])/2,(B[1]+B[3])/2],m,done=0;
  // on the island, level or along its length, as near its middle as it goes
  if((B[2]-B[0])*(B[2]-B[0])+(B[3]-B[1])*(B[3]-B[1])>t.n*t.n){var best=null;[0,-22,-34,-46,-58,-70].forEach(function(an){if(best&&an<0&&best[0]===0)return;var ca=Math.cos(an*Math.PI/180),sa=Math.sin(an*Math.PI/180),L=t.n/2+px(3),Hh=t.h/2+px(1);
   for(var u=1;u<12;u++)for(var q=1;q<12;q++){var x=B[0]+(B[2]-B[0])*u/12,y=B[1]+(B[3]-B[1])*q/12,ok=1;if(best&&Math.hypot(x-c[0],y-c[1])>=best[1])continue;for(var z=0;z<9&&ok;z++)for(var f=-1;f<=1&&ok;f++){var e=[-4,4,-2,2,0,-3,3,-1,1][z];var X=x+ca*L*e/4-sa*Hh*f,Y=y+sa*L*e/4+ca*Hh*f;if(wet(X,Y)||hit([X-px(2),Y-px(2),X+px(2),Y+px(2)],busy)||X>fr[2])ok=0}
    var d=Math.hypot(x-c[0],y-c[1]);if(ok&&(!best||d<best[1]))best=[an,d,x,y,ca,sa,L,Hh]}});
   if(best){var bw=Math.abs(best[4])*best[6]+Math.abs(best[5])*best[7],bh=Math.abs(best[5])*best[6]+Math.abs(best[4])*best[7];busy.push([best[2]-bw,best[3]-bh,best[2]+bw,best[3]+bh]);t.at(best[2],best[3]);if(best[0])t.e.setAttribute('transform','rotate('+best[0]+' '+R(best[2])+' '+R(best[3])+')');done=1}}
  if(done)return 1;t.e.setAttribute('fill','#fff');t.e.setAttribute('stroke',NAVY);t.e.setAttribute('stroke-width',px(4));t.e.setAttribute('paint-order','stroke');t.e.setAttribute('stroke-linejoin','round');
  // in the water: the spot all round it that is nearest its own land and farthest from any other island's
  var r=t.n/2+px(6),h=t.h/2+px(3),W=B[2]-B[0],H=B[3]-B[1],f,cand=[],bs=-1e9,at=null;
  for(f=0;f<=4;f++){cand.push([B[0]+W*f/4,B[1]-h],[B[0]+W*f/4,B[3]+h],[B[0]-r,B[1]+H*f/4],[B[2]+r,B[1]+H*f/4],[B[0]-r+W*f/4,B[1]-h],[B[2]+r-W*f/4,B[1]-h],[B[0]-r+W*f/4,B[3]+h],[B[2]+r-W*f/4,B[3]+h])}
  cand.forEach(function(p){b=t.box(p[0],p[1],1.5);b[0]-=px(3);b[2]+=px(3);if(!free(b)||box(b)<21)return;
   b=t.box(p[0],p[1],0);var k=gap(b,i),near=1e9;if(k>px(14))return;D.i.forEach(function(u){if(u!==i)near=Math.min(near,gap(b,u))});
   if(near<k+px(4))return;var sc=Math.min(near,px(22))-1.5*k-.08*Math.hypot(p[0]-c[0],p[1]-c[1]);if(sc>bs){bs=sc;at=p}});
  if(!at)return 0;b=t.box(at[0],at[1],1.5);b[0]-=px(3);b[2]+=px(3);busy.push(b);t.at(at[0],at[1]);return 1};
 D.i.forEach(function(i){isl(i,i[0],1)||isl(i,i[0].replace(' Island',''),1)});
 BAY.forEach(function(c){var t=put(c[0],0,0,{'font-size':px(12),'font-weight':400,fill:'#fff','text-anchor':'middle'});c[1].some(function(p){var b=t.box(p[0],p[1],3);if(!free(b)||box(b)<21)return false;busy.push(b);t.at(p[0],p[1]);return true})});
 // depths: each in a gap in its own line, spread out, the deep open water first
 var got=[];deps.slice().reverse().forEach(function(k){var t=k+' ft',c=[];D.d[k].forEach(function(q){for(var i=4;i+5<q.length;i+=2){var dx=q[i+4]-q[i-4],dy=q[i+5]-q[i-3];c.push([q[i],q[i+1],Math.abs(dy)/(Math.abs(dx)+.01)])}});
  c.sort(function(a,b){return a[2]-b[2]});c.forEach(function(p){if(p[2]>1.2||p[1]<-22)return;
   if(got.some(function(e){var d=Math.hypot(e[0]-p[0],e[1]-p[1]);return d<px(e[2]===k?260:70)}))return;
   var x=put(t,0,0,{'font-size':px(11),'font-weight':500,fill:'#fff',stroke:NAVY,'stroke-width':px(6),'paint-order':'stroke','stroke-linejoin':'round','text-anchor':'middle'}),b=x.box(p[0],p[1],3);
   if(!free(b)||box(b)<21)return;busy.push(b);got.push([p[0],p[1],k]);x.at(p[0],p[1])})});
}
/* phones: the same lines on the Mapbox map, more of them as it is zoomed */
function phone(m){if(m.__isgSup)return;try{if(!m.isStyleLoaded())return;m.__isgSup=1;
 var F=[];Object.keys(D.d).forEach(function(k){D.d[k].forEach(function(q){var c=[];for(var i=0;i<q.length;i+=2)c.push([+(q[i]/KX-92.9294).toFixed(5),+(47.11-q[i+1]/KY).toFixed(5)]);F.push({type:'Feature',properties:{f:+k,t:k+' ft'},geometry:{type:'LineString',coordinates:c}})})});
 m.addSource('isg-sx',{type:'geojson',data:{type:'FeatureCollection',features:F}});
 var own=m.getStyle().layers.filter(function(l){return l.type==='symbol'||(l.source&&/^isg/.test(l.source)&&l.type==='circle')})[0],z=own&&own.id,font=['DIN Pro Medium','Arial Unicode MS Regular'];m.getStyle().layers.some(function(l){var f=l.type==='symbol'&&l.layout&&l.layout['text-font'];if(Array.isArray(f)&&typeof f[0]==='string'&&f[0]!=='literal'){font=f;return true}return false});
 var flt=['step',['zoom'],['in',['get','f'],['literal',[100,400,800]]],8.5,['>',['get','f'],20],10,true];
 m.addLayer({id:'isg-sx-l',type:'line',source:'isg-sx',filter:flt,paint:{'line-color':'#fff','line-opacity':.5,'line-width':1,'line-dasharray':[5,3.4]}},z);
 m.addLayer({id:'isg-sx-t',type:'symbol',source:'isg-sx',filter:flt,layout:{'symbol-placement':'line','symbol-spacing':260,'text-field':['get','t'],'text-font':font,'text-size':10.5,'text-max-angle':35},paint:{'text-color':'#fff','text-halo-color':NAVY,'text-halo-width':2}},z);
}catch(e){m.__isgSup=0}}
function tick(){try{if(!st){st=document.createElement('style');st.textContent=css;document.head.appendChild(st)}
 var s=document.querySelector('.isg-gband:not(.is-mb)>svg');if(s)draw(s);var W=window.ISG&&ISG.water;if(W&&W.__gmm)phone(W.__gmm)}catch(e){window.__isgSupErr=String(e&&e.stack||e)}}
var n=0;(function go(){tick();if(++n<240)setTimeout(go,n<160?125:1000)})();
window.addEventListener('resize',function(){clearTimeout(tick.t);tick.t=setTimeout(function(){tick();setTimeout(tick,900)},300)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){last='';tick()});
window.__isgSupDraw=function(){last='';tick()};
})();

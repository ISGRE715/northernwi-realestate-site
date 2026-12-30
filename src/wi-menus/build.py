import re
css=open('/tmp/w/src/isg-wi-menus.css').read();css=re.sub(r'/\*.*?\*/','',css,flags=re.S);css=re.sub(r'\n+','',css).replace('\\','\\\\').replace("'","\\'")
s=open('/tmp/w/src/isg-wi-menus.src.js').read().replace('__CSS__',css)
open('/tmp/w/src/isg-wi-menus.js','w').write(s)
t=open('/tmp/w/b/zo.html').read()
def r(a,b,n=1):
    global t
    assert t.count(a)==n,(t.count(a),a); t=t.replace(a,b)
r("height:calc(100vh - var(--isg-bh,56px)) !important;height:calc(100dvh - var(--isg-bh,56px)) !important","height:calc(100vh - var(--isg-bh,56px) - var(--isg-ft,0px)) !important;height:calc(100dvh - var(--isg-bh,56px) - var(--isg-ft,0px)) !important")
r(".isg-wi__bar{position:fixed !important;",".isg-wim{position:fixed;left:0;right:0;bottom:0;min-height:54px;z-index:2147483001;background:#fff;animation:isgfs .18s ease;}.isg-wi__bar{position:fixed !important;")
# listed lakes in lake blue, then the places' dots, on the canvas that holds the names
r("var H=svg.__isgll;if(H&&H.p){",";if(svg.__isgun&&svg.__isgfs){svg.__isgun(x,v,k,dpr)};(svg.__isgls||[]).concat(svg.__isgll||[]).forEach(function(H){if(H&&H.p){")
r("x.fill(H.p,'evenodd')}x.setTransform(1,0,0,1,0,0)}\n","x.fill(H.p,'evenodd')}x.setTransform(1,0,0,1,0,0)}})\n")
r("if(G){settle(Q,G,v,k)}\nx.globalAlpha=1}","if(G){settle(Q,G,v,k)}\nif(svg.__isgpt&&svg.__isgfs){svg.__isgpt(x,v,k,dpr)}\nx.globalAlpha=1}")
r("top=null,czOff=0,","top=null,M=null,foot=null,pad=0,LX=null,czOff=0,")
r("function lay(){if(top){","function lay(){if(foot){mp.style.setProperty('--isg-ft',foot.offsetHeight+'px')}if(top){")
r("return [Math.max(C.VX,Math.min(C.VX+C.VW-w,x)),Math.max(0,Math.min(hh-h,y)),w,h].map(","return [Math.max(C.VX,Math.min(C.VX+C.VW-w,x)),Math.max(0,Math.min(hh-h+pad*w/wd,y)),w,h].map(")
r("if(e[0]<C.VX||e[0]+e[2]>C.VX+C.VW){e[0]=v[0]}if(e[1]<0||e[1]+e[3]>hh)","if(e[0]<C.VX||e[0]+e[2]>C.VX+C.VW){e[0]=v[0]}if(e[1]<0||e[1]+e[3]>hh+pad*e[2]/wd)")
r("wr(cur);drv.relay();paint()}\nfunction close(){stop();end();hide();dark();","wr(cur);drv.relay();paint();if(M){M.size()}}\nfunction close(){stop();end();if(M){M.close();M=null}hide();dark();")
r("top.el.remove();ph.parentNode","top.el.remove();foot.remove();mp.style.removeProperty('--isg-ft');ph.parentNode")
r("reset:function(){hide();var c=cur[0]+cur[2]/2;glide(clamp(c-maxW/2,0,maxW),350)}","reset:function(){hide();if(M){M.reset()}whole()}")
r("top.el.classList.add('isg-wi__bar')\n","""top.el.classList.add('isg-wi__bar')
foot=D.createElement('div');foot.className='isg-wim';D.body.appendChild(foot)
""")
r("drv.relay();paint()\nif(was)","""drv.relay();paint();menus()
if(was)""")
r("function fling(){","""function whole(){var c=cur[0]+cur[2]/2;glide(clamp(c-maxW/2,0,maxW),350)}
// 2026-12-29: the bottom menus (js/isg-wi-menus) move the map with these. pad is the height an open menu covers; the map runs on under it.
// fit: a box in map units, in the part of the map that neither a menu nor (crd) the card covers; fill is how much of that part it may take
function fit(b,crd,fill){var under=pad||(crd&&box&&box.classList.contains('is-on')&&wd<600?box.offsetHeight+16:0),vis=Math.max(120,ht-under),bw=Math.max(1,b[2]-b[0]),bh=Math.max(1,b[3]-b[1]),w=Math.max(bw/(0.86*(fill||1)),bh/(0.84*(fill||1))*wd/vis)
w=Math.max(C.VW/8,Math.min(maxW,w));var u=w/wd,p0=pad;pad=Math.max(pad,under);var to=clamp((b[0]+b[2])/2-w/2,(b[1]+b[3])/2-vis/2*u,w);pad=p0;to[0]=Math.max(LX!=null?LX:C.VX,to[0]);if(!pad&&under){to[1]=Math.min(to[1],Math.max(0,hh-to[3]))}
if(Math.abs(to[0]-cur[0])+Math.abs(to[1]-cur[1])+Math.abs(to[2]-cur[2])<0.5){return}glide(to,480)}
function place(){if(!box){return}box.style.left='8px';box.style.top=Math.max(8,ht-box.offsetHeight-8)+'px'}
function menus(){var f=W.isgWiMenus;if(!f){W.isgWiMenusReady=function(){W.isgWiMenusReady=null;if(O===svg&&!M){menus()}};if(W.ISG.wiMenusLoad){W.ISG.wiMenusLoad()}return}
M=f({svg:svg,mp:mp,box:box,foot:foot,fit:fit,whole:whole,hide:hide,dark:dark,place:place,pad:function(n){pad=n},view:function(){return cur},min:function(){return C.VW/8},
settle:function(){var to=clamp(cur[0],cur[1],cur[2]);if(Math.abs(to[1]-cur[1])>0.2){glide(to,280)}},lakeCard:function(q){W.ISG.wiLakeCard(svg,q)},subCard:function(k,n,t){W.ISG.wiSubCard(k,n,t)}})}
function fling(){""")
r("W.addEventListener('popstate',close);O=svg}","W.addEventListener('popstate',close);O=svg;if(!M){menus()}}")
r("drv.relay();paint();menus()\n","drv.relay();paint()\n")
# Burnett County runs on west of the line where the map stops at rest: its ground is drawn, so a pick there may reach it
r("return [Math.max(C.VX,Math.min(C.VX+C.VW-w,x))","return [Math.max(low(),Math.min(C.VX+C.VW-w,x))")
r("if(e[0]<C.VX||e[0]+e[2]","if(e[0]<low()||e[0]+e[2]")
r("function clamp(x,y,w){","function low(){return LX!=null?LX:Math.min(C.VX,cur?cur[0]:C.VX)}\nfunction clamp(x,y,w){")
r("glide(clamp(c-maxW/2,0,maxW),350)}\n// 2026","glide(clamp(Math.max(C.VX,c-maxW/2),0,maxW),350)}\n// 2026")
r("pad:function(n){pad=n},","pad:function(n){pad=n},reach:function(x){LX=x},")
r("if(svg.__isgpt&&svg.__isgfs)","if(svg.__isgwn&&svg.__isgfs){svg.__isgwn(x,v,k,dpr)}\nif(svg.__isgpt&&svg.__isgfs)")
# the menus' file: asked for as soon as a touch screen has the map, so the buttons are there when it opens
r("W.addEventListener('click',function(e){if(O||!mob()||!e.target.closest){return}var s=e.target.closest('svg.isg-wi__svg')","""var asked=0
function load(){if(asked||W.isgWiMenus){return}asked=1;var s=D.createElement('script');s.async=true;s.src='__MENUS__';s.onerror=function(){asked=0;s.remove()};D.head.appendChild(s)}
var mi=0,miv=setInterval(function(){if(W.ISG&&!W.ISG.wiMenusLoad){W.ISG.wiMenusLoad=load}if(mob()&&D.documentElement.classList.contains('isg-wi-ready')){clearInterval(miv);load()}else if(++mi>120){clearInterval(miv)}},500)
W.addEventListener('click',function(e){if(O||!mob()||!e.target.closest){return}var s=e.target.closest('svg.isg-wi__svg')""")
# cards the menus ask for
r("light(q);sale(q,y)},true)","light(q);sale(q,y)},true)\nW.ISG.wiLakeCard=function(s,q){var y=fill(b,q,1);light(q);sale(q,y)}\nW.ISG.wiSubCard=function(k,n,t){var f=D.createDocumentFragment(),h=el('isg-wibox__hd',null,f),c=W.ISG.PLACES[k]||{},y;el('isg-wibox__s',t+', WI',h);el('isg-wibox__h',n,h);if(c.sub){el('isg-wibox__s',c.sub,h)}y=row(f,'For sale','...');b.textContent='';b.appendChild(f);var a=el('a','View '+n,b);a.className='isg-wibox__go';a.href=k;b.classList.add('is-on');sale([k],y)}")
r("if(!c||!c.cond){","var cd=c&&(c.cond||(c.ring&&{location:{mapPath:c.ring}}));if(!cd){")
r("JSON.stringify(c.cond)","JSON.stringify(cd)")
r('W.ISG.wiSubCard=function','W.ISG.wiSale=sale\nW.ISG.wiSubCard=function')
# 12/30: the map meets the menus whatever the phone's bottom edge does: pinned to the bottom, re-laid when the menus change height, white behind
r("height:calc(100vh - var(--isg-bh,56px) - var(--isg-ft,0px)) !important;height:calc(100dvh - var(--isg-bh,56px) - var(--isg-ft,0px)) !important;","bottom:var(--isg-ft,0px) !important;height:auto !important;box-shadow:0 120px 0 #fff !important;")
r("function onsize(){if(!mob()){W.history.back();return}stop();","var RO=null\nfunction same(){return foot&&mp.style.getPropertyValue('--isg-ft')===foot.offsetHeight+'px'&&mp.clientWidth===wd&&mp.clientHeight===ht}\nfunction onsize(){if(!mob()){W.history.back();return}resize()}\nfunction resize(){stop();")
r("function close(){stop();end();if(M)","function close(){if(RO){RO.disconnect();RO=null}stop();end();if(M)")
r("W.addEventListener('popstate',close);O=svg;","W.addEventListener('popstate',close);O=svg;if(W.ResizeObserver){RO=new W.ResizeObserver(function(){if(O===svg&&!same()){resize()}});RO.observe(foot);RO.observe(mp)};")
open('/tmp/w/src/fold.tpl.html','w').write(t)
open('/tmp/w/bench/fold.html','w').write(t.replace('__MENUS__','https://northernwi.realestate/js/isg-wi-menus.js'))
print(len(t),t.count('\\'),len(s))

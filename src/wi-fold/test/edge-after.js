// after-script: open the /wi/ map full screen and drag it; cost of a frame, whole and by part
return (async function(){
var W=window,D=document,wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})},out={hover:matchMedia('(hover: none)').matches,dpr:devicePixelRatio};
var s=D.querySelector('svg.isg-wi__svg');if(!s)return {err:'no map'};
scrollTo(0,s.getBoundingClientRect().top+scrollY-100);await wait(800);
var r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,p=D.elementFromPoint(x,y);if(!s.contains(p))p=s;
p.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(2500);
var F=s.__isgfs;out.fs=!!F;if(!F){out.at=String(p.className&&p.className.baseVal||p.tagName);return out}
[].forEach.call(D.querySelectorAll('.isg-pinch'),function(e){e.remove()});
var cx=innerWidth/2,cy=innerHeight/2;[].forEach.call(D.querySelectorAll('.isg-wi'),function(){});
function tt(el,type,pts,x,y){var l=pts.map(function(p,i){return {identifier:i,clientX:p[0],clientY:p[1],pageX:p[0],pageY:p[1],target:el}}),e=new Event(type,{bubbles:true,cancelable:true});['touches','targetTouches'].forEach(function(n){Object.defineProperty(e,n,{value:l})});Object.defineProperty(e,'changedTouches',{value:l.length?l:[{identifier:0,clientX:x,clientY:y,target:el}]});el.dispatchEvent(e);return e.defaultPrevented}
function V(){return (s.__isgv||s.getAttribute('viewBox').split(' ').map(Number)).map(function(n){return Math.round(n*100)/100}).join(' ')}
async function touch(pts,ms){var el=D.elementFromPoint(pts[0][0][0],pts[0][0][1]);tt(el,'touchstart',pts[0]);for(var i=1;i<pts.length;i++){await new Promise(requestAnimationFrame);tt(el,'touchmove',pts[i])}await wait(ms||0);var p=pts[pts.length-1][0];tt(el,'touchend',[],p[0],p[1])}
async function tap(x,y){var el=D.elementFromPoint(x,y);tt(el,'touchstart',[[x,y]]);tt(el,'touchend',[],x,y);el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(1400)}
function pathp(n,f){var a=[];for(var i=0;i<=n;i++)a.push(f(i/n));return a}

var P=CanvasRenderingContext2D.prototype,d0=P.drawImage,c0=P.clearRect,R=[];
P.clearRect=function(){if((this.canvas.className||'').indexOf('pzl')>=0)R=[];return c0.apply(this,arguments)};
P.drawImage=function(i,x,y){if((this.canvas.className||'').indexOf('pzl')>=0)R.push([x,y,i.width,i.height,this.globalAlpha,this.canvas.width]);return d0.apply(this,arguments)};
var fr=[],cut=0,views=0,names=0;out.start=V();
for(var n=0;n<14;n++){if(n===5||n===10){await touch(pathp(8,function(k){return [[cx-50-50*k,cy],[cx+50+50*k,cy]]}))}
else{var g=n*1.3,l=0;await touch(pathp(14,function(k){var t=performance.now();if(l)fr.push(t-l);l=t;return [[cx+Math.cos(g)*130*(2*k-1),cy+Math.sin(g)*170*(2*k-1)]]}),120)}
await wait(700);views++;names+=R.length;cut+=R.filter(function(r){return r[4]>.05&&((r[0]<0&&r[0]+r[2]>0)||(r[0]+r[2]>r[5]&&r[0]<r[5]))}).length}
fr.sort(function(a,b){return a-b});out.ms=Math.round(fr[fr.length>>1]);out.p90=Math.round(fr[Math.floor(fr.length*.9)]);out.views=views;out.names=names;out.cut=cut;
await tap(cx,cy);out.card=(D.querySelector('.isg-wibox.is-on')||{}).textContent;out.moves=V()!==out.start;
history.back();await wait(1500);out.closed=!s.__isgfs;scrollTo(0,300);await wait(300);out.scroll=scrollY;return out})()
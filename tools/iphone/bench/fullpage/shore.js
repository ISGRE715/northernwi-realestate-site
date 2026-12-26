// after-script: open the /wi/ map full screen and drag it; cost of a frame, whole and by part
return (async function(){
var W=window,D=document,wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})},out={hover:matchMedia('(hover: none)').matches,dpr:devicePixelRatio};
var s=D.querySelector('svg.isg-wi__svg');if(!s)return {err:'no map'};
scrollTo(0,s.getBoundingClientRect().top+scrollY-100);await wait(800);
var r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,p=D.elementFromPoint(x,y);if(!s.contains(p))p=s;
p.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(5500);
var F=s.__isgfs;out.fs=!!F;if(!F){out.at=String(p.className&&p.className.baseVal||p.tagName);return out}
[].forEach.call(D.querySelectorAll('.isg-pinch'),function(e){e.remove()});
var cx=innerWidth/2,cy=innerHeight/2;[].forEach.call(D.querySelectorAll('.isg-wi'),function(){});
function tt(el,type,pts,x,y){var l=pts.map(function(p,i){return {identifier:i,clientX:p[0],clientY:p[1],pageX:p[0],pageY:p[1],target:el}}),e=new Event(type,{bubbles:true,cancelable:true});['touches','targetTouches'].forEach(function(n){Object.defineProperty(e,n,{value:l})});Object.defineProperty(e,'changedTouches',{value:l.length?l:[{identifier:0,clientX:x,clientY:y,target:el}]});el.dispatchEvent(e);return e.defaultPrevented}
function V(){return (s.__isgv||s.getAttribute('viewBox').split(' ').map(Number)).map(function(n){return Math.round(n*100)/100}).join(' ')}
async function touch(pts,ms){var el=D.elementFromPoint(pts[0][0][0],pts[0][0][1]);tt(el,'touchstart',pts[0]);for(var i=1;i<pts.length;i++){await new Promise(requestAnimationFrame);tt(el,'touchmove',pts[i])}await wait(ms||0);var p=pts[pts.length-1][0];tt(el,'touchend',[],p[0],p[1])}
async function tap(x,y){var el=D.elementFromPoint(x,y);tt(el,'touchstart',[[x,y]]);tt(el,'touchend',[],x,y);el.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(1400)}
function pathp(n,f){var a=[];for(var i=0;i<=n;i++)a.push(f(i/n));return a}

var frames=[],rec=0,lastT=0;(function f(){var t=performance.now();if(rec&&lastT)frames.push(Math.round(t-lastT));lastT=t;requestAnimationFrame(f)})();
function st(){return {box:D.querySelector('.isg-wibox').className,op:D.querySelector('.isg-wibox').style.opacity,cl:s.querySelectorAll('.isg-wi__cl.is-on').length,zos:s.querySelectorAll('g.isg-wi__zos *').length,lx:[].filter.call(s.querySelectorAll('g.isg-wi__lxs>g'),function(g){return getComputedStyle(g).display!=='none'}).length,v:V()}}
async function watch(n,f){frames=[];rec=1;await f();rec=0;out[n]={f:frames.join(' '),st:st()}}


var tl=ISG.WI.tl['Ashland'],v=s.getAttribute('viewBox').split(' ').map(Number),r1=s.getBoundingClientRect();
var X=r1.left+(tl[0]-v[0])/v[2]*r1.width,Y=r1.top+(tl[1]-v[1])/v[3]*r1.height;
if(X<20||X>innerWidth-20){await touch(pathp(15,function(k){return [[cx+(X<20?-1:1)*(80-160*k),cy]]}),150);await wait(600);v=s.getAttribute('viewBox').split(' ').map(Number);X=r1.left+(tl[0]-v[0])/v[2]*r1.width}
await watch('tapshore',function(){return tap(X,Y)});await wait(1000);var ax=cx+60;await watch('dragshore',function(){return touch(pathp(20,function(k){return [[ax-120*k,cy-170+60*k]]}),120)});await wait(1500);[].forEach.call(D.querySelectorAll('.isg-pinch'),function(e){e.remove()});out.st=st();return out})()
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

await watch('pinch',function(){return touch(pathp(12,function(k){return [[cx-30-60*k,cy],[cx+30+60*k,cy]]}))});await wait(500);
await watch('drag_unlit',function(){return touch(pathp(20,function(k){return [[cx+80-150*k,cy+60-90*k]]}),120)});await wait(500);
await watch('tap',function(){return tap(cx+20,cy+30)});await wait(1500);
out.under=(function(){var e=D.elementFromPoint(cx+60,cy-150);return e.tagName+'.'+e.getAttribute('class')})();
await watch('drag_lit',function(){return touch(pathp(20,function(k){return [[cx+60-120*k,cy-150+90*k]]}),120)});await wait(800);
await watch('tap2',function(){return tap(cx-60,cy-120)});await wait(1500);out.end=st();
return out})()
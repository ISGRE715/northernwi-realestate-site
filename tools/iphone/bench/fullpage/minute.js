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
var t0=performance.now(),n=0,bad=0,mem=[];while(performance.now()-t0<60000){var a=n%6;if(a===4){await touch(pathp(10,function(k){var q=n%12<6?50+50*k:120-70*k;return [[cx-q,cy],[cx+q,cy]]}))}else if(a===5){await tap(cx+10*(n%9),cy)}else{await touch(pathp(14,function(k){var g=n*1.3;return [[cx+Math.cos(g)*100*(2*k-1),cy+Math.sin(g)*150*(2*k-1)]]}))}n++;await wait(150)}
var g=D.querySelector('.isg-wi__cvA').getContext('webgl');out.rounds=n;out.gl=[g.getError(),g.isContextLost(),s.classList.contains('isg-cv')];var v1=V();await touch(pathp(12,function(k){return [[cx-60+90*k,cy-40+60*k]]}),120);out.moves=v1!==V();history.back();await wait(1500);out.closed=!s.__isgfs;scrollTo(0,300);await wait(300);out.scroll=scrollY;return out})()
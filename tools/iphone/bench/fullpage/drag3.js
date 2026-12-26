// after-script: open the /wi/ map full screen and drag it; cost of a frame, whole and by part
return (async function(){
var W=window,D=document,wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})},out={hover:matchMedia('(hover: none)').matches,dpr:devicePixelRatio};
var s=D.querySelector('svg.isg-wi__svg');if(!s)return {err:'no map'};
scrollTo(0,s.getBoundingClientRect().top+scrollY-100);await wait(800);
var r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,p=D.elementFromPoint(x,y);if(!s.contains(p))p=s;
p.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(5500);
var F=s.__isgfs;out.fs=!!F;if(!F){out.at=String(p.className&&p.className.baseVal||p.tagName);return out}
[].forEach.call(D.querySelectorAll('.isg-pinch'),function(e){e.remove()});
var P=WebGLRenderingContext.prototype,calls=0;Object.getOwnPropertyNames(P).forEach(function(k){var d=Object.getOwnPropertyDescriptor(P,k);if(typeof d.value==='function'&&k!=='constructor'){P[k]=function(){calls++;return d.value.apply(this,arguments)}}});
var cx=innerWidth/2,cy=innerHeight/2;
async function run(N,at){var fr=[],last=0;calls=0;F.ev('touchstart',at(0));await new Promise(function(res){var i=0;requestAnimationFrame(function f(t){t=performance.now();if(last)fr.push(t-last);last=t;i++;F.ev('touchmove',at(i/N));if(i<N)requestAnimationFrame(f);else{F.ev('touchend',at(1));res()}})});await wait(500);fr=fr.slice(2).sort(function(a,b){return a-b});return {avg:Math.round(fr.reduce(function(a,b){return a+b},0)/fr.length*10)/10,p90:Math.round(fr[Math.floor(fr.length*.9)]),calls:Math.round(calls/N)}}
function circ(k){var a=k*6.283;return [[cx+Math.cos(a)*110,cy+Math.sin(a)*110]]}
function line(k){return [[cx+100-200*Math.abs(1-2*k),cy]]}
function pin(a,b){return function(k){var s=a+(b-a)*k;return [[cx-s,cy],[cx+s,cy]]}}
out.rest_line=await run(40,line);out.pinch=await run(30,pin(40,100));out.z_circle=await run(60,circ);out.z_circle2=await run(60,circ);out.pinch2=await run(30,pin(50,130));out.zz_circle=await run(60,circ);out.unpinch=await run(30,pin(150,40));return out})()
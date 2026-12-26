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

var P=WebGLRenderingContext.prototype,C2=CanvasRenderingContext2D.prototype,ea=Element.prototype.setAttribute,sv={};
function noGL(on){['drawArrays','clear','copyTexImage2D','copyTexSubImage2D'].forEach(function(n){if(on){sv[n]=P[n];P[n]=function(){}}else P[n]=sv[n]})}
function noNM(on){['drawImage','fill','stroke','clearRect'].forEach(function(n){if(on){sv['c'+n]=C2[n];C2[n]=function(){}}else C2[n]=sv['c'+n]})}
function noSVG(on){Element.prototype.setAttribute=on?function(n){if(s.contains(this)&&this!==s)return;return ea.apply(this,arguments)}:ea}
async function step(N){var fr=[],last=0;F.ev('touchstart',[[cx+90,cy]]);await new Promise(function(res){var i=0;requestAnimationFrame(function f(){var t=performance.now();if(last)fr.push(t-last);last=t;i++;var a=i/N*6.28;F.ev('touchmove',[[cx+Math.cos(a)*90,cy+Math.sin(a)*90]]);if(i<N)requestAnimationFrame(f);else{F.ev('touchend',[[cx+90,cy]]);res()}})});await wait(500);fr=fr.slice(3);return Math.round(fr.reduce(function(a,b){return a+b},0)/fr.length*10)/10}
async function set(n){var o={};o.all=await step(30);noGL(1);o.noGL=await step(30);noNM(1);o.svg_only=await step(30);noSVG(1);o.none=await step(30);noGL(0);o.gl_only=await step(30);noGL(1);noNM(0);o.names_only=await step(30);noGL(0);noSVG(0);out[n]=o}
await set('open_unlit');var log=[['open',V()]];
await touch(pathp(12,function(k){return [[cx-30-60*k,cy],[cx+30+60*k,cy]]}));await wait(500);log.push(['pinch',V()]);
await touch(pathp(15,function(k){return [[cx+80-150*k,cy+60-90*k]]}),120);await wait(500);log.push(['drag held',V()]);
await tap(cx+20,cy+30);var b=D.querySelector('.isg-wibox');log.push(['tap',V(),b&&b.className,(b&&b.textContent||'').slice(0,60)]);
await set('zoomed_lit');return out})()
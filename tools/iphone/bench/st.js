// who changes the map and who runs each frame, per second, with stacks
const D=require('./drive');const port=process.argv[2];(async()=>{const b=await D.open('safari',412,760);
try{await b.go('http://127.0.0.1:'+port+'/wi/?nowork');await D.wait(2300);
const r=await b.js(async()=>{var e=document.querySelector('.isg-wi__svg');scrollTo(0,e.getBoundingClientRect().top+scrollY-200);
var S={},cur;function hit(k,ms){var o=cur[k]||(cur[k]=[0,0]);o[0]++;o[1]+=ms||0}
function stk(){return new Error().stack.split('\n').slice(2,6).map(l=>l.replace(/https?:\/\/[^/]*/,'').slice(0,70)).join(' < ')}
['insertBefore','appendChild','removeChild'].forEach(m=>{var o=Node.prototype[m];Node.prototype[m]=function(){var k=m+' '+this.nodeName+' '+stk(),r=o.apply(this,arguments);hit(k);return r}});
var sa=Element.prototype.setAttribute;Element.prototype.setAttribute=function(n){var k='attr '+this.nodeName+'.'+n+' '+stk();hit(k);return sa.apply(this,arguments)};
var ih=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,get:ih.get,set:function(v){hit('innerHTML '+this.nodeName+' '+(this.getAttribute('class')||'')+' '+stk());ih.set.call(this,v)}});
var ra=window.requestAnimationFrame;window.requestAnimationFrame=function(f){return ra.call(window,function(t){var a=performance.now();f(t);hit('raf '+(f.name||String(f).slice(0,60)),performance.now()-a)})};
var st=window.setTimeout;window.setTimeout=function(f,m){var g=arguments;return st.call(window,function(){var a=performance.now();if(typeof f==='function')f();hit('timer '+(f.name||String(f).slice(0,80)),performance.now()-a)},m)};
var out=[];for(var k=0;k<7;k++){cur={};var t0=performance.now(),n=0;await new Promise(r=>{(function f(){n++;performance.now()-t0<1000?window.__raf.call(window,f):r()})()});
out.push((t0/1000).toFixed(1)+'s fps '+n+'\n'+Object.entries(cur).sort((a,b)=>b[1][1]-a[1][1]||b[1][0]-a[1][0]).slice(0,7).map(x=>'   '+x[1][0]+'x '+Math.round(x[1][1])+'ms '+x[0].replace(/\s+/g,' ').slice(0,300)).join('\n'));}
return out});console.log(r.join('\n'))}finally{await b.close()}})()

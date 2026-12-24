(function(){var T0=performance.now(),R=window.R={tr:[],long:[]},last={};
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){R.long.push([Math.round(e.startTime-T0),Math.round(e.duration)])})}).observe({type:'longtask'})}catch(e){}
function q(s){return document.querySelector(s)}
function vis(e){if(!e||!e.getClientRects().length)return false;for(;e&&e.nodeType===1;e=e.parentElement){var c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.5)return false}return true}
function put(k,v){if(!(k in R)&&v)R[k]=Math.round(performance.now()-T0)}
function tr(k,s){var e=typeof s==='string'?q(s):s;if(!e)return;var b=e.getBoundingClientRect(),v=[b.left,b.top+scrollY,b.width,b.height].map(function(n){return Math.round(n*2)/2}).join(',');if(last[k]!==v){last[k]=v;R.tr.push([Math.round(performance.now()-T0),k,v])}}
function step(){var h=q('h1.cb-title'),box=q('.isg-heromap'),hero=q('.isg-sec-hero'),t=null;
if(hero){t=[].filter.call(hero.querySelectorAll('p'),function(p){return p.textContent.length>120})[0]}
var svg=box&&box.querySelector('svg[viewBox]:not(.isg-wait svg)');
put('h1',vis(h));put('words',vis(h)&&vis(t));put('icon',vis(q('.isg-wait svg')));put('stats',vis(q('.isg-stats')));
if(svg&&svg.closest('.isg-wait'))svg=[].filter.call(box.querySelectorAll('svg'),function(s){return !s.closest('.isg-wait')&&s.getBoundingClientRect().width>200})[0];
put('map',svg&&svg.getBoundingClientRect().width>200&&vis(svg)&&svg.querySelectorAll('path').length>5&&!q('.isg-wait:not(.isg-wait--out)')&&!box.classList.contains('isg-lkv'));
if(!R.gone&&R.icon&&!q('.isg-wait'))put('gone',1);put('big',vis(q('.isg-lbgo')));
if(document.body){tr('logo','.sp-header img.cb-image');tr('nav','.sp-header .spark-menu--horizontal');tr('h1',h);tr('kick','.isg-kicker');tr('chain','.isg-upchain');tr('text',t);tr('btn','.isg-sec-hero .cbl__widget--button');tr('map',box);tr('stats','.isg-stats')}
if(performance.now()-T0<9000)requestAnimationFrame(step)}
document.addEventListener('DOMContentLoaded',function(){put('dcl',1)});requestAnimationFrame(step)})();

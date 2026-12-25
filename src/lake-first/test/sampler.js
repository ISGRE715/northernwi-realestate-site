(function(){var T0=performance.now(),R=window.R={tr:[],long:[]},last={};
try{new PerformanceObserver(function(l){l.getEntries().forEach(function(e){R.long.push([Math.round(e.startTime-T0),Math.round(e.duration)])})}).observe({type:'longtask'})}catch(e){}
function q(s){return document.querySelector(s)}
function vis(e){if(!e||!e.getClientRects().length)return false;for(;e&&e.nodeType===1;e=e.parentElement){var c=getComputedStyle(e);if(c.visibility==='hidden'||+c.opacity<.5)return false}return true}
function put(k,v){if(!(k in R)&&v)R[k]=Math.round(performance.now()-T0)}
function tr(k,s){var e=typeof s==='string'?q(s):s;if(!e)return;var b=e.getBoundingClientRect(),v=[b.left,b.top+scrollY,b.width,b.height].map(function(n){return Math.round(n*2)/2}).join(',');if(last[k]!==v){last[k]=v;R.tr.push([Math.round(performance.now()-T0),k,v])}}
function step(){var h=q('h1.cb-title'),box=q('.isg-heromap'),hero=q('.isg-sec-hero'),t=null;
if(hero){t=[].filter.call(hero.querySelectorAll('p'),function(p){return p.textContent.length>120})[0]}
var svg=box&&box.querySelector('svg[viewBox]:not(.isg-wait svg)');
put('h1',vis(h));put('words',vis(h)&&vis(t));put('icon',vis(q('.isg-heromap .isg-wait svg')));put('sale',vis(q('#isg-sec-forsale h2')));put('stats',vis(q('.isg-stats')));
if(svg&&svg.closest('.isg-wait'))svg=[].filter.call(box.querySelectorAll('svg'),function(s){return !s.closest('.isg-wait')&&s.getBoundingClientRect().width>200})[0];
put('map',svg&&svg.getBoundingClientRect().width>200&&vis(svg)&&svg.querySelectorAll('path').length>5&&!box.querySelector('.isg-wait:not(.isg-wait--out)')&&!box.classList.contains('isg-lkv'));
if(!R.gone&&R.icon&&box&&!box.querySelector('.isg-wait'))put('gone',1);put('big',vis(q('.isg-lbgo')));
if(document.body){tr('logo','.sp-header img.cb-image');tr('nav','.sp-header .spark-menu--horizontal');tr('h1',h);tr('kick','.isg-kicker');tr('chain','.isg-upchain');tr('text',t);tr('btn','.isg-sec-hero .cbl__widget--button');tr('map',box);tr('stats','.isg-stats')}
if(performance.now()-T0<9000)requestAnimationFrame(step)}
document.addEventListener('DOMContentLoaded',function(){put('dcl',1)});requestAnimationFrame(step)})();

/* slow=1 in sessionStorage: listing data answers 4 s late */
(function(){if(!sessionStorage.getItem('slow'))return;var late=function(u){return /lofty|listing/i.test(String(u))&&!/[.](js|css|jpe?g|png|webp|svg|json)([?]|$)/i.test(String(u))};window.SLOWED=0;
var f=window.fetch;window.fetch=function(u){var a=arguments,t=this;if(!late(u&&u.url||u))return f.apply(t,a);window.SLOWED++;return new Promise(function(y){setTimeout(y,4000)}).then(function(){return f.apply(t,a)})};
var x=XMLHttpRequest.prototype,o=x.open,n=x.send;x.open=function(m,u){this.__late=late(u);return o.apply(this,arguments)};x.send=function(){var a=arguments,t=this;if(!t.__late)return n.apply(t,a);window.SLOWED++;setTimeout(function(){n.apply(t,a)},4000)}})();
/* strip=1: a clock as 16 light and dark cells along the bottom edge, read back from screenshots when a video is made */
(function(){if(!sessionStorage.getItem('strip'))return;var T=performance.now(),c;(function d(){if(document.body){if(!c||!c.isConnected){c=document.createElement('canvas');c.width=320;c.height=24;c.style.cssText='position:fixed;left:0;bottom:0;width:320px;height:24px;z-index:2147483647;opacity:1';document.documentElement.appendChild(c)}var g=c.getContext('2d'),n=Math.round(performance.now()-T);for(var i=0;i<16;i++){g.fillStyle=i>0&&i<15&&n>>(i-1)&1?'#fff':'#000';g.fillRect(i*20,0,20,24)}}requestAnimationFrame(d)})()})();

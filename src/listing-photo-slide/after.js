var m=document.querySelector('.isg-ld-mosaic'),L=[],W=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
function nx(p){return m.querySelector(p?'.isg-ld-prev':'.isg-ld-all:not(.isg-ld-prev)')}
function rec(ms){var a=[],t0=performance.now(),e=0;return new Promise(function(r){(function f(){var i=[].slice.call(m.querySelectorAll('.isg-ld-tile img'));if(i.some(function(x){return !x.complete||!x.naturalWidth}))e++;a.push(Math.round(m.querySelector('.isg-ld-tile').getBoundingClientRect().x));performance.now()-t0<ms?requestAnimationFrame(f):r({frames:a.length,moving:a.filter(function(x){return x}).slice(0,30).join(' '),empty:e,count:m.querySelector('.isg-ld-count').textContent,kids:m.children.length})})()})}
var P=Promise.resolve();
[['next',0,1],['three quick',0,3],['back',1,1],['fourteen',0,14]].forEach(function(s){P=P.then(function(){var q=rec(s[2]>3?5500:2200),k=0;(function c(){nx(s[1]).click();if(++k<s[2])setTimeout(c,140)})();return q}).then(function(v){v.n=s[0];L.push(v)})});
return P.then(function(){return L});

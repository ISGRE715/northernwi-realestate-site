// Loading test in a normal tab, no scripted reads of the site: `base` in sessionStorage is the page's code (see loading-order.md). mk(commit, depth file) writes `neu`; go(key) runs one.
window.mk=async function(C,D){var S=sessionStorage,G='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@'+C+'/',get=async function(p){return (await fetch(G+p)).text()};
var g=await Promise.all(['src/lake-first/isg-lake-first.html','src/lake-first/isg-lake-early.html','src/area-hold/isg-area-hold-2026-12-24d.html','src/wait/isg-wait.html','src/area-hold/isg-area-rest-css.html'].map(get)),x=S.getItem('base'),n=[];
function sw(a,b){n.push(x.split(a).length-1);x=x.replace(a,function(){return b})}
sw('<style id="isg-prefit-css">',g[3]+g[4]+'<style id="isg-prefit-css">');
sw((x.match(/<script id="isg-area-hold">[^]*?<.script>/)||['zz'])[0],g[0]+g[2].trim());
sw('setTimeout(show, Math.max(300, 2500 - t0));','setTimeout(show, Math.max(300, 2500 - t0)); window.__isgPrefit = show;');
var l="window.addEventListener('load',function(){setTimeout(fit,300);});";sw(l,l+"document.addEventListener('isg-fit',fit);");
var t="if(col.querySelector('.isg-stats')){eye.disconnect();";sw(t,t+"var nt=col.querySelector('.isg-stats__note');if(nt)nt.textContent=nt.textContent.split(' Median sold prices.').join('');");
sw((x.match(/[0-9a-f]{40}.js.isg-depth-[0-9a-f]{8}[.]js/)||['zz'])[0],C+'/js/'+D);
var w=(x.match(/<script[^>]*src="[^"]*isg-water-[^"]*"[^>]*><.script>/)||['zz'])[0];sw(w,w+g[1]);
S.setItem('neu',x);return n};
window.go=function(k){var S=sessionStorage,h=S.getItem(k),s='<script>'+S.getItem('smp')+'</'+'script>';history.replaceState(null,'',S.getItem('path'));document.open();document.write(h.replace('<head>',function(){return '<head>'+s}));document.close()};

// Like swap.js, for the one-page build: mk1(commit) puts the parts of src/lake-first/one-page/ into `base` and saves it as `one`. Every count it returns must be 1.
window.mk1=async function(C){var S=sessionStorage,G='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@'+C+'/src/lake-first/one-page/',get=async function(p){return (await fetch(G+p)).text()};
var g=await Promise.all(['1-before-prefit-css.html','2-before-area-hold.html','3-after-water-script.html','swaps.json'].map(get)),x=S.getItem('base'),n=[];
function sw(a,b){n.push(x.split(a).length-1);x=x.replace(a,function(){return b})}
JSON.parse(g[3]).forEach(function(s){sw(s[1],s[2])});
sw('<style id="isg-prefit-css">',g[0]+'<style id="isg-prefit-css">');sw('<script id="isg-area-hold">',g[1]+'<script id="isg-area-hold">');
var w=(x.match(/<script[^>]*src="[^"]*isg-water-[^"]*"[^>]*><.script>/)||['zz'])[0];sw(w,w+g[2]);S.setItem('one',x);return n};

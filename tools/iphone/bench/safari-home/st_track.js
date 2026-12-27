// watch every frame while the page is scrolled and the toolbar slides
const INIT=`var de=document.documentElement;de.style.scrollBehavior='auto';window.__T={ev:[],gaps:[],n:0};
var T=window.__T,prev={},pf=performance.now();
var W={hdr:'.sp-header',wm:'.sp-header .isg-home-wm',sq:'.isg-home-sq',tab:'.sp-menu-mobile'};
var els=[].slice.call(document.querySelectorAll('.cbl__block,.isg-hp,.isg-hx__row,.isg-hsb,.pv4c,.isg-rw,.isg-hx__g,.isg-wi__svg,.sp-footer,.cbl__row')).map(function(e,i){return [i+' '+(e.className.baseVal!==undefined?e.className.baseVal:e.className).slice(0,60),e]});
function f(){var n=performance.now(),g=n-pf;pf=n;T.n++;if(g>50)T.gaps.push([Math.round(g),Math.round(scrollY)]);
 els.forEach(function(a){if(a[1].closest('.sp-header'))return;var r=a[1].getBoundingClientRect(),k=r.height<1?'z':Math.round(r.top+scrollY)+'/'+Math.round(r.height);if(prev[a[0]]!==undefined&&prev[a[0]]!==k)T.ev.push([Math.round(n),Math.round(scrollY),innerHeight,a[0],prev[a[0]],k]);prev[a[0]]=k});
 for(var q in W){var e=document.querySelector(W[q]);if(!e)continue;var r=e.getBoundingClientRect(),c=getComputedStyle(e),k=[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height),c.opacity,c.visibility].join(',');if(prev[q]!==undefined&&prev[q]!==k)T.ev.push([Math.round(n),Math.round(scrollY),innerHeight,q,prev[q],k]);prev[q]=k}
 requestAnimationFrame(f)}requestAnimationFrame(f);return 1`;
module.exports=async({js,wait,W,H,shot,rect})=>{
 await js(INIT);await wait(300);
 const flick=async(d,ms)=>{await js(`var y0=scrollY,d=${d},ms=${ms},t0=performance.now();(function s(){var p=Math.min(1,(performance.now()-t0)/ms);p=1-Math.pow(1-p,3);window.scrollTo(0,y0+d*p);if(p<1)requestAnimationFrame(s)})();return 1`);};
 const bar=80;
 for(let k=0;k<9;k++){await flick(H*1.1,600);if(k===0){await wait(150);await rect(W,H+bar)}await wait(900)}
 await wait(1500);
 for(let k=0;k<10;k++){await flick(-H*1.1,600);if(k===0){await wait(150);await rect(W,H)}if(k===3){await rect(W,H+bar)}if(k===6)await rect(W,H);await wait(900)}
 await wait(1000);
 return await js('var T=window.__T;return {n:T.n,gaps:T.gaps.slice(0,60),evn:T.ev.length,ev:T.ev.slice(0,900)}')};

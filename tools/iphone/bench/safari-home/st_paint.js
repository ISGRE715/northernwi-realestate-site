module.exports=async({js,wait,W,H})=>{
 await js(`document.documentElement.style.scrollBehavior='auto';var s=document.createElement('style');s.textContent=arguments[0];document.body.appendChild(s);${process.env.JSX||''};return 1`,[process.env.CSSX||'']);await wait(1500);
 const m=await js('return document.documentElement.scrollHeight-innerHeight');const o={m,jump:[],resize:[],rest:[]};
 const T=(code)=>js(`return new Promise(function(ok){requestAnimationFrame(function(){requestAnimationFrame(function(){var t=performance.now();${code};var g=[],l=t,n=0;(function f(){requestAnimationFrame(function(){var x=performance.now();g.push(Math.round(x-l));l=x;if(++n<14)f();else ok([Math.max.apply(0,g),Math.round(l-t)])})})()})})})`);
 for(let r=0;r<2;r++)for(let i=0;i<=9;i++){const y=Math.round(m*i/9);await js(`window.scrollTo(0,${(y+m/2)%m});return 1`);await wait(250);const a=await T(`window.scrollTo(0,${y})`);if(r)o.jump.push([y].concat(a))}
 for(const y of [0,Math.round(H*.9),H*2,Math.round(m*.7),m]){await js(`window.scrollTo(0,${y});return 1`);await wait(2500);
  const p=js(`return new Promise(function(ok){var g=[],l=performance.now(),t=l;(function f(){requestAnimationFrame(function(){var x=performance.now();g.push(Math.round(x-l));l=x;if(x-t<2500)f();else ok({y:Math.round(scrollY),max:Math.max.apply(0,g),slow:g.filter(function(q){return q>60})})})})()})`);
  await wait(500);await rect2(H+90);await wait(900);await rect2(H);o.resize.push(await p);
  o.rest.push(await js(`return new Promise(function(ok){var n=0,t=performance.now();(function f(){requestAnimationFrame(function(){n++;if(performance.now()-t<1500)f();else ok([Math.round(scrollY),n])})})()})`));}
 return o;function rect2(h){return module.exports.rect(W,h)}};
const f=module.exports;module.exports=async(a)=>{module.exports.rect=a.rect;return f(a)};

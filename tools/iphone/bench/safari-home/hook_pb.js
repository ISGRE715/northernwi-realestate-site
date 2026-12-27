const fs=require('fs');
const H=`<script>(function(){window.__t=[];var D=Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype,'paddingBottom');function T(el,v){var hp=document.querySelector('.isg-hp');__t.push([Math.round(performance.now()),Math.round(scrollY),v,hp?hp.offsetHeight:-1,(new Error().stack||'').split(String.fromCharCode(10)).slice(2,7).map(function(x){return x.trim().replace(/https:.*[/]js[/]/,'').slice(0,80)}).join(' < ')])}
var iv=setInterval(function(){var w=document.querySelector('.isg-wi.is-home');if(!w)return;clearInterval(iv);var s=w.style;Object.defineProperty(s,'paddingBottom',{configurable:true,get:function(){return s.getPropertyValue('padding-bottom')},set:function(v){T(w,v);if(v==='')s.removeProperty('padding-bottom');else s.setProperty('padding-bottom',v)}})},1);
window.addEventListener('error',function(e){__t.push(['ERR',e.message])})})();</script>`;
module.exports=(h)=>h.replace('<head>','<head>'+H);

module.exports=async({js,wait,W,H,shot})=>{
 const o={};o.masks=await js(`var sv=document.querySelector('.isg-wi.is-home .isg-wi__svg'),u={};[].forEach.call(sv.querySelectorAll('[mask]'),function(e){var c=getComputedStyle(e),p=e.parentNode,b=0;try{b=e.getBBox();b=Math.round(b.width)+'x'+Math.round(b.height)}catch(x){}
  var chain=[];for(var q=e;q&&q!==sv;q=q.parentNode){var z=getComputedStyle(q);if(z.display==='none')chain.push('DN');if(z.opacity==='0')chain.push('OP0')}
  var k=e.nodeName+'.'+(e.getAttribute('class')||'').replace(/[0-9]+/g,'#').slice(0,40)+' m='+e.getAttribute('mask').replace(/-[^)]*/,'-*')+' vis='+c.visibility+' cm='+c.maskImage.slice(0,14)+' par='+(p.getAttribute('class')||'').slice(0,30)+' '+chain.join('');u[k]=(u[k]||0)+1});return u`);
 o.svg=await js(`var sv=document.querySelector('.isg-wi.is-home .isg-wi__svg');return [].map.call(sv.children,function(e){var c=getComputedStyle(e);return e.nodeName+'.'+(e.getAttribute('class')||e.id||'')+' '+c.display+' '+c.visibility+' '+c.opacity+' '+e.querySelectorAll('path').length+' '+(e.getAttribute('mask')||'')})`);
 o.r=await js(`var r=document.querySelector('.isg-wi.is-home .isg-wi__svg').getBoundingClientRect();return [r.left,r.top,r.width,r.height]`);
 o.foot=await js(`return [].map.call(document.querySelectorAll('.sp-footer img'),function(e){var r=e.getBoundingClientRect();return e.outerHTML.slice(0,900)+' || '+Math.round(r.width)+'x'+Math.round(r.height)})`);
 await shot('a');await js("var s=document.createElement('style');s.textContent='.isg-wi.is-home .isg-wi__svg *{mask:none!important;-webkit-mask:none!important}';document.body.appendChild(s);return 1");await wait(1200);await shot('b');
 return o};

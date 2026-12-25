/* In an open robots.txt tab of the site: BASE is a jsDelivr folder of this repo's copy (…/src/map-go/). Puts the block and one helper (trace.js or a film script) into the page it opens and every one after. */
window.__inj=function(html,path){
  var w=null,last=null,n=0,css=html.slice(html.indexOf('>')+1,html.indexOf('</style>')),a=html.indexOf('<script id="isg-mapgo">'),js=html.slice(html.indexOf('>',a)+1,html.lastIndexOf('</'+'script>'));
  window.__injLog=[];
  function look(){try{var d=w.document;if(d===last||!(d.getElementById('isg-wait')||{}).nextElementSibling||!d.head||w.location.pathname.indexOf('/wi/')!==0){return}last=d;
    var s=d.createElement('style');s.textContent=css;d.head.appendChild(s);var k=d.createElement('script');k.textContent=js;d.head.appendChild(k);var f=d.createElement('script');f.textContent=window.__film;d.head.appendChild(f);
    window.__injLog.push([w.location.pathname,d.readyState,Math.round(w.performance.now()),!!(d.body)])}catch(e){}}
  var wk=new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(1)},8)'])));wk.onmessage=look;
  return function(){w=window.open(path,'isgtry');window.__w1=w}};

window.__go=async function(base,path,helper){window.__film=await (await fetch(base+'test/'+helper)).text();window.__blk=await (await fetch(base+'isg-mapgo.html')).text();
  document.body.innerHTML='<button id="go" style="font-size:30px;padding:30px">open</button>';document.getElementById('go').onclick=window.__inj(window.__blk,path);return [window.__film.length,window.__blk.length]};

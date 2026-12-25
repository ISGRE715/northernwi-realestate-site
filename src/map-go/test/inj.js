/* Run in an open northernwi.realestate tab (the opener). window.open'd page and every page it goes on to get the block the moment the page's own loading icon script is there,
   which is where the block will sit once saved. Only this browser tab is touched. */
window.__inj=function(html,path){
  var w=null,last=null,n=0,css=html.slice(html.indexOf('>')+1,html.indexOf('</style>')),a=html.indexOf('<script id="isg-mapgo">'),js=html.slice(html.indexOf('>',a)+1,html.lastIndexOf('</'+'script>'));
  window.__injLog=[];
  function look(){try{var d=w.document;if(d===last||!(d.getElementById('isg-wait')||{}).nextElementSibling||!d.head||w.location.pathname.indexOf('/wi/')!==0){return}last=d;
    var s=d.createElement('style');s.textContent=css;d.head.appendChild(s);var k=d.createElement('script');k.textContent=js;d.head.appendChild(k);
    window.__injLog.push([w.location.pathname,d.readyState,Math.round(w.performance.now()),!!(d.body)])}catch(e){}}
  var wk=new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(1)},8)'])));wk.onmessage=look;
  return function(){w=window.open(path,'isgtry');window.__w1=w}};

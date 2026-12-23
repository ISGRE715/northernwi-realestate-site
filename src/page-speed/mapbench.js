const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const html=p=>`<!doctype html><html><head><meta charset=utf-8><meta name=viewport content="width=device-width"><style>body{margin:0;font-family:Arial}</style></head><body><div id="page-container"><div class="cbl"><div class="cbl__container"><div class="cbl__row"><div class="cbl__column-box"><div class="cbl__widget">${p==='/'?'<div class="agentfire-svg-map" style="height:600px"></div>':'<h1 class="isg-wi-title">Northern Wisconsin</h1><div class="isg-wi-head"><div class="isg-wi-head__stats"></div></div><div class="isg-wi-mapslot"></div>'}</div></div></div></div></div></div><script src="/b.js"></script></body></html>`;
(async()=>{const b=await chromium.launch();
 const one=async(p,w,v)=>{const c=await b.newContext({viewport:{width:w,height:w<600?823:900}});const g=await c.newPage();const miss=new Set(),api=[];
  await g.route('**/*',r=>{const u=new URL(r.request().url());
   if(u.pathname==='/b.js')return r.fulfill({contentType:'text/javascript',body:fs.readFileSync(v==='old'?'site.min.js':'site.new.js')});
   if(u.pathname.includes('admin-ajax')){api.push(1);return r.fulfill({json:{data:{listings:[],counts:0}}})}
   if(u.host==='northernwi.realestate')return r.fulfill({contentType:'text/html',body:html(p)});
   const m=u.pathname.match(/northernwi-realestate-site(?:@[^/]+)?\/(?:main\/)?(.*)$/);const f=m&&path.join('data',m[1]);
   if(f&&fs.existsSync(f))return r.fulfill({body:fs.readFileSync(f),contentType:'application/json',headers:{'access-control-allow-origin':'*'}});
   miss.add(u.host+u.pathname.slice(0,60));return r.abort()});
  const errs=[];g.on('pageerror',e=>errs.push(String(e).slice(0,140)));
  await g.addInitScript(()=>{window.__lt=0;new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt+=e.duration)).observe({type:'longtask',buffered:true})});
  const cdp=await c.newCDPSession(g);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});await cdp.send('Performance.enable');
  await g.goto('https://northernwi.realestate'+p);await g.waitForTimeout(9000);
  const m=Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value]));
  const L=await g.evaluate(()=>[].map.call(document.querySelectorAll('.isg-wi svg text, .isg-wi svg g'),e=>e.tagName==='text'?[e.textContent,e.getAttribute('x'),e.getAttribute('y'),e.style.display,e.getAttribute('class')].join('|'):'g|'+(e.getAttribute('class')||'')+'|'+e.style.display));
  await g.screenshot({path:`shot-${p==='/'?'home':'wi'}-${w}-${v}.png`});
  const lt=await g.evaluate(()=>Math.round(window.__lt));await c.close();
  return {L,s:`${p} ${w} ${v}: marks ${L.length}, long work ${lt}ms, layout ${Math.round(m.LayoutDuration*1000)}ms, style ${Math.round(m.RecalcStyleDuration*1000)}ms, layouts ${m.LayoutCount}, listing calls ${api.length}, errors ${JSON.stringify([...new Set(errs)])}`,miss:[...miss]}};
 for(const p of [process.argv[2]])for(const w of [+process.argv[3]]){const o=await one(p,w,'old'),n=await one(p,w,'new');console.log(o.s);console.log(n.s);
  let d=0;for(let i=0;i<Math.max(o.L.length,n.L.length);i++)if(o.L[i]!==n.L[i]){if(d++<4)console.log('  DIFF',o.L[i],'=>',n.L[i])}console.log('  differences',d,o.miss.slice(0,4))}
 await b.close()})();

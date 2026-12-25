const {chromium}=require('playwright'),fs=require('fs');
const css=`body{margin:0}*{box-sizing:border-box}.isg-ld-mosaic{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:4px;height:clamp(400px,30vw,560px);background:#fff}.isg-ld-right{display:grid;gap:4px;min-height:0}.isg-n5 .isg-ld-right{grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}.isg-ld-tile{position:relative;overflow:hidden;min-height:0;background:#eee}.isg-ld-tile img{display:block;width:100%;height:100%;object-fit:cover}header{height:150px}`;
const svg=n=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="533"><rect width="800" height="533" fill="hsl(${n*70},50%,60%)"/><text x="350" y="300" font-size="160">${n}</text></svg>`);
const t=n=>`<div class="isg-ld-tile"><img src="${svg(n)}"></div>`;
const page=b=>`<!doctype html><html><head><style>${css}</style>${b}</head><body><header>h</header><div class="lofty-listing-detail"><div class="swiper"><div class="isg-ld-mosaic isg-n5">${t(1)}<div class="isg-ld-right">${t(2)+t(3)+t(4)+t(5)}</div></div></div><div class="isg-ld-head"><h1>26 St</h1><div class="lofty-baseinfo-detail">beds</div><div class="isg-crumbs">WI</div><div class="lofty-info-title" style="margin-top:28px">Key Details</div></div></div><div style="height:3000px"></div></body></html>`;
(async()=>{const b=await chromium.launch();for(const [name,f] of [['old',''+__dirname+'/../isg-ld-fold-2026-12-22-live.html'],['new',''+__dirname+'/../isg-ld-fold.html']]){
 const html=page(fs.readFileSync(f,'utf8'));
 for(const sizes of [[[1707,1757]],[[1707,1000],[1707,1757],[1707,1000]],[[1350,940],[1350,6359]],[[1707,1720],[1707,1690],[1707,1757]]]){
  const p=await b.newPage({viewport:{width:sizes[0][0],height:sizes[0][1]}});
  await p.route('**/*',r=>r.fulfill({contentType:'text/html',body:html}));await p.goto('http://x.test/sold-listing/detail/1/a/');await p.waitForTimeout(2500);
  for(let i=0;i<sizes.length;i++){if(i){await p.setViewportSize({width:sizes[i][0],height:sizes[i][1]});await p.waitForTimeout(2600)}
   console.log(name,sizes[i].join('x'),await p.evaluate(()=>[...document.querySelectorAll('.isg-ld-tile')].map(e=>{const r=e.getBoundingClientRect();return [r.left,r.top,r.width,r.height].map(Math.round).join(',')}).join(' | ')),await p.evaluate(()=>document.documentElement.className))}
  if(sizes.length==2)await p.screenshot({path:require('os').tmpdir()+'/'+name+'.png',clip:{x:0,y:0,width:1350,height:750}});await p.close()}}
await b.close()})()

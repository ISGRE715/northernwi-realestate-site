// Local stand-in for a county page: the live bundle and map data, no network.
const {chromium}=require('playwright'),fs=require('fs');
const H=(c)=>`<!doctype html><html><head><meta name=viewport content="width=device-width,initial-scale=1"><style>@font-face{font-family:Manrope;src:url(/manrope.woff2);font-weight:200 800}@font-face{font-family:Roboto;src:url(/roboto.woff2);font-weight:100 900}*{box-sizing:border-box}body{margin:0;font-family:Roboto,Arial}.sp-header{position:fixed;top:0;left:0;right:0;height:64px;background:#fff;z-index:50}.isg-sec-hero{padding:90px 20px 30px}.cbl__row{display:flex;flex-wrap:wrap}.cbl__column{flex:1 1 50%}@media(min-width:992px){.isg-sec-hero{padding-top:129px}.sp-header{position:absolute}}@media(max-width:991px){.cbl__column{flex:0 0 100%}}</style></head><body class="x"><div class="sp-header"></div>
<section class="cbl isg-sec isg-sec-hero"><div class="cbl__row"><div class="cbl__column"><div class="cbl__column-box"><div class="cbl__widget cbl__widget--text"><h1>${c} County, WI</h1><p>County text goes here.</p></div></div></div><div class="cbl__column"><div class="cbl__column-box"><div class="cbl__widget cbl__widget--image"><img></div></div></div></div></section>
<section class="cbl isg-sec" id="isg-sec-map"><div class="isg-maplist-map"></div></section><section style="height:1500px;background:#fafafa"></section>
<script>window.ISG={ENGINE_OFF:[]};</script><script>/*SITE*/</script>/*BLOCK*/</body></html>`;
exports.open=async function(o){
 const b=o.browser||await chromium.launch(); 
 const ctx=await b.newContext(Object.assign({viewport:{width:o.w||393,height:o.h||659},hasTouch:o.touch!==false,isMobile:o.touch!==false,deviceScaleFactor:o.dpr||2},o.video?{recordVideo:{dir:o.video,size:{width:o.w||393,height:o.h||659}}}:{}));
 const p=await ctx.newPage(); p.errs=[]; p.on('pageerror',e=>p.errs.push(e.message)); p.req=[];
 const site=fs.readFileSync(__dirname+'/site.js','utf8').replace(/<\/?script[^>]*>/g,'');
 const block=o.block===false?'':(fs.existsSync(__dirname+'/block.html')?fs.readFileSync(__dirname+'/block.html','utf8'):'')+fs.readFileSync(__dirname+'/pinch.html','utf8')+(o.extra||'');
 await ctx.route('**/*',r=>{const u=r.request().url();p.req.push(u);
  if(r.request().resourceType()==='document'){const c=o.county[0].toUpperCase()+o.county.slice(1);return r.fulfill({contentType:'text/html',body:H(c).split('/*SITE*/').join(site.split('</script').join('<\\/script')).split('/*BLOCK*/').join(block)});}
  const fo=/(manrope|roboto)\.woff2/.exec(u);if(fo)return r.fulfill({contentType:'font/woff2',body:fs.readFileSync(__dirname+'/'+fo[0])});
  if(/mapdata/.test(u))return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(__dirname+'/mapdata.json')});
  if(/wi-lakes/.test(u))return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:fs.readFileSync(__dirname+'/lakes.json')});
  if(/admin-ajax/.test(u)){const pg=/[?&]page=(\d)/.exec(u);let s=0;for(const ch of u)s=(s*31+ch.charCodeAt(0))>>>0;if(pg&&pg[1]==='1'&&/all-listing/.test(u)&&!/waterBody/.test(decodeURIComponent(u))){const Z=JSON.parse(fs.readFileSync(__dirname+'/mapdata.json')).c[o.county+'-county'];const m=Z.m||Z;const L=[];for(let i=0;i<100;i++)L.push({id:i,zipCode:m.z[(i*i)%m.z.length][0],waterfrontFlag:i%3?'':'true',waterfrontDescription:i%2?'Lake Front':'River',longitude:-91.6+((i*37)%100)/125,latitude:46.15+((i*61)%100)/135});return r.fulfill({contentType:'application/json',body:JSON.stringify({data:{counts:100,listings:L}})});}return r.fulfill({contentType:'application/json',body:JSON.stringify({data:{counts:s%14,listings:[]}})});}
  return r.abort();});
 await p.goto('https://northernwi.realestate/wi/'+o.county+'-county/');
 await p.waitForSelector('.isg-cmap__svg',{timeout:15000}); await p.waitForTimeout(o.wait||2500); p.b=b; return p;};

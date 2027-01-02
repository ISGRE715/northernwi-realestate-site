/* Safari's engine: bash {isgdev-agentfire}/scripts/safari/run.sh check-safari.js OUTDIR */
const {webkit}=require('playwright'),fs=require('fs'),{api,page0,GUIDES}=require('./mock.js'),OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await webkit.launch();let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+n+(c?'':'  '+JSON.stringify(x)));};
 await Promise.all([[390,664],[820,1100],[1280,720]].map(async([w,h])=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(e));
  await p.route('**/*',r=>{const u=new URL(r.request().url());
   if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:page0});if(u.pathname.includes('admin-ajax'))return r.fulfill({json:api(u)});
   if(u.pathname.endsWith('area-guides.json'))return r.fulfill({json:GUIDES,headers:{'access-control-allow-origin':'*'}});if(u.pathname.includes('wp-json'))return r.fulfill({json:[]});
   return r.fulfill({contentType:'text/html',body:'there'});});
  const go=()=>p.goto('https://site.test/'),type=async v=>{await p.evaluate(`function(){var i=document.querySelector('.isg-hx__i');i.focus();i.value=${JSON.stringify(v)};i.dispatchEvent(new Event('input',{bubbles:true}))}`);await p.waitForTimeout(1500);};
  const rows=()=>p.evaluate("function(){return [].map.call(document.querySelectorAll('.isg-hx__ls'),function(a){return a.textContent})}");
  const fit=()=>p.evaluate("function(){var l=document.querySelector('.isg-hx__l').getBoundingClientRect();return [].filter.call(document.querySelectorAll('.isg-hx__ls'),function(a){var r=a.querySelector('em').getBoundingClientRect(),g=a.querySelector('.isg-hx__gt').getBoundingClientRect();return r.right>l.right||r.height>32||g.right>r.left||getComputedStyle(a.querySelector('em')).color===getComputedStyle(a.querySelector('em')).backgroundColor}).length+(document.documentElement.scrollWidth>innerWidth?100:0)}");
  await go();await p.waitForTimeout(500);
  for(const [v,n] of [['48840 Old Gr',2],['1000 macar',1],['6128312',1],['1606122',2],['cable',6]]){await type(v);const r=await rows();ok(`${w}: ${v}`,r.length===n,r);const f=await fit();ok(`${w}: ${v} fits`,f===0,f);await p.screenshot({path:`${OUT}/${w}-${v.replace(/ /g,'-')}.png`});}
  await type('48840 Old Gr');await p.locator('.isg-hx__ls.is-sold').nth(0).click();await p.waitForTimeout(500);let u=await p.evaluate('function(){return location.href}');ok(w+': sold listings press',/status=sold/.test(u),u);
  await go();await p.waitForTimeout(400);await type('801 W 6th');await p.locator('.isg-hx__ls').nth(0).click();await p.waitForTimeout(500);u=await p.evaluate('function(){return location.href}');ok(w+': active press',/listing-detail\/1193471751/.test(u),u);
  ok(w+': no page errors',!errs.length,errs);await c.close();}));
 console.log(bad?'FAILED '+bad:'all passed');process.exit(bad?1:0);})();

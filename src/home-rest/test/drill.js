/* late files and the scroll test, old against new. ENG=webkit through run.sh, else Chrome */
const wk=process.env.ENG==='webkit',pw=require('playwright'),fs=require('fs'),serve=require('/tmp/w/bench/serve.js');
const W=(process.argv[2]||'1280x720').split(',').map(x=>x.split('x').map(Number)),LATE=(process.argv[3]||'0/0').split('/').map(Number);
const js=s=>wk?s:'('+s+')()';
const BOX=js(`function(){var o={};['.isg-wi.is-home','.isg-wi__svg','.isg-hp','#isg-hsb','.pv4tw','.pv4c','.isg-hsb__lm','.pvc__ad','.isg-hsb__tx','.isg-hx__row','.isg-hx__i','.pv4tg','#isgpv-svg path','.pv4gw','.bigger-hero-text'].forEach(function(s){o[s]=[].map.call(document.querySelectorAll(s),function(e){var r=e.getBoundingClientRect();return [r.left,r.top+scrollY,r.width,r.height].map(function(v){return v.toFixed(0)}).join(' ')+' '+getComputedStyle(e).fontSize}).join(';')});o.h=document.documentElement.scrollHeight;return JSON.stringify(o)}`);
(async()=>{const b=await (wk?pw.webkit:pw.chromium).launch();let bad=0;
 const one=async(f,w,h)=>{const c=await b.newContext({viewport:{width:w,height:h}}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,100)));const s=serve(fs.readFileSync('/tmp/w/bench/'+f+'.html','utf8'));
  await p.route('**/*',async r=>{const u=r.request().url();if(/isg-site-/.test(u)&&LATE[0])await new Promise(y=>setTimeout(y,LATE[0]));if(/gstatic/.test(u)&&LATE[1])await new Promise(y=>setTimeout(y,LATE[1]));return s(r);});
  await p.goto('https://northernwi.realestate/',{waitUntil:'commit'}).catch(()=>{});await p.waitForTimeout(15000);const out=[await p.evaluate(BOX)];
  for(const y of [200,900,1500,0]){await p.evaluate(js(`function(){window.scrollTo(0,${y});window.dispatchEvent(new Event('load'))}`));await p.waitForTimeout(1500);out.push(await p.evaluate(BOX));}
  await c.close();return {out,errs};};
 for(const [w,h] of W){const [o,n]=wk?[await one('old',w,h),await one('new',w,h)]:await Promise.all([one('old',w,h),one('new',w,h)]);
  const names=['rest','200','900','1500','back'];const d=names.filter((x,i)=>o.out[i]!==n.out[i]);if(d.length)bad++;
  const moved=r=>names.filter((x,i)=>JSON.parse(r.out[i]).h!==JSON.parse(r.out[0]).h).join()||'none';
  console.log(wk?'safari':'chrome',w,'late',LATE.join('/'),'differs at:',d.join()||'nowhere','| height moved old',moved(o),'new',moved(n),[...new Set(n.errs)].filter(e=>!o.errs.includes(e)).join());
  if(d.length){const a=JSON.parse(o.out[names.indexOf(d[0])]),z=JSON.parse(n.out[names.indexOf(d[0])]);for(const k in a)if(a[k]!==z[k])console.log('  ',k,a[k],'->',z[k]);}}
 await b.close();process.exit(bad?1:0);})();

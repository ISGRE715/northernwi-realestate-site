/* node check.js OUTDIR : types into the real search box code with the site's own answers, no live request.
   Same suggestion code as the page: bundle-form.js (isg-site 4e3d8790) and homesec-suggestions.js (isg-homesec-js, 2027-01-01). */
const pw=require('playwright'),fs=require('fs'),{api,page0,log,GUIDES}=require('./mock.js');
const OUT=process.argv[2];fs.mkdirSync(OUT,{recursive:true});
let slow=150,down=false;
(async()=>{const b=await pw.chromium.launch();let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'ok   ':'FAIL ')+n+(c?'':'  '+JSON.stringify(x)));};
 async function open(w,h){const p=await b.newPage({viewport:{width:w,height:h}});p.errs=[];p.on('pageerror',e=>p.errs.push(String(e)));
  await p.route('**/*',async r=>{const u=new URL(r.request().url());
   if(u.pathname==='/')return r.fulfill({contentType:'text/html; charset=utf-8',body:page0});
   if(u.pathname.includes('admin-ajax')){await new Promise(y=>setTimeout(y,slow));if(down&&u.searchParams.get('action')==='lofty_idx_api')return r.fulfill({status:500,body:'no'});return r.fulfill({contentType:'application/json',body:JSON.stringify(api(u))});}
   if(u.pathname.endsWith('area-guides.json'))return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(GUIDES)});
   if(u.pathname.includes('wp-json'))return r.fulfill({contentType:'application/json',body:'[]'});
   if(/listing/.test(u.pathname))return r.fulfill({contentType:'text/html',body:'there'});return r.fulfill({status:404,body:''});});
  await p.goto('http://site.test/');await p.waitForTimeout(400);return p;}
 const type=async(p,v,wait=1900)=>{await p.fill('.isg-hx__i','');await p.click('.isg-hx__i');await p.keyboard.type(v,{delay:25});await p.waitForTimeout(wait);};
 const rows=p=>p.evaluate(()=>[...document.querySelectorAll('.isg-hx__l h6,.isg-hx__l a')].map(e=>e.tagName==='H6'?'# '+e.textContent:e.classList.contains('isg-hx__ls')?[e.querySelector('b').textContent,...[...e.querySelectorAll('small span')].map(s=>s.textContent),(e.querySelector('em')||{}).textContent,e.getAttribute('href')]:e.textContent));
 const homes=r=>r.filter(Array.isArray),has=(r,s)=>homes(r).some(x=>x.join(' | ').includes(s));
 const gone=async(p,f)=>{await Promise.all([p.waitForURL(/listing/,{timeout:9000}),f()]);return decodeURIComponent(p.url());};
 let p=await open(1707,830),r;
 await type(p,'48840 Old Gr');r=await rows(p);ok('coming soon, then its sales',homes(r).length===2&&has(r,'$390,000 | MLS# 6129160 | Coming Soon | /listing-detail/1193194068')&&has(r,'2 sales, last sold 8/1/25 | Sold listings | /listing/?'),r);await p.screenshot({path:OUT+'/for-sale-and-sold.png'});
 let u=await gone(p,()=>p.click('.isg-hx__ls.is-sold'));ok('sold listings open the sold search',/status=sold/.test(u)&&/48840 Old Grade Rd, Cable/.test(u),u);
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'1000 macar');r=await rows(p);ok('sold only, half typed',homes(r).length===1&&has(r,'Sold listings'),r);
 await type(p,'43150 kav');r=await rows(p);ok('two MLSs, two rows',homes(r).length===2&&has(r,'MLS# 6128654')&&has(r,'MLS# 1606122'),r);await p.screenshot({path:OUT+'/two-mls.png'});
 await type(p,'801 W 6th');r=await rows(p);ok('one sale in two MLSs is one',has(r,'Sold 3/8/21 for $149,000 | MLS# 1400005 | Sold listing | /sold-listing/detail/5')&&homes(r).length===2,r);
 await type(p,'6128312');r=await rows(p);ok('MLS number without letters, sold',homes(r).length===1&&has(r,'Sold 12/11/26 for $70,000'),r);
 u=await gone(p,()=>p.keyboard.press('Enter'));ok('Enter on an MLS number',/detail\/1201470876/.test(u),u);
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'1606122');r=await rows(p);ok('MLS number brings the twin, itself first',homes(r).length===2&&homes(r)[0].includes('MLS# 1606122'),r);
 await type(p,'cable');r=await rows(p);ok('a town: guides, searches, then listings',r.indexOf('# Area guides')<r.indexOf('# City')&&r.indexOf('# City')<r.indexOf('# Listings')&&has(r,'Contingent')&&!r.includes('# Address')&&!has(r,'5/5/24'),r);
 await p.evaluate(()=>{document.querySelector('.isg-hx__l').scrollTop=9999});await p.screenshot({path:OUT+'/town.png'});
 for(let i=0;i<3;i++)await p.keyboard.press('ArrowUp');ok('arrow keys reach listings',await p.evaluate(()=>!!document.querySelector('.isg-hx__ls.on')));
 const href=await p.evaluate(()=>document.querySelector('.isg-hx__ls.on').getAttribute('href'));u=await gone(p,()=>p.keyboard.press('Enter'));ok('Enter opens the picked row',u.includes(decodeURIComponent(href)),[u,href]);
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'1000 MacArthur Ave');u=await gone(p,()=>p.click('.isg-hx__b'));ok('Search on a sold-only address',/status=sold/.test(u),u);
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'801 W 6th Ave, Ashland, WI 54806');u=await gone(p,()=>p.click('.isg-hx__b'));ok('Search on a for-sale address as before',/streetAddress/.test(u)&&!/status=sold/.test(u),u);
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'1602522');r=await rows(p);ok('several sales: the typed MLS number shows',homes(r).length===1&&has(r,'2 sales')&&has(r,'MLS# 1602522'),r);
 await type(p,'48840 Old Gr');ok('one spelling in the sold link',await p.evaluate(()=>JSON.parse(new URL(document.querySelector('.isg-hx__ls.is-sold').href).searchParams.get('condition')).location.streetAddress.length===1));
 await type(p,'cable');ok('search rows say so',await p.evaluate(()=>[...document.querySelectorAll('.isg-hx__l h6')].map(h=>getComputedStyle(h,'::before').content.includes('Search by')).join()==='false,true,true,false'));
 await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'43150 Kavanaugh');u=await gone(p,()=>p.click('.isg-hx__b'));ok('Search on an address in two MLSs: one address',JSON.parse(new URL(u).searchParams.get('condition')).location.streetAddress.length===1,u);
 slow=900;await p.goto('http://site.test/');await p.waitForTimeout(1200);await type(p,'801 W 6th',1500);r=await rows(p);ok('waiting row',homes(r).length===1&&!homes(r)[0][2],r);u=await gone(p,()=>p.click('.isg-hx__ls'));ok('pressed early still opens the home',/listing-detail\/1193471751/.test(u),u);slow=150;
 down=true;await p.goto('http://site.test/');await p.waitForTimeout(300);await type(p,'801 W 6th');r=await rows(p);ok('no answer: the address stays, as a search',homes(r).length===1&&/condition/.test(homes(r)[0].at(-1)),r);down=false;
 await type(p,'zzqq');r=await rows(p);ok('nothing found',r.length===1,r);ok('no page errors',!p.errs.length,p.errs);await p.close();
 log.length=0;
 await Promise.all([[390,664],[820,1100],[640,900],[958,930]].map(async([w,h])=>{const p=await open(w,h);for(const [n,v] of [['a','48840 Old Gr'],['b','cable']]){await type(p,v);if(n==='b')await p.evaluate(()=>{document.querySelector('.isg-hx__l').scrollTop=9999});
   const o=await p.evaluate(()=>{const l=document.querySelector('.isg-hx__l').getBoundingClientRect();return [...document.querySelectorAll('.isg-hx__ls')].filter(a=>{const e=a.querySelector('em'),r=e&&e.getBoundingClientRect(),g=a.querySelector('.isg-hx__gt').getBoundingClientRect();return r&&(r.right>l.right||r.height>32||g.right>r.left)}).length+(document.documentElement.scrollWidth>innerWidth?100:0)});
   ok(w+' wide, '+v+': nothing cut or overlapping',o===0,o);await p.screenshot({path:`${OUT}/${w}-${n}.png`});}await p.close();}));
 console.log('one town typed asks:',new Set(log).size,'different listing requests over two texts');await b.close();process.exit(bad?1:0);})();

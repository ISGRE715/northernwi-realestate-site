// lists every visible name on every lake map that runs past the map's edge: J=build W=width node edge.js paths...
const {chromium}=require('playwright'),fs=require('fs');
const src=fs.readFileSync('/tmp/off/w/off3.js','utf8'),R='/home/claude/site/',J=process.env.J,w=+process.env.W;
const fold=fs.readFileSync(R+"src/lake-fold/isg-lake-fold.html","utf8"),pinch=fs.readFileSync(R+"src/wmap-pinch/isg-wmap-pinch.html","utf8"),C='https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@local/';
let html=eval('`'+src.match(/const html=`([\s\S]*?)`;/)[1]+'`'),water=fs.readFileSync(R+'js/isg-water-2cbea632.min.js','utf8');
html=html.replace('COUNTIES:{}};','COUNTIES:{}};window.__md=fetch("https://cdn.jsdelivr.net/md.json").then(r=>r.json()).then(d=>{for(const k in d.c)(ISG.COUNTIES[k]=ISG.COUNTIES[k]||{}).m=d.c[k];ISG.WI=d.wi});ISG.mapData=f=>window.__md.then(f);');
const paths=process.argv.slice(2).length?process.argv.slice(2):fs.readFileSync('/tmp/off/all/paths.txt','utf8').trim().split('\n');
const tot=[0];(async()=>{const b=await chromium.launch();let i=0;const one=async()=>{while(i<paths.length){const p=paths[i++];
 const c=await b.newContext({viewport:{width:w,height:w<600?915:900},hasTouch:w<600,isMobile:w<600}),g=await c.newPage();
 await g.route('**/*',r=>{const u=r.request().url();
  if(u.startsWith('https://northernwi.realestate/wi/')&&r.request().resourceType()==='document')return r.fulfill({contentType:'text/html',body:html});
  if(u.endsWith('/md.json'))return r.fulfill({path:'/tmp/off/w/mapdata.json',headers:{'access-control-allow-origin':'*'}});
  if(u.endsWith('/water.js'))return r.fulfill({contentType:'text/javascript',body:water});
  const m=u.match(/northernwi-realestate-site@[^/]+\/([^?]+)/);
  if(m&&fs.existsSync(R+m[1]))return r.fulfill({path:R+m[1],headers:{'access-control-allow-origin':'*'}});r.abort()});
 try{await g.goto('https://northernwi.realestate'+p,{waitUntil:'domcontentloaded'});
 await g.waitForFunction(()=>{const s=document.querySelector('.isg-wmap__svg');return s&&(s.querySelector('.isg-wdl')||s.dataset.bare!==undefined)},null,{timeout:15000}).catch(()=>{});
 await g.waitForTimeout(3000);
 const o=await g.evaluate(()=>{const s=document.querySelector('.isg-wmap__svg');if(!s)return ['NO MAP'];const B=(s.closest('.isg-heromap')||s).getBoundingClientRect();const out=[];
  for(const t of s.querySelectorAll('text')){let e=t,op=1;while(e&&e!==s){const q=getComputedStyle(e);if(q.display==='none'||q.visibility==='hidden')op=0;op*=+q.opacity;e=e.parentNode}if(op<.05)continue;
   const r=t.getBoundingClientRect();if(!r.width||r.right<B.left+1||r.left>B.right-1||r.bottom<B.top+1||r.top>B.bottom-1)continue;
   const cut=Math.max(B.left-r.left,r.right-B.right,B.top-r.top-2,r.bottom-B.bottom-2);if(cut>1)out.push(t.textContent+'|'+(t.getAttribute('class')||t.parentNode.getAttribute('class')||'')+'|'+cut.toFixed(0))}
  return out});const z=await g.evaluate(()=>[document.querySelectorAll('text.isg-wl--zn').length,[...document.querySelectorAll('text.isg-wl--zn')].filter(t=>t.dataset.isgx!==undefined||t.dataset.isgoff!==undefined).map(t=>t.textContent+(t.dataset.isgoff!==undefined?' OFF':' moved'))]);tot[0]+=z[0]?1:0;if(o.length||z[1].length||process.argv[2])console.log(p,JSON.stringify(o),JSON.stringify(z));if(process.env.SHOT)await (await g.$('.isg-heromap')).screenshot({path:'/tmp/off/out/'+p.replace(/\W+/g,'_')+process.env.SHOT+'.png'})}catch(e){console.log(p,'FAIL',String(e).slice(0,100))}
 await c.close()}};await Promise.all([one(),one(),one(),one()]);await b.close();console.log('DONE',paths.length,'with town names',tot[0])})()

const {chromium}=require('playwright'),fs=require('fs');
const S='/root/w/site/src/one-change/',names=fs.readdirSync('/root/w/pin').filter(f=>!/cmfs|tmfs/.test(f));
const A='a'.repeat(40),B='b'.repeat(40),bake={build:1,files:{}},next={build:2,files:{}};
names.forEach((n,i)=>{bake.files['f'+i]=A+'/js/'+n;next.files['f'+i]=(i%4==0?B:A)+'/js/'+n});
const order=Object.keys(bake.files);
const pad='<div>'+'x'.repeat(80)+'</div>\n';const body=pad.repeat(5000);
const head=fs.readFileSync(S+'loader-head.html','utf8').replace(/\/\*BAKED\*\/.*?\/\*END\*\//,JSON.stringify(bake)),
 run=fs.readFileSync(S+'loader-body.html','utf8').replace(/\/\*ORDER\*\/.*?\/\*END\*\//,JSON.stringify(order));
const old='<!doctype html><head></head><body>'+body+names.map((n,i)=>`<script src="https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@${A}/js/${n}"></script>`).join('\n')+'</body>',
 neu='<!doctype html><head>'+head+'</head><body>'+body+run+'</body>';
const wait=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const b=await chromium.launch();
 async function go(kind,man,cpu){const c=await b.newContext(),p=await c.newPage();let log=[];
  await p.route('**/*',async r=>{const u=r.request().url();
   if(u.startsWith('https://t.test')){await wait(120);return r.fulfill({contentType:'text/html',body:kind==='old'?old:neu})}
   if(u.includes('files.json')){if(man==='hang'){await wait(8000);return r.abort().catch(()=>{})}await wait(man==='slow'?500:150);
     if(man==='404')return r.fulfill({status:404,body:'x'});if(man==='bad')return r.fulfill({headers:{'access-control-allow-origin':'*'},body:JSON.stringify({build:9,files:{f0:'https://evil/x.js'}})});
     return r.fulfill({headers:{'access-control-allow-origin':'*','cache-control':'max-age=300'},body:JSON.stringify(next)})}
   if(u.includes('jsdelivr')){await wait(60);const n=u.split('/').pop(),i=names.indexOf(n);log.push(u.includes(B)?'new':'old');const sz=fs.statSync('/root/w/pin/'+n).size;
     return r.fulfill({contentType:'application/javascript',body:`(window.R=window.R||[]).push([${i},Math.round(performance.now()),document.readyState]);document.addEventListener('DOMContentLoaded',()=>{(window.Q=window.Q||[]).push(${i})});/*${'z'.repeat(sz)}*/`})}
   return r.fulfill({body:''})});
  if(cpu>1){const s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:cpu})}
  const one=async()=>{log=[];await p.goto('https://t.test/',{waitUntil:'load'});await wait(man==='hang'||man==='slow'?1500:700);const r=await p.evaluate(()=>({R:window.R||[],Q:window.Q||[]}));return {last:r.R.length?r.R[r.R.length-1][1]:-1,first:r.R.length?r.R[0][1]:-1,order:r.R.map(x=>x[0]).join()===names.map((_,i)=>i).join(),dcl:r.Q.length===names.length,newer:log.filter(x=>x==='new').length}};
  const x=await one(),y=await one();await c.close();return [x,y]}
 for(const cpu of [1,4])for(const [k,m] of [['old',''],['new','ok'],['new','hang'],['new','bad']]){
  const a=[];for(let i=0;i<7;i++)a.push(await go(k,m,cpu));const med=f=>a.map(f).sort((p,q)=>p-q)[3];
  console.log('cpu'+cpu,k,m,'first visit: files done at',med(z=>z[0].last),'second:',med(z=>z[1].last),'newer files',a[0][0].newer,a[0][1].newer,'order',a.every(z=>z[0].order&&z[1].order),'dcl',a.every(z=>z[0].dcl&&z[1].dcl))}
 await b.close()})();

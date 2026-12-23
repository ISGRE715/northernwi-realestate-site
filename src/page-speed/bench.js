// mock site: listing page with 40 server-rendered photos, cards with covers; counts bytes per request
const http=require('http'),{chromium}=require('playwright'),fs=require('fs');
const mod=fs.readFileSync('isg-photos.js','utf8');
const KB={full:640,w60_:1,w800_:110,w1024_:180,w1200_:245,w1600_:400};
const svg=(w,h)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#789"/></svg>`;
let log=[];
const srv=http.createServer((q,r)=>{
  if(q.url.includes('/img.chime.me/')){const k=(q.url.match(/\/(w\d+_)original/)||[])[1]||'full';const e={k,sent:0,done:false};log.push(e);
    let left=KB[k]*1024;const body=svg(1536,1100);r.writeHead(200,{'content-type':'image/svg+xml','content-length':left});
    r.write(body);left-=body.length;const pad=Buffer.alloc(16384,32);const t=setInterval(()=>{if(left<=0){clearInterval(t);e.done=true;r.end();return}const n=Math.min(left,pad.length);r.write(pad.subarray(0,n));e.sent+=n;left-=n},8);q.on('close',()=>clearInterval(t));r.on('close',()=>clearInterval(t));return}
  if(q.url.endsWith('.css')){setTimeout(()=>{r.writeHead(200,{'content-type':'text/css'});r.end('img{width:100%;height:246px;object-fit:cover}')},300);return}
  const on=q.url.includes('new');const p='/img.chime.me/image/fs01/';
  r.writeHead(200,{'content-type':'text/html'});
  r.end(`<!doctype html><html><head>${on?`<script>${mod}</script>`:''}<meta name=viewport content="width=device-width"><link rel=stylesheet href=/a.css></head><body style="margin:0"><swiper-container class="swiper-container" style="display:flex;overflow:hidden">${Array.from({length:34},(_,i)=>`<swiper-slide style="flex:0 0 100%"><img src="${p}original_L${i}.jpeg"></swiper-slide>`).join('')}</swiper-container><div style="height:2500px">text</div><div id=c></div><script>setTimeout(()=>{c.innerHTML=Array.from({length:40},(_,i)=>'<div class=cv style="height:240px;background-size:cover;background-image:url(&quot;${p}original_C'+i+'.jpeg&quot;)"></div>').join('')},200)</script></body></html>`)});
srv.listen(8123,async()=>{const b=await chromium.launch();
 for(const v of ['old','new']){const c=await b.newContext({viewport:{width:412,height:823},deviceScaleFactor:1.75,isMobile:true,hasTouch:true});const p=await c.newPage();log=[];await p.goto('http://localhost:8123/'+v+'?isg_fast=1');await p.waitForTimeout(6000);
  const sum=()=>log.length+' requests '+Math.round(log.reduce((a,e)=>a+e.sent,0)/1048576*10)/10+'MB '+JSON.stringify(log.reduce((a,e)=>(a[e.k+(e.done?'':'(cut)')]=(a[e.k+(e.done?'':'(cut)')]||0)+1,a),{}));
  console.log(v,'at rest',sum());await p.evaluate(async()=>{for(let y=0;y<20000;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}});await p.waitForTimeout(1500);
  console.log(v,'scrolled',sum(),'still hidden',await p.$$eval('.cv.isg-lz',x=>x.length));
  if(v=='new'){await p.evaluate(async()=>{scrollTo(0,0);const s=document.querySelector('swiper-container');for(let i=0;i<34;i++){s.scrollLeft=i*412;await new Promise(r=>setTimeout(r,60))}});await p.waitForTimeout(1500);console.log('swiped',sum(),'broken',await p.$$eval('img',x=>x.filter(i=>!i.naturalWidth).length))}}
 await b.close();srv.close()});

// node exp/mos.js page net [blockfile] : clicks the mosaic arrows with a real mouse at 1707x960 and samples every frame
const cp=require('child_process'),path=require('path'),fs=require('fs');const {chromium}=require('/opt/node-tools/node_modules/playwright');
const [,,PG,NET,BLK]=process.argv;const port=9300+Math.floor(Math.random()*500);const L=path.join(__dirname,'..');
(async()=>{const env={...process.env,PORT:String(port),NET,LOG:'/tmp/mos'+port+'.log',STORE:L+'/store',INJECT:L+'/meter.js',PHOTOS:'live',OVERRIDES:L+'/mine/ov.json'};
if(BLK)env.NEWBLK=BLK;
const p=cp.spawn('node',[L+'/proxy.js'],{env,stdio:['ignore','pipe','inherit']});await new Promise(r=>p.stdout.on('data',d=>/replay proxy on/.test(d)&&r()));
const b=await chromium.launch({proxy:{server:'http://127.0.0.1:'+port},args:['--ignore-certificate-errors','--no-sandbox']});
const c=await b.newContext({viewport:{width:1707,height:960},ignoreHTTPSErrors:true,serviceWorkers:'block',userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});const g=await c.newPage();
g.on('pageerror',e=>/isg-ld|mosaic/i.test(String(e.stack))&&console.log('ERR',e.message));
await g.goto(JSON.parse(fs.readFileSync(L+'/store/pages.json'))[PG].url,{waitUntil:'commit'});
await g.waitForSelector('.isg-ld-mosaic .isg-ld-all',{timeout:20000,state:'attached'});await g.waitForTimeout(9000);
await g.evaluate(()=>{window.__c=[];window.__t0=performance.now();for(const k of ['mousedown','click'])document.addEventListener(k,e=>window.__c.push([k,Math.round(performance.now()-window.__t0),(e.target.className||e.target.tagName)+'']),true);
 const D=HTMLImageElement.prototype.decode;HTMLImageElement.prototype.decode=function(){const t=performance.now(),i=this,c=this.complete;return D.call(this).then(()=>window.__c.push(['dec',Math.round(t-window.__t0),Math.round(performance.now()-t),c,i.naturalWidth]),e=>window.__c.push(['decERR',Math.round(performance.now()-t),String(e)]))}});
if(process.env.V)console.log(await g.evaluate(()=>{const m=document.querySelector('.isg-ld-mosaic');const im=[...m.parentElement.querySelectorAll('swiper-slide img')];
 return JSON.stringify({n:im.length,cls:document.documentElement.className.slice(0,200),src:im.slice(0,12).map(i=>(i.currentSrc||i.src||'').slice(-60)+'|'+(i.getAttribute('data-src')||'')+'|'+i.className),tiles:[...m.querySelectorAll('.isg-ld-tile img')].map(i=>i.currentSrc.slice(-60)+' '+i.naturalWidth+' '+Math.round(i.getBoundingClientRect().width)),btn:[...m.querySelectorAll('.isg-ld-all')].map(x=>{const r=x.getBoundingClientRect(),s=getComputedStyle(x),bf=getComputedStyle(x,'::before');return [x.className,x.hidden,r.x,r.y,r.width,r.height,s.opacity,s.cursor,s.backgroundColor,s.transition,bf.content,bf.fontFamily]}),x:1,box:JSON.stringify(m.getBoundingClientRect())},null,1)}));
await g.screenshot({path:'/tmp/mos-'+PG+'-0.png'});
async function click(dir){const q=await g.evaluate(d=>{const x=document.querySelector('.isg-ld-mosaic .isg-ld-all'+(d>0?':not(.isg-ld-prev)':'.isg-ld-prev'));if(!x||x.hidden)return null;const r=x.getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]},dir);if(!q)return console.log('no arrow',dir);await g.mouse.click(...q)}
const st=()=>g.evaluate(()=>document.querySelector('.isg-ld-count').textContent);
async function timed(name,fn,ms){await g.evaluate(()=>{window.__s=[];window.__c=[];window.__on=(window.__on||0)+1;const me=window.__on;const t0=window.__t0=performance.now();(function f(){if(window.__on!==me)return;const m=document.querySelector('.isg-ld-mosaic');const im=[...m.querySelectorAll('.isg-ld-tile img')];window.__s.push([Math.round(performance.now()-t0),m.querySelector('.isg-ld-count').textContent,im.filter(i=>!i.complete||!i.naturalWidth).length,im.length?Math.round(m.querySelector('.isg-ld-tile').getBoundingClientRect().x):null]);requestAnimationFrame(f)})()});
 await fn();await g.waitForTimeout(ms);const s=await g.evaluate(()=>{window.__on++;return window.__s});const ch=[];let last='';for(const x of s)if(x[1]!==last){ch.push(x[0]+'ms '+x[1]);last=x[1]}console.log(name,'|',ch.join(' > '),'| empty frames',s.filter(x=>x[2]).length,'/',s.length);const mv=s.filter(x=>x[3]!==s[s.length-1][3]&&x[3]!==0);console.log('     moving frames',mv.length,'x:',mv.slice(0,40).map(x=>x[3]).join(' '));if(process.env.V)console.log('    ',JSON.stringify(await g.evaluate(()=>window.__c)))}
await timed('one next',()=>click(1),4000);
await timed('second next right away',()=>click(1),4000);
await g.screenshot({path:'/tmp/mos-'+PG+'-2.png'});
await timed('three fast next (150ms apart)',async()=>{for(let i=0;i<3;i++){await click(1);await g.waitForTimeout(150)}},6000);
await timed('back',()=>click(-1),4000);
await timed('back x2 then next',async()=>{await click(-1);await g.waitForTimeout(200);await click(-1);await g.waitForTimeout(200);await click(1)},6000);
for(let i=0;i<12;i++){await click(1);await g.waitForTimeout(120)}
await timed('reach the end',async()=>{},3500);const q=[1692,400];await g.mouse.click(...q);await g.waitForTimeout(100);await g.mouse.click(...q);await g.waitForTimeout(500);
console.log('viewer open after a press where the arrow was:',await g.evaluate(()=>{const v=document.querySelector('.listing-detail-preview-img');return v?getComputedStyle(v).display+' '+v.offsetWidth:'none'}));
await b.close();p.kill();process.exit(0)})();

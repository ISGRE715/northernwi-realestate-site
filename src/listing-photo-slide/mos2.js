// node exp/mos2.js page w h newblock tag [touch]: mid-slide picture, end-of-row press, viewer check, swipe
const cp=require('child_process'),path=require('path'),fs=require('fs');const {chromium}=require('/opt/node-tools/node_modules/playwright');
const [,,PG,W,H,BLK,TAG,TOUCH]=process.argv;const port=9800+Math.floor(Math.random()*900);const L=path.join(__dirname,'..');
(async()=>{const env={...process.env,PORT:String(port),NET:'none',LOG:'/tmp/mosb'+port+'.log',STORE:L+'/store',INJECT:L+'/meter.js',OVERRIDES:L+'/mine/ov.json'};if(BLK!=='-')env.NEWBLK=BLK;
const p=cp.spawn('node',[L+'/proxy.js'],{env,stdio:['ignore','pipe','inherit']});await new Promise(r=>p.stdout.on('data',d=>/replay proxy on/.test(d)&&r()));
const b=await chromium.launch({proxy:{server:'http://127.0.0.1:'+port},args:['--ignore-certificate-errors','--no-sandbox']});
const c=await b.newContext({viewport:{width:+W,height:+H},ignoreHTTPSErrors:true,serviceWorkers:'block',hasTouch:!!TOUCH,userAgent:TOUCH?'Mozilla/5.0 (Linux; Android 14; SM-F956U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'});const g=await c.newPage();
g.on('pageerror',e=>console.log('ERR',String(e.message).slice(0,120)));
await g.goto(JSON.parse(fs.readFileSync(L+'/store/pages.json'))[PG].url,{waitUntil:'commit'});
await g.waitForSelector('.isg-ld-mosaic .isg-ld-all',{timeout:20000,state:'attached'});await g.waitForTimeout(8000);
const box=()=>g.evaluate(()=>{const m=document.querySelector('.isg-ld-mosaic'),r=m.getBoundingClientRect();return{c:m.querySelector('.isg-ld-count').textContent,d:getComputedStyle(m).display,y:r.y,h:r.height,w:r.width,kids:[...m.children].map(x=>x.className),tiles:[...m.querySelectorAll('.isg-ld-tile')].map(t=>{const q=t.getBoundingClientRect();return[q.x,q.y,q.width,q.height].map(Math.round).join(',')})}});
const b0=await box();console.log('start',JSON.stringify(b0));if(b0.d==='none'){await b.close();p.kill();process.exit(0)}
const nx=[+W-15-(TOUCH?0:0),b0.y+b0.h/2];const at=await g.evaluate(()=>{const r=document.querySelector('.isg-ld-mosaic .isg-ld-all:not(.isg-ld-prev)').getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]});
// freeze mid slide by slowing animations through CDP
const cdp=await c.newCDPSession(g);await cdp.send('Animation.enable');await cdp.send('Animation.setPlaybackRate',{playbackRate:0.05});
await g.mouse.click(...at);await g.waitForTimeout(700);const clip={x:0,y:b0.y,width:+W,height:b0.h};
await g.screenshot({path:`/tmp/${TAG}-mid.png`,clip,animations:'allow'});await cdp.send('Animation.setPlaybackRate',{playbackRate:1});await g.waitForTimeout(1500);
const b1=await box();console.log('after one',b1.c,'same places',JSON.stringify(b1.tiles)===JSON.stringify(b0.tiles),b1.kids.join(' / '));
await g.mouse.click(at[0]-25,at[1]);await g.waitForTimeout(900);console.log('press 25px left of the arrow middle:',(await box()).c);
if(TOUCH){const t=await c.newCDPSession(g);const y=at[1];await t.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:W*0.7,y}]});for(let i=1;i<6;i++)await t.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:W*0.7-i*40,y}]});await t.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await g.waitForTimeout(1200);console.log('after swipe',(await box()).c)}
for(let i=0;i<14;i++){await g.mouse.click(...at);await g.waitForTimeout(110)}
await g.waitForTimeout(3000);const v=()=>g.evaluate(()=>[...document.querySelectorAll('[class*="preview" i]')].filter(x=>x.offsetWidth>200).map(x=>x.className.slice(0,60)).slice(0,3));
console.log('14 quick presses:',(await box()).c,'photo viewer opened:',JSON.stringify(await v()));
await g.screenshot({path:`/tmp/${TAG}-end.png`});
if(!(await v()).length){await g.mouse.click(+W/2,at[1]);await g.waitForTimeout(1500);console.log('a normal photo click opens:',JSON.stringify(await v()));}
await b.close();p.kill();process.exit(0)})().catch(e=>{console.log(String(e).slice(0,300));process.exit(1)});

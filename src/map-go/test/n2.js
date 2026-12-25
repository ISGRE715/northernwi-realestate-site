// n2.js w h from to[,to2] : from's map large -> press a link to `to` inside it -> what is seen, by screencast; then Back, Forward, X
const N=require('./nav.js'),fs=require('fs');(async()=>{const w=+process.argv[2],h=+process.argv[3],from=process.argv[4],tos=(process.argv[5]||'').split(','),t=w<992||!!process.env.TOUCH,slow=+process.env.SLOW||600;
const p=await N.open({path:from,w,h,touch:t,net:slow,slow:+process.env.TILES||0,wait:7000});
const st=()=>p.evaluate(L=>[location.pathname,'large='+!!document.querySelector(L),'frame='+!!document.querySelector('.isg-mg'),JSON.stringify(history.state),'len'+history.length].join(' '),'.cmf.is-on,.isg-lbfs,.isg-wmap.is-big,.isg-wi.is-fs');
const L='.cmf.is-on,.isg-lbfs,.isg-wmap.is-big';
if(await p.$('.isg-cmhost .isg-mgo'))t?await p.tap('.isg-cmhost .isg-mgo'):await p.click('.isg-cmhost .isg-mgo');else if(await p.$('.isg-lbgo'))t?await p.locator('.isg-lbgo').first().tap():await p.click('.isg-lbgo');else if(!t)await p.click('.isg-mgo');else{const b=await p.locator('.isg-cmap__svg,.tmf-map').first();await b.scrollIntoViewIfNeeded();const r=await b.boundingBox();await p.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)}
await p.waitForSelector(L);await p.waitForTimeout(2200);await p.screenshot({path:'a.png'});console.log('open',await st());
for(const to of tos.filter(Boolean)){
 const hit=await p.evaluate(([L,to])=>{const B=document.querySelector(L);for(const a of B.querySelectorAll('a')){const g=a.getAttribute('href')||'';if(!g.includes(to))continue;const r=a.getBoundingClientRect();for(let y=Math.max(60,r.y);y<Math.min(innerHeight,r.bottom);y+=3)for(let x=Math.max(2,r.x);x<Math.min(innerWidth,r.right);x+=3){const e=document.elementFromPoint(x,y);if(e&&e.closest('a')===a)return [g,x+1,y+1]}}return null},[L,to]);
 if(!hit)console.log('nothing to press for',to,(await p.evaluate(L=>[...new Set([...document.querySelector(L).querySelectorAll('a')].map(a=>a.getAttribute('href')))].join(' '),L)).slice(0,500));
 const cdp=await p.context().newCDPSession(p);let fr=[],T0;cdp.on('Page.screencastFrame',f=>{fr.push([Date.now()-T0,f.data]);cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{})});
 const top=!!hit;
 await cdp.send('Page.startScreencast',{format:'jpeg',quality:60,everyNthFrame:1});T0=Date.now();
 if(top){t?await p.touchscreen.tap(hit[1],hit[2]):await p.mouse.click(hit[1],hit[2]);await p.waitForTimeout(500);
  const go=await p.evaluate(to=>{const a=document.querySelector('.cmf__card.is-on .cmf__go,.isg-wgo[style*=block],.isg-wmap.is-arm .isg-wgo,.isg-wgo.is-on');if(a&&location.href.indexOf(to)<0){const r=a.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}},to).catch(()=>null);
  if(go){T0=Date.now();fr=[];t?await p.touchscreen.tap(...go):await p.mouse.click(...go)}}
 else await p.evaluate(([L,to])=>{const b=document.querySelector(L),a=document.createElement('a');a.href='/wi/'+to+'/';a.textContent='x';a.style.cssText='position:absolute;left:50%;top:50%;z-index:9';(b.querySelector('.cmf__st')||b).appendChild(a);const o={bubbles:true,cancelable:true};a.dispatchEvent(new PointerEvent('pointerup',o));a.click()},[L,to]);
 for(let i=0;i<60;i++){await p.waitForTimeout(100);if(i>8&&await p.evaluate(()=>!document.querySelector('.isg-mg')&&document.readyState==='complete').catch(()=>0))break}console.log('took',Date.now()-T0);await p.waitForTimeout(400);await cdp.send('Page.stopScreencast');
 const k='f'+tos.indexOf(to);fs.rmSync(k,{recursive:true,force:true});fs.mkdirSync(k);let last='';fr.forEach(([ms,d])=>{if(d!==last)fs.writeFileSync(`${k}/${String(ms).padStart(5,'0')}.jpg`,Buffer.from(d,'base64'));last=d});
 console.log('->',to,top?'real press':'stand-in link','frames',fr.length,await st(),'errs',JSON.stringify(p.errs));
 await p.screenshot({path:k+'.png'})}
await p.goBack();await p.waitForTimeout(3000);console.log('back',await st());await p.screenshot({path:'b.png'});
await p.goForward();await p.waitForTimeout(3000);console.log('fwd',await st());
const x=await p.$('.isg-mbar .is-close,.isg-lbx,.isg-lbfs [aria-label*=lose]');if(x){await x.click();await p.waitForTimeout(1800);console.log('X',await st())}else console.log('no X found');
console.log('miss',[...p.miss].slice(0,4));await p.b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})

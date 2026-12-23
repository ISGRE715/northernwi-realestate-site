// smoothness at 4x CPU slowdown, plus: mouse at phone width, wide screen untouched, fingers when the phone claims hover, rotation
const {open}=require('./bench');(async()=>{let p=await open({county:'sawyer',w:412,h:760,wait:2500});
const cdp=await p.context().newCDPSession(p);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
const T=(t,pts)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i}))});
await p.locator('.isg-cmap__svg').first().tap();await p.waitForTimeout(1200);
const rec=()=>p.evaluate(()=>{window.__f=[];let l=0;window.__on=1;(function k(t){if(l)__f.push(t-l);l=t;if(window.__on)requestAnimationFrame(k)})(0)}),end=()=>p.evaluate(()=>{window.__on=0;const a=__f.slice(1).sort((x,y)=>x-y);return 'frames '+a.length+' median '+a[a.length>>1].toFixed(1)+' p95 '+a[Math.floor(a.length*.95)].toFixed(1)+' max '+a[a.length-1].toFixed(1)});
await rec();await T('touchStart',[[180,400],[230,400]]);for(let i=1;i<=30;i++){await T('touchMove',[[180-i*4,400],[230+i*4,400]]);await p.waitForTimeout(12)}await T('touchEnd',[]);console.log('pinch',await end());
await p.waitForTimeout(300);await rec();await T('touchStart',[[300,400]]);for(let i=1;i<=30;i++){await T('touchMove',[[300-i*6,400]]);await p.waitForTimeout(12)}await T('touchEnd',[]);console.log('pan',await end());
await p.locator('.cmf__tab').nth(1).tap();await p.waitForTimeout(500);await rec();await p.locator('.cmf__pn.is-on .cmf__r').nth(3).tap();await p.waitForTimeout(1500);console.log('glide',await end());
await cdp.send('Emulation.setCPUThrottlingRate',{rate:1});await p.setViewportSize({width:760,height:380});await p.waitForTimeout(600);await p.screenshot({path:'r1.png'});await p.setViewportSize({width:1100,height:760});await p.waitForTimeout(600);console.log('rotated wide: open',await p.evaluate(()=>!!document.querySelector('.cmf')),'viewBox',await p.evaluate(()=>document.querySelector('.isg-cmap__svg').getAttribute('viewBox')));await p.b.close();
const snap=async(block)=>{const q=await open({county:'sawyer',w:1366,h:900,touch:false,wait:5000,block});const o=await q.evaluate(()=>{const c=document.querySelector('.isg-cmap').getBoundingClientRect(),d=document.querySelector('.isg-cmap__dir').getBoundingClientRect();return [c.x,c.y,c.width,c.height,d.x,d.y,d.width,d.height].map(Math.round).join()+' '+document.querySelector('.isg-cmap__svg').getAttribute('viewBox')});await q.screenshot({path:block===false?'w0.png':'w1.png'});await q.b.close();return o};
console.log('desktop before',await snap(false));console.log('desktop after ',await snap(undefined));
p=await open({county:'iron',w:600,h:800,touch:false});await p.locator('.isg-cmap__svg a[data-cx] path').nth(3).click({force:true}).catch(e=>console.log(e.message.slice(0,80)));await p.waitForTimeout(700);console.log('mouse click -> full screen?',await p.evaluate(()=>!!document.querySelector('.cmf')),p.url());await p.b.close();
p=await open({county:'iron',extra:''});await p.b.close();
})()

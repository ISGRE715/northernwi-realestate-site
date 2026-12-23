// behaviour: real touch gestures through CDP
const {open}=require('./bench');(async()=>{const p=await open({county:'bayfield',w:529,h:977,wait:3500});const L=(...a)=>console.log(...a);
const cdp=await p.context().newCDPSession(p);const T=(t,pts)=>cdp.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i}))});
const tap=async(x,y)=>{await T('touchStart',[[x,y]]);await p.waitForTimeout(40);await T('touchEnd',[]);};
const vb=()=>p.evaluate(()=>(document.querySelector('.cmf .isg-cmap__svg')||{getAttribute:()=>'closed'}).getAttribute('viewBox'));
await p.evaluate(()=>{const s=document.querySelector('.isg-cmap__stage').getBoundingClientRect();scrollTo(0,s.top+scrollY-94)});await p.waitForTimeout(1200);
L('prompt on page:',await p.evaluate(()=>[...document.querySelectorAll('.isg-pinch')].map(e=>e.textContent)));await p.screenshot({path:'p1.png'});
const y0=await p.evaluate(()=>scrollY);
const b=await p.evaluate(()=>{const r=document.querySelector('.isg-cmap__svg').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
await tap(b[0]+b[2]/2,b[1]+b[3]/2);await p.waitForTimeout(900);L('open',await vb(),'card?',await p.evaluate(()=>document.querySelector('.cmf__card').className));await p.screenshot({path:'p2.png'});
// drag at rest does nothing visible, pinch in
await T('touchStart',[[200,500],[330,500]]);for(let i=1;i<=12;i++){await T('touchMove',[[200-i*9,500],[330+i*9,500]]);await p.waitForTimeout(16)}await T('touchEnd',[]);await p.waitForTimeout(500);L('pinched',await vb());await p.screenshot({path:'p3.png'});
await T('touchStart',[[300,500]]);for(let i=1;i<=10;i++){await T('touchMove',[[300,500-i*15]]);await p.waitForTimeout(16)}await T('touchEnd',[]);const v1=await vb();await p.waitForTimeout(900);L('panned',v1,'after fling',await vb());
await p.locator('.cmf__b').first().tap();await p.waitForTimeout(700);L('reset',await vb());
// map taps: a county name, a town name, a lake, water
for(const k of ['nb','z54847','l3','sup']){const q=await p.evaluate(k=>{const st=document.querySelector('.cmf__st').getBoundingClientRect(),s=document.querySelector('.cmf .isg-cmap__svg');if(k==='nb'){const r=[...document.querySelectorAll('.cmf .cmf-nb')].find(t=>/Ashland/.test(t.textContent)).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
 if(k==='sup'){const r=document.querySelector('.cmf .cmf-s').getBoundingClientRect();return[r.left+20,r.top+30]}
 const e=s.querySelector('[data-cx="'+k+'"]'),r=(e.querySelector&&e.querySelector('path')||e).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]},k);
 await tap(...q);await p.waitForTimeout(900);L('tap',k,'->',await p.evaluate(()=>{const c=document.querySelector('.cmf__card');return c.classList.contains('is-on')?c.innerText.replace(/\n/g,' | ')+' => '+(c.querySelector('a')||{}).href:'no card'}));await p.screenshot({path:'q_'+k+'.png'});await p.locator('.cmf__b').first().tap();await p.waitForTimeout(700)}
// menus: one at a time, page never moves
await p.locator('.cmf__tab').nth(0).tap();await p.waitForTimeout(350);await p.locator('.cmf__tab').nth(1).tap();await p.waitForTimeout(350);L('open panels',await p.evaluate(()=>document.querySelectorAll('.cmf__pn.is-on').length));
await T('touchStart',[[200,800]]);for(let i=1;i<=10;i++){await T('touchMove',[[200,800-i*20]]);await p.waitForTimeout(16)}await T('touchEnd',[]);await p.waitForTimeout(500);L('panel scrolled',await p.evaluate(()=>document.querySelector('.cmf__pn.is-on').scrollTop),'page',await p.evaluate(()=>scrollY)-y0);
await p.goBack().catch(()=>{});await p.waitForTimeout(600);L('back ->',await vb(),p.url(),'page moved',await p.evaluate(()=>scrollY)-y0);
await tap(b[0]+b[2]/2,b[1]+b[3]/2);await p.waitForTimeout(700);await p.locator('.cmf__b').nth(1).tap();await p.waitForTimeout(700);L('close ->',await vb(),'page moved',await p.evaluate(()=>scrollY)-y0);
// page lists
await p.locator('.isg-cmap__h').nth(1).tap();await p.waitForTimeout(300);L('lists open',await p.evaluate(()=>[...document.querySelectorAll('.isg-cmap__sec')].map(s=>s.className+':'+s.offsetHeight)));await p.screenshot({path:'p6.png',fullPage:true});
await p.locator('.isg-cmap__dir a[data-cx="z54821"]').tap();await p.waitForTimeout(800);L('zip row ->',p.url());
L('errors',p.errs);await p.b.close()})()

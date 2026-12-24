const B=require('./bench.js');const which=process.argv[2];
(async()=>{const p=await B.open(which==='mouse'?{touch:false,w:1400,h:900}:which==='side'?{w:844,h:390,wait:2500}:{wait:2500});const c=await p.context().newCDPSession(p);const W=ms=>p.waitForTimeout(ms);
await p.evaluate(()=>{window.M=document.querySelector('.isg-maplist-pin').__map;window.vis=()=>[...document.querySelectorAll('.isg-maplist-pin')].filter(e=>e.style.display!=='none').length;window.cam=()=>[M.getZoom().toFixed(2),M.getCenter().lng.toFixed(3),M.getCenter().lat.toFixed(3)].join();window.card=()=>{const e=document.querySelector('.isg-mappop-wrap:not(.isg-fading)');return e?e.innerText.replace(/\n/g,' ').slice(0,60):null}});
if(which==='mouse'){await p.mouse.click(1000,300);await W(600);console.log('mouse: opened',await p.evaluate(()=>[!!document.querySelector('.cmf'),document.documentElement.className,document.querySelector('.isg-maplist-map').__isgtapfs,location.pathname]),p.errs);return p.b.close()}
const T=(t,pts)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i}))});
const y0=await p.evaluate(()=>{document.querySelector('.isg-heromap').scrollIntoView({block:'center',behavior:'instant'});return scrollY});await W(1500);const y1=await p.evaluate(()=>scrollY);
const r=await p.evaluate(()=>{const q=document.querySelector('.isg-heromap').getBoundingClientRect();return [q.x+q.width/2,Math.min(innerHeight-20,q.y+q.height/2)]});
// a drag on the page scrolls the page, never opens
await T('touchStart',[r]);for(let i=1;i<8;i++){await T('touchMove',[[r[0],r[1]-i*12]]);await W(16)}await T('touchEnd',[]);await W(500);console.log('page drag: scrolled',await p.evaluate(y=>Math.round(scrollY-y),y1),'opened',await p.evaluate(()=>!!document.querySelector('.cmf')));
await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y1);await W(600);const yb=await p.evaluate(()=>scrollY);
// tap right on a home bubble: opens full screen, no card and no page change
const pin=await p.evaluate(()=>{const h=document.querySelector('.isg-heromap').getBoundingClientRect();const e=[...document.querySelectorAll('.isg-maplist-pin')].find(e=>{const r=e.getBoundingClientRect();return r.width&&e.style.display!=='none'&&!e.classList.contains('is-under')&&r.top>70&&r.bottom<innerHeight-5});const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
await p.touchscreen.tap(...pin);await W(1500);console.log('tap a home on the page: full',await p.evaluate(()=>!!document.querySelector('.cmf')),'card',await p.evaluate(()=>card()));
if(which==='side'){await p.locator('.cmf__tab',{hasText:'For Sale'}).tap();await W(400);await p.locator('.cmf__pn.is-on .cmf__r').nth(2).tap();await W(1900);await p.screenshot({path:'side.png'});return p.b.close()}
const cam=()=>p.evaluate(()=>cam());let a=await cam();
await T('touchStart',[[200,400]]);for(let i=1;i<10;i++){await T('touchMove',[[200-i*8,400-i*10]]);await W(16)}await T('touchEnd',[]);await W(900);console.log('one finger',a,'->',a=await cam(),'page moved',await p.evaluate(y=>scrollY-y,yb),'hint left',await p.evaluate(()=>!!document.querySelector('.cmf .isg-pinch')));
await T('touchStart',[[180,400],[230,400]]);for(let i=1;i<12;i++){await T('touchMove',[[180-i*7,400],[230+i*7,400]]);await W(16)}await T('touchEnd',[]);await W(900);console.log('pinch',a,'->',await cam());
await p.locator('.cmf__b',{hasText:'Reset'}).tap();await W(900);console.log('reset',await cam());
// a number of homes, then a single home, by finger
const at=k=>p.evaluate(k=>{const e=[...document.querySelectorAll('.isg-maplist-pin')].find(e=>e.style.display!=='none'&&!e.classList.contains('is-under')&&e.classList.contains('is-many')===k&&(()=>{const r=e.getBoundingClientRect();return r.left>20&&r.right<390&&r.top>80&&r.bottom<700})());if(!e)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]},k);
let q=await at(true);await p.touchscreen.tap(...q);await W(1200);console.log('tap a number',await cam(),await p.evaluate(()=>card()));
await p.locator('.cmf__b',{hasText:'Reset'}).tap();await W(900);q=await at(false);await p.touchscreen.tap(...q);await W(1300);console.log('tap a home',await p.evaluate(()=>card()));await p.screenshot({path:'g1.png'});
const X=p.locator('.isg-mappop-wrap:not(.isg-fading) .mapboxgl-popup-close-button');await X.tap();await W(500);console.log('X closes',await p.evaluate(()=>card()));
// filter
await p.locator('.cmf__tab',{hasText:'Filter'}).tap();await W(400);const n0=await p.evaluate(()=>vis());await p.locator('.cmf .isg-mapmore__t',{hasText:'LAND'}).tap();await W(900);const n1=await p.evaluate(()=>vis());
await p.locator('.cmf .isg-mm-tx').first().tap();await p.keyboard.type('400k');await p.keyboard.press('Enter');await W(900);const n2=await p.evaluate(()=>vis());
await p.evaluate(()=>{const e=document.querySelector('.cmf__pn.is-on');e.scrollTop=9999});await W(200);await p.screenshot({path:'g2.png'});
const s=p.locator('.cmf .isg-maplegend__item',{hasText:'SOLD'});await s.tap();await W(900);const n3=await p.evaluate(()=>vis());console.log('filter: all',n0,'no land',n1,'400k+',n2,'with sold',n3);
await p.locator('.cmf__tab',{hasText:'For Sale'}).tap();await W(400);console.log('list rows',await p.locator('.cmf__pn.is-on .cmf__r').count());await p.screenshot({path:'g3.png'});
await p.touchscreen.tap(200,150);await W(400);console.log('map tap closes menu',await p.evaluate(()=>!document.querySelector('.cmf__pn.is-on')));
// every lake and river row
let miss=[];for(const t of ['Lakes','Rivers']){await p.locator('.cmf__tab',{hasText:t}).tap();await W(300);const n=await p.locator('.cmf__pn.is-on .cmf__r').count();for(const i of [0,Math.floor(n/2),n-1]){if(!await p.locator('.cmf__pn.is-on').count()){await p.locator('.cmf__tab',{hasText:t}).tap();await W(300)}await p.locator('.cmf__pn.is-on .cmf__r').nth(i).tap();await W(900);const g=await p.evaluate(()=>{const c=document.querySelector('.cmf__card.is-on'),f=document.querySelector('.cmf .isg-wflag');if(!c)return 'none';const r=c.getBoundingClientRect(),q=f&&f.getBoundingClientRect();return c.querySelector('.cmf__ch').textContent+' | '+((c.querySelector('a')||{}).textContent||'no link')+' | flag '+(q?(q.bottom<r.top&&q.top>60&&q.left>0&&q.right<412?'clear':'HIDDEN '+[q.top,q.bottom,q.left,q.right].map(Math.round)):'none')});console.log(' ',g)}}
await p.locator('.cmf__b',{hasText:'Close'}).tap();await W(700);console.log('closed',await p.evaluate(y=>[!document.querySelector('.cmf'),!!document.querySelector('.isg-heromap .isg-maplegend'),scrollY-y,document.querySelectorAll('.isg-wflag').length,cam()],yb));
await p.touchscreen.tap(...r);await W(700);console.log('opens again',await p.evaluate(()=>!!document.querySelector('.cmf.is-on')),p.errs);await p.b.close()})()

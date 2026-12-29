// taps on the map, drag, pinch, reset, close, back
(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;const errs=[];pg.on('pageerror',e=>errs.push(e.message));
const st=()=>pg.evaluate(()=>{const s=document.querySelector('svg.isg-wi__svg'),b=document.querySelector('.isg-wibox');return {vb:s.getAttribute('viewBox'),card:b.classList.contains('is-on')?b.textContent.slice(0,40):'',tabs:[...document.querySelectorAll('.isg-wim__tab')].map(t=>t.textContent+t.getAttribute('aria-expanded')).join(),pt:!!s.__isgpt,ls:(s.__isgls||[]).length,un:!!s.__isgun,hit:!!document.querySelector('.isg-wim__hit'),fs:!!document.querySelector('.isg-wi.is-fs'),wim:!!document.querySelector('.isg-wim')}});
const cdp=await pg.context().newCDPSession(pg);
const touch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map(([x,y],i)=>({x,y,id:i}))});
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Sawyer'}));await tap('.isg-wim__tab >> nth=1',1500);
console.log('explore sawyer',await st());await shot('c1saw');
let v0=(await st()).vb;await touch('touchStart',[[200,180]]);for(let i=1;i<9;i++)await touch('touchMove',[[200-i*10,180]]);await touch('touchEnd',[]);await pg.waitForTimeout(700);
console.log('drag moved',v0!==(await st()).vb,await st());await shot('c2drag');
v0=(await st()).vb;await touch('touchStart',[[180,180],[230,180]]);for(let i=1;i<9;i++)await touch('touchMove',[[180-i*8,180],[230+i*8,180]]);await touch('touchEnd',[]);await pg.waitForTimeout(900);
console.log('pinch moved',v0,await st());await shot('c3pinch');
// tap a listed lake on the map
const p=await pg.evaluate(()=>{const s=document.querySelector('svg.isg-wi__svg'),v=s.getAttribute('viewBox').split(' ').map(Number),r=s.getBoundingClientRect(),k=r.width/v[2];for(const q of s.__isgls||[]){for(let X=q[11][0];X<q[11][2];X+=.5)for(let Y=q[11][1];Y<q[11][3];Y+=.5){const x=r.left+(X-v[0])*k,y=r.top+(Y-v[1])*k;if(x>30&&x<380&&y>80&&y<300&&ISG.wiLakeAt(s,x,y)===q)return [x,y,q[1]]}}return null});
console.log('lake at',p);if(p){await pg.touchscreen.tap(p[0],p[1]);await pg.waitForTimeout(1500);console.log('lake tapped',await st());await shot('c4laketap')}
const reset=pg.locator('button[aria-label*="eset" i], button[aria-label*="whole" i]').first();if(await reset.count()){await tap(reset,1200);console.log('reset',await st());await shot('c5reset')}else console.log('no reset button found',await pg.evaluate(()=>[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')).filter(Boolean).join('|')));
await tap('.isg-wim__tab >> nth=1',900);await pg.goBack().catch(()=>{});await pg.waitForTimeout(1200);console.log('back',await st().catch(e=>e.message),pg.url());await shot('c6back');
await pg.touchscreen.tap(206,380);await pg.waitForTimeout(1500);console.log('reopened',await st());await shot('c7again');
console.log('errors',errs);await b.close()})()

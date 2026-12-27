// his view, then taps on moved names, a lit county, close
(async()=>{const [f,o]=process.argv.slice(2);const {b,pg}=await require('./srv').open({fold:f,bundle:'/tmp/w/site.js',data:'/tmp/w/isg-mapdata-1ae379bb.json',wait:9300,vp:{width:524,height:917},dsf:2.06});
await pg.evaluate(()=>{const e=document.querySelector('.isg-wi__svg');document.body.style.paddingBottom='900px';scrollTo(0,e.getBoundingClientRect().top+scrollY-60)});await pg.waitForTimeout(300);
await pg.screenshot({path:o+'-r0.png'});
await pg.touchscreen.tap(300,460);await pg.waitForTimeout(900);
const to=(x)=>pg.evaluate(async x=>{const s=document.querySelector('.isg-wi__svg'),v=s.getAttribute('viewBox').split(' ').map(Number),d=(v[0]-x)*innerWidth/v[2];s.__isgfs.ev('touchstart',[[260,400]]);for(let i=1;i<=8;i++){s.__isgfs.ev('touchmove',[[260+d*i/8,400]]);await new Promise(requestAnimationFrame)}s.__isgfs.ev('touchend',[[260+d,400]]);await new Promise(r=>setTimeout(r,900));return s.getAttribute('viewBox')},x);
console.log(await to(352));await pg.screenshot({path:o+'-his.png'});
const st=()=>pg.evaluate(()=>(document.querySelector('.isg-wibox.is-on')||{}).innerText);
const p=await pg.evaluate(()=>{const s=document.querySelector('.isg-wi__svg'),r=s.getBoundingClientRect(),v=s.getAttribute('viewBox').split(' ').map(Number),k=r.width/v[2],e=s.__isgzt.list().find(e=>e.lk&&/Turtle/.test(e.lk[1])),q=e.sb;return q&&[r.left+((q[0]+q[2])/2-v[0])*k,r.top+((q[1]+q[3])/2-v[1])*k]});
console.log('turtle',p);if(p){await pg.touchscreen.tap(p[0],p[1]);await pg.waitForTimeout(900);console.log('tap:',await st());await pg.screenshot({path:o+'-turtle.png'})}
await pg.touchscreen.tap(400,560);await pg.waitForTimeout(1300);console.log('tap2:',await st());await pg.screenshot({path:o+'-lit.png'});
await pg.click('.isg-wi__bar button:last-child');await pg.waitForTimeout(1500);await pg.screenshot({path:o+'-r1.png'});await b.close()})()

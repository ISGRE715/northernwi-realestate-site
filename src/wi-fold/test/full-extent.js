// every size: names of lakes on at rest, after open, after zoom in, after reset, after close
const S=require('./srv');const D=__dirname;const sizes=[[412,760,1],[524,917,1],[390,760,1],[820,1100,1],[1024,768,1],[1180,740,1]];
(async()=>{await Promise.all(sizes.flatMap(z=>['zn','zo'].map(async f=>{const [w,h]=z;
const {b,pg}=await S.open({fold:D+'/../'+f+'.html',bundle:D+'/site.js',data:D+'/md.json',wait:9500,vp:{width:w,height:h},dsf:f==='zo'?2:1});
const n=()=>pg.evaluate(()=>{const s=document.querySelector('.isg-wi__svg');return (s.__isgzt?s.__isgzt.list().filter(e=>e.lk&&e.o&&e.vis).map(e=>e.lk[1]).join(', '):'NOZT')+' | w '+s.getAttribute('viewBox').split(' ')[2]});
const o=[f+' '+w+'x'+h];const p=async t=>{o.push(t+': '+await n());await pg.screenshot({path:D+'/out/'+f+'-'+w+'-'+t+'.png'})};
await pg.evaluate(()=>{const e=document.querySelector('.isg-wi__svg');document.body.style.paddingBottom='900px';scrollTo(0,e.getBoundingClientRect().top+scrollY-60)});await pg.waitForTimeout(500);await p('rest');
await pg.touchscreen.tap(Math.round(w*.55),Math.round(h*.55));await pg.waitForTimeout(5500);await p('open');
const pinch=async k=>{await pg.evaluate(async k=>{const s=document.querySelector('.isg-wi__svg'),cx=innerWidth/2,cy=innerHeight/2,P=d=>[[cx-d,cy],[cx+d,cy]];if(!s.__isgfs)return;s.__isgfs.ev('touchstart',P(60));for(let i=1;i<=12;i++){s.__isgfs.ev('touchmove',P(60*(1+(k-1)*i/12)));await new Promise(requestAnimationFrame)}s.__isgfs.ev('touchend',P(60*k));await new Promise(r=>setTimeout(r,1200))},k)};
await pinch(1.08);await p('z108');await pinch(1.3);await p('z14');await pinch(2);await p('z28');
if(await pg.$('.isg-mbar__i.is-reset')){await pg.click('.isg-mbar__i.is-reset');await pg.waitForTimeout(1800);await p('reset');await pg.click('.isg-mbar__i.is-close');await pg.waitForTimeout(1800);await p('closed')}
console.log(o.join('\n  '));await b.close()})))})().catch(e=>{console.log(e);process.exit(1)})

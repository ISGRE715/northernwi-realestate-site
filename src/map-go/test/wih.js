// home page map button -> /wi/ large; X; tap again; from it to a county: normal page
const N=require('./nav.js');(async()=>{const [w,h,t]=[+process.argv[2],+process.argv[3],process.argv[4]!=='d'];const p=await N.open({path:'/',w,h,touch:t,net:500,wait:800});
const st=async k=>console.log(k,await p.evaluate(()=>[location.pathname+location.hash,'wi svg='+!!document.querySelector('.isg-wi__svg'),'large='+!!document.querySelector('.is-fs,.cmf.is-on'),'frame='+!!document.querySelector('.isg-mg'),JSON.stringify(history.state),'len'+history.length,'y'+scrollY].join(' ')));
await(t?p.locator('.isg-hx__map').tap():p.locator('.isg-hx__map').click());const t0=Date.now();await p.waitForTimeout(250);await p.screenshot({path:'w0.png'});
for(let k=0;k<100;k++){await p.waitForTimeout(100);let q;try{q=await p.evaluate(()=>!!document.querySelector('.is-fs')&&!document.querySelector('.isg-mg'))}catch(e){}if(k===8)await p.screenshot({path:'w1.png'});if(q)break}console.log('took',Date.now()-t0);await p.waitForTimeout(900);await st('arrived');await p.screenshot({path:'w2.png'});
if(t){const x=p.locator('.isg-wi__bar .is-close,.isg-mbar .is-close').first();if(await x.count()){await x.tap();await p.waitForTimeout(1200);await st('X');await p.screenshot({path:'w3.png'})}
await p.goBack();await p.waitForTimeout(2500);await st('back');await p.goForward();await p.waitForTimeout(5000);await st('forward')}
await p.goto('https://northernwi.realestate/wi/');await p.waitForTimeout(5000);await st('plain /wi/');
console.log('errs',JSON.stringify(p.errs),'miss',JSON.stringify([...p.miss].slice(0,6)));await p.b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)})

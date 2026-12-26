// Lake Superior and back: arrival by a link press from a full screen page, then Back, then X
const N=require('./nav.js');(async()=>{const from=process.argv[2]||'/wi/bayfield-county/';const p=await N.open({path:from,w:412,h:785,touch:true,net:600,wait:7000});
const L='.cmf.is-on,.isg-lbfs,.isg-wmap.is-big,.isg-wi.is-fs,.sfs';
const st=async t=>console.log(t,await p.evaluate(L=>[location.pathname,'large='+!!document.querySelector(L),'frame='+!!document.querySelector('.isg-mg'),JSON.stringify(history.state),'len'+history.length].join(' '),L));
await p.locator('.isg-cmap__svg,.isg-gmb__map').first().tap({position:{x:120,y:150},force:true});await p.waitForTimeout(2500);await st('open');await p.screenshot({path:'s0.png'});
const press=async h=>{const t0=Date.now();await p.evaluate(([L,h])=>{const a=document.createElement('a');a.href=h;a.textContent='go';a.id='zz';a.style.cssText='position:fixed;left:150px;top:300px;z-index:2147483000;background:red;padding:20px';document.querySelector(L).appendChild(a)},[L,h]);await p.locator('#zz').tap();for(let k=0;k<80;k++){await p.waitForTimeout(100);let q;try{q=await p.evaluate(([L,h])=>location.pathname===h&&!!document.querySelector(L)&&!document.querySelector('.isg-mg'),[L,h])}catch(e){}if(k===5||k===9)await p.screenshot({path:'m'+k+'.png'});if(q)break}console.log('took',Date.now()-t0)};
const go=from.includes('superior')?'/wi/ashland-county/':'/wi/lake-superior/';await press(go);await p.waitForTimeout(900);await st('there');await p.screenshot({path:'s1.png'});
await p.goBack();await p.waitForTimeout(6000);await st('back');await p.screenshot({path:'s2.png'});
await p.goForward();await p.waitForTimeout(6000);await st('fwd');
const x=p.locator('.is-close').first();if(await x.count()){await x.tap();await p.waitForTimeout(1500)}await st('X');await p.screenshot({path:'s3.png'});
console.log('errs',JSON.stringify(p.errs),'miss',JSON.stringify([...p.miss].slice(0,6)));await p.b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});

// edge cases: from a lake's large map (w h)
const N=require('./nav.js');(async()=>{const w=+process.argv[2],h=+process.argv[3],t=w<992,p=await N.open({path:'/wi/lake-owen-2900200/',w,h,touch:t,net:2500,wait:6000});
const L='.cmf.is-on,.isg-lbfs,.isg-wmap.is-big',st=()=>p.evaluate(L=>[location.pathname,'large='+!!document.querySelector(L),'frame='+!!document.querySelector('.isg-mg'),JSON.stringify(history.state)].join(' '),L);
const big=async()=>{t?await p.locator('.isg-lbgo').first().tap():await p.click('.isg-lbgo');await p.waitForSelector(L);await p.waitForTimeout(1500)};
const go=(to,o)=>p.evaluate(([L,to,o])=>{const b=document.querySelector(L),a=document.createElement('a');a.href=to;a.id='zz';a.textContent='x';b.appendChild(a);a.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));a.dispatchEvent(new MouseEvent('click',Object.assign({bubbles:true,cancelable:true},o)));a.remove()},[L,to,o||{}]);
await big();
await p.evaluate(()=>{setTimeout(()=>{window.__seen=!!document.querySelector('.isg-mg');document.querySelector('.isg-mg__x').click()},900)});await go('/wi/hayward/');await p.waitForTimeout(4200);console.log('X before the page came:',await st(),'frame was up',await p.evaluate(()=>window.__seen));
await go('/wi/hayward/');await p.waitForTimeout(2900);await p.evaluate(()=>{const x=document.querySelector('.isg-mg__x');console.log(!!x);x&&x.click()});await p.waitForTimeout(3000);console.log('X on arrival:',await st());
await p.reload();await p.waitForTimeout(2500);console.log('reload:',await st());
await p.goto('https://northernwi.realestate/wi/lake-owen-2900200/');await p.waitForTimeout(4000);console.log('plain visit:',await st());
await big();await go('/wi/nomap/');await p.waitForTimeout(6000);console.log('a /wi/ page with no map:',await st());console.log('errs',p.errs);await p.b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,300));process.exit(1)})

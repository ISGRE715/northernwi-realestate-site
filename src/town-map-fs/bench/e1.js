const B=require('./bench.js');(async()=>{const p=await B.open({county:'bayfield',wait:2500});const W=ms=>p.waitForTimeout(ms),S=n=>p.screenshot({path:'f'+n+'.png'});
const st=()=>p.evaluate(()=>({ov:document.querySelectorAll('.cmf.is-on').length,on:[...document.querySelectorAll('.cmf__swb.is-on')].map(e=>e.textContent).join(),page:document.querySelector('.isg-cmap__mode .is-on').textContent,par:document.querySelector('.isg-maplist-map').parentElement.className,hist:history.length,y:scrollY,tabs:[...document.querySelectorAll('.cmf__tab')].map(e=>e.textContent).join()}));
const sw=t=>p.locator('.cmf__swb',{hasText:t}).tap();
await S(0);const r=await p.evaluate(()=>{const q=document.querySelector('.isg-cmap__svg').getBoundingClientRect();return [q.x+q.width*.5,q.y+q.height*.55]});
await p.evaluate(()=>{window.__mut=[];new MutationObserver(l=>l.forEach(m=>{if(/is-on/.test(m.target.getAttribute('class')||''))__mut.push(m.target.tagName+'.'+m.target.getAttribute('class'))})).observe(document.querySelector('.isg-cmap__svg'),{attributes:true,subtree:true,attributeFilter:['class']})});
console.log('under finger',await p.evaluate(r=>document.elementFromPoint(...r).tagName,r));
await p.touchscreen.tap(...r);await W(150);console.log('lit on page',await p.evaluate(()=>[__mut,document.querySelectorAll('.isg-cmap__svg a:hover').length]));await W(1000);await S(1);console.log(await st());
const t0=Date.now();await sw('Listings');await W(400);await S(2);for(let i=0;i<60;i++){if((await st()).par.includes('cmf'))break;await W(100)}console.log('switch ms',Date.now()-t0);await W(900);await S(3);console.log(await st());
await p.locator('.cmf__tab',{hasText:'For Sale'}).tap();await W(400);await S(4);await p.locator('.cmf__pn.is-on .cmf__r').nth(3).tap();await W(1900);await S(5);
const t1=Date.now();await sw('Area');for(let i=0;i<60;i++){if(!(await st()).par.includes('cmf'))break;await W(50)}console.log('back ms',Date.now()-t1);await W(500);await S(6);console.log(await st());
await sw('Listings');await W(700);console.log(await st());await S(7);await p.goBack();await W(500);await S(8);console.log('after back',await st());
const q=await p.evaluate(()=>{const q=document.querySelector('.isg-maplist-map').getBoundingClientRect();return [q.x+q.width*.5,q.y+q.height*.5]});console.log('under finger',await p.evaluate(r=>document.elementFromPoint(...r).className,q));
await p.touchscreen.tap(...q);await W(1200);await S(9);console.log('tap listings',await st());await p.locator('.cmf__b',{hasText:'Close'}).tap();await W(600);console.log('closed',await st(),p.errs);await p.b.close()})()

const B=require('./bench.js');(async()=>{const b=await B.launch();for(const c of ['bayfield','ashland','sawyer','douglas']){const p=await B.open({browser:b,county:c,w:412,h:860,wait:2800});const W=ms=>p.waitForTimeout(ms),S=n=>p.screenshot({path:'c_'+c+n+'.png'});
await p.evaluate(()=>document.querySelector('.isg-cmap__svg').scrollIntoView({block:'center',behavior:'instant'}));await W(300);
const r=await p.evaluate(()=>{const q=document.querySelector('.isg-cmap__svg').getBoundingClientRect();return [q.x+q.width*.5,q.y+q.height*.55]});await p.touchscreen.tap(...r);await W(600);
const go=async k=>{await p.locator('.cmf.is-on .isg-mbar__m',{hasText:k}).last().tap();await W(1300)};
await S(0);await go('Listings');await S(1);await go('Area');
await p.locator('.cmf__tab',{hasText:'Zip'}).tap();await W(400);await p.locator('.cmf__pn.is-on .cmf__r').nth(2).tap();await W(900);await S(2);await go('Listings');await S(3);
await p.evaluate(()=>0);await go('Area');await S(4);await p.locator('.cmf.is-on .is-reset').tap();await W(800);await S(5);
// rapid taps
for(const k of ['Listings','Area','Listings','Area']){await p.locator('.cmf.is-on .isg-mbar__m',{hasText:k}).last().tap();await W(110)}await W(1200);
console.log(c,await p.evaluate(()=>[document.querySelectorAll('.cmf').length,document.querySelector('.cmf .isg-mbar__m.is-on').textContent,document.querySelector('.isg-cmap__mode .is-on').textContent,document.querySelector('.isg-maplist-map').parentElement.className].join()),p.errs);
await p.locator('.cmf .is-close').tap();await W(500);console.log(await p.evaluate(()=>[document.querySelectorAll('.cmf').length,document.documentElement.className].join()));await p.context().close()}await b.close()})()

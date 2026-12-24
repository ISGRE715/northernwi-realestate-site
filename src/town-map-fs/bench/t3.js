// a phone that says it can hover: a pick from the list still opens the card and never leaves the page
const B=require('./bench.js');(async()=>{const p=await B.open({wait:2500});
await p.evaluate(()=>{const o=window.matchMedia.bind(window);window.matchMedia=q=>q==='(hover: hover)'?{matches:true,addEventListener(){},addListener(){}}:o(q)});
const h=await p.locator('.isg-heromap').boundingBox();await p.evaluate(()=>document.querySelector('.isg-heromap').scrollIntoView({block:'center',behavior:'instant'}));await p.waitForTimeout(800);
const r=await p.evaluate(()=>{const q=document.querySelector('.isg-heromap').getBoundingClientRect();return [q.x+q.width*.6,q.y+q.height*.8]});await p.touchscreen.tap(...r);await p.waitForTimeout(900);
for(const i of [0,4,9]){await p.locator('.cmf__tab',{hasText:'For Sale'}).tap();await p.waitForTimeout(400);await p.locator('.cmf__pn.is-on .cmf__r').nth(i).tap();await p.waitForTimeout(2000);
console.log(i,await p.evaluate(()=>[location.pathname,[...document.querySelectorAll('.isg-mappop-wrap:not(.isg-fading)')].map(e=>e.innerText.replace(/\n/g,' ').slice(0,50)).join('|')]))}
const q=await p.evaluate(()=>{const e=[...document.querySelectorAll('.isg-maplist-pin')].find(e=>{const r=e.getBoundingClientRect();return e.style.display!=='none'&&!e.classList.contains('is-under')&&!e.classList.contains('is-many')&&r.left>20&&r.right<390&&r.top>80&&r.bottom<700});if(!e)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
if(q){await p.touchscreen.tap(...q);await p.waitForTimeout(900);console.log('direct tap',await p.evaluate(()=>[location.pathname,!!document.querySelector('.isg-mappop-wrap')]))}
console.log(p.errs);await p.b.close()})()

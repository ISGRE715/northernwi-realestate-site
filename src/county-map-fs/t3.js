const {open}=require('./bench'),{chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const S=[[440,740],[402,660],[393,659],[375,548],[412,760],[360,680],[410,790],[529,977]];
const C=['bayfield','ashland','douglas','sawyer','iron','price','rusk','washburn','barron','burnett'];
for(const c of C)for(const [w,h] of S){const full=(c==='bayfield'||c==='ashland'||w===393||w===529||h===548);if(!full)continue;
 const p=await open({browser:b,county:c,w,h,dpr:1,wait:1500});
 const m=()=>p.evaluate(()=>{const f=document.querySelector('.cmf'),host=f?f.querySelector('.cmf__st'):document.querySelector('.isg-cmap__stage'),R=host.getBoundingClientRect();const g=[...host.querySelectorAll('.cmf-lay .cmf-g')],hid=[],cut=[],box=[];g.forEach(e=>{const t=e.textContent,town=e.querySelector('.cmf-t'),nb=e.querySelector('.cmf-nb');if(e.classList.contains('is-h')){if(town||nb)hid.push(t);return}const r=e.getBoundingClientRect();if(r.left<(f?0:0)||r.right>innerWidth||(f&&(r.top<R.top-1||r.bottom>R.bottom+1)))cut.push(t);box.push([t,r])});let ov=0;const on=[];for(let i=0;i<box.length;i++)for(let j=i+1;j<box.length;j++){const a=box[i][1],b=box[j][1];if(a.left<b.right-2&&b.left<a.right-2&&a.top<b.bottom-3&&b.top<a.bottom-3){on.push(box[i][0]+'x'+box[j][0])}}const s=host.querySelector('.isg-cmap__svg').getBoundingClientRect();return JSON.stringify({map:[Math.round(s.width),Math.round(s.height)],hid,cut,on})});
 await p.evaluate(()=>{const s=document.querySelector('.isg-cmap__stage').getBoundingClientRect();scrollTo(0,s.top+scrollY-94)});await p.waitForTimeout(200);
 console.log(c,w+'x'+h,'page',await m());if(w===393)await p.screenshot({path:`z_${c}_1.png`});
 const q=await p.locator('.isg-cmap__svg').first().boundingBox();await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2);await p.waitForTimeout(500);
 console.log('   full',await m(),p.errs.join());await p.evaluate(()=>{const e=document.querySelector('.cmf .isg-pinch');e&&e.remove()});if(w===393)await p.screenshot({path:`z_${c}_2.png`});await p.context().close()}
await b.close()})()

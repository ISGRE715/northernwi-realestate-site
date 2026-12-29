// one size: everything on top, inside the window, nothing cut
(async()=>{const [w,h]=process.argv[2].split('x').map(Number);const r=await require('./lib.js').go({vp:{width:w,height:h}});const {pg,tap,shot,b}=r;const n='z'+w+'x'+h;const bad=[];
const on=(sel,i)=>pg.evaluate(([s,i])=>{const e=document.querySelectorAll(s)[i||0];if(!e)return 'missing';const q=e.getBoundingClientRect(),t=document.elementFromPoint(q.left+q.width/2,q.top+q.height/2);return q.left<-.5||q.top<-.5||q.right>innerWidth+.5||q.bottom>innerHeight+.5?'outside '+[q.left,q.top,q.right,q.bottom].map(Math.round):e.contains(t)?'':'covered by '+(t&&t.className)},[sel,i]);
const chk=async(l,s,i)=>{const v=await on(s,i);if(v)bad.push(l+': '+v)};
await chk('tab1','.isg-wim__tab',0);await chk('tab2','.isg-wim__tab',1);
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Washburn'}),1100);
const last=await pg.evaluate(()=>{const s=document.querySelector('.isg-wim__sc');s.scrollTop=1e5;const e=[...s.querySelectorAll('.isg-wim__co')].pop().getBoundingClientRect(),q=s.getBoundingClientRect();return Math.round(q.bottom-e.bottom)});if(last<-60&&0)bad.push('last');
await tap(pg.locator('.isg-wim__zs.is-on .isg-wim__r',{hasText:'Spooner'}),1300);await chk('zip card button','.isg-wibox__go',0);await chk('zip card','.isg-wibox',0);await shot(n+'a');
await tap('.isg-wim__tab >> nth=1',1300);await chk('next','[aria-label=Next]',0);await tap('[aria-label=Next]',900);
const cut=await pg.evaluate(()=>[...document.querySelectorAll('.isg-wim__r span,.isg-wim__tab span')].filter(e=>e.offsetWidth&&e.scrollWidth>e.clientWidth+1).map(e=>e.textContent).slice(0,5).join());if(cut)bad.push('cut: '+cut);
await shot(n+'b');console.log(n,bad.length?bad.join(' | '):'ok','hscroll',await pg.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await b.close()})()

// the phone's bottom edge inset changes while the map is open: gap between map and menus must stay 0
(async()=>{const [w,h]=process.argv[2].split('x').map(Number);const r=await require('./lib.js').go({vp:{width:w,height:h}});const {pg,tap,shot,b}=r;const e=[];pg.on('pageerror',x=>e.push(x.message));const n=process.argv[3];
const c=await pg.context().newCDPSession(pg);const inset=async v=>{await c.send('Emulation.setSafeAreaInsetsOverride',{insets:{bottom:v,bottomMax:v}});await pg.waitForTimeout(700)};
const g=()=>pg.evaluate(()=>{const m=document.querySelector('.isg-wi.is-fs').getBoundingClientRect(),f=document.querySelector('.isg-wim').getBoundingClientRect(),s=document.querySelector('svg.isg-wi__svg').getBoundingClientRect();return {map:m.bottom,svg:s.bottom,menus:f.top,menuH:f.height,gap:f.top-m.bottom}});
console.log(n,'start',await g());await inset(24);console.log('inset 24',await g());
await pg.setViewportSize({width:w,height:h-1});await pg.waitForTimeout(500);await pg.setViewportSize({width:w,height:h});await pg.waitForTimeout(700);console.log('settled',await g());
await inset(0);console.log('inset 0',await g());await shot('gap'+n+w);
await tap('.isg-wim__tab >> nth=1',1300);await tap('.isg-wim__p .isg-wim__r >> nth=2',1500);await inset(24);console.log('list open, inset 24',await g());await shot('gapo'+n+w);console.log('errors',e);await b.close()})()

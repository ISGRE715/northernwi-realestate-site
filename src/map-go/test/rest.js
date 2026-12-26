// what a resting map does: every kind of touch, each on a fresh page. node rest.js /wi/x/ w h sel [area]
const N=require('./nav.js');const [,,path,w,h,sel,area]=process.argv;
(async()=>{const b=await N.launch();const G=['tap c','tap pin','tap tl','double','long','pinch out','pinch in','drag x','drag y','ctl'];
for(const g of G){const p=await N.open({browser:b,path,w:+w,h:+h,touch:true,net:0,wait:4500});try{
 if(area){const t=p.locator('.isg-around__tab,.isg-mapsw button,[role=tab],button,a').filter({hasText:/^Area Map$/i}).first();if(await t.count()){await t.scrollIntoViewIfNeeded();await t.tap();await p.waitForTimeout(3500)}else console.log('no area tab')}
 const el=p.locator(sel).first();await el.evaluate(e=>{const r=e.getBoundingClientRect();scrollTo(0,r.top+scrollY-90)});await p.waitForTimeout(500);
 const q=()=>p.evaluate(sel=>{const e=document.querySelector(sel),r=e.getBoundingClientRect(),sv=[...e.querySelectorAll('svg')].map(s=>s.getAttribute('viewBox')+s.style.transform).join('|')+(e.tagName==='svg'?e.getAttribute('viewBox'):'');let gl='';try{const c=e.querySelector('.mapboxgl-marker');gl=[...document.querySelectorAll(sel+' .mapboxgl-marker')].slice(0,3).map(m=>m.style.transform).join('')}catch(x){}
  return {r:[r.left,r.top,r.width,r.height].map(Math.round),big:!!document.querySelector('.cmf.is-on,.isg-lbfs,.isg-wmap.is-big,.sfs,.is-fs'),view:sv.length+':'+[...(sv+gl)].reduce((a,c)=>(a*31+c.charCodeAt(0))|0,7),pop:[...document.querySelectorAll('.mapboxgl-popup,.isg-wibox.is-on,.isg-pop,.isg-lkbox,[class*=card].is-on')].map(x=>x.className.slice(0,40)).join(),path:location.pathname,y:Math.round(scrollY)}},sel);
 const a=await q(),[x,y,W,H]=a.r;const vb=Math.min(y+H,+h);const cx=x+W/2,cy=(y+vb)/2;const c=await p.context().newCDPSession(p);
 const T=(type,pts)=>c.send('Input.dispatchTouchEvent',{type,touchPoints:pts.map((q,i)=>({x:q[0],y:q[1],id:i}))});const sl=ms=>p.waitForTimeout(ms);
 const tap=async(X,Y,ms=40)=>{await T('touchStart',[[X,Y]]);await sl(ms);await T('touchEnd',[])};
 const mv=async f=>{await T('touchStart',f(0));for(let i=1;i<=8;i++){await sl(16);await T('touchMove',f(i/8))}await sl(20);await T('touchEnd',[])};
 let note='';
 if(g==='tap c')await tap(cx,cy);else if(g==='tap tl')await tap(x+14,y+14);else if(g==='long')await tap(cx,cy,900);
 else if(g==='double'){await tap(cx+30,cy+30);await sl(90);await tap(cx+30,cy+30)}
 else if(g==='pinch out')await mv(t=>[[cx-20-60*t,cy],[cx+20+60*t,cy]]);else if(g==='pinch in')await mv(t=>[[cx-90+60*t,cy],[cx+90-60*t,cy]]);
 else if(g==='drag x')await mv(t=>[[cx+60-120*t,cy]]);else if(g==='drag y')await mv(t=>[[cx,cy+60-120*t]]);
 else {const s=g==='ctl'?'button,a[href],[role=button]':'.mapboxgl-marker,.isg-maplist-pin,.isg-lkpin,a[data-cx],[class*=pin],[class*=price]';
  const P=await p.evaluate(([sel,s])=>{const e=document.querySelector(sel);for(const m of e.querySelectorAll(s)){const r=m.getBoundingClientRect();const X=r.left+r.width/2,Y=r.top+r.height/2;if(r.width&&Y>80&&Y<innerHeight-10&&X>5&&X<innerWidth-5){const at=document.elementFromPoint(X,Y);if(at&&(m.contains(at)||at.contains(m)))return [X,Y,m.tagName+'.'+(m.getAttribute('class')||'').slice(0,50)+' '+(m.textContent||'').trim().slice(0,16)]}}return null},[sel,s]);
  if(!P){console.log(g.padEnd(10),'none');continue}note=P[2];await tap(P[0],P[1])}
 await sl(1800);const z=await q();console.log(g.padEnd(10),'big='+z.big,'viewMoved='+(z.view!==a.view&&!z.big),'pop='+(z.pop||'-'),z.path!==a.path?'LEFT '+z.path:'','scroll='+(z.y-a.y),note,p.errs.length?'ERR '+p.errs[0]:'');
 if(g==='tap c'||g==='pinch out')await p.screenshot({path:'/tmp/rest-'+(path.split('/').filter(Boolean).pop())+(area?'-area':'')+'-'+g.replace(' ','')+'.png'});
 }catch(e){console.log(g,'FAIL',e.message.slice(0,160).replace(/\n/g,' '))}await p.context().close()}
await b.close()})()

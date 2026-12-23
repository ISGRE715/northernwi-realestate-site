const {open}=require('./bench'),fs=require('fs');(async()=>{
const dot=`<script>addEventListener('touchstart',m,true);addEventListener('touchmove',m,true);addEventListener('touchend',m,true);var ds=[];function m(e){while(ds.length<e.touches.length){var d=document.createElement('div');d.style.cssText='position:fixed;z-index:2147483647;width:44px;height:44px;margin:-22px;border-radius:50%;background:rgba(120,120,130,.55);border:2px solid #fff;pointer-events:none;transition:opacity .25s';document.documentElement.appendChild(d);ds.push(d)}ds.forEach(function(d,i){var t=e.touches[i];if(t){d.style.left=t.clientX+'px';d.style.top=t.clientY+'px';d.style.opacity=1}else d.style.opacity=0})}</script>`;
const p=await open({county:'bayfield',w:529,h:977,dpr:1.5,wait:1500,extra:dot});
const c=await p.context().newCDPSession(p);const T=(t,q)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:q.map((a,i)=>({x:a[0],y:a[1],id:i}))});
const tap=async(x,y)=>{await T('touchStart',[[x,y]]);await p.waitForTimeout(130);await T('touchEnd',[])};
const at=async(sel,n=0)=>{const b=await p.locator(sel).nth(n).boundingBox();await tap(b.x+b.width/2,b.y+b.height/2)};
await p.evaluate(()=>{const s=document.querySelector('.isg-cmap__stage').getBoundingClientRect();scrollTo(0,s.top+scrollY-110)});await p.waitForTimeout(300);
fs.rmSync('fr',{recursive:true,force:true});fs.mkdirSync('fr');let n=0,list=[];
c.on('Page.screencastFrame',e=>{const f='fr/'+String(n++).padStart(5,'0')+'.jpg';fs.writeFileSync(f,Buffer.from(e.data,'base64'));list.push([f,e.metadata.timestamp]);c.send('Page.screencastFrameAck',{sessionId:e.sessionId}).catch(()=>{})});
await c.send('Page.startScreencast',{format:'jpeg',quality:88,everyNthFrame:1});
await p.waitForTimeout(1500);await tap(230,480);await p.waitForTimeout(2300);
await at('.cmf__tab',1);await p.waitForTimeout(1100);
await T('touchStart',[[260,840]]);for(let i=1;i<=14;i++){await T('touchMove',[[260,840-i*7]]);await p.waitForTimeout(16)}await T('touchEnd',[]);await p.waitForTimeout(700);
await at('.cmf__pn.is-on .cmf__r',3);await p.waitForTimeout(2400);await p.screenshot({path:'s3.png'});
await at('.cmf__tab',0);await p.waitForTimeout(1000);await p.screenshot({path:'s2.png'});await at('.cmf__pn.is-on .cmf__r',4);await p.waitForTimeout(2300);
await at('.cmf__b',0);await p.waitForTimeout(1000);
await T('touchStart',[[200,480],[300,480]]);for(let i=1;i<=24;i++){await T('touchMove',[[200-i*4,480+i*2],[300+i*4,480-i*2]]);await p.waitForTimeout(16)}await T('touchEnd',[]);await p.waitForTimeout(500);
await T('touchStart',[[380,480]]);for(let i=1;i<=22;i++){await T('touchMove',[[380-i*6,480-i*5]]);await p.waitForTimeout(16)}await T('touchEnd',[]);await p.waitForTimeout(1300);
await at('.cmf__b',1);await p.waitForTimeout(1500);
await c.send('Page.stopScreencast');let o='';list.forEach((q,i)=>{const d=i+1<list.length?list[i+1][1]-q[1]:.8;o+=`file '${q[0]}'\nduration ${d.toFixed(4)}\n`});fs.writeFileSync('fr.txt',o);console.log(n,p.errs);
await p.screenshot({path:'s1.png'});await p.b.close()})()

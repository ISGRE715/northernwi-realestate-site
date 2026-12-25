/* The large map keeps its place when the page sends resize events. node test-resize.js <mapbar file>; needs playwright. */
const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch(),code=fs.readFileSync(process.argv[2],'utf8');
for(const [kind,top] of [['moves',40],['stays',40],['moves',900],['stays',900]]){
  const p=await b.newPage({viewport:{width:1707,height:900}});p.on('pageerror',e=>console.log('ERR',e.message));
  await p.setContent(`<body style="margin:0"><div class="sp-header" style="position:fixed;top:0;height:159px"><img style="display:block;width:400px;height:149px"></div><div style="height:${180+top}px"></div><div id="row" style="width:1410px;margin:auto"><div id="spot" style="height:600px;padding-top:12px"><div id="m" style="height:560px;background:#cde"></div></div></div><div style="height:1500px"></div>`);
  await p.addScriptTag({content:code});
  const r=await p.evaluate(async kind=>{const K=isgMapDesk,m=document.getElementById('m'),spot=m.parentNode,w=n=>new Promise(r=>setTimeout(r,n)),at=()=>{const q=document.querySelector('.cmf').getBoundingClientRect();return [q.top,q.left,q.width,q.height].map(Math.round).join(',')};let box;
    const was=m.getBoundingClientRect().top;K.open({host:m,row:document.getElementById('row'),start(){box=document.createElement('div');box.className='cmf is-on';document.body.appendChild(box);K.seat(box,()=>{});if(kind==='moves')box.appendChild(m)}});
    await w(1200);const o=[at()];for(let i=0;i<3;i++){K.fit(box);o.push(at())}window.__K=[K,box,m,spot,was];return o},kind);
  await p.setViewportSize({width:1500,height:800});r.push('smaller '+await p.evaluate(()=>{__K[0].fit(__K[1]);const q=__K[1].getBoundingClientRect();return [q.top,q.left,q.width,q.height].map(Math.round).join(',')}));
  await p.setViewportSize({width:1707,height:900});r.push('back '+await p.evaluate(()=>{__K[0].fit(__K[1]);const q=__K[1].getBoundingClientRect();return [q.top,q.left,q.width,q.height].map(Math.round).join(',')}));
  r.push('closed '+await p.evaluate(async()=>{const [K,box,m,spot,was]=__K;K.leave(box,()=>{spot.appendChild(m);box.remove()});await new Promise(r=>setTimeout(r,1500));return !document.querySelector('.isg-msheet,.isg-mdim')&&!K.on&&m.getBoundingClientRect().top===was}));
  console.log(kind,top,r.join(' | '));await p.close()}
await b.close()})();

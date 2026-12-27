// node fs.js fold.html out.png [w h]
(async()=>{const [f,o,w,h]=process.argv.slice(2);const {b,pg}=await require('./srv').open({fold:f,bundle:'/tmp/w/site.js',data:'/tmp/w/isg-mapdata-1ae379bb.json',wait:9500,vp:{width:+w||524,height:+h||785},dsf:2.06});
await pg.evaluate(()=>{const e=document.querySelector('.isg-wi__svg');document.body.style.paddingBottom='900px';scrollTo(0,e.getBoundingClientRect().top+scrollY-60)});await pg.waitForTimeout(500);
await pg.screenshot({path:o+'-rest.png'});
await pg.touchscreen.tap(Math.round((+w||524)*.6),500);await pg.waitForTimeout(6000);await pg.screenshot({path:o+'-open.png'});
if(process.env.X){return b.close()}console.log(await pg.evaluate(()=>{const s=document.querySelector('.isg-wi__svg');return JSON.stringify({v:s.getAttribute('viewBox'),c:[ISG.wiCrop.VX,ISG.wiCrop.VW,ISG.wiCrop.H],L:s.__isgzt.list().filter(e=>/Bruce|Ladysmith|Turtle-F/.test(e.n+(e.lk||'')[1])).map(e=>[e.n,e.b,e.o,!!e.r,e.r&&e.r.getAttribute('class')])})}));
await b.close()})()

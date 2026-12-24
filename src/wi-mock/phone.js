const {open}=require('./srv.js'),fs=require('fs');(async()=>{process.env.LK='lakes2.json';
const {b,pg}=await open({fold:null,vp:{width:524,height:1400},wait:4000});
await pg.addScriptTag({url:'https://northernwi.realestate/water.js'}).catch(()=>{});
await pg.evaluate(()=>{if(!ISG.wiLakes)ISG.wiLakes=()=>fetch('/isg-wi-lakes.json').then(r=>r.json())});
await pg.evaluate(()=>{const r=document.querySelector('svg.isg-wi__svg').getBoundingClientRect();window.scrollTo(0,r.top+scrollY)});await pg.waitForTimeout(500);
await pg.addScriptTag({content:fs.readFileSync('restyle.js','utf8')});await pg.waitForFunction(()=>window.__mk,null,{timeout:40000});console.log(await pg.evaluate(()=>window.__mk));await pg.waitForTimeout(6000);
await pg.screenshot({path:'ph2.png'});await b.close()})()

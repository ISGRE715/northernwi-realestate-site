// the shared style's own grouping code, fed made-up homes in mixed states
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:700}});p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));
await p.route('**/*',r=>r.request().url()==='http://x/wi/hayward/'?r.fulfill({contentType:'text/html',body:'<html><head></head><body><div id=m style="position:relative;width:800px;height:600px"></div></body></html>'}):r.abort());
await p.goto('http://x/wi/hayward/');
await p.evaluate(()=>{class M{constructor(e){this.e=e}setLngLat(l){this.l=l;return this}getElement(){return this.e}getLngLat(){return{lng:this.l[0],lat:this.l[1]}}addTo(m){m.getContainer().append(this.e);return this}}
class Map2{constructor(){this.h={}}addLayer(){}addSource(){}on(){return this}off(){return this}getContainer(){return document.getElementById('m')}project(l){const a=Array.isArray(l)?l:[l.lng,l.lat];return{x:a[0],y:a[1]}}dragRotate={disable(){}};touchZoomRotate={disableRotation(){}};keyboard={disableRotation(){}};touchPitch={disable(){}};getPitch(){return 0}getBearing(){return 0}}
class P{addTo(){return this}getElement(){return document.createElement('i')}}window.mapboxgl={Marker:M,Map:Map2,Popup:P}});
await p.addScriptTag({path:process.argv[2]});await p.waitForTimeout(1200);
console.log(await p.evaluate(async()=>{const L=window.mapboxgl,m=new L.Map();const G={0:'Active',1:'Contingent',2:'Sold'};const sets=['20','120','210','12','21','22','221','11','00','2220'];const o=[];
for(let i=0;i<sets.length;i++)[...sets[i]].forEach((s,k)=>{const e=document.createElement('a');e.className='isg-maplist-pin';e.textContent='$1M';e.__g=G[s];const at=[60+(i%4)*180+k*3,80+Math.floor(i/4)*180+k*2];e.__ll=at;e.dataset.s=i;new L.Marker(e).setLngLat(at).addTo(m)});
await new Promise(r=>setTimeout(r,900));for(let i=0;i<sets.length;i++){const e=document.querySelector('[data-s="'+i+'"].is-many');o.push(sets[i]+' > '+(e?e.textContent+' '+getComputedStyle(e).backgroundColor:'no group'))}return o.join('\n')}));await b.close()})()

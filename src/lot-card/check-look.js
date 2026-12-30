// Pictures of the lot card for chosen lots: node check-look.js OUTDIR [chromium|webkit] then lines "file lot road width" on stdin
const pw=require('playwright'),fs=require('fs');const [,,OUT,ENG='chromium']=process.argv,R=__dirname;
const js=fs.readFileSync(R+'/lot-card.js','utf8'),css=fs.readFileSync(R+'/lot-card.css','utf8');
(async()=>{const br=await pw[ENG].launch();const jobs=fs.readFileSync(0,'utf8').trim().split('\n').map(l=>l.split('|'));
await Promise.all(jobs.map(async([f,lot,road,w])=>{const p=await br.newPage({deviceScaleFactor:2,viewport:{width:+w+40,height:900}});
await p.setContent(`<style>body{margin:20px;background:#fff;font-family:Roboto,Arial}${css}</style><section id=r style="width:${w}px"></section>`);
await p.evaluate(([s,d,l,road])=>{(0,eval)(s+';window.isgLotCard=isgLotCard');const i=d.lots.findIndex(x=>(x.addr||'').startsWith(l));isgLotCard(document.getElementById('r'),d,{lots:[i<0?+l:i],road,page:'#',sales:{},room:()=>760})},[js,JSON.parse(fs.readFileSync(R+'/../../community/'+f+'.json')),lot,road]);
await p.locator('.isg-lt__map').screenshot({path:`${OUT}/${ENG}-${f}-${lot}-${w}.png`})}));await br.close()})()

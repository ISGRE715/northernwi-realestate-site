// Every road drawn on a listing map must join the road network or run off the map. Draws river and lake listing maps and lists the pieces that touch nothing.
// THE GATE: run with OK=1 from the repo root, after build.py and `git add depth js`: node src/depth/check/islands.js . src/depth/check/listings.json /tmp/islands.json 366,744,812,1020
// With no loose road, no error and nothing left out it writes src/depth/check/passed.txt; spots.json: places with no listing yet, along the rivers and on every lake, so tomorrow's listing is tested too (drawn at 366 and 812).
// small-package.sh makes no package without it.
// node islands.js REPO JOBS.json OUT.json WIDTHS [pngdir]   JOBS: [[id, address, town, x, y (EPSG:3071)]]
const {chromium}=require('playwright'),fs=require('fs'),os=require('os');const [,,R,JOBS,OUT,WS,PNG]=process.argv;
const rd=f=>fs.readFileSync(R+'/src/depth/'+f,'utf8'),css=rd('depth-map.css');
const src=rd('roads.js')+rd('depth-map.js');for(const k of ["pen: el('path', { d:","    setOff(W, L);\n    function path(r, cut)"])if(src.split(k).length!==2)throw 'islands.js no longer fits depth-map.js: '+k;
const js=src.replace("pen: el('path', { d:","pen: el('path', { 'data-n': r[0], d:").replace("    setOff(W, L);\n    function path(r, cut)","    setOff(W, L); window.__off = L.seen; window.__fit = [L.ox - x0 * s, L.oy - y0 * s, s];\n    function path(r, cut)");
const MEM={},get=u=>u in MEM&&!/rivers/.test(u)?Promise.resolve(MEM[u]):get0(u).then(d=>MEM[u]=d),get0=u=>{try{return Promise.resolve(JSON.parse(fs.readFileSync(R+'/depth/'+u)))}catch(e){return Promise.resolve(null)}};
const isgRiver=eval('('+rd('rivers.js').replace(/^\/\*[\s\S]*?\*\//,'')+')');
const ix=JSON.parse(fs.readFileSync(R+'/depth/index.json'));
function edge(p,r){let m=1e9;for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length],dx=b[0]-a[0],dy=b[1]-a[1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/q)):0;m=Math.min(m,Math.hypot(a[0]+dx*t-p[0],a[1]+dy*t-p[1]))}return m}
async function pick(x,y,town){let best=null;for(const k in ix){if(k.length!==7)continue;const b=ix[k];if(x>b[0]-90&&x<b[0]+b[2]+90&&y<b[1]+90&&y>b[1]-b[3]-90){const d=await get(k+'.json'),h=[x-d.at[0],d.at[1]-y],m=Math.min(...d.shore.map(r=>edge(h,r)));if(m<=80&&(!best||m<best.m))best={m,d,h}}}
if(best)return best;return await isgRiver(get,[x,y],80,town)}
function T([d,home,addr]){const q=document.getElementById('r');q.textContent='';const h=document.createElement('div');q.appendChild(h);const t0=performance.now();
isgDepthMap(h,d,home,addr,()=>innerWidth<992?760:800);const ms=performance.now()-t0,svg=h.querySelector('svg[role=img]'),W=+svg.getAttribute('width'),pens=[...svg.querySelectorAll('.isg-dm-roads path[data-n]')];
const f=h.querySelector('.isg-dm-frame').getBoundingClientRect(),B=[...h.querySelectorAll('.isg-dm-title,.isg-dm-key,.isg-dm-group,.isg-dm-more')].filter(e=>e.offsetHeight).map(e=>{const r=e.getBoundingClientRect();return[r.left-f.left-8,r.top-f.top-6,r.right-f.left+8,r.bottom-f.top+6]});
const M=h.querySelector('.isg-dm-info')&&h.querySelector('.isg-dm-foot')?h.querySelector('.isg-dm-info').getBoundingClientRect().top-f.top-22:+svg.getAttribute('height');
const G=[...h.querySelectorAll('.isg-dm-side .isg-dm-group,.isg-dm-split .isg-dm-group')].filter(e=>e.offsetHeight).map(e=>{const r=e.getBoundingClientRect();return[r.left-f.left-8,r.top-f.top-6,r.right-f.left+8,r.bottom-f.top+6]}).filter(b=>b[0]<W/2-9);const Q=pens.map(e=>{const n=e.getTotalLength(),o=[];for(let t=0;t<=n;t+=Math.max(1.5,n/3000)){const c=e.getPointAtLength(t);o.push([c.x,c.y])}const c=e.getPointAtLength(n);o.push([c.x,c.y]);return o});
// words on the map hide what is under them: a road that runs under them is two pieces to the eye, and a junction under them joins nothing
const O=window.__off,hid=p=>B.some(b=>p[0]>b[0]&&p[0]<b[2]&&p[1]>b[1]&&p[1]<b[3])||p[0]<O[0]||p[0]>O[2],P=[],of=[];Q.forEach((q,i)=>{let r=null;q.forEach(p=>{if(hid(p)){r=null;return}if(!r){P.push(r=[]);of.push(i)}r.push(p)})});
const out=p=>p[0]<16||p[1]<16||p[0]>W-16||p[1]>M-16||p[0]<O[0]+4||p[0]>O[2]-4||B.some(b=>p[0]>b[0]-4&&p[0]<b[2]+4&&p[1]>b[1]-4&&p[1]<b[3]+4);
const bb=P.map(p=>p.reduce((b,q)=>[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[0]),Math.max(b[3],q[1])],[1e9,1e9,-1e9,-1e9]));
const par=P.map((_,i)=>i),fnd=i=>par[i]===i?i:par[i]=fnd(par[i]);
const cell={},wd=of.map(i=>+pens[i].getAttribute('stroke-width'));P.forEach((p,i)=>p.forEach(q=>{if(O[0]>0&&q[0]<O[0]+4||O[2]<W&&q[0]>O[2]-4)return;const x=Math.floor(q[0]/5),y=Math.floor(q[1]/5);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const [j,z] of cell[(x+a)+'_'+(y+b)]||[])if(j!==i&&fnd(i)!==fnd(j)&&Math.hypot(z[0]-q[0],z[1]-q[1])<(wd[i]+wd[j])/2-.2)par[fnd(i)]=fnd(j);(cell[x+'_'+y]=cell[x+'_'+y]||[]).push([i,q])}));
const C={};P.forEach((p,i)=>{(C[fnd(i)]=C[fnd(i)]||[]).push(i)});let near=-1,nd=1e9;const pin=[...svg.querySelectorAll('.isg-dm-pin')][0];
const tot=c=>c.reduce((n,i)=>n+P[i].filter(p=>!out(p)).length*1.5,0);
// beside the facts of a river map a road stops in white: one side of them alone is no way off the map
const LF=!!d.span&&O[0]>0,RF=!!d.span&&O[2]<W,fr=p=>p[1]<16||p[1]>M-16||!LF&&p[0]<O[0]+16||!RF&&p[0]>O[2]-16;
// facts at the lower left end the map as those on the right do
const gl=p=>G.some(b=>p[0]>b[0]-4&&p[0]<b[2]+4&&p[1]>b[1]-22&&p[1]<b[3]+22);
const off=c=>{const a=f=>c.some(i=>P[i].some(f));return a(fr)||!d.span&&a(gl)||RF&&a(p=>LF&&p[0]<O[0]+4||gl(p))&&a(p=>p[0]>O[2]-4)};
let comps=Object.values(C).map(c=>({edge:c.some(i=>P[i].some(out)),off:off(c),side:(LF||RF)&&c.some(i=>P[i].some(p=>LF&&p[0]<O[0]+6||RF&&p[0]>O[2]-6)),len:Math.round(tot(c)),names:[...new Set(c.map(i=>pens[of[i]].dataset.n))].join(' + '),at:P[c[0]][P[c[0]].length>>1].map(Math.round)})).filter(c=>c.len>3).sort((a,b)=>b.off-a.off||b.len-a.len);
const OWN=isgOwnRoad(d.road.filter(r=>d.city||!r[4]),addr);
const mine=c=>OWN&&c.names.split(' + ').includes(OWN);const loose=comps.filter((c,i)=>i&&(c.len<45?!mine(c):!c.off&&!(mine(c)&&c.side)));
// the home's own road counts as missing only where the map shows the ground it runs on
const F=window.__fit,here=p=>p[0]>O[0]+20&&p[0]<O[2]-20&&p[1]>20&&p[1]<M-20&&!hid(p),runs=d.road.filter(r=>r[0]===OWN).some(r=>{for(let i=2;i<r[2].length;i+=2)for(let t=0;t<=1;t+=.05)if(here([F[0]+F[2]*(r[2][i-2]+(r[2][i]-r[2][i-2])*t),F[1]+F[2]*(r[2][i-1]+(r[2][i+1]-r[2][i-1])*t)]))return true;return false});
return {beside:comps.filter((c,i)=>i&&c.len>=45&&!c.off&&mine(c)&&c.side),signs:[...h.querySelectorAll('.isg-dm-sign')].map(e=>e.dataset.road).filter(n=>!pens.some(p=>p.dataset.n===n)),own:OWN,ownDrawn:OWN&&(!runs||pens.some(p=>p.dataset.n===OWN)),lay:h.getAttribute('data-arrange')||h.querySelector('[data-arrange]')?.getAttribute('data-arrange'),ownLoose:!!OWN&&loose.some(c=>c.names.split(' + ').includes(OWN)),loose,pens:pens.length,h:h.offsetHeight,ms:Math.round(ms),names:[...h.querySelectorAll('.isg-dm-road')].map(e=>e.textContent).join('|')}}
(async()=>{const t0=Date.now(),SH=(process.env.SHARD||'0/1').split('/'),J=JSON.parse(fs.readFileSync(JOBS)).concat(process.env.OK?JSON.parse(fs.readFileSync(R+'/src/depth/check/spots.json')):[]).filter((_,i)=>i%SH[1]==SH[0]),jobs=[],res=[];let none=0;for(const j of J){const z=await pick(j[3],j[4],j[2]);if(!z){none++;continue}if(process.env.KIND&&(z.d.river?'river':'lake')!==process.env.KIND)continue;for(const w of j[5]?[366,812]:WS.split(','))jobs.push([j,z,+w])}console.log('picked',Date.now()-t0);
const br=await chromium.launch();await Promise.all(Array.from({length:os.cpus().length},async()=>{let p=await br.newPage({deviceScaleFactor:PNG?2:1});let w0=0;while(jobs.length){const [j,z,w]=jobs.pop();
if(w!==w0||PNG){await p.setViewportSize({width:w+40,height:900});await p.setContent(`<style>body{margin:20px;background:#fff;font-family:Roboto,Arial,sans-serif}${css}</style><div id=r style="width:${w}px"></div>`);await p.evaluate(s=>{Date.now=()=>0;(0,eval)(s+';window.isgDepthMap=isgDepthMap;window.isgOwnRoad=isgOwnRoad')},js);w0=w}
let r;try{r=await p.evaluate(T,[z.d,z.h,j[1].replace(/ /g,'-')])}catch(e){r={err:e.message.slice(0,200)}}
if(res.length%20==0)console.log('done',res.length,'left',jobs.length,Math.round((Date.now()-t0)/1000));res.push(Object.assign({id:j[0],addr:j[1],town:j[2],w,kind:z.d.river?'river':'lake',water:z.d.name},r));if(PNG)await p.screenshot({path:`${PNG}/${j[0]}-${w}.png`,fullPage:true})}}));await br.close();
fs.writeFileSync(OUT,JSON.stringify(res));for(const w of WS.split(','))for(const k of ['river','lake']){const v=res.filter(r=>r.kind===k&&r.w==w);if(v.length)console.log(w,k,'maps',v.length,'| any loose road',v.filter(r=>r.loose&&r.loose.length).length,'| own road loose',v.filter(r=>r.ownLoose).length,'| own road known',v.filter(r=>r.own).length,'| errors',v.filter(r=>r.err).length,'| ms max',Math.max(...v.map(r=>r.ms||0)))}
// the home's own road stopping in white beside the facts, and a highway sign with no road under it, fail too
res.forEach(r=>{if(!r.err)r.loose=r.loose.concat(r.beside,r.signs.map(n=>({sign:n})))});
const bad=res.filter(r=>r.err||r.loose&&r.loose.length||r.own&&!r.ownDrawn);bad.forEach(r=>console.log('LOOSE',r.w,r.id,r.addr,r.water,r.err||(r.own&&!r.ownDrawn?'OWN ROAD NOT DRAWN '+r.own:'')+JSON.stringify(r.loose).slice(0,300)));
if(process.env.OK&&!process.env.KIND&&!process.env.SHARD&&J.length>1100&&WS==='366,744,812,1020'){const g=c=>require('child_process').execSync('git -C '+R+' '+c).toString().trim();if(bad.length)console.log('NOT PASSED');else{fs.writeFileSync(R+'/src/depth/check/passed.txt',g('write-tree --prefix=depth/')+' '+g('hash-object src/depth/roads.js')+' '+g('hash-object src/depth/depth-map.js')+' '+g('hash-object src/depth/rivers.js')+' '+res.length+' maps\n');console.log('PASSED')}}
console.log('no map',none,'s',(Date.now()-t0)/1000)})()

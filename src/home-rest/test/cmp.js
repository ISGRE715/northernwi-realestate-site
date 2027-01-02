/* settled layout old against new, and how many passes really ran */
const pw=require('playwright'),fs=require('fs'),serve=require('./serve.js');
const SEL=['.isg-wi.is-home','.isg-wi__svg','.isg-hp','#isg-hsb','.pv4tw','.pv4c','svg.isg-om','.isg-hsb__lm','.pvc__ad','.isg-hsb__tx','.isg-hx__row','.isg-hx__i','.pv4tg','#isgpv-svg','#isgpv-svg path','#isg-homesec-band','.pv4gw','.bigger-hero-text','.pv4lx','footer'];
(async()=>{const b=await pw.chromium.launch();let bad=0;
 const one=async(f,w,h)=>{const c=await b.newContext({viewport:{width:w,height:h},hasTouch:w<1100}),p=await c.newPage(),errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,120)));
  await p.addInitScript(()=>{let n=0;const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');window.__passes=[];Object.defineProperty(Element.prototype,'innerHTML',{...d,set(v){if(this.id==='isgpv-svg'||this.id==='isg-homesec-pin')window.__passes.push([this.id,Math.round(performance.now())]);return d.set.call(this,v);}});});
  await p.route('**/*',serve(fs.readFileSync(f,'utf8')));await p.goto('https://northernwi.realestate/',{waitUntil:'commit'});await p.waitForTimeout(14500);
  const r=await p.evaluate(S=>({box:S.map(s=>[s,...[...document.querySelectorAll(s)].map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [r.x,r.y,r.width,r.height].map(v=>v.toFixed(1)).join(' ')+' '+c.fontSize+' '+c.letterSpacing})].join(' ; ')),h:document.documentElement.scrollHeight,p:window.__passes}),SEL);r.errs=errs;
  await p.screenshot({path:`out-${f.split('.')[0]}-${w}.png`});await c.close();return r;};
 await Promise.all([[1697,1695],[1038,820],[820,1106],[412,800],[1280,720]].map(async([w,h])=>{const [o,n]=await Promise.all([one('old.html',w,h),one('new.html',w,h)]);const d=o.box.map((x,i)=>x===n.box[i]?0:['OLD '+x,'NEW '+n.box[i]]).filter(Boolean);
  if(d.length||o.h!==n.h)bad++;const k=(r,i)=>r.p.filter(x=>x[0]===i).length;console.log(w,'same layout:',!d.length&&o.h===n.h,'passes office',k(o,'isgpv-svg'),'->',k(n,'isgpv-svg'),'pin',k(o,'isg-homesec-pin'),'->',k(n,'isg-homesec-pin'),'last',(n.p.at(-1)||[])[1],[...new Set(n.errs)].filter(e=>!o.errs.includes(e)).join());d.slice(0,4).forEach(x=>console.log(x.join('\n')));}));
 await b.close();process.exit(bad?1:0);})();

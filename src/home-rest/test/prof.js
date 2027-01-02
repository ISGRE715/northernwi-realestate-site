const pw=require('playwright'),fs=require('fs'),serve=require('./serve.js');
const [,,file,w='1697',h='1695',thr='1',secs='30',out='']=process.argv;
(async()=>{const b=await pw.chromium.launch();const c=await b.newContext({viewport:{width:+w,height:+h},hasTouch:+w<768,userAgent:undefined});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e).slice(0,160)));
 await p.route('**/*',serve(fs.readFileSync(file,'utf8')));const s=await c.newCDPSession(p);await s.send('Emulation.setCPUThrottlingRate',{rate:+thr});
 await p.addInitScript(()=>{const S=window.setInterval;window.__iv={};window.setInterval=function(f,ms,...a){const k=ms+'|'+String(f).slice(0,90),o=window.__iv[k]=window.__iv[k]||{n:0,t:0};return S(function(){const t=performance.now();try{f.apply(this,arguments)}finally{o.n++;o.t+=performance.now()-t;}},ms,...a);};
  window.__lt=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>__lt.push([Math.round(e.startTime),Math.round(e.duration)]))).observe({type:'longtask',buffered:true});});
 await s.send('Profiler.enable');await s.send('Profiler.setSamplingInterval',{interval:1000});await s.send('Profiler.start');
 await p.goto('https://northernwi.realestate/',{waitUntil:'commit'});await p.waitForTimeout(+secs*1000);
 const pr=(await s.send('Profiler.stop')).profile,self={},by={};const dt=pr.timeDeltas;pr.samples.forEach((id,i)=>self[id]=(self[id]||0)+dt[i]/1000);
 const N={};pr.nodes.forEach(n=>N[n.id]=n);for(const id in self){const f=N[id].callFrame,k=f.functionName+' '+f.url.split('/').pop().slice(0,40)+':'+f.lineNumber+':'+f.columnNumber;by[k]=(by[k]||0)+self[id];}
 const par={};pr.nodes.forEach(n=>(n.children||[]).forEach(x=>par[x]=n.id));const tot={};for(const id in self){let seen=new Set(),q=+id;while(q){const f=N[q].callFrame,k=f.functionName+' '+f.url.split('/').pop().slice(0,40)+':'+f.lineNumber+':'+f.columnNumber;if(!seen.has(k)){seen.add(k);tot[k]=(tot[k]||0)+self[id];}q=par[q];}}
 const top=(o,n)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,n).map(([k,v])=>Math.round(v)+' '+k).join('\n');
 const r=await p.evaluate(()=>({iv:Object.entries(__iv).filter(x=>x[1].t>20).sort((a,b)=>b[1].t-a[1].t),lt:__lt,cls:document.body.className.slice(0,80)}));
 const bins={};r.lt.forEach(([t,d])=>{const k=Math.floor(t/5000)*5;bins[k]=(bins[k]||0)+d;});
 console.log('busy ms per 5 s',JSON.stringify(bins));console.log(r.iv.slice(0,12).map(x=>x[1].n+'x '+Math.round(x[1].t)+'ms '+x[0].replace(/\s+/g,' ')).join('\n'));console.log('--total\n'+top(tot,45));console.log('--self\n'+top(by,12));console.log('errs',[...new Set(errs)].slice(0,6));
 console.log('missing',[...serve.miss].slice(0,40).join(' | ').slice(0,1500));if(out)await p.screenshot({path:out});await b.close();})();

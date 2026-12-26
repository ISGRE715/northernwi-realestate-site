const D=require('./drive');const e=process.argv[2],q=process.argv[3]||'';(async()=>{const b=await D.open(e,412,760),R={};
const act=async(k,fn,ms)=>{R[k]=await b.js('async function(ms){var w=('+D.watch+')(ms);await new Promise(function(r){setTimeout(r,150)});('+fn+')();return await w}',ms)};
try{await b.go('http://127.0.0.1:'+(process.env.P||8080)+'/wi/'+q);await D.wait(8000);
R.gaps=await b.js(()=>window.__p.gaps.map(g=>g[1]));
await act('still, prompt gone','function(){}',1500);
await b.js('function(){var e=document.querySelector(".isg-wi__svg");scrollTo(0,e.getBoundingClientRect().top+scrollY-200)}');await D.wait(200);
await act('scroll past map','function(){var i=0,t=setInterval(function(){scrollBy(0,i<30?14:-14);if(++i>60)clearInterval(t)},16)}',1500);
await act('open full screen','function(){var s=document.querySelector("svg.isg-wi__svg"),r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,p=document.elementFromPoint(x,y);if(!s.contains(p))p=s;p.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,clientX:x,clientY:y}))}',2500);
R.fs=await b.js(()=>!!document.querySelector('svg.isg-wi__svg').__isgfs);await D.wait(1500);await b.shot('/tmp/wk/'+e+'-fs.png');
await act('still, full screen','function(){}',1500);
const mv=(body,ms)=>'function(){var F=document.querySelector("svg.isg-wi__svg").__isgfs,mx=innerWidth/2,my=innerHeight*.5,n=0,N=60;F.ev("touchstart",'+body.replace(/N0/g,'0')+');(function f(){n++;var k=n/N;F.ev("touchmove",'+body.replace(/N0/g,'k')+');if(n<N)window.__raf.call(window,f);else F.ev("touchend",[])})()}';
if(R.fs){await act('pinch in',mv('[[mx-40-90*N0,my],[mx+40+90*N0,my]]'),2500);await D.wait(1500);await act('drag',mv('[[mx-100*N0,my-120*N0]]'),2500);await D.wait(1500);await b.shot('/tmp/wk/'+e+'-zoom.png');await act('side menu style slide','function(){var d=document.createElement("div");d.style.cssText="position:fixed;z-index:99999;top:0;right:0;width:62%;height:100%;background:#fff;transform:translateX(100%);transition:transform .4s ease";document.body.appendChild(d);d.offsetWidth;d.style.transform="none"}',900)}
}catch(x){R.err=String(x).slice(0,300)}finally{await b.close()}
console.log('== '+e+q+' load gaps '+JSON.stringify(R.gaps)+' fs '+R.fs+(R.err||''));for(const k in R)if(R[k]&&R[k].fps!==undefined){const o=R[k];console.log(k.padEnd(24),'fps',o.fps,'worst',o.worst.join(' '),'late',o.late,'work',o.work);o.top.filter(t=>t[0]>15||t[1]>40).slice(0,5).forEach(t=>console.log('     ',t[0]+'ms',t[1]+'x',t[2].slice(0,150)));if(o.running.length)console.log('      running',o.running.slice(0,4).join('; '))}
})()

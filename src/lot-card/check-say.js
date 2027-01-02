// "Tap for full screen" on a Land id map comes and goes, and the map still opens after: node check-say.js js/isg-lot-card-HASH.js OUTDIR [chromium|webkit]. Nothing live is asked
// Safari's engine on Linux has no touch, so there the file's phone test (hover:none) is opened to every window before it is run
const pw=require('playwright'),fs=require('fs'),path=require('path');const [,,FILE,OUT,ENG='chromium']=process.argv,ROOT=path.resolve(__dirname,'../..');fs.mkdirSync(OUT,{recursive:true});
const CODE='a'.repeat(32),ID='2000000001',H={'access-control-allow-origin':'*'};
const html=`<!doctype html><html><head><title>Listing</title><meta name=viewport content="width=device-width"></head><body style="margin:0;font-family:Arial"><div class="sp-header" style="position:fixed;top:0;left:0;right:0;height:90px;background:#eee;z-index:99"></div><input type=hidden value='{"mapCenter":{"lat":46.679,"lng":-91.577}}'><div style="height:1100px;background:#ccc">photo</div><div class="isg-ld-head" style="max-width:960px;margin:20px auto;padding:0 16px"><div class="lofty-address-text">100 Sample Rd</div><script>document.documentElement.setAttribute("data-isg-dm","0")</script><div class="lofty-info-title">Key Details</div><div><span class="lofty-key">Property Type</span><span>residential</span></div><div><span class="lofty-key">Lot Size</span><span>5 acres</span></div><div><span class="lofty-key">State</span><span>WI</span></div></div><div style="height:1600px"></div><script src="/pkg/${FILE}"></script></body></html>`;
(async()=>{const br=await pw[ENG].launch();let bad=0;
await Promise.all((ENG==='webkit'?[[390,760]]:[[390,760],[412,720],[820,1100],[740,360],[1280,800]]).map(async([w,h])=>{
 const mouse=w===1280,cx=await br.newContext({viewport:{width:w,height:h},hasTouch:!mouse,isMobile:ENG==='chromium'&&!mouse}),p=await cx.newPage(),err=[],log=[];p.on('pageerror',e=>err.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url());
  if(u.hostname==='northernwi.realestate'){if(!u.pathname.startsWith('/pkg/'))return r.fulfill({contentType:'text/html',body:html});let s=fs.readFileSync(ROOT+u.pathname.slice(4),'utf8');if(ENG==='webkit')s=s.replace('(hover:none) and (max-width:1099px)','(max-width:1099px)');return r.fulfill({contentType:'text/javascript',body:s,headers:H})}
  if(u.pathname.endsWith('landid-maps.json'))return r.fulfill({json:{maps:{[ID]:[CODE,'7000001','sample']}},headers:H});
  if(u.hostname==='gateway.id.land')return r.fulfill({json:{deleted_at:null},headers:H});
  if(u.hostname==='id.land')return r.fulfill({contentType:'text/html',body:'<body style="margin:0;background:#575;color:#fff">LAND ID MAP'});return r.abort()});
 if(ENG==='webkit'){const e=p.evaluate;p.evaluate=(f,a)=>e(a===undefined?f:`()=>(${f})(${JSON.stringify(a)})`)}
 const say=()=>p.evaluate(()=>{const s=document.querySelector('.isg-lt__tap>span');if(!s)return null;const b=s.getBoundingClientRect(),m=s.parentNode.getBoundingClientRect();return{o:+getComputedStyle(s).opacity,in:b.top>=90&&b.bottom<=innerHeight&&b.left>=0&&b.right<=innerWidth,mid:Math.round((b.left+b.right-m.left-m.right)/2)}});
 const fail=t=>{bad++;log.push(t)};
 await p.goto(`https://northernwi.realestate/listing-detail/${ID}/100-sample-rd`);await p.waitForTimeout(1500);
 if(await say())fail('shown before the map is on screen');
 const top=await p.evaluate(()=>{const m=document.querySelector('.isg-lt__live').getBoundingClientRect(),y=m.top+scrollY,room=innerHeight-90;return y-90-Math.max(0,(room-m.height)/2)});
 await p.evaluate(y=>scrollTo(0,y-400),top);await p.waitForTimeout(300);if(h>600&&await say())fail('shown with the map half on screen');
 await p.evaluate(y=>scrollTo(0,y),top);await p.waitForTimeout(700);let s=await say();
 if(mouse){if(s)fail('shown on a computer')}else{
  if(!s||s.o<.99||!s.in||Math.abs(s.mid)>1)fail('not whole at its place '+JSON.stringify(s));await p.screenshot({path:`${OUT}/say-${ENG}-${w}-on.png`});
  await p.waitForTimeout(900);if(!await say())fail('gone too soon');await p.waitForTimeout(1700);if(await say())fail('still there after 3.3 seconds');await p.screenshot({path:`${OUT}/say-${ENG}-${w}-off.png`});
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(200);await p.evaluate(y=>scrollTo(0,y),top);await p.waitForTimeout(500);if(await say())fail('came a second time');
  await p.evaluate(()=>{window.isgMapBar=function(l,o){const b=document.createElement('button');b.className='is-close';b.onclick=o.close;l.appendChild(b)}});
  const at=await p.evaluate(()=>{const b=document.querySelector('.isg-lt__tap').getBoundingClientRect();return[b.left+b.width/2,Math.max(b.top,90)+40]});
  if(ENG==='webkit')await p.evaluate(a=>document.elementFromPoint(a.x,a.y).click(),{x:at[0],y:at[1]});else await p.touchscreen.tap(at[0],at[1]);
  await p.waitForTimeout(500);if(!await p.evaluate(()=>!!document.querySelector('.isg-lt-fs')))fail('a tap no longer opens it');
  await p.evaluate(()=>document.querySelector('.isg-lt-fs .is-close').click());await p.waitForTimeout(400);if(await p.evaluate(()=>!!document.querySelector('.isg-lt-fs')))fail('does not close');
 }
 if(err.length)fail(err.join());console.log(log.length?'BAD ':'ok  ',ENG,w,h,log.join('; '));await cx.close()}));
await br.close();console.log(bad?bad+' failed':'all passed')})()

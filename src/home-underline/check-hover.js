const eng=process.argv[2]||'chromium';const fs=require('fs');const pw=require('playwright');
const css=f=>{const s=fs.readFileSync(f,'utf8');const i=s.indexOf('html.isg-home-hdr .sp-header .spark-menu > li > a,html.isg-home-hdr .sp-header .spark-menu > li > a i');const j=s.indexOf('html.isg-home-hdr #page-container{padding-top',i);return s.slice(i,j).split('"+"').join('')};
let hv=fs.readFileSync(__dirname+'/hover.css','utf8');const wk=eng==='webkit';
const fix=c=>wk?c.replace(/:hover\b/g,'.hov').replace(/\(hover\.hov\)/g,'(min-width:1px)').replace(/\(hover:hover\)/g,'(min-width:1px)'):c;
const page=(f,home,bar)=>`<!doctype html><html><head><style>${fix(hv)}</style><style>${fix(css(f))}
html.isg-home-hdr .sp-header:not(.isg-home-bar) .spark-menu > li > a{color:#fff !important}
body{margin:0;font:18px Arial}.sp-header{background:${home&&!bar?'#0c0f24':'#fff'};padding:0 40px}ul{list-style:none;margin:0;padding:0}.spark-menu{display:flex;gap:60px}.spark-menu>li>a{display:block;padding:20px 0;line-height:27px;color:#000;text-decoration:none}.sub-menu a{display:block;color:#000;text-decoration:none}</style></head><body><div class="sp-header sp-header--standard ${bar?'isg-home-bar':''}"><ul class="spark-menu spark-menu--horizontal"><li class="menu-item-has-children"><a href="#">Search</a><ul class="sub-menu"><li><a href="#">Property Search</a></li></ul></li><li><a href="#">Buy</a></li><li><a href="#">Sell</a></li><li><a href="#">Join</a></li></ul></div><script>${home?"document.documentElement.classList.add('isg-home-hdr')":''}</script></body></html>`;
(async()=>{const b=await pw[eng].launch();let cur;
for(const [n,f,home,bar,w] of [['old home navy',process.argv[3],1,0,1280],['new home navy',process.argv[4],1,0,1280],['new home white',process.argv[4],1,1,1707],['new home 1024',process.argv[4],1,0,1024],['new other page',process.argv[4],0,0,1280]]){
 const c=await b.newContext({viewport:{width:w,height:700},ignoreHTTPSErrors:true});const p=await c.newPage();cur=page(f,home,bar);await p.route('**/*',r=>r.fulfill({body:cur,contentType:'text/html'}));await p.goto('https://x.test/');await p.waitForTimeout(400);
 const out=[];for(const k of [0,1,2,3,4]){const pre=`const a=[...document.querySelectorAll('.spark-menu>li>a')].concat(document.querySelector('.sub-menu a'))[${k}];`;
  const rec=`window.__s=[];const t0=performance.now();(function l(){__s.push(parseFloat(getComputedStyle(a).backgroundSize));if(performance.now()-t0<700)requestAnimationFrame(l)})();`;
  const ev=s=>wk?p.evaluate(`function(){${s}}`):p.evaluate(`(()=>{${s}})()`);
  if(wk){await ev(pre+`getComputedStyle(a).backgroundSize;`+rec+`a.classList.add('hov')`)}else{const r=await ev(pre+rec.replace('700','1100')+`const q=a.getBoundingClientRect();return [q.x+10,q.y+q.height/2]`);await p.mouse.move(r[0],r[1])}
  await p.waitForTimeout(1200);const r=await ev(pre+`return {mid:__s.filter(x=>x>0&&x<100).length,end:getComputedStyle(a).backgroundSize,x:a.getBoundingClientRect().x}`);
  if(wk)await ev(pre+`a.classList.remove('hov')`);else await p.mouse.move(600,600);await p.waitForTimeout(400);
  out.push(['Search','Buy','Sell','Join','option'][k]+': '+(r.end.startsWith('100%')?(r.mid>3?'draws in':'JUMPS'):'no line')+' ('+r.mid+')')}
 console.log(n,'|',out.join(' | '));await c.close()}
await b.close();process.exit(0)})().catch(e=>{console.error(e);process.exit(1)})

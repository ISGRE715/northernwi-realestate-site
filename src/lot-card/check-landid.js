// Land id maps on listing pages, every case: node check-landid.js js/isg-lot-card-HASH.js OUTDIR [chromium|webkit]. Land id and the list are made up here; nothing live is asked but the state's map services
const pw=require('playwright'),fs=require('fs'),path=require('path');const [,,FILE,OUT,ENG='chromium']=process.argv,ROOT=path.resolve(__dirname,'../..');
const A='a'.repeat(32),B='b'.repeat(32),C='c'.repeat(32),OURS=JSON.parse(fs.readFileSync(ROOT+'/parcels/1193194068.json')),MLS=JSON.parse(fs.readFileSync(ROOT+'/src/parcels/listings.json'));
const own=Object.keys(MLS).filter(k=>fs.existsSync(ROOT+`/parcels/${k}.json`)),has=own.find(k=>JSON.parse(fs.readFileSync(ROOT+`/parcels/${k}.json`)).landid),not=own.find(k=>!JSON.parse(fs.readFileSync(ROOT+`/parcels/${k}.json`)).landid);
const land=[46.679,-91.577],home='residential';
// name, path, registry maps, page {type, lake, at, acres, mls}, gateway answer by code, expected
const reg=(id,c)=>({[id]:[c,'7000001','sample']});
const cases=[
 ['other land, asked','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:'Land',at:land},200,{frame:1,card:1}],
 ['other land, not asked','/listing-detail/2000000001/100-sample-rd',{}, {type:'Land',at:land},200,{frame:0}],
 ['other house, asked','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land},200,{frame:1,card:1}],
 ['other house, asked, found by MLS number','/listing-detail/2000000009/100-sample-rd',reg('2000000001',A),{type:home,at:land,mls:'7000001'},200,{frame:1,card:1}],
 ['same MLS number, other road','/listing-detail/2000000009/100-elm-rd',reg('2000000001',A),{type:home,at:land,mls:'7000001'},200,{frame:0,card:0}],
 ['other house, map deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land},404,{frame:0,card:0}],
 ['other house, map marked deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land},'gone',{frame:0,card:0}],
 ['other land, map deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:'Land',at:land},404,{frame:0,ways:1}],
 ['other house, Land id down','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land},'down',{frame:0,card:0}],
 ['other house, sold page','/sold-listing/detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land},200,{frame:0,card:0}],
 ['other house on a lake','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land,lake:1},200,{tabs:1,frame:1}],
 ['other house on a lake, map deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land,lake:1},404,{tabs:0,frame:0}],
 ['other house on a lake, sold','/sold-listing/detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land,lake:1},200,{tabs:0,frame:0}],
 ['ours with a map',`/listing-detail/${has}/x-y`,{}, {type:home,at:land},200,{frame:1,card:1}],
 ['ours with a map, sold',`/sold-listing/detail/${has}/x-y`,{}, {type:home,at:land},200,{frame:0,card:1,ways:1}],
 ['ours with a map, sold, at its for sale address',`/listing-detail/${has}/x-y`,{}, {type:home,at:land,status:'Sold'},200,{frame:0,card:1,ways:1}],
 ['ours on a lake, sold',`/sold-listing/detail/${has}/x-y`,{}, {type:home,at:land,lake:1},200,{tabs:0,frame:0,button:1}],
 ['other house, asked, sold, at its for sale address','/listing-detail/2000000001/100-sample-rd',reg('2000000001',A),{type:home,at:land,status:'Closed'},200,{frame:0,card:0}],
 ['subdivision, asked, sold','/sold-listing/detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp'},200,{tabs:0,frame:0,card:1}],
 ['ours, map deleted',`/listing-detail/${has}/x-y`,{}, {type:home,at:land},404,{frame:0,card:1,ways:1}],
 ['ours, map added by the list',`/listing-detail/${not}/x-y`,reg(not,B),{type:home,at:land},200,{frame:1,card:1}],
 ['ours, map added by the list, sold',`/sold-listing/detail/${not}/x-y`,reg(not,B),{type:home,at:land},200,{frame:0,card:1,ways:1}],
 ['ours on a lake',`/listing-detail/${has}/x-y`,{}, {type:home,at:land,lake:1},200,{tabs:1,frame:1}],
 ['ours on a lake, map deleted',`/listing-detail/${has}/x-y`,{}, {type:home,at:land,lake:1},404,{tabs:0,frame:0,button:1}],
 ['subdivision, asked','/listing-detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp'},200,{tabs:1,frame:1}],
 ['subdivision, not asked','/listing-detail/2000000001/100-sample-rd',{}, {type:home,at:'bp'},200,{tabs:0,frame:0,card:1}],
 ['subdivision, map deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp'},404,{tabs:0,frame:0,card:1}],
 ['subdivision on a lake','/listing-detail/2000000001/100-sample-rd',{}, {type:home,at:'bp',lake:1},200,{tabs:1,frame:0,names:'Lake,Community'}],
 ['subdivision on a lake, asked','/listing-detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp',lake:1},200,{tabs:1,frame:1,names:'Lake,Community,Map'}],
 ['subdivision on a lake, asked, sold','/sold-listing/detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp',lake:1},200,{tabs:1,frame:0,names:'Lake,Community'}],
 ['subdivision on a lake, map deleted','/listing-detail/2000000001/100-sample-rd',reg('2000000001',C),{type:home,at:'bp',lake:1},404,{tabs:1,frame:0,names:'Lake,Community'}],
 ['subdivision, lake map comes late','/listing-detail/2000000001/100-sample-rd',{}, {type:home,at:'bp',late:1},200,{tabs:1,frame:0,names:'Lake,Community'}],
 ['list cannot be read','/listing-detail/2000000001/100-sample-rd',null,{type:home,at:land},200,{frame:0,card:0}],
];
const bp=JSON.parse(fs.readFileSync(ROOT+'/community/bolder-pointe.json')),l=bp.lots[0].r;let cx=0,cy=0;for(let i=0;i<l.length;i+=2){cx+=l[i]*2/l.length;cy+=l[i+1]*2/l.length}
const bpAt=[bp.at[0]-cy/bp.k[1],bp.at[1]+cx/bp.k[0]];
// the subdivision cases use a lot's own address, so the card marks the lot and draws its pin
cases.forEach(c=>{if(c[3].at!=='bp')return;c[1]=c[1].replace('100-sample-rd',bp.lots[0].addr.replace(/ /g,'-')+'-X-WI');for(const k in c[2])c[2][k][2]='mariner'});
const LAKE='<section class="isg-dm"><div class="isg-dm-title" style="position:static"><div class="isg-dm-name">Sample Lake</div><a class="isg-dm-go" href="#" style="display:inline-block;margin:12px 0 0;padding:9px 16px;border:1.5px solid #111;font:500 13px/18px Roboto;letter-spacing:.08em">SEE MORE</a></div><div style="height:300px;background:#dde">lake map</div></section>';
function html(c){const p=c[3],at=p.at==='bp'?bpAt:p.at;return `<!doctype html><html><head><title>Listing ${p.mls?'MLS#'+p.mls:''}</title><meta name=viewport content="width=device-width"></head><body style="margin:0;font-family:Arial"><input type=hidden value='${JSON.stringify({mapCenter:{lat:at[0],lng:at[1]}})}'><div style="height:500px;background:#ccc">photo</div><div class="isg-ld-head" style="max-width:960px;margin:20px auto;padding:0 16px"><div class="lofty-address-text">100 Sample Rd</div>
${p.lake?LAKE+'<script>document.documentElement.setAttribute("data-isg-dm","1");document.querySelector(".isg-dm").isgLand=function(r){this.setAttribute("data-lot",r.length)}</script>':p.late?'<script>setTimeout(function(){var e=document.createElement("div");e.innerHTML='+JSON.stringify(LAKE)+';var k=document.querySelector(".lofty-info-title");k.parentNode.insertBefore(e.firstChild,k)},4500)</script>':'<script>document.documentElement.setAttribute("data-isg-dm","0")</script>'}
<div class="lofty-info-title">Key Details</div><div><span class="lofty-key">Property Type</span><span>${p.type}</span></div><div><span class="lofty-key">Lot Size</span><span>${p.at==='bp'?bp.lots[0].ac:5} acres</span></div>${p.status?`<div><span class="lofty-key">Status</span><span>${p.status}</span></div>`:''}<div><span class="lofty-key">State</span><span>WI</span></div></div><div style="height:900px"></div><script src="/pkg/${FILE}"></script></body></html>`}
(async()=>{fs.mkdirSync(OUT,{recursive:true});const br=await pw[ENG].launch();let bad=0;const q=cases.map((c,i)=>[c,i]);
async function one([c,i]){const [name,url,maps,pg,gw,want]=c,w=i%2?390:1280;const cx=await br.newContext({viewport:{width:w,height:861},hasTouch:w<500,isMobile:ENG==='chromium'&&w<500}),p=await cx.newPage();const err=[];p.on('pageerror',e=>err.push(e.message));
await p.route('**/*',r=>{const u=new URL(r.request().url());const H={'access-control-allow-origin':'*'};
 if(u.hostname==='northernwi.realestate'){if(u.pathname.startsWith('/pkg/')){const f=ROOT+u.pathname.slice(4);return fs.existsSync(f)?r.fulfill({path:f,headers:H}):r.fulfill({status:404,body:''})}return r.fulfill({contentType:'text/html',body:html(c)})}
 if(u.pathname.endsWith('landid-maps.json'))return maps?r.fulfill({json:{maps},headers:H}):r.fulfill({status:404,body:'',headers:H});
 if(u.hostname==='gateway.id.land')return gw==='down'?r.abort():gw==='gone'?r.fulfill({json:{deleted_at:'2027-01-01'},headers:H}):r.fulfill({status:gw,json:{deleted_at:null},headers:H});
 if(u.hostname==='id.land')return gw==='down'?r.abort():r.fulfill({contentType:'text/html',body:'<body style="margin:0;background:#575;color:#fff;font:30px Arial">LAND ID MAP'});
 return r.abort()});
await p.goto('https://northernwi.realestate'+url);await p.waitForTimeout(pg.late?6000:1500);
const look=()=>p.evaluate(()=>{const v=e=>!!e&&e.getClientRects().length>0,q=s=>[...document.querySelectorAll(s)];return{card:+q('.isg-lt').some(v),tabs:+q('.isg-lt__pair').some(v),frame:+q('iframe.isg-lt__live').some(v),ways:+q('.isg-lt__ways:not(.isg-lt__pair)').some(v),button:+q('button.isg-lt-turn').some(v),lake:+q('.isg-dm').some(v),over:document.documentElement.scrollWidth-innerWidth,hid:getComputedStyle(document.body).opacity}});
await p.evaluate(()=>scrollTo(0,350));await p.waitForTimeout(700);let g=await look(),note='';
if(want.tabs&&g.tabs){const names=await p.evaluate(()=>{const b=[...document.querySelectorAll('.isg-lt__pair')].filter(e=>e.getClientRects().length)[0];return[...b.children].filter(e=>e.getClientRects().length).map(e=>e.textContent).join(',')});if(want.names&&names!==want.names)note='buttons '+names;const list=names.split(',');
 for(const n of[...list.keys()].concat(0)){await p.locator('.isg-lt__pair button:visible').nth(n).click();await p.waitForTimeout(900);const z=await look(),sheet=await p.evaluate(()=>{const v=e=>!!e&&e.getClientRects().length>0,c=[...document.querySelectorAll('.isg-lt.is-sheet')].some(v),pin=[...document.querySelectorAll('.isg-lt.is-sheet svg path[fill="#EF9F27"]')].some(v),on=[...document.querySelectorAll('.isg-lt__pair .is-on')].filter(v).map(e=>e.textContent).join();return{c,pin,on,l:[...document.querySelectorAll('.isg-dm')].some(e=>v(e)&&!e.classList.contains('is-lot'))}});
  const k=list[n],good=sheet.on===k&&(k==='Lake'?sheet.l&&!sheet.c&&!z.frame:k==='Community'?sheet.c&&sheet.pin&&!z.frame&&!sheet.l:z.frame&&!sheet.c&&!sheet.l);if(!good)note+=' wrong at '+k+JSON.stringify(sheet)+z.frame;if(z.over>0)note+=' wide at '+k;if(k==='Map'){g={...z,tabs:1}}await p.screenshot({path:`${OUT}/${ENG}-${i}-${k}.png`})}}
await p.screenshot({path:`${OUT}/${ENG}-${i}.png`});
const miss=Object.keys(want).filter(k=>k!=='names'&&g[k]!==want[k]);const ok=!miss.length&&!err.length&&!note&&g.over<=0&&g.hid==='1';if(!ok)bad++;console.log(ok?'ok  ':'BAD ',i,w,name,ok?'':JSON.stringify({miss,g,err,note}));await cx.close()}
await Promise.all([...Array(6)].map(async()=>{let n;while(n=q.shift())await one(n).catch(e=>{bad++;console.log('BAD ',n[1],n[0][0],e.message.slice(0,200))})}));await br.close();console.log(bad?bad+' failed':'all passed')})()

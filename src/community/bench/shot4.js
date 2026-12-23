const {chromium}=require('playwright');const fs=require('fs');
const R='/root/northernwi-realestate-site/';
const [,, slugs, sizes, out, pick, view, salesf]=process.argv;
(async()=>{const b=await chromium.launch();
for(const slug of slugs.split(','))for(const sz of sizes.split(',')){const [w,h]=sz.split('x').map(Number);
 const p=await b.newPage({hasTouch:!!process.env.TEST,isMobile:!!process.env.TEST,viewport:{width:w,height:h},deviceScaleFactor:2});
 await p.route('**/*.jpg',r=>r.fulfill({path:'/tmp/h/stand.jpg',contentType:'image/jpeg'}));
 p.on('pageerror',e=>console.log('ERR',slug,e.message));
 const css=fs.readFileSync(R+'src/community/community-map.css','utf8'),js=fs.readFileSync(R+'src/community/community-map.js','utf8'),d=fs.readFileSync(R+'community/'+slug+'.json','utf8');
 await p.setContent('<style>'+fs.readFileSync('/tmp/h/fonts.css','utf8')+'body{margin:0}#m{position:relative!important;inset:auto!important;width:'+w+'px;height:'+h+'px}'+css+(process.env.MIX?'.isg-cm{--mix:'+process.env.MIX+'}':'')+'</style><section id=m class=isg-cmhost></section>');
 await p.addScriptTag({content:fs.readFileSync('/tmp/h/mapstd.js','utf8')});await p.addScriptTag({content:fs.readFileSync('/tmp/h/popcard.js','utf8')});
 await p.addScriptTag({content:js+';var SS='+(salesf?JSON.stringify(JSON.parse(fs.readFileSync(salesf)).sales):'{}')+';var D='+d+';'+`;
 function L(l,price,st){var r=l.r,x=0,y=0,n=r.length/2;for(var i=0;i<r.length;i+=2){x+=r[i]/n;y+=r[i+1]/n}return {mlsListingId:'9123456',longitude:D.at[1]+x/D.k[0],latitude:D.at[0]-y/D.k[1],lotSize:l.ac*43560,previewPicture:'https://x.test/a.jpg',city:'Bayfield',state:'WI',zipCode:'54814',propertyType:'Land',streetAddress:l.addr||'Lot '+l.n,price:price,listingPrice:price,listPrice:price,listingStatus:st||'Active',detailUrl:'#'}}
 var F=D.slug==='bolder-pointe'?[L(D.lots.find(l=>l.pid==='38240'),237207),L(D.lots.find(l=>l.pid==='39089'),84900)]:[L(D.lots[Math.floor(D.lots.length*.3)],579000),L(D.lots[Math.floor(D.lots.length*.7)],129900,'Contingent')];
 window.M=isgCommunityMap(document.getElementById('m'),D,Promise.resolve(F),Promise.resolve(SS));`});
 await p.waitForTimeout(700);if(process.env.TEST){const c=()=>p.evaluate(()=>[document.querySelector('.isg-cm__pop').classList.contains('is-on'),document.querySelector('.isg-cm').classList.contains('is-open'),(document.querySelector('.isg-cm__name')||{}).textContent]);const t=async s=>{await p.tap(s,{force:true});await p.waitForTimeout(1300)};await t('.isg-cm__pin >> nth=0');console.log('tap pin',await c(),'over',await p.evaluate(()=>{const q=document.querySelector('.isg-mc__street').getBoundingClientRect();return document.elementFromPoint(q.x+5,q.y+5).closest('a,.isg-cm__pop').className}));await p.touchscreen.tap(20,300);await p.waitForTimeout(1300);console.log('tap away',await c());await p.evaluate(()=>M.pick(16));await p.waitForTimeout(1500);console.log('lot',await c(),'pins',await p.evaluate(()=>document.querySelectorAll('.isg-cm__pin').length));}
 if(view==='s')await p.click('.isg-cm__views button:last-child'),await p.waitForTimeout(500);
 if(pick!==undefined&&pick!=='')await p.evaluate(i=>M.pick(+i),pick),await p.waitForTimeout(+process.env.T||1800);
 if(process.env.PIN){await p.hover('.isg-cm__pin >> nth='+process.env.PIN);await p.waitForTimeout(400)}
 await p.screenshot({path:out+'-'+slug+'-'+sz+'.png'});await p.close();}
await b.close()})();

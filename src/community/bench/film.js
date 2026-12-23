const {chromium}=require('playwright');const fs=require('fs');
const R='/root/northernwi-realestate-site/';
const [,, slugs, sizes, out, pick, view, salesf]=process.argv;
(async()=>{const b=await chromium.launch();
for(const slug of slugs.split(','))for(const sz of sizes.split(',')){const [w,h]=sz.split('x').map(Number);
 const p=await b.newPage({hasTouch:!!process.env.TEST,isMobile:!!process.env.TEST,viewport:{width:w,height:h},deviceScaleFactor:2});
 await p.addInitScript(()=>{});await p.route('**/*.jpg',r=>r.fulfill({path:'/tmp/h/stand.jpg',contentType:'image/jpeg'}));
 p.on('pageerror',e=>console.log('ERR',slug,e.message));
 const css=fs.readFileSync(R+'src/community/community-map.css','utf8'),js=fs.readFileSync(R+'src/community/community-map.js','utf8'),d=fs.readFileSync(R+'community/'+slug+'.json','utf8');
 await p.setContent('<style>'+fs.readFileSync('/tmp/h/fonts.css','utf8')+'body{margin:0}#m{position:relative!important;inset:auto!important;width:'+w+'px;height:'+h+'px}'+css+'</style><section id=m class=isg-cmhost></section>');
 await p.addScriptTag({content:fs.readFileSync('/tmp/h/popcard.js','utf8')});
 await p.addScriptTag({content:js+';var SS='+(salesf?JSON.stringify(JSON.parse(fs.readFileSync(salesf)).sales):'{}')+';var D='+d+';'+`;
 function L(l,price,st){var r=l.r,x=0,y=0,n=r.length/2;for(var i=0;i<r.length;i+=2){x+=r[i]/n;y+=r[i+1]/n}return {mlsListingId:'9123456',longitude:D.at[1]+x/D.k[0],latitude:D.at[0]-y/D.k[1],lotSize:l.ac*43560,previewPicture:'https://x.test/a.jpg',city:'Bayfield',state:'WI',zipCode:'54814',propertyType:'Land',streetAddress:l.addr||'Lot '+l.n,price:price,listingPrice:price,listPrice:price,listingStatus:st||'Active',detailUrl:'#'}}
 var F=[L(D.lots.find(l=>l.pid==='38240'),237207),L(D.lots.find(l=>l.pid==='39089'),84900)];
 window.M=isgCommunityMap(document.getElementById('m'),D,Promise.resolve(F),Promise.resolve(SS));`});
 await p.waitForTimeout(900);
 await p.evaluate(()=>{window.T=performance.now();performance.now=()=>T;window.Q=[];window.requestAnimationFrame=f=>{Q.push(f);return Q.length};window.cancelAnimationFrame=()=>{Q=[]};
  window.tick=ms=>{T+=ms;const q=Q;Q=[];q.forEach(f=>f(T));document.getAnimations().forEach(a=>{a.pause();a.currentTime=(+a.currentTime||0)+ms})}});
 let n=0;const F=async k=>{for(let i=0;i<k;i++){await p.evaluate(()=>tick(1000/30));await p.screenshot({path:'/tmp/h/film/f'+String(n++).padStart(4,'0')+'.jpg',type:'jpeg',quality:93})}};
 await F(20);for(const a of [12,13,15,null]){await p.evaluate(a=>M.pick(a),a);await F(55)}
await p.close();}
await b.close()})();

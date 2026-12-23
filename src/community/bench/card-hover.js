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
 var F=[L(D.lots.find(l=>l.pid==='38240'),237207),L(D.lots.find(l=>l.pid==='39089'),84900)];
 window.M=isgCommunityMap(document.getElementById('m'),D,Promise.resolve(F),Promise.resolve(SS));`});
 await p.waitForTimeout(700);const on=()=>p.evaluate(()=>document.querySelector('.isg-cm__pop').classList.contains('is-on'));
 const pin=await p.locator('.isg-cm__pin').nth(0).boundingBox();await p.mouse.move(pin.x+pin.width/2,pin.y+pin.height/2);await p.waitForTimeout(100);console.log('hover opens',await on());
 const c=await p.locator('.isg-cm__pop').boundingBox();const tx=c.x+c.width/2,ty=c.y+c.height/2;await p.mouse.move(tx,ty,{steps:12});await p.waitForTimeout(900);
 console.log('stays on card',await on(),'link under pointer',await p.evaluate(([x,y])=>!!document.elementFromPoint(x,y).closest('.isg-cm__pop a'),[tx,ty]));
 await p.mouse.move(5,5);await p.waitForTimeout(200);console.log('200ms after leaving',await on());await p.waitForTimeout(250);console.log('450ms after',await on());
 await p.close();}
await b.close()})();

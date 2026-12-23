const {chromium}=require('playwright');const fs=require('fs');
const R='/root/northernwi-realestate-site/';
const [,, slugs, sizes, out, pick, view, salesf]=process.argv;
(async()=>{const b=await chromium.launch();
for(const slug of slugs.split(','))for(const sz of sizes.split(',')){const [w,h]=sz.split('x').map(Number);
 const p=await b.newPage({hasTouch:!!process.env.TEST,isMobile:!!process.env.TEST,viewport:{width:w,height:h},deviceScaleFactor:2});
 await p.route('**/*.jpg',r=>r.fulfill({path:'/tmp/h/stand.jpg',contentType:'image/jpeg'}));
 p.on('pageerror',e=>console.log('ERR',slug,e.message));
 const css=fs.readFileSync(R+'src/community/community-map.css','utf8'),js=fs.readFileSync(R+'src/community/community-map.js','utf8'),d=fs.readFileSync(R+'community/'+slug+'.json','utf8');
 await p.setContent('<style>'+fs.readFileSync('/tmp/h/fonts.css','utf8')+'body{margin:0}#m{position:relative!important;inset:auto!important;width:'+w+'px;height:'+h+'px}'+css+'</style><section id=m class=isg-cmhost></section>');
 await p.addScriptTag({content:fs.readFileSync('/tmp/h/popcard.js','utf8')});
 await p.addScriptTag({content:js+';var SS='+(salesf?JSON.stringify(JSON.parse(fs.readFileSync(salesf)).sales):'{}')+';var D='+d+';'+`;
 function L(l,price,st){var r=l.r,x=0,y=0,n=r.length/2;for(var i=0;i<r.length;i+=2){x+=r[i]/n;y+=r[i+1]/n}return {mlsListingId:'9123456',longitude:D.at[1]+x/D.k[0],latitude:D.at[0]-y/D.k[1],lotSize:l.ac*43560,previewPicture:'https://x.test/a.jpg',city:'Bayfield',state:'WI',zipCode:'54814',propertyType:'Land',streetAddress:l.addr||'Lot '+l.n,price:price,listingPrice:price,listPrice:price,listingStatus:st||'Active',detailUrl:'#'}}
 var F=[L(D.lots.find(l=>l.pid==='38240'),237207),L(D.lots.find(l=>l.pid==='39089'),84900)];
 window.M=isgCommunityMap(document.getElementById('m'),D,Promise.resolve(F),Promise.resolve(SS));`});
 await p.waitForTimeout(900);
 const run=async(a,name)=>{const r=await p.evaluate(a=>new Promise(res=>{const g=document.querySelector('.isg-cm__svg > g'),o=[],t0=performance.now();let last=t0;M.pick(a);(function f(){const n=performance.now();o.push([Math.round(n-t0),Math.round(n-last),+(g.getAttribute('transform').match(/scale\(([^)]+)/)||[0,0])[1],document.querySelector('.isg-cm').classList.contains('is-fly')]);last=n;if(n-t0<1150)requestAnimationFrame(f);else res(o)})()}),a);
 const fl=r.filter(q=>q[3]);const d=fl.map(q=>q[1]).sort((x,y)=>x-y);console.log(name,'frames',fl.length,'ms',fl.length&&fl[fl.length-1][0],'median gap',d[d.length>>1],'max',d[d.length-1],'scales',fl.filter((q,i)=>i%Math.ceil(fl.length/8)===0).map(q=>q[2].toFixed(3)).join(' '))};
 await run(12,'zoom in');await run(13,'next lot');await run(3,'far lot');await run(null,'zoom out');
 for(const [a,n] of [[12,'in'],[13,'pan']]){await p.evaluate(a=>M.pick(a),a);await p.waitForTimeout(n==='in'?420:200);await p.screenshot({path:out+'-'+n+'-mid.png'});await p.waitForTimeout(1200);await p.screenshot({path:out+'-'+n+'-end.png'})}
await p.close();}
await b.close()})();

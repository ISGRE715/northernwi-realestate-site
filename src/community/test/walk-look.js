const {chromium}=require('playwright'),fs=require('fs');const R='/home/user/northernwi-realestate-site';
(async()=>{const F=process.argv[2],O=process.argv[3],slugs=process.argv.slice(4);const b=await chromium.launch();let js=fs.readFileSync(F,'utf8');const css=JSON.parse(js.match(/var CSS=("(?:[^"\\]|\\.)*")/)[1]);
const a=js.indexOf('function isgCommunityMap'),e=js.indexOf('\nfunction ',a+50);const fn=js.slice(a,e>0?e:undefined);
await Promise.all(slugs.flatMap(sl=>[[350,300],[700,310],[708,430],[1366,640]].map(async([w,h])=>{const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',x=>console.log(sl,w,x.message));
const d=JSON.parse(fs.readFileSync(R+'/community/'+sl+'.json'));const sales=JSON.parse(fs.readFileSync(R+'/community/sales.json')).sales;
const L=sl=='sawgrass'?[{listingStatus:'Active',price:574000,streetAddress:'89200 Meadow Trl',latitude:46.8645,longitude:-91.0885,lotSize:1.89*43560,mlsListingId:'LSA6126987',id:1}]:[];
await p.setContent('<style>body{margin:0}'+css+'</style><section id=h style="width:'+w+'px;height:'+h+'px"></section>');
await p.evaluate(({fn,d,sales,L})=>{window.isgCommunityMap=(0,eval)('('+fn.replace(/\/\*[^]*$/,m=>m)+')');window.m=isgCommunityMap(document.getElementById('h'),d,L,sales)},{fn,d,sales,L}).catch(x=>console.log(sl,w,x.message.slice(0,300)));
await p.waitForTimeout(700);await p.screenshot({path:O+'/cm-'+sl+'-'+w+'x'+h+'.png'});
console.log(sl,w,await p.evaluate(()=>[...document.querySelectorAll('.isg-cm__tags text')].map(t=>t.textContent).join('|').slice(0,260)))})));await b.close()})()

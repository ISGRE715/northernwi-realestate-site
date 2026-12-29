// serves the bench page as /wi/ with the live bundle, map data and fold block
const {chromium,webkit,devices}=require('playwright');const fs=require('fs');
exports.open=async function(o={}){const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});
const ctx=await b.newContext(Object.assign({},o.phone===false?{viewport:{width:1700,height:1000}}:{viewport:o.vp||{width:412,height:760},deviceScaleFactor:o.dsf||2,hasTouch:true,isMobile:true},o.ctx||{}));
const pg=await ctx.newPage();const D=__dirname+'/';
let idx=fs.readFileSync(D+'index.html','utf8').replace('<!--FOLD-->',()=>'<script>window.ISG_MAP_TOKEN="x"</script>'+(o.fold===null?'':fs.readFileSync(o.fold||D+'fold.html','utf8')));
if(o.forest)idx=idx.replace('</body>',()=>fs.readFileSync(o.forest,'utf8')+'<!--FOREST--></body>');
await pg.route('**/*',r=>{const u=r.request().url();const f=(p,t)=>r.fulfill({body:fs.readFileSync(p),contentType:t,headers:{'access-control-allow-origin':'*'}});
if(u.includes('/fonts/'))return f(D+'fonts/'+u.split('/').pop(),'font/woff2');
if(u.includes('api.mapbox.com')){const m=u.match(/category\/(\w+)\?bbox=([-\d.,]+)/);const b=m[2].split(',').map(Number);const N={restaurant:25,supermarket:9,gas_station:12,museum:6,park:9,golf_course:3,marina:3,hardware_store:8,hospital:1,tourist_attraction:3,ski_area:1,beach:2}[m[1]]||0;let sd=1;const rn=()=>{sd=(sd*16807+m[1].length*77)%2147483647;return sd/2147483647};
const nm={restaurant:'Test Cafe',hospital:'Test Hospital',marina:'Test Marina',tourist_attraction:'Test Lighthouse',ski_area:'Mount Test',hardware_store:'Test Hardware'}[m[1]]||'Test Place';
return r.fulfill({status:o.mbfail?500:200,headers:{'access-control-allow-origin':'*'},contentType:'application/json',body:JSON.stringify({features:Array.from({length:o.mbnone?0:N},(_,i)=>({geometry:{coordinates:[b[0]+(b[2]-b[0])*rn(),b[1]+(b[3]-b[1])*rn()]},properties:{name:nm+' '+m[1].replace('_',' ')+' '+i,address:(100+i)+' Main St',place_formatted:'Town, Wisconsin 54000',poi_category:[m[1]]}}))})})}
if(u.includes('isg-wi-menus'))return f('/tmp/w/src/isg-wi-menus.js','application/javascript');
if(u.endsWith('/bundle.js'))return f(o.bundle||D+'out/isg-site-078d6694.min.js','application/javascript');
if(u.endsWith('/mapbar.js'))return f(D+'mapbar.js','application/javascript');
if(u.endsWith('/water.js'))return f(D+'water.js','application/javascript');
if(u.includes('isg-wi-lakes'))return f(D+(process.env.LK||'lakes.json'),'application/json');
if(u.includes('realTimeListings'))return r.fulfill({body:JSON.stringify({data:{counts:0,listings:[]}}),contentType:'application/json'});
if(u.includes('isg-mapdata'))return f(o.data||D+'out/isg-mapdata-4c17a406.json','application/json');
if(u.includes('wi-stats'))return f('/home/user/northernwi-realestate-site/stats/wi-stats.json','application/json');
if(/\/wi\/(\?|#|$)/.test(u))return r.fulfill({body:idx,contentType:'text/html'});
return r.fulfill({status:404,body:'{}',contentType:'application/json'})});
pg.on('pageerror',e=>{if(!o.quiet)console.log('ERR',e.message.slice(0,200))});
await pg.goto('https://northernwi.realestate/wi/');await pg.waitForSelector('svg.isg-wi__svg');await pg.waitForTimeout(o.wait||9500);return {b,pg}}

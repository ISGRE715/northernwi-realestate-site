/* Bench page: the site's stored About page with its body swapped for the report page. node bench.js <lab> <sales.txt> <script> */
const fs=require('fs'),path=require('path'),crypto=require('crypto');const [lab,sales,script]=process.argv.slice(2);
const S=path.join(lab,'store'),j=f=>JSON.parse(fs.readFileSync(path.join(S,f)));const idx=j('index.json'),pg=j('pages.json');
let h=fs.readFileSync(path.join(S,idx['https://northernwi.realestate/about/'].f),'utf8');
const a=h.indexOf('<main id="page-container"'),b=h.indexOf('</main>',a);
h=h.slice(0,a)+'<main id="page-container" role="main"><div class="container"><article class="entry"><div class="entry-content"><div id="isg-report" data-county="bayfield-county" style="min-height:100vh"></div><script>'+fs.readFileSync(script,'utf8')+'</script></div></article></div>'+h.slice(b);
h=h.replace('page-id-1926','page-id-9999 page-child parent-pageid-2003').split('https://northernwi.realestate/about/').join('https://northernwi.realestate/wi/bayfield/report/').split('hooks.zapier.com').join('hooks.zapier.invalid');
const url='https://northernwi.realestate/wi/bayfield/report/',f='files/report.html';fs.writeFileSync(path.join(S,f),h);
idx[url]={f,ct:'text/html; charset=UTF-8',st:200,n:h.length,from:'report'};pg.report=Object.assign({},pg.about,{url});
const TY=['Single Family Home','Vacant Land','Condo','Townhouse','Multi-Family','Commercial'],PT=['Residential','Land','Residential Income','Commercial Sale','Vacant Land','Farm/Estate'];
const d=s=>'20'+s.slice(0,2)+'-'+s.slice(2,4)+'-'+s.slice(4,6);
const L=fs.readFileSync(sales,'utf8').split(';').map(r=>r.split(',')).filter(r=>r[4]!=='1'&&r[4]!=='5').map(r=>({soldDateStr:d(r[0])+' 00:00:00',mlsListDateL:Date.parse(d(r[1]))/1000,soldPrice:+r[2],price:+r[3],propertyType:TY[r[4]],primaryType:PT[r[5]],streetAddress:(r[6]==='x'?'':r[6]+' ')+'Test Rd',latitude:46+r[7]/1e4,longitude:-90-r[8]/1e4})).sort((x,y)=>x.soldDateStr<y.soldDateStr?1:-1);
const ov=[];for(let p=1;p<=4;p++){const fp=path.join(S,'files/report-'+p+'.json');fs.writeFileSync(fp,JSON.stringify({status:{code:0},data:{listings:L.slice((p-1)*100,p*100),counts:L.length,totalPage:Math.ceil(L.length/100)}}));ov.push({match:'realTimeListings.*[&]page='+p+'[&].*sold-listing',file:fp,ct:'application/json',nostore:true});}
fs.writeFileSync(path.join(lab,'fix/report.json'),JSON.stringify(ov));fs.writeFileSync(path.join(S,'index.json'),JSON.stringify(idx));fs.writeFileSync(path.join(S,'pages.json'),JSON.stringify(pg));console.log(L.length,'sales');

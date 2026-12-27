const {chromium}=require('playwright'),fs=require('fs'),R='/home/claude/northernwi-realestate-site/';
(async()=>{const b=await chromium.launch(),t=fs.readFileSync(R+'src/town-map-fs/isg-tmfs.css','utf8'),c=fs.readFileSync(R+'src/county-map-fs/isg-cmfs-2026-12-25a.html','utf8').match(/<style[^>]*>([\s\S]*?)<\/style>/)[1],lc=fs.readFileSync('/tmp/lc.css','utf8');
for(const [w,cls] of [[412,''],[1707,'is-desk']])for(const [n,css] of [['town',t],['county',c]]){const p=await b.newPage({viewport:{width:w,height:800}});
await p.setContent(`<body><div class="cmf is-on ${cls}"><div class="cmf__st"></div><div class="cmf__bar"><button class="cmf__tab">Lakes</button><div class="cmf__pn is-on"><button class="cmf__r"><span>A</span><i>2</i></button><button class="cmf__r is-on"><span>B</span><em>9 ac</em><i>3</i></button></div></div></div><div class="isg-sec"><div class="isg-lc"><button class="isg-lc__r is-on">x</button><button class="isg-lc__r">x</button></div></div>`);
await p.addScriptTag({path:process.argv[2]});await p.addStyleTag({content:css+lc});
console.log(w,n,await p.evaluate(()=>['.cmf__pn','.cmf__r','.cmf__r.is-on','.cmf__r i','.cmf__r.is-on i','.isg-lc__r.is-on','.isg-lc__r:not(.is-on)'].map(q=>{const s=getComputedStyle(document.querySelector(q));return s.backgroundColor.replace('rgb','')+'/'+s.color.replace('rgb','')}).join(' ')))}
await b.close()})();

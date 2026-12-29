(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Bayfield'}));
await tap('.isg-wim__tab >> nth=1',1200);await tap('[aria-label=Next]',900);
for(const n of ['Bolder Pointe','Lakewoods','Port Superior']){await tap(pg.locator('.isg-wim__p >> nth=1').locator('.isg-wim__r',{hasText:n}).first(),1800);await shot('b_'+n.replace(' ',''));
console.log(n,await pg.evaluate(()=>{const s=document.querySelector('svg.isg-wi__svg'),b=document.querySelector('.isg-wibox');return JSON.stringify({pt:!!s.__isgpt,cls:b.className,box:b.getBoundingClientRect().toJSON(),vb:s.getAttribute('viewBox')})}));
await tap('.isg-wim__tab >> nth=1',1200)}
await b.close()})()

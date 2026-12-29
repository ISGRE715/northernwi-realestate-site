(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;
await tap('.isg-wim__tab >> nth=1',1200);await shot('a1none');
await tap(pg.locator('.isg-wim__p >> nth=0').locator('.isg-wim__r').nth(2),1500);await shot('a2lake');
await tap('.isg-wim__tab >> nth=1',1200);for(let i=0;i<4;i++)await tap('[aria-label=Next]',700);await shot('a3choose');
await tap(pg.locator('.isg-wim__p >> nth=4').locator('.isg-wim__r',{hasText:'Bayfield'}),2000);await shot('a4bay');
for(let i=0;i<3;i++)await tap('[aria-label=Previous]',900);await shot('a5sub');await tap(pg.locator('.isg-wim__p >> nth=1').locator('.isg-wim__r').nth(1),1500);await shot('a6subcard');
await b.close()})()

(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;
await tap('.isg-wim__tab >> nth=0');await shot('2counties');
await tap(pg.locator('.isg-wim__co',{hasText:'Bayfield'}));await shot('3bay');
await tap(pg.locator('.isg-wim__zs.is-on .isg-wim__r',{hasText:'Cable'}),1200);await shot('4cable');
await tap('.isg-wim__tab >> nth=1',1500);await shot('5lakes');
await tap('[aria-label=Next]',1000);await tap('[aria-label=Next]',1000);await tap('[aria-label=Next]',1000);await tap('[aria-label=Next]',1000);await shot('7din');
await tap(pg.locator('.isg-wim__p >> nth=4').locator('.isg-wim__r').nth(3),1000);await shot('8pick');
await b.close()})()

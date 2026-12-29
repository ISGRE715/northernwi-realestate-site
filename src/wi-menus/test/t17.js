(async()=>{const r=await require('./lib.js').go({fold:__dirname+'/fold.html'});const {pg,tap,shot,b}=r;
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Burnett'}),1100);await shot('g1');
await tap(pg.locator('.isg-wim__zs.is-on .isg-wim__r',{hasText:'Grantsburg'}),1500);await shot('g2');await tap('.isg-wim__tab >> nth=1',1500);await shot('g3');
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Washburn'}),1100);await shot('g4');await tap(pg.locator('.isg-wim__co',{hasText:'Burnett'}),1100);await tap('.isg-wim__all',1300);await shot('g5');console.log(await pg.evaluate(()=>document.querySelector('svg.isg-wi__svg').getAttribute('viewBox')));await b.close()})()

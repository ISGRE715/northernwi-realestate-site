(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;const lit=()=>pg.evaluate(()=>[...document.querySelectorAll('svg.isg-wi__svg .isg-wi__c')].filter(e=>e.classList.contains('is-on')).map(e=>e.dataset.slug)+' z:'+[...new Set([...document.querySelectorAll('svg.isg-wi__svg [data-z].is-z')].map(e=>e.dataset.z))]);
await tap('.isg-wim__tab >> nth=0',700);await tap(pg.locator('.isg-wim__co',{hasText:'Bayfield'}),900);console.log('county open',await lit());
await tap(pg.locator('.isg-wim__zs.is-on .isg-wim__r').first(),1200);console.log('card',await lit());
await tap('.isg-wim__tab >> nth=1',1200);console.log('explore',await lit());for(let i=0;i<5;i++){await tap('[aria-label=Next]',900);console.log('next',await lit())}
await tap('.isg-wim__tab >> nth=0',900);await tap(pg.locator('.isg-wim__zs.is-on .isg-wim__r').nth(2),1300);console.log('zip',await lit());
await tap('.isg-wim__tab >> nth=1',900);console.log('zip explore',await lit());
await tap('.isg-wim__tab >> nth=0',900);console.log('counties again',await lit());await pg.evaluate(()=>document.querySelector('.isg-wim__sc').scrollTop=0);await tap('.isg-wim__all',1500);console.log('all',await lit());await shot('zall');
await b.close()})()

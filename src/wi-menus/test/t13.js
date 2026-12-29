// Mapbox failing / empty
(async()=>{for(const o of [{mbfail:1},{mbnone:1}]){const r=await require('./lib.js').go(o);const {pg,tap,shot,b}=r;const n=Object.keys(o)[0];
await tap('.isg-wim__tab >> nth=0');await tap(pg.locator('.isg-wim__co',{hasText:'Iron'}));await tap('.isg-wim__tab >> nth=1',1500);
console.log(n,await pg.evaluate(()=>[...document.querySelectorAll('.isg-wim__nm button')].filter(b=>b.style.display!=='none').map(b=>b.textContent).join()));await tap('[aria-label=Next]',900);await tap('[aria-label=Next]',900);await shot('d_'+n);await b.close()}})()

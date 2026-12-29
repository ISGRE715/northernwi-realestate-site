// every county: lit, framed, zips all reachable
(async()=>{const r=await require('./lib.js').go();const {pg,tap,shot,b}=r;const half=process.argv[2]==='1'?[0,5]:[5,10];
await tap('.isg-wim__tab >> nth=0');const N=await pg.locator('.isg-wim__co span').allTextContents();
for(const n of N.slice(...half)){await tap(pg.locator('.isg-wim__co',{hasText:n}),1100);await shot('e_'+n.replace(/ /g,''));
console.log(n,await pg.evaluate(n=>{const s=document.querySelector('svg.isg-wi__svg'),c=n.toLowerCase().replace(/ /g,'-'),g=document.querySelector('.isg-wi__c[data-slug="'+c+'"]'),q=g&&g.getBoundingClientRect(),m=s.getBoundingClientRect();return JSON.stringify({vb:s.getAttribute('viewBox'),g:q&&[q.left,q.top,q.right,q.bottom].map(Math.round),map:[m.left,m.top,m.right,m.bottom].map(Math.round),rows:document.querySelectorAll('.isg-wim__zs.is-on .isg-wim__r').length,cls:g&&g.getAttribute('class')})},n))}
await b.close()})()

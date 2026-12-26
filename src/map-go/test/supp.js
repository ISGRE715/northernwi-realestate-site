// stand-in for the Lake Superior page: its real phone map code, made-up homes, blank base map
const fs=require('fs'),D='/root/bench/src/town-map-fs/bench/';
const full=fs.readFileSync('/tmp/full.js','utf8');
const mod=fs.readFileSync(D+'water.js','utf8');
const css=[...mod.matchAll(/\.isg-(?:gmb|glc|gband\.is-mb)[^{}'"]*\{[^}]*\}/g)].map(m=>m[0]).join('');
const i=mod.indexOf('n.__gmb=function'),j=mod.indexOf('n.__gre=function',i),gmb=mod.slice(i,j);
const isl=JSON.parse(fs.readFileSync('/tmp/supdata.json')).i;
let b=full.slice(full.indexOf('await p.evaluate(([gmb,isl])=>{')+'await p.evaluate('.length);b=b.slice(0,b.indexOf(',[gmb,isl]);'));
const esc=s=>s.split('</script').join('<\\/script');
module.exports=(HEAD,bar)=>{
 let pg=full.slice(full.indexOf('const page=`')+12);pg=pg.slice(0,pg.indexOf('`;'));pg=pg.replace('${css}',()=>css).replace(/\$\{grab\('?"?(\w+)'?"?\)\}/g,'').replace(/\$\{[^}]*\}/g,'');
 pg=pg.replace('<style>',()=>HEAD+'<style>').replace('<link rel=stylesheet href="/mapbox-gl.css">','<link rel=stylesheet href="https://api.mapbox.com/mapbox-gl-js/v3.27.0/mapbox-gl.css">');
 const run='<script src="https://api.mapbox.com/mapbox-gl-js/v3.27.0/mapbox-gl.js"></'+'script><script>'+esc(bar)+'</'+'script><script>setTimeout(function(){document.documentElement.classList.add("isg-ready")},500);setTimeout(function(){('+esc(b)+')(['+esc(JSON.stringify(gmb))+','+JSON.stringify(isl)+'])},'+(process.env.SUPW||900)+')</'+'script><script>'+esc(fs.readFileSync('/tmp/sup.js','utf8'))+'</'+'script>';
 return pg.replace('</body>',()=>run+'</body>')};

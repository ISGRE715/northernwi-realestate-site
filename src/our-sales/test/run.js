/* isg-team.js in Safari's engine (WebKitGTK) and Chrome's, against a stand-in feed: node run.js [safari|chrome] */
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const root = path.join(__dirname, '../../..'), src = fs.readFileSync(process.env.TEAM || path.join(__dirname, '../isg-team.js'), 'utf8');
const sold = fs.readFileSync(path.join(root, 'buyers/sold.json'), 'utf8'), S = JSON.parse(sold);
/* the feed: every sale but the RANWW ones, plus strangers; for sale: two of ours among strangers */
const orgs = {}; S.sales.forEach(s => orgs[s.mlsOrgId] = (orgs[s.mlsOrgId] || 0) + 1);
const lack = Object.keys(orgs).find(k => orgs[k] === 27), feed = S.sales.filter(s => String(s.mlsOrgId) !== lack);
const strangers = Array.from({ length: 30 }, (_, i) => Object.assign({}, S.sales[0], { id: 900000 + i, mlsListingId: 'X' + i, agentId: 1, coAgentId: 2, streetAddress: 'Stranger ' + i }));
const act = strangers.slice(0, 5).concat([Object.assign({}, S.sales[1], { id: 1, mlsListingId: 'A1', agentId: +S.team[0] }), Object.assign({}, S.sales[2], { id: 2, mlsListingId: 'A2', agentId: 5, coAgentId: S.team[1] })]);
const hits = [];
function answer(p) {
  hits.push(p); const c = JSON.parse(p.condition || '{}'); let l = p.listingType === 'sold-listing' ? strangers.concat(feed) : act;
  if (c.mlsListingId) l = l.filter(h => [].concat(c.mlsListingId).includes(h.mlsListingId));
  const n = +p.pageSize || 12, d = { counts: l.length, totalPage: Math.ceil(l.length / n), currentCount: 0, html: '' };
  if (p.mapSearch === 'true') { d.house = l; d.listings = []; } else { d.listings = l.slice(0, n); d.html = d.listings.map(h => `<div class="lofty-house-item" house-id="${h.id}">feed</div>`).join(''); }
  return { status: { code: 0 }, data: d };
}
const page = `<!doctype html><html><head><title>x</title><script>window.__err=[];addEventListener('error',e=>__err.push(e.message));(function(){var f=fetch;window.fetch=function(u,n){if(String(u).indexOf('sold.json')>0)u='/sold.json';return f.call(window,u,n)}})()</script><script>${src.replace(/<\/script/g, '<\\/script')}</script></head><body><p class="lofty-page-title">2,109 Properties Available <span>In WI</span></p><div id="l"><div class="lofty-house-item" house-id="77">other</div></div><div class="isg-stsw"><a>Switch</a></div><script>
function ask(o,how){return new Promise(function(r){var x=new XMLHttpRequest(),q=new URLSearchParams(Object.assign({action:'lofty_idx_api',path:'/search/realTimeListings',listingType:'all-listing',pageSize:'12',currPage:'1',listingSort:'RELEVANCE',condition:'{"location":{"state":["WI"]}}'},o)).toString();if(how==='json')x.responseType='json';x.open(how==='post'?'POST':'GET','/wp-admin/admin-ajax.php'+(how==='post'?'':'?'+q));if(how==='post')x.setRequestHeader('Content-Type','application/x-www-form-urlencoded');x.onload=function(){r(how==='json'?x.response:JSON.parse(x.responseText))};x.send(how==='post'?q:'path=junk')})}
function draw(j){document.querySelector('#l').innerHTML=j.data.html;var t=document.querySelector('.lofty-page-title');t.textContent=j.data.counts.toLocaleString('en-US')+' Sold Properties Available In WI'}
var W=function(t){return new Promise(function(r){setTimeout(r,t)})},vis=function(){return getComputedStyle(document.querySelector('.lofty-page-title')).visibility};
onload=async function(){var o={err:__err};try{o.before=vis();var a=await ask({});draw(a);await W(60);o.after=vis();o.title=document.title;o.head=document.querySelector('.lofty-page-title').textContent;o.counts=a.data.counts;o.first=a.data.listings.length;o.cards=document.querySelectorAll('.lofty-house-item').length;
var ids={},p=1;for(;p<=a.data.totalPage;p++)(await ask({currPage:String(p)},p%2?'post':'json')).data.listings.forEach(function(h){ids[h.id]=1});o.all=Object.keys(ids).length;
o.map=(await ask({mapSearch:'true',rect:'46,-91,45,-90'})).data.house.length;
o.dear=(await ask({listingSort:'PRICE_DESC'})).data.listings.slice(0,2).map(function(h){return +h.price});
o.box=(await ask({condition:JSON.stringify({location:{mapPath:[{lat:47,lng:-92},{lat:47,lng:-90},{lat:46,lng:-90},{lat:46,lng:-92}]}})})).data.counts;
o.ring=(await ask({condition:JSON.stringify({location:{mapPath:'KEY1'}})})).data.counts;
o.round=(await ask({condition:JSON.stringify({location:{mapRadius:[JSON.stringify({originPoint:{lat:46.59,lng:-90.88},radius:10,unit:'miles'})]}})})).data.counts;
o.none=(await ask({condition:'{"location":{"city":["Milwaukee, WI"]}}'})).data.counts;
o.fetch=(await (await fetch('/wp-admin/admin-ajax.php?action=lofty_idx_api&path=%2Fsearch%2FrealTimeListings&condition=%7B%7D')).json()).data.counts;
history.pushState({},'','/listing/?status=sold&x=1');o.kept=new URLSearchParams(location.search).get('team');}catch(e){o.threw=String(e)}
await fetch('/done',{method:'POST',body:JSON.stringify(o)})}
</script></body></html>`;
let got; const wait = new Promise(r => got = r);
const srv = http.createServer((q, s) => { const u = new URL(q.url, 'http://x'); let b = ''; q.on('data', d => b += d); q.on('end', () => {
  const js = o => { s.setHeader('Content-Type', 'application/json'); s.end(typeof o === 'string' ? o : JSON.stringify(o)); };
  if (u.pathname === '/done') { js({}); return got(JSON.parse(b)); } if (u.pathname === '/sold.json') return js(sold);
  if (u.pathname.startsWith('/wp-admin')) { const p = Object.fromEntries(u.searchParams); if (q.method === 'POST') Object.assign(p, Object.fromEntries(new URLSearchParams(b))); if (p.path === '/search/mapPath') return js({ data: { pointList: [{ lat: 47, lng: -92 }, { lat: 47, lng: -90 }, { lat: 46, lng: -90 }, { lat: 46, lng: -92 }] } }); return js(answer(p)); }
  s.setHeader('Content-Type', 'text/html; charset=utf-8'); s.end(page); }); });
(async () => {
  const eng = process.argv[2] || 'chrome', mode = process.argv[3] === 'active' ? '' : '&status=sold'; await new Promise(r => srv.listen(0, r)); const url = `http://127.0.0.1:${srv.address().port}/listing/?team=1${mode}`; let end = () => {};
  if (eng === 'chrome') { const b = await require('playwright').chromium.launch(), g = await b.newPage(); await g.goto(url); end = () => b.close(); }
  else { const p = spawn('xvfb-run', ['-a', '/usr/bin/python3.12', path.join(__dirname, 'wk.py'), url], { stdio: 'ignore', detached: true }); end = () => { try { process.kill(-p.pid); } catch (e) { } }; }
  const o = await Promise.race([wait, new Promise(r => setTimeout(() => r({ timeout: 1 }), 40000))]); console.log(eng, mode ? 'sold' : 'active', JSON.stringify(o)); await end(); process.exit();
})();

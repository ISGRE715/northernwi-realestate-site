// The printed card link, on a browser that leaves tags alone and a server that does not redirect
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), D = process.argv[2];
const fwd = fs.readFileSync(D + '/fwd.html', 'utf8');
const page = '<html><head><script>window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-X",{page_location:location.href})</script>' + fwd + '<script src="/rpt.js"></script></head><body>x</body></html>';
const S = http.createServer((q, r) => { if (q.url === '/rpt.js') { r.writeHead(200, {'Content-Type':'text/javascript'}); return r.end(fs.readFileSync(D + '/isg-rpt.js')); } r.writeHead(200, {'Content-Type':'text/html'}); r.end(page); }).listen(0, async () => {
  const O = 'http://127.0.0.1:' + S.address().port, b = await chromium.launch(); let bad = 0;
  for (const t of ['superior','saxon','kennan','ladysmith','winter','spooner']) {
    const c = await b.newContext(), g = await c.newPage(), want = { utm_source:'postcard', utm_medium:'qr', utm_content:'todo-02', utm_term:t+'-homes', utm_id:'todo-02-2026-12-28' };
    await g.goto(O + '/wi/' + t + '/report/?' + new URLSearchParams(want)).catch(() => {}); await g.waitForTimeout(1200);
    const s = await g.evaluate(() => ({ u: location.pathname, ga: [...dataLayer].filter(x => x[0] === 'config').map(x => x[2].page_location) }));
    const p = new URL(s.ga[0]).searchParams, ok = Object.keys(want).every(k => p.get(k) === want[k]); bad += !ok;
    console.log(ok ? 'ok ' : 'BAD', t, 'on', s.u, '| Analytics gets', Object.keys(want).map(k => k + '=' + p.get(k)).join(' '), '| page views', s.ga.length); await c.close();
  }
  await b.close(); S.close(); process.exit(bad ? 1 : 0); });

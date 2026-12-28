/* The server takes utm_ tags off with a redirect and a cookie (seen live 12/28); do they come back for Analytics and the form? node test/tags.js */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), fwd = fs.readFileSync(__dirname + '/../fwd.html', 'utf8');
const page = '<html><head><script>window.dataLayer=[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-X",{page_location:location.href})</script>' + fwd + '</head><body>x</body></html>';
const S = http.createServer((q, r) => { const u = new URL(q.url, 'http://x'), t = {}; [...u.searchParams.keys()].filter(k => k.startsWith('utm_')).forEach(k => { t[k] = u.searchParams.get(k); u.searchParams.delete(k); });
  const h = { 'Content-Type': 'text/html' }; if (Object.keys(t).length) { h.Location = u.pathname + '?' + u.searchParams; if (!/_af_lm_utm=/.test(q.headers.cookie || '')) h['Set-Cookie'] = '_af_lm_utm=' + encodeURIComponent(JSON.stringify(t)) + '; path=/; max-age=86400'; r.writeHead(302, h); return r.end(); } r.writeHead(200, h); r.end(page); }).listen(0, async () => {
  const O = 'http://127.0.0.1:' + S.address().port, b = await chromium.launch(), c = await b.newContext(), g = await c.newPage(); let bad = 0;
  const go = async (what, path, want) => { await g.goto(O + path).catch(() => {}); await g.waitForTimeout(500); const s = await g.evaluate(() => ({ u: location.pathname + location.search, ga: [...dataLayer].filter(x => x[0] === 'config')[0][2].page_location, ck: document.cookie })); const got = new URL(s.ga).searchParams.get('utm_term') || ''; const ok = got === want && new URL(O + s.u).searchParams.get('tags') === null; bad += !ok; console.log(ok ? 'ok ' : 'BAD', what, s.u, '| ga', got, '| cookie', s.ck); };
  await go('first card', '/wi/bayfield/land/report/?look=1&utm_source=postcard&utm_medium=qr&utm_term=bayfield%20land%20%26%20lots', 'bayfield land & lots');
  await go('second card', '/wi/bayfield/report/?look=1&utm_source=postcard&utm_term=homes', 'homes');
  await go('site button after a card', '/report/?look=1', '');
  await go('hidden', '/wi/bayfield/report/?utm_term=z', '');
  await go('plain search leaves the cookie', '/listing/', '');
  await b.close(); S.close(); process.exit(bad ? 1 : 0); });

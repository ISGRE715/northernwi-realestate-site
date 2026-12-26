const { Builder } = require('selenium-webdriver'), fs = require('fs'), { execSync } = require('child_process'), probe = require('./probe.js');
const run = require('./run.json'), wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  fs.mkdirSync('out', { recursive: true }); const out = [];
  const l = JSON.parse(execSync('xcrun simctl list devices available -j')).devices; let dev;
  for (const k in l) for (const d of l[k]) if (/^iPhone 1\d$/.test(d.name)) dev = { ...d, os: k };
  console.log(dev); execSync('xcrun simctl boot ' + dev.udid); execSync('xcrun simctl bootstatus ' + dev.udid, { timeout: 300000 });
  const d = await new Builder().withCapabilities({ browserName: 'safari', platformName: 'iOS', 'safari:useSimulator': true, 'safari:deviceUDID': dev.udid }).build();
  try {
    await d.manage().setTimeouts({ pageLoad: 60000, script: 30000 });
    for (const p of run.simulator || []) {
      const o = { engine: 'iPhone simulator Safari ' + dev.name + ' ' + dev.os, page: p }, t0 = Date.now(), f = 'out/sim-' + (p.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'home');
      try { await d.get('https://northernwi.realestate' + p); o.loadMs = Date.now() - t0; await wait(8000);
        if (await d.executeScript('return (' + probe.human + ')()')) o.human = true;
        Object.assign(o, await d.executeScript('return (' + probe.read + ')()')); fs.writeFileSync(f + '.png', await d.takeScreenshot(), 'base64');
      } catch (e) { o.error = String(e).slice(0, 400); }
      out.push(o); fs.writeFileSync('out/simulator.json', JSON.stringify(out, null, 1)); if (o.human) break; await wait(run.pause || 8000);
    }
  } finally { await d.quit(); }
})().catch(e => { fs.writeFileSync('out/simulator-error.txt', String(e.stack)); process.exit(1); });

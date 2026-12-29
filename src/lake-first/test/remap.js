// Tries a new lake map build inside a lake page that has already loaded, with no further read of the site: draws the page's plain map again, drops the old build's
// parts and listeners, and runs the new file. remap(commit, depth file, water file address)
window.remap = async function (C, D, W) {
  var w = await (await fetch(W)).text(), a = w.indexOf('function b(r){var n=r.map'), z = w.indexOf('function v(e,i)', a);
  var b = new Function('e', 't', 'i', w.slice(a, z) + ';return b')(window.ISG, '#0C0F24', '#6b6b76');
  var box = document.querySelector('.isg-heromap'), old = box.querySelector('.isg-wmap'), row = box.closest('.cbl__row'), tabs = document.querySelector('.isg-wtabs');
  row.querySelectorAll('.isg-amap,.isg-lbig,.isg-lbdim').forEach(function (e) { e.remove(); }); box.querySelectorAll('.isg-areafoot').forEach(function (e) { e.remove(); });
  document.querySelectorAll('#isg-area-css,#isg-lbig-css,#isg-lakeveil-css').forEach(function (e) { e.remove(); });
  var m = document.createElement('div'); m.className = 'isg-wmap'; m.innerHTML = b(ISG.water.rec); old.replaceWith(m); tabs.replaceWith(tabs.cloneNode(true)); row.style.minHeight = '';
  window.ISG_DEPTH_BASE = 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@' + C + '/depth/';
  var s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/gh/ISGRE715/northernwi-realestate-site@' + C + '/js/' + D; document.head.appendChild(s);
  await new Promise(function (y, n) { s.onload = y; s.onerror = n; }); return b.length;
};

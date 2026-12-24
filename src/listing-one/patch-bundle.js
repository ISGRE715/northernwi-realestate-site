/* Puts ISG_ONE into the site bundle wherever a finished list of homes becomes cards or pins.
   node patch-bundle.js <live bundle> <out>. Start from the bundle the Body box names that minute: it changes often. Each spot must be found
   exactly once or nothing is written. Paging loops are left alone, because they stop at the first page under 100 homes. */
var fs = require('fs'), s = fs.readFileSync(process.argv[2], 'utf8'), ONE = '(window.ISG_ONE||function(x){return x})';
var SPOTS = [
  ['for sale sections', 'var r=L&&L.data&&L.data.listings||[];if(!r.length){i.dataset.isgTyped="none";', 'var r=' + ONE + '(L&&L.data&&L.data.listings||[]);if(!r.length){i.dataset.isgTyped="none";'],
  ['sold section', 'r=(e&&e.data&&e.data.listings||[]).filter(function(t){if(i[t.id]||!(Number(t.soldPrice)>0))', 'r=' + ONE + '(e&&e.data&&e.data.listings||[]).filter(function(t){if(i[t.id]||!(Number(t.soldPrice)>0))'],
  ['home page areas', 'var Zt=function(t){var e={};return t.filter(', 'var Zt=function(t){var e={};return ' + ONE + '(t).filter('],
  ['community carousels', 'if(e.r){var a=t.querySelector(".slick-initialized")', 'if(e.r){i=' + ONE + '(i);var a=t.querySelector(".slick-initialized")'],
  ['listing map pins', 'i.push(t)})});l(function(){var L=window.__isgGL||window.mapboxgl;', 'i.push(t)})});i=' + ONE + '(i);l(function(){var L=window.__isgGL||window.mapboxgl;']
];
SPOTS.forEach(function (x) {
  var n = s.split(x[1]).length - 1;
  if (n !== 1) { console.error('STOP: "' + x[0] + '" found ' + n + ' times'); process.exit(1); }
  s = s.split(x[1]).join(x[2]);
});
new Function(s);
fs.writeFileSync(process.argv[3], s); console.log('patched ' + SPOTS.length + ' spots');

// Main site script, round two of the speed pass: the listing row swap of fix/site.patch.js plus the home page's map data asked at the start.
//   node fix/patch-min.js /home/claude/work/live/isg-site-a8a5a942.min.js fix/out fix/site2.patch.js --name isg-site
module.exports = require('./site.patch.js').concat([
  {
    why: 'the home page asks for the map data when the script starts, as /wi/ and the county pages do (was: at DOMContentLoaded, about 0.7 s later on 4G, and the home page waits for its map before it shows)',
    find: '(function(){var e=location.pathname;if(e==="/wi/"||e.indexOf("/wi/")===0&&e.slice(-8)==="-county/"&&e.split("/").length===4){t.mapData(function(){})}})();',
    put: '(function(){var e=location.pathname;if(e==="/"||e==="/wi/"||e.indexOf("/wi/")===0&&e.slice(-8)==="-county/"&&e.split("/").length===4){t.mapData(function(){})}})();'
  }
]);

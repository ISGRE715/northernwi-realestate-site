// Main site script, round two of the speed pass, the part with no change in look: site2.patch.js (listing rows in one step, the home
// page's map data asked at the start) plus the two home page swaps of site4.extra.js (photo grid downloaded once at the size shown;
// shoreline answers kept between layouts).
//   node fix/patch-min.js /home/claude/work/live/isg-site-a8a5a942.min.js fix/out fix/site4.patch.js --name isg-site
module.exports = require('./site2.patch.js').concat(require('./site4.extra.js'));

// Main site script, round two of the speed pass as it is handed over: site4.patch.js (listing rows in one step, the home page's map
// data asked at the start, photo grid downloaded once at the size shown, shoreline answers kept between layouts) plus site6.extra.js
// (the home page's header copy loses the side menu tab animation).
//   node fix/patch-min.js /home/claude/work/live/isg-site-a8a5a942.min.js fix/out fix/site6.patch.js --name isg-site
module.exports = require('./site4.patch.js').concat(require('./site6.extra.js'));

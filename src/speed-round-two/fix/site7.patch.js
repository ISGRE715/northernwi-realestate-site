// Main site script, round two of the speed pass as it is handed over the second time (2026-12-26 evening): site6.patch.js plus one
// guard for the home page, asked for by "Fix slow site on iPhones" (project files site-release/home-safari-scroll.md).
//
// The /wi/ featured areas code also runs on the home page, where its panel (k, .isg-wi-fa) is never put in the page. Its routine B()
// sizes the space under the /wi/ map for that panel, and with no panel it clears the map box's bottom padding. On the home page that
// padding is the space the phone layout holds for the search, office and map panel under the first screen (984 px at 393 wide,
// measured on the stored copy), so when B() ran after the last layout pass (its ResizeObserver fires once at the first drawn frame:
// a slow first visit, a tab opened in the background), the reviews printed over the panel. On the home page B() now does nothing.
// /wi/ is untouched: its map box never carries is-home.
//   node fix/patch-min.js <copy of js/isg-site-a8a5a942.min.js> <out dir> fix/site7.patch.js --name isg-site
module.exports = require('./site6.patch.js').concat([
  {
    why: 'home page: the /wi/ featured areas routine no longer clears the space held under the first screen',
    find: 'var B=function(){if(!k.parentNode||S){e.style.paddingBottom="";return}var t=N().svg.getBoundingClientRect().height,L=k.offsetTop+k.offsetHeight+48-t;',
    put: 'var B=function(){if(e.classList.contains("is-home")){return}if(!k.parentNode||S){e.style.paddingBottom="";return}var t=N().svg.getBoundingClientRect().height,L=k.offsetTop+k.offsetHeight+48-t;'
  }
]);

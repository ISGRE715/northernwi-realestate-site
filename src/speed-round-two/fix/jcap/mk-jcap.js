// Builds the new text of the Body box block isg-justify-cap from the live text, by exact text swaps.
//   node fix/jcap/mk-jcap.js
// In:  fix/jcap/isg-justify-cap.live.js   the live text between the script tags, as the page serves it (CRLF line ends)
// Out: fix/jcap/isg-justify-cap.new.js    the new text, same line ends
// The block must stay free of backslashes and of the three template openers the save strips or reads.
'use strict';
const fs = require('fs');
const path = require('path');
const live = fs.readFileSync(path.join(__dirname, 'isg-justify-cap.live.js'), 'utf8');
const NL = '\r\n';
const swaps = [
  {
    old: "  function run(){[].forEach.call(document.querySelectorAll('.pvc__ad'),function(a){window.ISG_FITADDR(a);});capAll();}" + NL,
    neu: [
      "  /* Home page on phones (2026-12-26). The phone layout there sets the top text like the paragraph under the search bar and",
      "     places the first screen by their heights, so a change made here moves the first screen. It used to follow on that",
      "     layout's own timer, up to three seconds later, after the page had shown. Now it follows at once, and only when",
      "     something here changed. This block then looks once more, because the layout may have handed the top text a new",
      "     spacing, and it stops as soon as a look changes nothing (three rounds at most; the last word is this block's). */",
      "  var HOME=location.pathname==='/',SEL='main p, .cbl__widget p, .isg-hsb__tx, .isg-wi-intro p, .isg-wi-intro';",
      "  function state(){var s='';[].forEach.call(document.querySelectorAll(SEL),function(p){s+=p.style.letterSpacing+'/'+p.style.textAlign+';';});return s;}",
      "  function home(){if(!HOME||window.innerWidth>=768)return;try{if(window.ISG_HOMEPHONE)window.ISG_HOMEPHONE.lay();}catch(e){}}",
      "  /* The office address in the home page's phone layout is sized by that layout's own function, so this block, the layout and",
      "     the home section all land on the same size. Before, each run here left it a hair different and the next pass put it back. */",
      "  function addr(a){var h=window.ISG_HOMEPHONE;if(HOME&&h&&h.addr&&window.innerWidth<768&&document.documentElement.classList.contains('isg-ph')&&a.closest&&a.closest('.isg-wi.is-home')){h.addr(a);return;}window.ISG_FITADDR(a);}",
      "  function run(){var i,s0;[].forEach.call(document.querySelectorAll('.pvc__ad'),addr);for(i=0;i<3;i++){s0=HOME?state():'';capAll();if(!HOME||state()===s0)return;home();}capAll();}",
      ""
    ].join(NL)
  },
  {
    old: "  var W0=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==W0){W0=window.innerWidth;soon();}});" + NL + "})();" + NL,
    neu: [
      "  var W0=window.innerWidth;window.addEventListener('resize',function(){if(window.innerWidth!==W0){W0=window.innerWidth;soon();}});",
      "  /* The home page's paragraph under the search bar is built by script after the page has loaded, and it is justified only",
      "     once the phone layout is on. The timers above reached it about 1.5 seconds after the load, often after the page had",
      "     shown: it lost a line in view, and the first screen moved (2026-12-26). It is set the moment both are there, and again",
      "     if its typeface arrives later (seen as a change in the width of a test line). Each time: this block, the phone",
      "     layout, this block again, because the top text takes its spacing from that paragraph and is then checked itself. */",
      "  if(HOME){var hn=0,hk='',hc=document.createElement('canvas').getContext('2d'),hi=0;",
      "    var ht=function(){",
      "      var p,c,k;",
      "      if(window.innerWidth>=768||!document.documentElement.classList.contains('isg-ph'))return false;",
      "      p=document.querySelector('.isg-wi.is-home .isg-hp .isg-hsb__tx');if(!p)return false;",
      "      c=getComputedStyle(p);hc.font=c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;",
      "      k=hc.measureText('Chequamegon Wisconsin 0123').width.toFixed(1)+'/'+p.getBoundingClientRect().width.toFixed(1);",
      "      if(k!==hk){hk=k;run();home();run();}",
      "      return true;",
      "    };",
      "    hi=setInterval(function(){if(++hn>240||window.innerWidth>=768||ht())clearInterval(hi);},50);",
      "    if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',ht);",
      "  }",
      "})();",
      ""
    ].join(NL)
  }
];
let out = live;
for (const s of swaps) {
  const n = out.split(s.old).length - 1;
  if (n !== 1) { console.error('swap text found ' + n + ' times, expected once: ' + s.old.slice(0, 70)); process.exit(1); }
  out = out.replace(s.old, () => s.neu);
}
const bad = [];
if (out.indexOf('\\') >= 0) bad.push('a backslash');
for (const t of ['{#', '{{', '{%', '</script']) if (out.indexOf(t) >= 0) bad.push(t);
if (/\r(?!\n)|[^\r]\n/.test(out)) bad.push('mixed line ends');
if (bad.length) { console.error('not allowed in a box block: ' + bad.join(', ')); process.exit(1); }
new Function(out);
fs.writeFileSync(path.join(__dirname, 'isg-justify-cap.new.js'), out);
const djb = (t) => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h * 33) ^ t.charCodeAt(i)) >>> 0; return ('0000000' + h.toString(16)).slice(-8); };
const lf = (t) => t.replace(/\r\n/g, '\n');
console.log('live  as served ' + live.length + ' ' + djb(live) + ' | line feeds only ' + lf(live).length + ' ' + djb(lf(live)));
console.log('new   as served ' + out.length + ' ' + djb(out) + ' | line feeds only ' + lf(out).length + ' ' + djb(lf(out)));

// Builds the home page phone block of the speed pass from the live text, by exact swaps, so every other character stays as it is.
//   node fix/homephone/mk.js            writes fix/homephone/isg-homephone-js.new.js and prints lengths and hashes
// Swaps:
//  1. the shoreline is traced once for a given map size and place, then remembered. The trace asks the map "is this point water?"
//     a few thousand times, each a full check of the Lake Superior outline, and the layout runs again and again while the page loads.
//  2. this layout no longer sets the gap above the office map. The home section's pass (isg-homesec-js, the second bridge(), phone
//     branch: col.style.marginTop='') cleared it four times a second, so the page under the first screen jumped 21px and back.
//  3. this layout ends by sizing the address exactly as that same pass does (from 15px, then ISG_FITADDR), so the pass that follows
//     changes nothing. Before, the address was 46px tall after this layout and 56px after the pass, on iPhones.
const fs = require('fs');
const path = require('path');
const djb = require('../../exp/djb.js');
const src = fs.readFileSync(path.join(__dirname, 'isg-homephone-js.live.js'), 'utf8');
const NL = src.indexOf('\r\n') >= 0 ? '\r\n' : '\n';
const swaps = [
  {
    why: 'trace the shoreline once per map size and place',
    find: "    var x,y,i,firstLand=sr.height,deep=0;" + NL +
      "    for(i=0;i<=12;i++){x=u.L+u.S*i/12;for(y=sr.top+2;y<sr.bottom;y+=3){if(!water(x,y))break;}firstLand=Math.min(firstLand,y-sr.top);}" + NL +
      "    for(i=0;i<=40;i++){x=pad+W*i/40;y=sr.bottom-2;while(y>sr.top&&!water(x,y))y-=4;deep=Math.max(deep,y+4-sr.top);}" + NL,
    put: "    var x,y,i,firstLand=sr.height,deep=0;" + NL +
      "    /* 2026-12-26, speed pass: the two traces below ask the map about a few thousand points, each a full check of the lake's" + NL +
      "       outline, and this layout runs many times while the page loads. The answer only depends on the map's size and place on" + NL +
      "       the screen, so it is kept and used again until one of those changes. */" + NL +
      "    function r2(v){return Math.round(v*100)/100;}" + NL +
      "    var gk=[vw,pad,W,r2(sr.width),r2(sr.height),r2(sr.left),r2(u.L),r2(u.S),Math.round(ctm.a*1e5),Math.round(ctm.d*1e5),r2(ctm.e-sr.left),r2(ctm.f-sr.top),(sup.getAttribute('d')||'').length,wib?(wib.getAttribute('d')||'').length:0].join('|');" + NL +
      "    if(lay.geo&&lay.geo.k===gk){firstLand=lay.geo.f;deep=lay.geo.d;}" + NL +
      "    else{" + NL +
      "    for(i=0;i<=12;i++){x=u.L+u.S*i/12;for(y=sr.top+2;y<sr.bottom;y+=3){if(!water(x,y))break;}firstLand=Math.min(firstLand,y-sr.top);}" + NL +
      "    for(i=0;i<=40;i++){x=pad+W*i/40;y=sr.bottom-2;while(y>sr.top&&!water(x,y))y-=4;deep=Math.max(deep,y+4-sr.top);}" + NL +
      "    lay.geo={k:gk,f:firstLand,d:deep};lay.traces=(lay.traces||0)+1;" + NL +
      "    }" + NL
  },
  {
    why: 'the gap above the office map is left to the home section, which cleared it again four times a second',
    find: "    if(st.next==='col')gapTo(col,tw,ge+SAFE);" + NL,
    put: "    /* 2026-12-26: the gap above the office map is no longer set here. The home section's own pass (isg-homesec-js, four times a" + NL +
      "       second while the page loads, and after a scroll) clears it again every time, so the map and everything under it dropped" + NL +
      "       21px after each run of this layout and came back a moment later. The page always settled on the home section's gap," + NL +
      "       and it keeps that one. */" + NL
  },
  {
    why: 'the address is sized last the way the home section sizes it, so that pass finds nothing to change',
    find: "    window.dispatchEvent(new Event('scroll'));" + NL +
      "    lay.last={",
    put: "    /* 2026-12-26: the home section's own pass sizes the address again a moment after this layout: from 15px, beside the logo" + NL +
      "       at the size it ends at here. The two answers differed (by a hair everywhere, and by 10px of height on iPhones, where the" + NL +
      "       logo is shrunk after the address was sized), so the address grew and shrank after every run of this layout. The same" + NL +
      "       sizing is done here, last, and that pass finds nothing to change. */" + NL +
      "    if(lg&&adt)addrFit(adt);" + NL +
      "    window.dispatchEvent(new Event('scroll'));" + NL +
      "    lay.last={"
  },
  {
    why: 'the address sizing, as one function',
    find: "  function hook(){" + NL,
    put: "  /* 2026-12-26: the office address on phones, sized step for step as the home section's pass sizes it (isg-homesec-js, second" + NL +
      "     bridge(), phone branch), so every script that sizes it lands on the same answer. Used at the end of lay() and by" + NL +
      "     isg-justify-cap. */" + NL +
      "  function addrFit(adt){if(!adt||!adt.isConnected)return;adt.style.fontSize='15px';adt.style.lineHeight='1.45';adt.style.marginTop='0px';adt.style.setProperty('text-align','left','important');adt.style.setProperty('text-align-last','auto','important');var rgB=document.createRange();rgB.selectNodeContents(adt);var awB=rgB.getBoundingClientRect().width,lwB=adt.getBoundingClientRect().width;adt.style.whiteSpace='nowrap';if(awB>20&&lwB>awB){adt.style.fontSize=(Math.floor(Math.min(26,15*lwB/awB)*100)/100)+'px';}adt.style.removeProperty('text-align');adt.style.removeProperty('text-align-last');if(window.ISG_FITADDR)ISG_FITADDR(adt);}" + NL +
      "  function hook(){" + NL
  },
  {
    why: 'the address sizing is offered to isg-justify-cap',
    find: "  window.ISG_HOMEPHONE={lay:lay};",
    put: "  window.ISG_HOMEPHONE={lay:lay,addr:addrFit};"
  },
  {
    // Found 12/26 evening by the walk of site rule 169 at 393 wide in Safari's engine: the top text was spread with word gaps of
    // 1.6em in every load with round two's text gap block, which calls this layout right after it tightens that text.
    why: 'the top text keeps the spacing the text gap block gave it',
    find: "    ['font-family','font-size','font-weight','line-height','letter-spacing'].forEach(function(k){p.style.setProperty(k,s.getPropertyValue(k),'important');});" + NL,
    put: "    ['font-family','font-size','font-weight','line-height'].forEach(function(k){p.style.setProperty(k,s.getPropertyValue(k),'important');});" + NL +
      "    /* 2026-12-26: the letter spacing is no longer set over a paragraph the text gap block (isg-justify-cap) has tightened." + NL +
      "       That block draws the top text a little tighter where its word gaps would open wide, and marks it: data-isg-jl holds the" + NL +
      "       spacing it goes back to. This layout set the office paragraph's spacing over it on every run, so the wide gaps came" + NL +
      "       back until that block's next pass, and stayed whenever this layout ran last. A marked paragraph keeps its spacing" + NL +
      "       here; only the spacing it goes back to follows the office paragraph. */" + NL +
      "    var lsp=s.getPropertyValue('letter-spacing');" + NL +
      "    if(p.hasAttribute('data-isg-jl'))p.setAttribute('data-isg-jl',lsp);else p.style.setProperty('letter-spacing',lsp,'important');" + NL
  }
];
let out = src;
for (const s of swaps) {
  const n = out.split(s.find).length - 1;
  if (n !== 1) { console.error('swap "' + s.why + '" found ' + n + ' times; nothing written'); process.exit(1); }
  out = out.split(s.find).join(s.put);
  console.log('swap ok: ' + s.why + ' (+' + (s.put.length - s.find.length) + ' characters)');
}
for (const bad of ['\\', '</script', '{#', '{{', '{%']) if (out.indexOf(bad) >= 0) { console.error('the new block holds ' + JSON.stringify(bad)); process.exit(1); }
try { new Function(out); } catch (e) { console.error('the new block does not parse: ' + e.message); process.exit(1); }
const file = path.join(__dirname, 'isg-homephone-js.new.js');
fs.writeFileSync(file, out);
const lf = (t) => t.split('\r\n').join('\n');
console.log('live: ' + src.length + ' characters, djb2 ' + djb(src) + ' (line feeds only: ' + lf(src).length + ', ' + djb(lf(src)) + ')');
console.log('new:  ' + out.length + ' characters, djb2 ' + djb(out) + ' (line feeds only: ' + lf(out).length + ', ' + djb(lf(out)) + ') -> ' + file);

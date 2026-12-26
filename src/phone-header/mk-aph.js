#!/usr/bin/env node
// Builds the new phone header block from the stored one by exact text swaps, so the rest of the block stays byte for byte.
//   node mk-aph.js <stored block> <new block>
const fs = require('fs');
const [src, dst] = process.argv.slice(2);
let s = fs.readFileSync(src, 'utf8');
const swaps = [];
const swap = (name, from, to) => {
  const n = s.split(from).length - 1;
  if (n !== 1) throw new Error(name + ': found ' + n + ' times, expected once');
  s = s.replace(from, () => to);
  swaps.push(name);
};

// 1. the fixed rules that read a pass's variables
swap('probe rules',
`    A+'.isg-aph-t.isg-aph-t2{white-space:normal;text-wrap:balance}'+
    '}';`,
`    A+'.isg-aph-t.isg-aph-t2{white-space:normal;text-wrap:balance}'+
    /* a pass in the making: each of its rules is a variable on the element, read here (see put) */
    A+'body:not(#isg-x) .isg-p-ml{margin-left:var(--isg-p-ml) !important}'+
    A+'body:not(#isg-x) .isg-p-mt{margin-top:var(--isg-p-mt) !important}'+
    A+'body:not(#isg-x) .isg-p-mb{margin-bottom:var(--isg-p-mb) !important}'+
    A+'body:not(#isg-x) .isg-p-fs{font-size:var(--isg-p-fs) !important}'+
    A+'body:not(#isg-x) .isg-p-fw{font-weight:var(--isg-p-fw) !important}'+
    A+'body:not(#isg-x) .isg-p-ls{letter-spacing:var(--isg-p-ls) !important}'+
    A+'body:not(#isg-x) .isg-p-ws{white-space:var(--isg-p-ws) !important}'+
    A+'body:not(#isg-x) #isg-sec-hero .isg-stats.isg-p-pd .isg-x>*{padding:var(--isg-p-pd) !important}'+
    '}';`);

// 2. how a rule is written
swap('rule writer',
`  /* every size and offset lives in one style element of our own, so no other script can wipe it */
  var dyn=document.createElement('style');dyn.id='isg-aph-dyn';document.head.appendChild(dyn);
  var R={};
  function put(k,v){if(v)R[k]=v;else delete R[k];var t='';for(var q in R)t+=R[q];dyn.textContent=t?'@media (max-width:767px){'+t+'}':'';}
  function rule(c,d){return 'html.isg-aph body:not(#isg-x) .'+c+'{'+d+'}';}
`,
`  /* every size and offset still ends up in one style element of our own, so no other script can wipe it. That element is
     written once per pass at most, and only when its text changed (2026-12-25): Safari restyles the whole page every time a
     style element is rewritten, about 65 ms a time on a lake page, and a pass used to try its sizes by rewriting it, about
     70 times a pass and 620 times while one lake page loaded. In Safari's engine that page took 26 s to load and stood still
     for most of a minute; Android was fine.
     While a pass runs, each rule is a variable on its own element, read by the fixed isg-p- rules above, which costs next to
     nothing. A rule kept in the style element names its class with -c on the end; that class is on the element only between
     passes. The sizes and offsets come out the same as before. */
  var dyn=document.createElement('style');dyn.id='isg-aph-dyn';document.head.appendChild(dyn);
  var R={},LIVE='',PASS=0,EL={},HO={},NP=0,NS=0,NW=0,NH=0;
  var PV={'margin-left':'ml','margin-top':'mt','margin-bottom':'mb','font-size':'fs','font-weight':'fw','letter-spacing':'ls','white-space':'ws','padding':'pd'};
  var PK={'isg-aph-kw':['margin-left','margin-top'],'isg-aph-tw':['margin-left','margin-top'],'isg-aph-tb':['margin-bottom'],'isg-aph-xw':['margin-top'],
    'isg-aph-kf':['font-size','letter-spacing','white-space'],'isg-aph-tf':['font-size','font-weight','white-space'],'isg-aph-cp':['padding']};
  /* rule k as it stands in R, shown on its element through variables */
  function show(k){
    var e=EL[k],ps=PK[k],v=R[k],w={},d,i,j,s,h;if(!e||!ps)return;h=HO[k]||e;
    if(v){d=v.slice(v.indexOf('{')+1,v.lastIndexOf('}')).split(';');for(i=0;i<d.length;i++){j=d[i].indexOf(':');if(j>0)w[d[i].slice(0,j).trim()]=d[i].slice(j+1).split('!')[0].trim();}}
    for(i=0;i<ps.length;i++){s='isg-p-'+PV[ps[i]];
      if(w[ps[i]]!=null){if(h.style.getPropertyValue('--'+s)!==w[ps[i]])h.style.setProperty('--'+s,w[ps[i]]);if(!e.classList.contains(s))e.classList.add(s);}
      else if(e.classList.contains(s))e.classList.remove(s);}
  }
  function save(){var t='';for(var q in R)t+=R[q];t=t?'@media (max-width:767px){'+t+'}':'';if(t!==LIVE){dyn.textContent=t;LIVE=t;NW++;}}
  function put(k,v){if(v)R[k]=v;else delete R[k];if(!PASS||(v&&!PK[k]))save();else show(k);}
  function rule(c,d){return 'html.isg-aph body:not(#isg-x) .'+c+'-c{'+d+'}';}
  /* a pass begins: the kept rules step aside (their -c class comes off) and stand in as variables, so nothing changes on screen */
  function begin(P){
    if(PASS++)return;
    var k,o,i;for(k in PK){o=document.getElementsByClassName(k+'-c');for(i=o.length-1;i>=0;i--)o[i].classList.remove(k+'-c');}
    EL={'isg-aph-kw':P.k,'isg-aph-tw':P.t,'isg-aph-tb':P.t,'isg-aph-xw':P.x,'isg-aph-kf':P.kt,'isg-aph-tf':P.h1,'isg-aph-cp':EL['isg-aph-cp']};
    HO={'isg-aph-kf':P.k,'isg-aph-tf':P.t};
    for(k in R)show(k);
  }
  /* a pass ends: its rules go into the style element and take over from the variables */
  function end(){
    if(--PASS)return;
    var k,e,i,ps;save();
    for(k in PK){e=EL[k];if(!e)continue;if(R[k])e.classList.add(k+'-c');ps=PK[k];for(i=0;i<ps.length;i++)e.classList.remove('isg-p-'+PV[ps[i]]);}
  }
  /* what the last pass was worked out from: the window, the header and its logo, the title's lines and the blocks around them.
     While none of it has moved, another pass would only give the same answer, so it is skipped. Seven timers ask for a pass,
     and other scripts ask too: about 11 times while one lake page loaded (2026-12-25). Fonts in, page loaded and the last
     timer always get a full pass. Anything new that a pass reads goes in here too */
  function sig(P){
    var sy=window.scrollY,r=document.createRange(),o,ai=window.ISG&&window.ISG.AREA_IMG,pk=location.pathname,
      a=[window.innerWidth,document.documentElement.clientWidth,ST?1:0,window.ISG_AREAFOLD?1:0,window.ISG_WIFOLD?1:0,ai?String(ai[pk]||ai[pk+'/']||1):0];
    function box(e,pg){if(!e){a.push('-');return;}var b=e.getBoundingClientRect();a.push(Math.round(b.left*2),pg===2?0:Math.round((b.top+(pg?sy:0))*2),Math.round(b.width*2),Math.round(b.height*2));}
    function txt(e){if(!e){a.push('-');return;}r.selectNodeContents(e);var b=r.getBoundingClientRect();a.push(e.textContent,Math.round(b.width*2),Math.round(b.height*2));}
    box(P.hd);box(P.im);box(P.k,1);box(P.t,1);box(P.x,1);txt(P.kt);txt(P.h1);
    if(LAKE||WI){o=P.t.nextElementSibling;box(o,1);a.push(o?getComputedStyle(o).marginTop:'');}
    if(!LAKE)a.push(Math.round(Math.min(window.innerHeight,(window.visualViewport&&window.visualViewport.height)||1e9)));
    if(!LAKE&&!WI){
      box(document.querySelector('#isg-sec-hero .isg-afb'),1);
      box(document.querySelector('#isg-sec-hero .isg-aph-pho,#isg-sec-hero .isg-aph-hm,#isg-sec-hero .isg-stats.isg-aph-st'),1);
      o=document.querySelector('#isg-sec-hero .isg-heroph');a.push(o?getComputedStyle(o).backgroundImage:'');
      a.push(document.querySelector('#isg-sec-hero .isg-heromap')||document.querySelector('#isg-sec-map .isg-maplist-map')?1:0,document.querySelector('#isg-sec-hero .isg-stats')?1:0);
      /* the page's own fit of this column (isg-area-fold) also runs by itself: its sizes and marks sit on the column, and it wraps the
         text around the side menu tab. How far down the screen the tab sits is left out: it moves with a phone's address bar */
      o=P.x.parentNode;a.push(o.className,o.getAttribute('style')||'');box(document.querySelector('a.isg-ham'),2);
    }
    return a.join('|');
  }
`);

swap('clear', `  function clr(){de.classList.remove('isg-aph','isg-aph-on');R={};put('x','');hmback();`,
  `  function clr(){de.classList.remove('isg-aph','isg-aph-on');R={};put('x','');st.sig='';hmback();`);

// 3. one line fit: same answer, a handful of tries
swap('one line fit',
`  function fitp(el,c,start,max,min,extra){
    if(!el)return start;el.classList.add(c);
    var fs=start,r=document.createRange();
    for(var i=0;i<60;i++){put(c,rule(c,'font-size:'+fs+'px !important'+(typeof extra==='function'?extra(fs):extra||'')));r.selectNodeContents(el);if(r.getBoundingClientRect().width<=max||fs<=min)break;fs-=0.5;}
    return fs;
  }
`,
`  /* the largest size, from top down to low in half pixels, that passes ok(); low itself when none does. The same answer as trying
     every size in turn, in a handful of tries: among sizes that share one weight a smaller one passes whenever a larger one does,
     so those are halved; a lighter weight higher up is always tried first */
  function pick(top,low,same,set,ok){
    var hi=Math.round(top*2),en=Math.round(low*2),lo,a,b,m;
    while(hi>en){
      lo=hi;while(lo-1>en&&same((lo-1)/2)===same(hi/2))lo--;
      set(hi/2);if(ok())return hi/2;
      if(lo<hi){set(lo/2);if(ok()){a=hi;b=lo;while(a-b>1){m=(a+b)>>1;set(m/2);if(ok())b=m;else a=m;}set(b/2);return b/2;}}
      hi=lo-1;
    }
    set(en/2);return en/2;
  }
  function fitp(el,c,start,max,min,extra){
    if(!el)return start;el.classList.add(c);
    var r=document.createRange(),ex=function(f){return typeof extra==='function'?extra(f):extra||'';};
    return pick(start,min,ex,function(f){put(c,rule(c,'font-size:'+f+'px !important'+ex(f)));},function(){r.selectNodeContents(el);return r.getBoundingClientRect().width<=max;});
  }
`);

// 4. the pass: skipped when nothing moved, and wrapped so its rules are kept once at the end
swap('pass head',
`  function lay(){
    var P=parts();if(!P)return;
    if(window.innerWidth>767){clr();st.ok=0;return;}
    var y0=window.scrollY;
`,
`  function lay(force){
    var P=parts(),q,same;if(!P)return;
    if(window.innerWidth>767){clr();st.ok=0;return;}
    q=st.P;same=st.ok&&q&&q.k===P.k&&q.t===P.t&&q.x===P.x&&q.h1===P.h1&&q.kt===P.kt&&q.im===P.im;
    /* never while the page is scrolled (2026-12-25): a pass made there comes out different from one made at the top, because the
       page's own fit wraps the text around the side menu tab where the tab sits on the page at that moment. A town page swapped a
       photo in and shrank its text that way, and kept it after the scroll back up. While the fit made at this width stands, a pass
       asked for down the page waits, and is made by the first call or scroll that finds the page exactly at the top. Exactly: an
       iPhone pulls the page past its top and lets it spring back, and the tab does not ride along, so that counts as scrolled too */
    if(!PASS&&same&&window.scrollY!==0&&st.w===window.innerWidth&&st.cw===de.clientWidth){NH++;st.due=force===true?2:(st.due||1);on();return;}
    if(force!==true&&st.due!==2&&!PASS&&same&&st.sig&&sig(P)===st.sig){NS++;st.due=0;on();return;}
    NP++;begin(P);
    try{lay0(P);}finally{end();}
    /* a pass that had to be made down the page (the first one, or the width changed) is made again at the top */
    if(!PASS&&st.ok){st.sig=sig(P);st.w=window.innerWidth;st.cw=de.clientWidth;st.due=window.scrollY!==0?2:0;}
  }
  function lay0(P){
    var y0=window.scrollY;
`);

// 4b. back at the top, a pass that waited is made before the screen is drawn
swap('top redo',
`  window.addEventListener('scroll',function(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;on();});},{passive:true});
`,
`  window.addEventListener('scroll',function(){if(rq)return;rq=1;requestAnimationFrame(function(){rq=0;var d=st.due;
    if(d&&window.scrollY===0){st.due=0;try{lay(d===2);}catch(e){}}
    on();});},{passive:true});
`);

// 5. two line fit: same answer, a handful of tries
swap('two line fit',
`      var f2=38;put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f2+'px !important'+wt(f2)));
      for(var j=0;j<40;j++){
        var hb=(P.k||P.t).getBoundingClientRect().top,he=P.t.getBoundingClientRect().bottom;
        var lines=Math.round(P.h1.getBoundingClientRect().height/parseFloat(getComputedStyle(P.h1).lineHeight));
        if((lines<=2&&he-hb<=S)||f2<=18)break;
        f2-=0.5;put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f2+'px !important'+wt(f2)));
      }
`,
`      pick(38,18,wt,function(f){put('isg-aph-tf',rule('isg-aph-tf','font-size:'+f+'px !important'+wt(f)));},function(){
        var hb=(P.k||P.t).getBoundingClientRect().top,he=P.t.getBoundingClientRect().bottom;
        var lines=Math.round(P.h1.getBoundingClientRect().height/parseFloat(getComputedStyle(P.h1).lineHeight));
        return lines<=2&&he-hb<=S;
      });
`);

// 6. the stat rows' padding rule follows the same scheme
swap('stat padding',
`if(add>0){put('isg-aph-cp','html.isg-aph body:not(#isg-x) #isg-sec-hero .isg-stats.isg-aph-st .isg-x>*{padding:'+(16+add)+'px 0 !important}');free=room();}`,
`if(add>0){EL['isg-aph-cp']=blk;put('isg-aph-cp','html.isg-aph body:not(#isg-x) #isg-sec-hero .isg-stats.isg-aph-cp-c .isg-x>*{padding:'+(16+add)+'px 0 !important}');free=room();}`);

// 7. fonts in, page loaded and the last timer are the moments a full pass always runs
swap('starts',
`  function go(){W=window.innerWidth;try{lay();}catch(e){}}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);
  [0,300,900,2000,4000,7000,11000].forEach(function(ms){setTimeout(go,ms);});
  window.addEventListener('load',go);
`,
`  function go(f){W=window.innerWidth;try{lay(f===true);}catch(e){}}
  function full(){go(true);}
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(full);
  /* the last timed pass is always made, as every one of them used to be; the earlier ones only when something moved */
  [0,300,900,2000,4000,7000].forEach(function(ms){setTimeout(go,ms);});setTimeout(full,11000);
  window.addEventListener('load',full);
`);

// 8. how many passes ran, how many were skipped, how often the style element was written: for anyone testing this later
swap('counts', `  window.ISG_APH={lay:lay,get st(){return st;}};`,
  `  window.ISG_APH={lay:lay,get st(){return st;},get n(){return {run:NP,skip:NS,held:NH,save:NW};}};`);

// test builds only (--debug): keep what made each pass run
if (process.argv.includes('--debug')) {
  swap('debug', `    NP++;begin(P);`,
    `    (window.__aphLog=window.__aphLog||[]).push({t:Math.round(performance.now()),force:force===true,pass:PASS,had:st.sig||'',now:st.ok?sig(P):'',who:(new Error().stack||'').split(String.fromCharCode(10)).slice(2,5).join(' < ')});NP++;begin(P);`);
}

// checks
new Function(s);
if (s.indexOf('\\') >= 0) throw new Error('backslash in the new block');
for (const bad of ['{{', '{%', '{#']) if (s.indexOf(bad) >= 0) throw new Error('twig mark ' + bad + ' in the new block');
fs.writeFileSync(dst, s);
console.log('swaps:', swaps.join(', '));
console.log('stored', fs.readFileSync(src, 'utf8').length, 'chars, new', s.length, 'chars');

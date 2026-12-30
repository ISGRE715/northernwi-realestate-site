/* Bottom menus of the full screen /wi/ map on phones and tablets (2026-12-29).
   Two buttons, where and what. Counties: a county opens to its zip codes and the map goes there. Explore: one page a kind, for the county
   or zip picked on the left. The /wi/ block (isg-wi-fold) opens this with its own controls (api), and keeps the map, the card and the drawing.
   Places come from Mapbox when they are looked at and are never stored in our files. */
(function(){
var W=window,D=document;if(W.isgWiMenus){return}
var CSS='.isg-wim,.isg-wim *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}.isg-wim{position:fixed;left:0;right:0;bottom:0;z-index:2147483001;color:#000;background:#fff;font-family:Roboto,Arial,sans-serif;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-text-size-adjust:100%;text-size-adjust:100%;}.isg-wim button{border:0;border-radius:0;margin:0;box-shadow:none;cursor:pointer;touch-action:manipulation;text-transform:none;letter-spacing:0;min-height:0;}.isg-wim__bar{position:relative;z-index:2;display:flex;background:#fff;border-top:1px solid #d6d6d6;padding-bottom:env(safe-area-inset-bottom,0px);}.isg-wim button.isg-wim__tab{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;gap:10px;height:54px;padding:0 14px;background:#fff;color:#000;font:600 13px/1.1 Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;}.isg-wim__tab span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 0;}.isg-wim button.isg-wim__tab+button.isg-wim__tab{border-left:1px solid #d6d6d6;}.isg-wim__tab:after{content:"";flex:none;width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(2px) rotate(-135deg);transition:transform .25s ease;}.isg-wim button.isg-wim__tab[aria-expanded="true"]{background:#283362;color:#fff;}.isg-wim__tab[aria-expanded="true"]:after{transform:translateY(-2px) rotate(45deg);}.isg-wim__pn{position:absolute;z-index:1;left:0;right:0;bottom:100%;height:var(--pn,44vh);background:#fff;visibility:hidden;clip-path:inset(100% 0 0 0);transition:clip-path .28s cubic-bezier(.3,.7,.2,1),visibility 0s linear .28s;}.isg-wim__pn.is-on{visibility:visible;clip-path:inset(0);transition:clip-path .28s cubic-bezier(.3,.7,.2,1),visibility 0s;}.isg-wim__clip{position:absolute;left:0;right:0;bottom:100%;height:var(--pn,44vh);pointer-events:none;}.isg-wim__clip>.isg-wim__pn{bottom:0;pointer-events:auto;}.isg-wim__sc{height:100%;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;}.isg-wim button.isg-wim__r{display:flex;width:100%;align-items:center;gap:12px;min-height:48px;padding:6px 16px;background:#fff;color:#000;font:400 16px/1.3 Roboto,Arial,sans-serif;text-align:left;border-bottom:1px solid #eee;touch-action:pan-y;}.isg-wim__r span{flex:1 1 auto;min-width:0;}.isg-wim__r small{display:block;margin-top:2px;font-size:13px;line-height:1.3;color:#686672;}.isg-wim__r em{flex:none;font-style:normal;font-size:14px;color:#686672;font-variant-numeric:tabular-nums;white-space:nowrap;}.isg-wim__r em{text-align:right;}.isg-wim__r em small{text-align:right;}.isg-wim button.isg-wim__r.is-on{background:#0C0F24;color:#fff;}.isg-wim__r.is-on em,.isg-wim__r.is-on small{color:#fff;}.isg-wim button.isg-wim__r.is-on:has(+.isg-wim__mo){border-bottom-color:#0C0F24;}.isg-wim__mo{padding:2px 16px 14px;background:#0C0F24;color:#fff;font:400 14px/1.3 Roboto,Arial,sans-serif;}.isg-wim__fs{display:flex;justify-content:space-between;padding:0 0 10px;}.isg-wim__fs span:last-child{font-weight:500;}.isg-wim a.isg-wim__go{display:flex;align-items:center;justify-content:center;min-height:44px;padding:8px 12px;background:#fff;color:#0C0F24;font:500 14px/1.25 Roboto,Arial,sans-serif;letter-spacing:.06em;text-align:center;text-transform:uppercase;text-decoration:none;}.isg-wim button.isg-wim__co{min-height:54px;font:600 17px/1.2 Manrope,sans-serif;}.isg-wim__co:after{content:"";flex:none;width:8px;height:8px;margin:0 4px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:translateY(-2px) rotate(45deg);transition:transform .25s ease;}.isg-wim__co[aria-expanded="true"]:after{transform:translateY(2px) rotate(-135deg);}.isg-wim button.isg-wim__co[aria-expanded="true"]{position:sticky;top:0;z-index:1;background:#0C0F24;color:#fff;border-bottom-color:#0C0F24;}.isg-wim__co[aria-expanded="true"] em{color:#fff;}.isg-wim__zs{display:grid;grid-template-rows:0fr;transition:grid-template-rows .28s cubic-bezier(.3,.7,.2,1);}.isg-wim__zs.is-on{grid-template-rows:1fr;}.isg-wim__zs>div{overflow:hidden;min-height:0;visibility:hidden;transition:visibility 0s linear .28s;}.isg-wim__zs.is-on>div{visibility:visible;transition:none;}.is-q .isg-wim__zs,.is-q .isg-wim__zs>div{transition:none !important;}.isg-wim__zs button.isg-wim__r{padding-left:32px;}.no-n .isg-wim__zs em.is-n{display:none;}.isg-wim__zs em.is-z{color:#686672;}.isg-wim__zs em.is-n{min-width:30px;text-align:right;color:#000;}.isg-wim__zs .is-on em.is-n,.isg-wim__zs .is-on em.is-z{color:#fff;}.isg-wim__ex{display:flex;flex-direction:column;}.isg-wim__hd{flex:none;display:flex;align-items:center;gap:10px;padding:8px 0 0;}.isg-wim button.isg-wim__ar{position:relative;flex:0 0 30px;width:30px;height:46px;padding:0;display:flex;align-items:center;justify-content:center;background:#eee;color:#0C0F24;}.isg-wim__ar:after{content:"";position:absolute;inset:0 -9px;}.isg-wim__ar svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:1.9;}.isg-wim__nm{position:relative;flex:1 1 0;min-width:0;display:flex;gap:0 28px;overflow-x:auto;overscroll-behavior-x:contain;touch-action:pan-x;scrollbar-width:none;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%);mask-image:linear-gradient(to right,transparent 0,#000 44px,#000 calc(100% - 44px),transparent 100%);}.isg-wim__nm:before,.isg-wim__nm:after{content:"";flex:0 0 50%;}.isg-wim__nm::-webkit-scrollbar,.isg-wim__pg::-webkit-scrollbar{display:none;}.isg-wim .isg-wim__nm button{flex:0 0 auto;height:46px;padding:0;background:none;color:#686672;font:500 15px/1.2 Roboto,Arial,sans-serif;letter-spacing:.09em;text-transform:uppercase;white-space:nowrap;touch-action:pan-x;}.isg-wim .isg-wim__nm button.is-on{color:#000;}.isg-wim__ds{flex:none;display:flex;align-items:center;justify-content:center;gap:8px;height:18px;margin-top:-8px;padding-bottom:4px;}.isg-wim__ds i{width:6px;height:6px;border-radius:50%;background:#b9b9c0;}.isg-wim__ds i.is-on{background:#0C0F24;}.isg-wim__pg{flex:1 1 auto;min-height:0;display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;touch-action:pan-x pan-y;scrollbar-width:none;border-top:1px solid #eee;}.isg-wim__p{position:relative;flex:0 0 100%;min-width:0;overflow-y:auto;overscroll-behavior-y:contain;scroll-snap-align:start;scroll-snap-stop:always;touch-action:pan-x pan-y;}.isg-wim__p button.isg-wim__r{touch-action:pan-x pan-y;}.isg-wim__p h4{margin:0;padding:12px 16px 7px;background:#eee;color:#000;font:600 13px/1.2 Manrope,sans-serif;letter-spacing:.06em;text-align:left;text-transform:none;}.isg-wim__p p{margin:0;padding:18px 16px;font:400 15px/1.5 Roboto,Arial,sans-serif;color:#000;text-align:left;}.isg-wim__p p.is-src{padding:12px 16px 16px;font-size:12px;color:#686672;}.isg-wim__hit{position:absolute;inset:0;z-index:5;touch-action:none;}.isg-wim button:focus-visible{outline:2px solid #3d6a9e;outline-offset:-3px;}@media (min-width:600px){.isg-wim__p>div{max-width:760px;margin:0 auto;}}@media (max-height:480px){.isg-wim button.isg-wim__tab{height:46px;}.isg-wim__mo{display:flex;align-items:center;gap:20px;padding:0 16px 8px;}.isg-wim__fs{flex:none;gap:10px;padding:0;}.isg-wim a.isg-wim__go{flex:1 1 auto;min-height:38px;padding:4px 12px;}}@media (prefers-reduced-motion:reduce){.isg-wim *,.isg-wim *:after{transition:none !important;}}.isg-wim__ex.is-one .isg-wim__ar,.isg-wim__ex.is-one .isg-wim__ds{visibility:hidden;}.isg-wim__sc{scroll-padding-top:56px;}.isg-wim-on .isg-pinch{visibility:hidden !important;}';
var st=D.createElement('style');st.id='isg-wim-css';st.textContent=CSS;D.head.appendChild(st);
function el(t,c,p,x){var e=D.createElement(t);if(c){e.className=c}if(x!=null){e.textContent=x}if(p){p.appendChild(e)}if(t==='button'){e.type='button'}return e}
function I(){return W.ISG}
function cap(s){return s.split('-').map(function(w){return w.charAt(0).toUpperCase()+w.slice(1)}).join(' ')}
function cname(c){return cap(c.replace('-county',''))+' County'}
function calm(a){return a&&a===a.toUpperCase()?a.replace(/[A-Z]{3,}/g,function(w){return w.charAt(0)+w.slice(1).toLowerCase()}):a}
/* the /wi/ map's own projection */
function xy(lng,lat){var p=I().WI&&I().WI.pj||[-92.9294,47.11,0.692773,449.2745710571165,0,0];return [(lng-p[0])*p[2]*p[3]-p[4],(p[1]-lat)*p[3]-p[5]]}
function ll(x,y){var p=I().WI&&I().WI.pj||[-92.9294,47.11,0.692773,449.2745710571165,0,0];return [(x+p[4])/(p[2]*p[3])+p[0],p[1]-(y+p[5])/p[3]]}

/* name, Mapbox categories, names to keep, names to drop. The store rules are the Area Map's own (src/community/area-map.js). */
var KINDS=[['Lakes'],['Subdivisions'],
  ['Attractions',{museum:[null,/party|cabin|kenke|newsletter|research|preservation|explorations|town hall|washburn county hist/i],
    tourist_attraction:[/museum|lighthouse|visitor center|overlook|falls(?! parking)|national lakeshore|fishery|mural walk|alpaca|hideaway|welcome center|state park|\bzoo\b|wildlife|casino/i,/parking|\bsign$|contact station|marker|explorations|washburn county hist/i],
    ski_area:[/\bski\b|^mount |^mt\b|whitecap|resort/i,/trailhead|warming|rental/i]}],
  ['Parks and Beaches',{park:[/\bpark\b|beach|falls$|recreation area|national forest|state forest|wilderness|picnic|hatchery|nature center|caves|refuge/i,/^(county )?park$|ball ?(park|field)|courts?\b|playground|play area|play park|school|pool\b|aquatic|splash|library|airport|office|archery|league|\bramp\b|launch|bike|pickle|\bsign\b|annex|fairground|tractor|natural area|skate|stadium|parking|dog park|kiddie|\brv\b|camp|headquarters|trailhead|pavilion|sugarbush|public access|flowage$|museum|landing$|complex|echo dells|beaver hollow/i],beach:[null,/museum|resort|campground/i]}],
  ['Dining',{restaurant:[null,/cafeteria|ball ?park|nutrition|food truck|^schwank$|^windsor$|synergy|hunt brothers|\bmeats\b|closet|economart|catering$/i]}],
  ['Groceries',{supermarket:[null,/sugar ?bush|bison|supply|restaurant|glacier lakes|midland services|last stand|dollar|garden|tastes of|^kroger|ice machine|salsa|farm stand|produce stand/i]}],
  ['Golf',{golf_course:[null,/driving range|maintenance|mini|disc/i]}],
  ['Marinas',{marina:[/marina/i,/park|association|storage/i]}],
  ['Gas',{gas_station:[null,/lp gas|^atm|petroleum/i]}],
  ['Hardware',{hardware_store:[/hardware|hank|true value|do it best|fleet|lumber|building center|home center|harbor freight|northern tool|menards|home depot|lowe.?s/i,/bissell|rug doctor|re-?builders/i]}],
  ['Hospitals',{hospital:[/hospital|medical center/i,/emergency|animal|veterinar|pet |bayfield county memorial|urgent care|:| md$|stroke|sleep|pathology|behavioral|trauma/i]}]];
var MOVED={'5159n|winter':[-91.0117,45.8217],'11602|presque isle':[-89.7290,46.2441],'11679|grantsburg':[-92.5835,45.7714]},NEVER=/smoke ?shop|tobacco|vape|vapor|cigar|liquor/i;
function rank(n){return /^(hardware hank|ace hardware)$/i.test(n)?1:/^true value$/i.test(n)?2:/^do it best/i.test(n)?3:/^(bp|amoco|cenex|citgo.*|mobil|shell|sunoco|exxon|marathon|holiday station.*)$|gas station$|^circle k/i.test(n)?2:/^flambeau/i.test(n)?3:/^er -|memorial|sacred heart|maintenance|storage/i.test(n)?2:/^(essentia|aspirus|tamarack|marshfield)/i.test(n)?-1:0}
function door(p){var m=String(p.address||'').match(/^[A-Z]*[0-9]+[A-Z]?(?![A-Za-z])/i);return m?m[0].toLowerCase()+'|'+(p.place_formatted||'').split(',')[0].toLowerCase():''}

/* Mapbox takes about ten searches a second and refuses the rest, so nine go out at once and then nine a second, the page being
   looked at first, and a refused one is asked again. Answers are kept for this visit only. */
var mem={},wait=[],busy=0,hits=[],hold=0,tick=0,want=null;
function ask(url,c,id){return new Promise(function(ok,no){wait.push({u:url,c:c,id:id,ok:ok,no:no,n:0});next()})}
function next(){while(!tick&&busy<10&&wait.length){var t=Date.now(),d,n=0,i;hits=hits.filter(function(h){return h>t-1050});d=Math.max(hold-t,hits.length>8?hits[0]+1051-t:0);
  if(d>0){tick=setTimeout(function(){tick=0;next()},d);return}
  for(i=0;want&&i<wait.length;i++){if(want(wait[i].c)){n=i;break}}
  hits.push(t);busy++;send(wait.splice(n,1)[0])}}
function send(q){fetch(q.u).then(function(r){if(r.status===429||r.status>=500){throw 0}if(!r.ok){throw 1}return r.json()}).then(q.ok,function(e){if(e!==1&&q.n++<3){hold=Date.now()+500*q.n;wait.unshift(q)}else{q.no(e)}}).then(function(){busy--;next()})}
/* another place was picked: what was still waiting for the last one isn't asked at all */
function forget(){var L=wait;wait=[];L.forEach(function(q){delete mem[q.id];q.no(1)})}
/* one category in one box, 25 places at most */
function one(c,b){var id='isgwim '+c+' '+b.map(function(v){return v.toFixed(3)}).join(','),s;
  if(mem[id]){return mem[id]}
  try{s=sessionStorage.getItem(id);if(s){return mem[id]=Promise.resolve(JSON.parse(s))}}catch(e){}
  var tk=W.ISG_MAP_TOKEN||I().MAP_TOKEN;
  var m=mem[id]=ask('https://api.mapbox.com/search/searchbox/v1/category/'+c+'?bbox='+b.map(function(v){return v.toFixed(5)}).join(',')+'&limit=25&country=us&language=en&access_token='+tk,c,id).then(function(j){
    var L=(j.features||[]).map(function(f){var p=f.properties,d=door(p);return {n:String(p.name).replace(/^ER - /,''),k:(p.poi_category||[]).slice(0,1).join(),a:calm(p.address)||'',d:d,at:MOVED[d]||f.geometry.coordinates}});
    try{sessionStorage.setItem(id,JSON.stringify(L))}catch(e){}return L},function(e){if(mem[id]===m){delete mem[id]}throw e});return m}
/* all of a category in a box: a full answer is asked again in quarters, so nothing is missed */
function cat(c,b,deep){return one(c,b).then(function(L){if(L.length<25||deep>1){return L}
  var mx=(b[0]+b[2])/2,my=(b[1]+b[3])/2;return Promise.all([[b[0],b[1],mx,my],[mx,b[1],b[2],my],[b[0],my,mx,b[3]],[mx,my,b[2],b[3]]].map(function(q){return cat(c,q,(deep||0)+1)})).then(function(q){return [].concat.apply(L,q)})})}

/* one for-sale count per place, the same numbers the card shows */
var stats=null;
/* the daily file names the MLSs it counts; until Northwest Wisconsin (700) is one of them its numbers are far too low, so none show */
function getStats(){if(stats){return stats}
  return stats=fetch(I().WI_STATS_URL).then(function(r){return r.json()}).then(function(s){return s&&s.d&&s.zc&&(s.orgs||[]).map(Number).indexOf(700)>=0?s:{d:{},zc:{}}}).catch(function(){stats=null;return {d:{},zc:{}}})}

var SHAPES=null,ctx=D.createElement('canvas').getContext('2d');
/* every zip on the map, by county: its shape and its box in map units */
function shapes(svg){if(SHAPES&&SHAPES.svg===svg){return SHAPES}var S={svg:svg,c:{},list:[]};
  [].forEach.call(svg.querySelectorAll('.isg-wi__c'),function(g){var c=g.getAttribute('data-slug'),m=(g.getAttribute('transform')||'').match(/-?[0-9.]+(e-?[0-9]+)?/g);if(!m||m.length<6||!I().COUNTIES[c]){return}m=m.map(Number);
    var C=S.c[c]={c:c,z:[],b:[1e9,1e9,-1e9,-1e9]},rows={};((I().COUNTIES[c].m||{}).z||[]).forEach(function(r){rows[r[0]]=r});
    [].forEach.call(g.querySelectorAll('path.isg-wi__zp'),function(p){var z=p.getAttribute('data-z'),q;try{q=p.getBBox()}catch(e){return}if(!q.width){return}
      var o={c:c,z:z,el:p,m:m,p:new Path2D(p.getAttribute('d')),b:[q.x*m[0]+m[4],q.y*m[3]+m[5],(q.x+q.width)*m[0]+m[4],(q.y+q.height)*m[3]+m[5]],hid:!!(rows[z]&&rows[z][5]),
        n:(I().wiZnc||{})[c+'|'+z]||(rows[z]||[])[1]||z};
      C.z.push(o);S.list.push(o);C.b=[Math.min(C.b[0],o.b[0]),Math.min(C.b[1],o.b[1]),Math.max(C.b[2],o.b[2]),Math.max(C.b[3],o.b[3])]});
    C.z.sort(function(a,b){return a.n<b.n?-1:a.n>b.n?1:a.z-b.z})});
  return SHAPES=S}
function inz(o,x,y){return x>=o.b[0]&&x<=o.b[2]&&y>=o.b[1]&&y<=o.b[3]&&ctx.isPointInPath(o.p,(x-o.m[4])/o.m[0],(y-o.m[5])/o.m[3])}
/* the zip a point stands in; a dock or a beach just off the shore belongs to the nearest one, about a quarter mile */
function zipAt(S,x,y){var i,r,a;for(i=0;i<S.list.length;i++){if(inz(S.list[i],x,y)){return S.list[i]}}
  for(r=0.4;r<1.7;r+=0.4){for(a=0;a<8;a++){for(i=0;i<S.list.length;i++){if(inz(S.list[i],x+r*Math.cos(a*Math.PI/4),y+r*Math.sin(a*Math.PI/4))){return S.list[i]}}}}return null}

W.isgWiMenus=function(api){
  var svg=api.svg,mp=api.mp,box=api.box,S=shapes(svg),scope=null,open=null,dead=0,turn=0;
  var home=svg.closest('.isg-wi'),root=api.foot,bar=el('div','isg-wim__bar',null),clip=el('div','isg-wim__clip',root),hit=null;
  root.textContent='';root.appendChild(clip);root.appendChild(bar);
  var tabs={},pans={};
  [['c','Counties'],['e','Explore']].forEach(function(q){var b=tabs[q[0]]=el('button','isg-wim__tab',bar);el('span','',b,q[1]);b.setAttribute('aria-expanded','false');b.addEventListener('click',function(){show(open===q[0]?null:q[0])});
    var p=pans[q[0]]=el('div','isg-wim__pn',clip);p.setAttribute('role','region');p.setAttribute('aria-label',q[1])});
  function size(){root.style.setProperty('--pn',Math.round(W.innerHeight<520?Math.max(165,W.innerHeight*.42):Math.min(420,Math.max(210,W.innerHeight*.44)))+'px')}
  size();
  function high(){return pans.c.offsetHeight}
  function sbox(){return !scope?null:scope.z?scope.z.b:S.c[scope.c].b}
  function sname(){return !scope?'Northern Wisconsin':scope.z?scope.z.n:cname(scope.c)}
  function same(a,b){return (a&&a.c)===(b&&b.c)&&(a&&a.z)===(b&&b.z)}

  /* SHOWING AND HIDING A MENU */
  function show(k,quiet){if(k===open){return}var was=open;open=k;if(k){I().wiLakes().then(null,function(){})}if(home){home.classList.toggle('isg-wim-on',!!k)}
    ['c','e'].forEach(function(q){var on=q===k;pans[q].classList.toggle('is-on',on);tabs[q].setAttribute('aria-expanded',on?'true':'false')});
    if(k){api.hide();if(k==='c'){unpick()}api.pad(high())}else{api.pad(0)}
    if(k==='c'){list();if(scope){light();api.fit(sbox(),0)}else{api.dark()}}
    if(k==='e'){light();fillAll();cover();if(pick){(pick.lake?waters(pick.lake):Promise.resolve()).then(function(p){return function(L){if(pick===p){frame(p,L)}}}(pick))}else if(scope){api.fit(sbox(),0)}else if(was===null){api.settle()}mark()}
    if(k!=='e'){uncover();draw(null)}
    if(!k&&!quiet){light();api.settle()}}

  /* COUNTIES */
  var sc=el('div','isg-wim__sc no-n',pans.c),rows={},built=0;
  function list(){if(!built){built=1;var all=rows.all=el('button','isg-wim__r isg-wim__all',sc);el('span','',all,'All of Northern Wisconsin');
      all.addEventListener('click',function(){setScope(null);light();api.dark();show(null,1);api.whole()});
      Object.keys(S.c).sort().forEach(function(c){var C=S.c[c],b=el('button','isg-wim__r isg-wim__co',sc),w=el('div','isg-wim__zs',sc),d=el('div','',w);
        el('span','',b,cname(c));var e=el('em','',b);b.setAttribute('aria-expanded','false');
        var a=el('button','isg-wim__r',d);el('span','',a,'All of '+cname(c));a.addEventListener('click',function(){go({c:c,z:null})});
        var r=rows[c]={b:b,w:w,a:a,e:e,z:{}};
        C.z.forEach(function(o){if(o.hid){return}var x=el('button','isg-wim__r',d);el('span','',x,o.n);el('em','is-z',x,o.z);r.z[o.z]=[x,el('em','is-n',x)];x.addEventListener('click',function(){go({c:c,z:o})})});
        b.addEventListener('click',function(){var on=b.getAttribute('aria-expanded')!=='true';unfold(on?c:null);
          if(on){setScope({c:c,z:null});light();api.fit(C.b,0);marks();warm();setTimeout(function(){if(!dead){sc.scrollTo({top:b.offsetTop===0?0:topOf(b),behavior:'smooth'})}},300)}})});
      getStats().then(function(s){if(dead){return}sc.classList.toggle('no-n',!Object.keys(s.d).length);Object.keys(rows).forEach(function(c){var r=rows[c],n;if(c==='all'){return}n=(s.d[c]||{}).t;r.e.textContent=n?n.toLocaleString('en-US')+' for sale':'';
        Object.keys(r.z).forEach(function(z){n=(s.zc[c+'|'+z]||{}).t;r.z[z][1].textContent=n||''})})})}
    /* the list opens with its county already open or shut; only a tap folds it */
    sc.classList.add('is-q');unfold(scope?scope.c:null);void sc.offsetHeight;requestAnimationFrame(function(){sc.classList.remove('is-q')});marks();if(scope){setTimeout(function(){if(open==='c'){sc.scrollTop=topOf(rows[scope.c].b)}},0)}else{sc.scrollTop=0}}
  /* where a county's row stands in the list, whether or not it is held at the top just now */
  function topOf(b){var y=0,e=sc.firstChild;while(e&&e!==b){y+=e.classList.contains('isg-wim__zs')?0:e.offsetHeight;e=e.nextSibling}return y}
  function unfold(c){Object.keys(rows).forEach(function(k){if(k==='all'){return}var on=k===c;rows[k].b.setAttribute('aria-expanded',on?'true':'false');rows[k].w.classList.toggle('is-on',on)})}
  function marks(){Object.keys(rows).forEach(function(k){if(k==='all'){rows.all.classList.toggle('is-on',!scope);return}var r=rows[k];Object.keys(r.z).forEach(function(z){r.z[z][0].classList.toggle('is-on',!!scope&&scope.c===k&&!!scope.z&&scope.z.z===z)})})}
  function setScope(s){if(same(s,scope)){return}scope=s;turn++;unpick();forget();tabs.c.firstChild.textContent=s?sname():'Counties';gone={};pages.forEach(function(P){P.at=-1;P.L=[]});frees();api.reach(s&&s.c==='burnett-county'?Math.max(0,S.c[s.c].b[0]-14):null)}
  /* the map's own colors for the county or zip picked */
  var lit=null;
  function light(){if(lit&&I().wiZon){I().wiZon(lit,false);lit=null}if(I().wiLight){I().wiLight(scope?scope.c:null)}if(scope&&scope.z&&I().wiZon){I().wiZon(lit=scope.z.z,true)}}
  /* towns past the map's west edge at rest have no name on it; they get one when the map is there */
  function west(x,v,k,dpr){var C0=I().wiCrop.VX,T=(I().WI||{}).tl||{},f=13*dpr;if(v[0]>C0-1||k/dpr<.75){return}x.save();x.setTransform(1,0,0,1,0,0);x.font='500 '+f+'px Manrope,sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
    S.c['burnett-county'].z.forEach(function(o){var p=T[o.n];if(o.hid||!p||p[0]>=C0+4){return}var X=(p[0]-v[0])*k,Y=(p[1]-v[1])*k,w=x.measureText(o.n).width/2+4*dpr;if(X<w||X>x.canvas.width-w){return}x.lineWidth=4*dpr;x.strokeStyle='#fff';x.strokeText(o.n,X,Y);x.fillStyle='#000';x.fillText(o.n,X,Y)});x.restore()}
  svg.__isgwn=west;
  /* the site's own code puts a county's color out on any tap outside the map, these lists included */
  api.foot.addEventListener('click',function(){if(open&&scope&&I().wiLight){I().wiLight(scope.c)}});
  /* the same tap a finger makes on the map, so the card is the map's own */
  function tap(e){e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,view:W,clientX:-9999,clientY:-9999}))}
  function go(s){setScope(s);marks();show(null,1);api.dark();if(lit&&I().wiZon){I().wiZon(lit,false);lit=null}
    var e=s.z?s.z.el:svg.querySelector('.isg-wi__ca[data-c="'+s.c+'"]')||S.c[s.c].z[0].el;tap(e);after(function(){api.fit(sbox(),1);api.place()})}
  function after(f){requestAnimationFrame(function(){requestAnimationFrame(function(){if(!dead&&!open){f()}})})}
  /* a county or zip tapped on the map itself becomes the one Explore looks in */
  var mo=new MutationObserver(function(){if(open||!box.classList.contains('is-on')||box.querySelector('.isg-wibox__lk')){return}
    var s=box.querySelector('.isg-wibox__hd');if(!s){return}var t=[].map.call(s.children,function(e){return e.textContent}),c=Object.keys(S.c).filter(function(k){return cname(k)===t[0]})[0];if(!c){return}
    var z=t[2]&&S.c[c].z.filter(function(o){return o.z===t[2]})[0]||null;setScope({c:c,z:z})});
  mo.observe(box,{childList:true});

  /* EXPLORE */
  var ex=el('div','isg-wim__ex isg-wim__sc',pans.e),hd=el('div','isg-wim__hd',ex),gone={},now=0,pages=[],pick=null,names=[],pts=[],still=W.matchMedia&&W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  ex.style.overflow='hidden';ex.style.touchAction='none';
  function arrow(say,d,by){var b=el('button','isg-wim__ar',hd);b.setAttribute('aria-label',say);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>';b.addEventListener('click',function(){var L=kinds();turnTo(L[(at(now)+by+L.length)%L.length])})}
  arrow('Previous','M15 5l-7 7 7 7',-1);var nm=el('div','isg-wim__nm',hd);arrow('Next','M9 5l7 7-7 7',1);
  var ds=el('div','isg-wim__ds',ex),pg=el('div','isg-wim__pg',ex);ds.setAttribute('aria-hidden','true');
  KINDS.forEach(function(k,i){var b=el('button','',nm,k[0]);b.addEventListener('click',function(){turnTo(i)});names.push(b);el('i','',ds);var p=el('div','isg-wim__p',pg);pages.push({el:p,box:el('div','',p),L:[],at:-1})});
  function kinds(){return KINDS.map(function(k,i){return i}).filter(function(i){return !gone[i]})}
  function at(i){return Math.max(0,kinds().indexOf(i))}
  function frees(){ex.classList.toggle('is-one',kinds().length<2);names.forEach(function(b,i){b.style.display=pages[i].el.style.display=ds.children[i].style.display=gone[i]?'none':''})}
  function mark(){names.forEach(function(b,i){b.classList.toggle('is-on',i===now);b.setAttribute('aria-pressed',i===now?'true':'false');ds.children[i].classList.toggle('is-on',i===now);pages[i].el.inert=i!==now})}
  function mid(){var b=names[now];nm.scrollTo({left:b.offsetLeft+b.offsetWidth/2-nm.clientWidth/2,behavior:still?'auto':'smooth'})}
  function turnTo(i,swiped){if(i!==now){unpick();now=i}mark();mid();if(!swiped){var x=at(i)*pg.clientWidth;pg.scrollTo({left:x,behavior:still||Math.abs(x-pg.scrollLeft)>pg.clientWidth*1.5?'auto':'smooth'})}fill(i);draw(pages[i])}
  var rest=0;pg.addEventListener('scroll',function(){clearTimeout(rest);rest=setTimeout(function(){if(dead||open!=='e'||!pg.clientWidth){return}var i=kinds()[Math.round(pg.scrollLeft/pg.clientWidth)];if(i!=null&&i!==now){turnTo(i,1)}},90)},{passive:true});
  /* a kind with nothing in the place picked isn't there at all */
  function drop(i){if(gone[i]){return}var L=kinds(),n=at(i);gone[i]=1;frees();if(i===now){now=L[n+1]!=null?L[n+1]:L[n-1]||0}mark();if(open==='e'){pg.scrollLeft=at(now)*pg.clientWidth;mid();if(i!==now){fill(now);draw(pages[now])}}}
  function row(P,p,list){var b=el('button','isg-wim__r',list),s=el('span','',b,p.n);if(p.s){el('small','',s,p.s)}if(p.e||p.e2){s=el('em','',b,p.e||'');if(p.e2){el('small','',s,p.e2)}}p.row=b;b.addEventListener('click',function(){take(p,1)})}
  function put(i,groups,src){var P=pages[i];P.box.textContent='';P.L=[];groups.forEach(function(g){if(!g[1].length){return}if(g[0]){el('h4','',P.box,g[0])}g[1].forEach(function(p){P.L.push(p);row(P,p,P.box)})});if(src){el('p','is-src',P.box,src)}P.el.scrollTop=0}
  /* the rest of a long list has come in: the rows in view stay where they are, and a picked place stays picked */
  function more(i,groups,src){var P=pages[i],y=P.el.scrollTop,o=pick,a=null,d=0;function id(p){return p.n+'|'+p.x+'|'+p.y}
    if(y>0){a=P.L.filter(function(p){return p.row.getBoundingClientRect().bottom>P.el.getBoundingClientRect().top})[0];if(a){d=a.row.getBoundingClientRect().top}}
    put(i,groups,src);P.L.forEach(function(p){if(o&&id(p)===id(o)){pick=p;p.row.classList.add('is-on')}});
    if(a){a=P.L.filter(function(p){return id(p)===id(a)})[0];P.el.scrollTop=y;if(a){P.el.scrollTop=y+a.row.getBoundingClientRect().top-d}}}
  /* a county was opened in the other menu: ask for the first answers now, so Explore has them when it opens */
  function warm(){var t=turn;setTimeout(function(){if(dead||t!==turn||open!=='c'){return}KINDS.forEach(function(k,i){if(k[1]){peek(i)}})},500)}
  want=function(c){var k=KINDS[now][1];return open==='e'&&k&&k[c]};
  function fillAll(){pg.scrollLeft=at(now)*pg.clientWidth;var n0=now;fill(n0);if(scope){KINDS.map(function(k,i){return i}).sort(function(a,b){return Math.abs(a-n0)-Math.abs(b-n0)}).forEach(function(i){if(!gone[i]){fill(i)}})}setTimeout(function(){if(open==='e'){mid();pg.scrollLeft=at(now)*pg.clientWidth}},0)}
  function fill(i){var P=pages[i],t=turn;if(P.at===turn){if(i===now){draw(P)}return}P.at=turn;
    if(KINDS[i][1]&&!scope){put(i,[]);el('p','',P.box,'Pick a county to see '+({Dining:'places to eat',Gas:'gas stations',Hardware:'hardware stores',Golf:'golf courses'}[KINDS[i][0]]||KINDS[i][0].toLowerCase())+' there.');
      Object.keys(S.c).sort().forEach(function(c){var b=el('button','isg-wim__r',P.box);el('span','',b,cname(c));b.addEventListener('click',function(){setScope({c:c,z:null});light();api.fit(S.c[c].b,0);fillAll()})});return}
    P.half=0;P.box.textContent='';el('p','',P.box,'Loading');
    (i===0?lakes():i===1?Promise.resolve(subs()):places(KINDS[i],function(g){if(dead||t!==turn||!g.some(function(q){return q[1].length})){return}put(i,g,'');P.half=1;if(i===now&&open==='e'){draw(P)}})).then(function(g){if(dead||t!==turn){return}
      if(!g.some(function(q){return q[1].length})){drop(i);return}
      (P.half?more:put)(i,g,i>1?'Places: Mapbox. Call ahead for hours.':'');if(i===now&&open==='e'){draw(P)}
    },function(){if(dead||t!==turn){return}P.at=-1;P.box.textContent='';el('p','',P.box,'This list could not be loaded.')})}
  /* DNR's hydrologic type, from the lake pages' own records and in their words; a chain says every type its lakes have.
     TYPED: lakes whose record has none, read off DNR's lake page. One still unknown is left out, never guessed. */
  var WORDS={GREAT:'Great Lake',SEEPAGE:'Seepage',DRAINAGE:'Drainage',SPRING:'Spring',DRAINED:'Drained'},TYPED={2496300:'SEEPAGE',2242500:'DRAINAGE',2240100:'DRAINAGE',2089700:'DRAINAGE',2268600:'DRAINAGE'},types=null;
  function kindOf(u){var ix=I().water&&I().water.ix||{},r=ix[u],T={};if(!r){return ''}
    if(!types){types={};Object.keys(ix).forEach(function(k){var q=ix[k];if(q[2]&&q[2].length===1&&q[10]){types[q[2][0]]=q[10]}});Object.keys(TYPED).forEach(function(k){types[k]=types[k]||TYPED[k]})}
    if((r[10]||TYPED[r[2][0]]&&r[2].length===1)){return WORDS[r[10]||TYPED[r[2][0]]]||''}
    for(var i=0;i<r[2].length;i++){var k=types[r[2][i]];if(!k){return ''}T[WORDS[k]]=1}
    return Object.keys(T).sort().join(' and ').replace(/ and (.)/g,function(a,c){return ' and '+c.toLowerCase()})}
  function lakes(){return I().wiLakes().then(function(r){return [['',r.filter(function(q){if(!q[0]){return false}if(!scope){return true}
      if(q[2].replace(/ Count(y|ies).*$/,'').split(/, | & /).indexOf(cname(scope.c).replace(' County',''))<0){return false}if(!scope.z){return true}
      var b=q[11];if(!b){return scope.z.b[1]<130&&touches(scope.z)}
      if(inz(scope.z,q[6],(b[1]+b[3])/2)||inz(scope.z,(b[0]+b[2])/2,(b[1]+b[3])/2)){return true}
      for(var n=0;n<=8;n++){for(var m=0;m<=8;m++){var X=b[0]+(b[2]-b[0])*n/8,Y=b[1]+(b[3]-b[1])*m/8;if(q.p&&ctx.isPointInPath(q.p,X*10,Y*10,'evenodd')&&inz(scope.z,X,Y)){return true}}}return false
    }).sort(function(a,b){return b[3]-a[3]}).map(function(q){return {n:q[1],s:q[3]?q[3].toLocaleString('en-US')+' acres':'',e:q[4]?q[4].toLocaleString('en-US')+' ft deep':'',e2:kindOf(q[0]),lake:q}})]]})}
  /* only the zips on the big lake list it */
  var SHORE={'54880':1,'54874':1,'54854':1,'54864':1,'54820':1,'54865':1,'54844':1,'54827':1,'54814':1,'54891':1,'54806':1,'54850':1,'54559':1,'54861':1};
  function touches(o){return !!SHORE[o.z]}
  function subs(){var P=I().PLACES||{},E=I().ENABLED||[],A=[],B=[];Object.keys(P).forEach(function(k){var q=P[k],r=q.ring,w=k.split('/').filter(Boolean);if(q.water||q.hub||!r||w.length<3||E.indexOf(k)<0){return}
      var a=[1e9,1e9,-1e9,-1e9];r.forEach(function(p){var v=xy(p.lng,p.lat);a=[Math.min(a[0],v[0]),Math.min(a[1],v[1]),Math.max(a[2],v[0]),Math.max(a[3],v[1])]});
      var x=(a[0]+a[2])/2,y=(a[1]+a[3])/2,z=zipAt(S,x,y);if(scope&&(!z||z.c!==scope.c||(scope.z&&z!==scope.z))){return}
      (q.condo?B:A).push({n:(q.name||cap(w[w.length-1])).replace(/ Condominium$/,''),s:[cap(w[1]),q.sub].filter(Boolean).join(', '),x:x,y:y,sub:k})});
    function by(a,b){return a.n<b.n?-1:1}return [[A.length&&B.length?'Subdivisions':'',A.sort(by)],['Condominiums',B.sort(by)]]}
  var had={};
  function around(b){var a=ll(b[0]-1,b[3]+1),c=ll(b[2]+1,b[1]-1);return [a[0],a[1],c[0],c[1]]}
  function fits(k,n,p){return !(NEVER.test(p.n+' '+p.k)||(k[1][n][0]&&!k[1][n][0].test(p.n))||(k[1][n][1]&&k[1][n][1].test(p.n)))}
  /* the pages beside the one looked at: one search each, only to know whether there is anything to show */
  function peek(i){var P=pages[i],t=turn,k=KINDS[i];if(P.at===turn||P.pk===turn||gone[i]){return}P.pk=turn;var some=0,full=0,wh=scope.z?null:scope.c+k[0];
    var bb=around(scope.z&&!had[scope.c+k[0]]?scope.z.b:S.c[scope.c].b);
    Promise.all(Object.keys(k[1]).map(function(n){return one(n,bb).then(function(L){if(L.length>24){some=full=1}L.forEach(function(p){if(some||t!==turn||!fits(k,n,p)){return}var v=xy(p.at[0],p.at[1]),z=zipAt(S,v[0],v[1]);if(z&&z.c===scope.c&&(!scope.z||z===scope.z)){some=1}})})})).then(function(){if(wh&&!full){had[wh]=1}if(!dead&&t===turn&&!some&&P.at!==turn){drop(i)}},function(){if(t===turn){P.pk=-1}})}
  /* the first answer (25 of a kind) is shown at once; a kind with more is asked again in quarters and the list filled up */
  function places(k,early){var bb=around(scope.z&&!had[scope.c+k[0]]?scope.z.b:S.c[scope.c].b),q=k[1],N=Object.keys(q),whole=scope.z&&!had[scope.c+k[0]]?null:scope.c+k[0];
    return Promise.all(N.map(function(n){return one(n,bb)})).then(function(R){if(R.some(function(L){return L.length>24})){early(made(R))}return Promise.all(N.map(function(n){return cat(n,bb)}))}).then(function(R){if(whole){had[whole]=1}return made(R)});
    function made(R){var keep=[];R.forEach(function(L,m){var n=N[m];L.forEach(function(p){if(!fits(k,n,p)){return}
        var v=xy(p.at[0],p.at[1]),z=zipAt(S,v[0],v[1]);if(!z||z.c!==scope.c||(scope.z&&z!==scope.z)){return}keep.push({n:p.n,s:p.a,d:p.d,x:v[0],y:v[1],z:z,r:rank(p.n)+(p.d?0:4)})})});
      var out=[];keep.sort(function(a,b){return a.r-b.r}).forEach(function(p){var n=p.n.toLowerCase().replace(/[^a-z0-9]/g,'');if(!out.some(function(o){var g=Math.hypot(p.x-o.x,p.y-o.y)*0.2;return (o.k===n&&(o.z===p.z||g<1))||(k[0]!=='Dining'&&((p.d&&p.d===o.d)||(!p.d&&g<.06)||(k[0]==='Hospitals'&&g<.3)))})){p.k=n;out.push(p)}});
      /* a brand's own entry says nothing beside the store's real name */
      if(k[0]==='Hardware'){out=out.filter(function(p){return !/^(do it best|true value|ace hardware|hardware hank)$/i.test(p.n)||!out.some(function(o){return o!==p&&o.z===p.z&&(/^do it best$/i.test(p.n)?!/^do it best$/i.test(o.n):o.n.toLowerCase().indexOf(p.n.toLowerCase())>=0)})})}
      out.sort(function(a,b){return a.n<b.n?-1:1});if(scope.z){return [['',out]]}
      var T={};out.forEach(function(p){(T[p.z.n]=T[p.z.n]||[]).push(p)});return Object.keys(T).sort().map(function(t){return [t,T[t]]})}}

  /* ON THE MAP: a dot a place, a number where dots would touch, the picked one amber with its name. Only a picked lake turns lake blue. */
  var groups=null,gw=0;
  function draw(P){pts=[];groups=null;var L=P?P.L:[];pts=L.filter(function(p){return !p.lake&&p.x!=null});svg.__isgpt=pts.length||pick&&!pick.lake?dots:null;again()}
  function again(){if(svg.__isgnm){svg.__isgnm()}}
  function group(k){if(groups&&Math.abs(gw-k)<k*0.002){return groups}gw=k;groups=[];pts.forEach(function(p){if(p===pick){return}var g=groups.filter(function(g){return Math.hypot(g.x-p.x,g.y-p.y)*k<21})[0];if(g){g.L.push(p);g.x=(g.x*(g.L.length-1)+p.x)/g.L.length;g.y=(g.y*(g.L.length-1)+p.y)/g.L.length}else{groups.push({x:p.x,y:p.y,L:[p]})}});return groups}
  /* a picked zip wears the map's regular dark fill: its lakes stay navy, its dots get a thin white edge */
  function dots(x,v,k,dpr){x.save();x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.textAlign='center';x.textBaseline='middle';
    group(k/dpr).forEach(function(g){var X=(g.x-v[0])*k,Y=(g.y-v[1])*k,n=g.L.length;if(scope&&scope.z){x.fillStyle='#fff';x.beginPath();x.arc(X,Y,(n>1?12.75:9.75)*dpr,0,7);x.fill()}x.fillStyle='#506caa';x.beginPath();x.arc(X,Y,(n>1?11:8)*dpr,0,7);x.fill();if(n>1){x.fillStyle='#fff';x.font='600 '+12*dpr+'px Roboto,Arial,sans-serif';x.fillText(n,X,Y+0.5*dpr)}});
    if(pick&&!pick.lake){var X=(pick.x-v[0])*k,Y=(pick.y-v[1])*k,w;x.fillStyle='#EF9F27';x.beginPath();x.arc(X,Y,9*dpr,0,7);x.fill();
      if(!pick.sub){x.font='600 '+13*dpr+'px Manrope,sans-serif';w=x.measureText(pick.n).width+16*dpr;var W0=x.canvas.width,l=X-w/2;if(X>-20*dpr&&X<W0+20*dpr){l=Math.max(6*dpr,Math.min(W0-w-6*dpr,l))}x.fillStyle='#fff';x.fillRect(l,Y-39*dpr,w,25*dpr);x.fillStyle='#000';x.fillText(pick.n,l+w/2,Y-26*dpr)}}
    x.restore()}
  /* what is picked is the one marked row and the one thing lit on the map. A lake or a subdivision has a page, so its row opens to its
     homes for sale and a View button; the list stays where it is (Alex 2026-12-29: picking a lake must not put the list away) */
  function unpick(){if(!pick){return}if(pick.row){pick.row.classList.remove('is-on')}if(pick.more){pick.more.remove();pick.more=null}pick=null;groups=null;svg.__isgls=null;if(!open){svg.__isgpt=null}again()}
  /* a chain is all of its lakes */
  function waters(q){var r=(I().water&&I().water.ix||{})[q[0]],L=[];if(q[11]&&q[9]){return Promise.resolve([q])}
    return I().wiLakes().then(function(A){(r&&r[2]||[]).forEach(function(w){A.forEach(function(o){if(o!==q&&o[0]&&o[11]&&o[0].slice(-String(w).length-2)==='-'+w+'/'){L.push(o)}})});return L})}
  function frame(p,L){var a=null;(L||[]).forEach(function(q){var b=q[11];a=a?[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])]:b});
    if(p.lake){api.fit(a||(p.lake[3]>1e6?[430,30,700,190]:sbox()||[430,30,700,190]),0,a?.55:1)}else{var g=p.sub?14:9;api.fit([p.x-g,p.y-g,p.x+g,p.y+g],0,1)}}
  function view(P,r,mid){var h=r.offsetHeight+(r.nextSibling&&r.nextSibling.className==='isg-wim__mo'?r.nextSibling.offsetHeight:0),y=r.offsetTop,v=P.clientHeight,s=P.scrollTop,to=mid||y<s?y-Math.max(0,(v-h)/2):y+h>s+v?y+h-v:s;to=Math.min(to,y);if(Math.abs(to-s)>1){P.scrollTo({top:Math.max(0,to),behavior:still?'auto':'smooth'})}}
  function take(p,byRow){if(p===pick){if(byRow){unpick()}return}unpick();pick=p;groups=null;p.row.classList.add('is-on');
    if(p.lake||p.sub){var m=p.more=el('div','isg-wim__mo'),n=el('div','isg-wim__fs',m),y,a;el('span','',n,'For sale');y=el('span','',n,'...');if(I().wiSale){I().wiSale([p.lake?p.lake[0]:p.sub],y)}else{n.style.display='none'}
      a=el('a','isg-wim__go',m,'View '+p.n);a.href=p.lake?p.lake[0]:p.sub;p.row.after(m)}
    if(p.lake){waters(p.lake).then(function(L){if(pick!==p){return}svg.__isgls=L.length?L:null;again();frame(p,p.lake[3]>1e6?null:L)})}
    else{svg.__isgpt=dots;again();frame(p)}
    view(pages[now].el,p.row,!byRow)}
  /* a card opened on the map with the list put away takes over from what was picked in it */
  var mo2=new MutationObserver(function(){if(!open&&pick&&box.classList.contains('is-on')){unpick()}});
  mo2.observe(box,{attributes:true,attributeFilter:['class']});

  /* while Explore is open a tap on the map picks a dot or a lake; a drag or a pinch moves the map as ever */
  function cover(){if(hit){return}hit=el('div','isg-wim__hit',mp);hit.addEventListener('click',function(e){var r=mp.getBoundingClientRect(),v=api.view(),k=r.width/v[2],X=v[0]+(e.clientX-r.left)/k,Y=v[1]+(e.clientY-r.top)/k,b=null,d=24;
    if(svg.__isgpt){group(k).forEach(function(g){var q=Math.hypot(g.x-X,g.y-Y)*k;if(q<d){d=q;b=g}})}
    if(b&&b.L.length===1){take(b.L[0]);return}
    if(b){var a=[1e9,1e9,-1e9,-1e9];b.L.forEach(function(p){a=[Math.min(a[0],p.x),Math.min(a[1],p.y),Math.max(a[2],p.x),Math.max(a[3],p.y)]});if(v[2]>api.min()*1.05){unpick();api.fit([a[0]-1,a[1]-1,a[2]+1,a[3]+1],0)}else{take(b.L[0])}return}
    if(now===0){var q=I().wiLakeAt(svg,e.clientX,e.clientY),p=q&&pages[0].L.filter(function(p){return p.lake===q})[0];if(p){take(p)}}})}
  function uncover(){if(hit){hit.remove();hit=null}}

  return {reset:function(){unpick();setScope(null);light();marks();if(open==='e'){fillAll();draw(pages[now])}if(open==='c'){unfold(null)}api.dark()},
    size:function(){size();if(open){api.pad(high());pg.scrollLeft=at(now)*pg.clientWidth}},
    close:function(){dead=1;if(home){home.classList.remove('isg-wim-on')}mo.disconnect();mo2.disconnect();uncover();if(lit&&I().wiZon){I().wiZon(lit,false)}svg.__isgls=svg.__isgpt=svg.__isgwn=null}};
};
if(W.isgWiMenusReady){W.isgWiMenusReady()}
})();

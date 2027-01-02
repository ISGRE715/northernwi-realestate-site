(function(){var CSS=".isg-lt{border-top:2px solid #111;padding-top:14px;margin:0 0 28px;color:#111;font-family:Roboto,sans-serif;display:grid;grid-template-columns:minmax(0,1fr);row-gap:12px} .isg-lt *{box-sizing:border-box} .isg-lt__name{font:800 20px/28px Manrope,sans-serif;letter-spacing:-.01em} .isg-lt__go{display:inline-block;margin:12px 0 0;padding:9px 16px;border:1.5px solid #111;border-radius:0;background:#fff;color:#111!important;font:500 13px/18px Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;text-decoration:none!important;white-space:nowrap} .isg-lt__go:hover,.isg-lt__go:focus-visible{background:#111;color:#fff!important} .isg-lt.is-low .isg-lt__top{display:flex;align-items:center;gap:14px}.isg-lt.is-low .isg-lt__go{margin:0;padding:4px 10px} .isg-lt__note{font-size:12px;line-height:18px;color:#686672;margin-top:4px} .isg-lt__map{position:relative;min-width:0} .isg-lt__map svg{display:block;width:100%;overflow:hidden} .isg-lt__key{display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px 16px;font-size:14px;line-height:20px;margin-top:8px} .isg-lt__key span{display:flex;align-items:center;gap:8px;white-space:nowrap} .isg-lt__road{font:400 12px Roboto,sans-serif;fill:#686672;stroke:#fff;stroke-width:4px;paint-order:stroke;stroke-linejoin:round} .isg-lt__water{fill:#111;font-weight:500} .isg-lt.is-sheet .isg-lt__road{fill:#31303f} .isg-lt__head{font:800 14px/20px Manrope,sans-serif;padding-bottom:6px} .isg-lt__part+.isg-lt__part{margin-top:18px} .isg-lt a.isg-lt__ask{color:inherit;text-decoration:underline;text-underline-offset:3px} .isg-lt__fact{display:grid;grid-template-columns:112px 1fr;font-size:14px;line-height:20px} .isg-lt__fact>*{padding:7px 0} .isg-lt__fact>:last-child{white-space:pre-line;padding-left:12px;border-left:1.5px solid #c4c4ca} .isg-lt__fact+.isg-lt__fact{border-top:1.5px solid #c4c4ca} .isg-lt__k{color:#333;font-size:12px;letter-spacing:.08em;text-transform:uppercase} .isg-lt__more{display:none;width:100%;margin-top:14px;padding:9px 16px;border:1.5px solid #111;border-radius:0;background:#fff;color:#111;font:500 13px/18px Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer} .isg-lt.is-wide{grid-template-columns:minmax(0,1fr) 272px;column-gap:32px} .isg-lt.is-wide.is-sheet{grid-template-rows:auto 1fr} .isg-lt.is-wide .isg-lt__facts{grid-column:2;grid-row:1/3;display:flex;flex-direction:column;justify-content:space-between;gap:20px} .isg-lt.is-wide .isg-lt__part+.isg-lt__part{margin-top:0} .isg-lt:not(.is-wide) .isg-lt__more{display:block} .isg-lt:not(.is-wide):not(.is-open) .isg-lt__part+.isg-lt__part{display:none} .isg-lt.is-open:not(.is-wide) .isg-lt__map{display:none} .isg-lt__plan{display:block;width:100%;margin-top:14px} .isg-lt__plan text{font:400 11px Roboto,sans-serif}.isg-lt__plan text.is-own{font-weight:700;font-size:12px} .isg-dm.is-lot>:not(.isg-lt){display:none!important} .isg-dm>.isg-lt{border:0!important;padding:0!important;margin:0!important;box-shadow:none!important} .isg-dm>.isg-lt[hidden]{display:none}.isg-dm:not([data-lot])>.isg-lt-note{visibility:hidden} .isg-dm .isg-dm-go+.isg-lt-turn{margin-left:8px} .isg-lt-turn{white-space:nowrap} button.isg-lt__go,button.isg-lt-turn{cursor:pointer;box-shadow:none;min-height:0;line-height:18px} .isg-land .isg-lt__road{stroke:#eee}.isg-land .isg-lt__road.is-wet{fill:#0c0f24;stroke:#d3d4db} .isg-land__say{font:500 15px/22px Roboto,sans-serif;margin-top:2px} .isg-land .isg-lt__note a{color:#686672;text-decoration:underline;white-space:nowrap} #isg-land-cta #isg-mapreq{margin:4px 0 0}#isg-land-cta #isg-mapreq .isg-mapreq__box{margin:0;background:#eee;box-shadow:none}#isg-land-cta .mg-container{width:auto;max-width:none;padding:0;margin:0} .isg-lt.isg-land .isg-lt__top{display:grid;grid-template-columns:minmax(0,1fr);row-gap:2px;align-items:center} .isg-lt__ways{display:grid;grid-template-columns:repeat(2,1fr);gap:0;padding:4px;background:#eee;margin-top:8px;order:1} .isg-lt__live{position:absolute;left:0;top:0;width:100%;border:0;background:#eee} .isg-lt .isg-lt__tap{display:none;position:absolute;left:0;top:0;z-index:2;width:100%;min-height:0;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;align-items:center;justify-content:center;touch-action:pan-y;-webkit-tap-highlight-color:transparent;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;cursor:pointer} .isg-lt .isg-lt__tap>span{position:absolute;left:50%;top:50%;display:flex;align-items:center;gap:12px;background:#fff;color:#000;padding:12px 16px;font:600 16px/1.2 Manrope,sans-serif;letter-spacing:.5px;text-transform:none;white-space:nowrap;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(.96);transition:opacity .25s ease,transform .25s ease}.isg-lt .isg-lt__tap>span.is-on{opacity:1;transform:translate(-50%,-50%) scale(1)}.isg-lt .isg-lt__tap svg{display:block;width:28px;height:28px;flex:none;overflow:visible} .isg-lt-p0{transform-origin:14px 14px;animation:isgLtP0 1.6s ease-in-out infinite}@keyframes isgLtP0{0%,10%{transform:scale(1)}24%{transform:scale(.55)}40%,100%{transform:scale(1)}}.isg-lt-p1{animation:isgLtP1 1.6s ease-in-out infinite}@keyframes isgLtP1{0%,24%{transform:translate(5px,5px)}56%,82%{transform:translate(0,0)}100%{transform:translate(5px,5px)}}.isg-lt-p2{animation:isgLtP2 1.6s ease-in-out infinite}@keyframes isgLtP2{0%,24%{transform:translate(-5px,5px)}56%,82%{transform:translate(0,0)}100%{transform:translate(-5px,5px)}}.isg-lt-p3{animation:isgLtP3 1.6s ease-in-out infinite}@keyframes isgLtP3{0%,24%{transform:translate(-5px,-5px)}56%,82%{transform:translate(0,0)}100%{transform:translate(-5px,-5px)}}.isg-lt-p4{animation:isgLtP4 1.6s ease-in-out infinite}@keyframes isgLtP4{0%,24%{transform:translate(5px,-5px)}56%,82%{transform:translate(0,0)}100%{transform:translate(5px,-5px)}} @media (hover:none) and (max-width:1099px){.isg-lt .isg-lt__tap{display:flex}} .isg-lt-fs{position:fixed;left:0;top:0;width:100%;height:100vh;height:100dvh;z-index:2147483000;display:flex;flex-direction:column;background:#eee}.isg-lt-fs iframe{flex:1;width:100%;min-height:0;border:0}.isg-lt-fs__say{flex:none;padding:6px 16px calc(6px + env(safe-area-inset-bottom,0px));background:#fff;color:#686672;font:400 12px/18px Roboto,sans-serif} html.isg-lt-big,html.isg-lt-big body{overflow:hidden} .isg-lt .isg-lt__way{display:flex;align-items:center;justify-content:center;gap:10px;margin:0;padding:0 16px;height:40px;min-width:0;min-height:0;border:0;border-radius:0;background:none;color:#0c0f24;font:500 14px/18px Roboto,sans-serif!important;letter-spacing:.12em!important;text-transform:uppercase;white-space:nowrap;cursor:pointer;box-shadow:none}.isg-lt .isg-lt__way svg{flex:none;width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linejoin:round;stroke-linecap:round} .isg-lt .isg-lt__way:hover,.isg-lt .isg-lt__way:focus-visible{background:#fff;color:#283362}.isg-lt .isg-lt__way.is-on{background:#0c0f24;color:#fff} @media(min-width:700px){.isg-lt.isg-land .isg-lt__top{grid-template-columns:minmax(0,1fr) auto;column-gap:24px}.isg-land .isg-lt__ways{grid-column:2;grid-row:1/3;margin:0;align-self:center;grid-template-columns:128px 164px}} .isg-land .isg-lt__feet{font:500 11px Roboto,sans-serif;fill:#333;stroke-width:5px} .isg-lt__note [hidden]{display:none} .isg-land.is-ours .isg-lt__go{order:1;justify-self:start;margin:6px 0 0} .isg-land.is-ours .isg-lt__head{display:none}.isg-land.is-ours .isg-lt__part{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 24px} .isg-land.is-ours .isg-lt__fact{display:block;border:0;font-size:15px}.isg-land.is-ours .isg-lt__fact>*{padding:0;border:0} @media(min-width:700px){.isg-land.is-ours .isg-lt__part{display:flex;flex-wrap:wrap;gap:10px 40px}} .isg-dm-title .isg-lt__way{height:33px;min-height:0;padding:0 14px;font:500 13px/18px Roboto,sans-serif;letter-spacing:.08em;text-transform:uppercase} .isg-dm-title .isg-lt__way:hover:not(.is-on),.isg-dm-title .isg-lt__way:focus-visible:not(.is-on){background:#fff;color:#283362} .isg-lt-two>.isg-lt[hidden]{display:none} /* the buttons between a home's maps (Lake, Community, Map): one look and one spot on every map, so they stay put when pressed */ .isg-lt .isg-lt__pair,.isg-dm-title .isg-lt__pair{display:inline-grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:auto;gap:0;order:0;align-self:auto;vertical-align:bottom;margin:12px 8px 0 0;padding:3px;background:#eee} .isg-lt .isg-lt__pair[hidden],.isg-dm-title .isg-lt__pair[hidden],.isg-lt__pair .isg-lt__way[hidden]{display:none!important} .isg-lt .isg-lt__pair .isg-lt__way,.isg-dm-title .isg-lt__way{display:flex;align-items:center;justify-content:center;height:33px;min-width:0;min-height:0;margin:0;padding:0 14px;border:0;border-radius:0;background:none;color:#0c0f24;font:500 13px/18px Roboto,sans-serif!important;letter-spacing:.08em!important;text-transform:uppercase;cursor:pointer;box-shadow:none;white-space:nowrap} .isg-lt__pair .isg-lt__way:hover:not(.is-on),.isg-lt__pair .isg-lt__way:focus-visible:not(.is-on){background:#fff;color:#283362} .isg-lt .isg-lt__pair .isg-lt__way.is-on,.isg-dm-title .isg-lt__way.is-on{background:#0c0f24;color:#fff} .isg-dm-low .isg-dm-title .isg-lt__pair{margin:0;padding:2px}.isg-dm-low .isg-dm-title .isg-lt__way{height:24px;padding:0 10px} .isg-lt .isg-lt__top.has-tabs{display:flex;flex-wrap:wrap;align-items:flex-end;gap:0}.isg-lt .has-tabs .isg-lt__name{flex:1 0 100%}.isg-lt .has-tabs .isg-lt__go{order:0;margin:12px 0 0;padding:9px 16px}.isg-lt .has-tabs .isg-land__say{margin:12px 0 0 6px;line-height:39px} .isg-lt.is-low .isg-lt__top.has-tabs{flex-wrap:nowrap;align-items:center;gap:8px}.isg-lt.is-low .has-tabs .isg-lt__name{flex:none}.isg-lt.is-low .has-tabs .isg-lt__pair{margin:0;padding:2px}.isg-lt.is-low .isg-lt__pair .isg-lt__way{height:24px;padding:0 10px}.isg-lt.is-low .has-tabs .isg-lt__go{margin:0;padding:4px 10px} @media(max-width:699px){.isg-lt .has-tabs .isg-land__say{flex:1 0 100%;margin:6px 0 0;line-height:22px}} @media(max-width:430px){.isg-lt .has-tabs .isg-lt__name.is-long{font-size:16px}.isg-lt .isg-lt__pair .isg-lt__way,.isg-dm-title .isg-lt__way{padding:0 11px}} @media(max-width:379px){.isg-lt .isg-lt__pair,.isg-dm-title .isg-lt__pair{margin-right:6px}.isg-lt .isg-lt__pair .isg-lt__way,.isg-dm-title .isg-lt__way{padding:0 8px}}",PLACES={"bolder-pointe":["/wi/bayfield/bolder-pointe/",[46.857,-90.8255],[76258.72,111168.02],[-304,-344,270,392],["6092594","6092595","6093426","6093428","6093429","6107200","6109252","6109354","6109779","6111791","6111792","6113282","6116916","6118093","6123171"],["88740mariner","88800mariner","88850mariner","88910mariner"]],"apostle-highlands":["/wi/bayfield/apostle-highlands/",[46.81,-90.847],[76325.24,111167.1],[-621,-816,1188,789],["6051525","6052514","6052566","6054776","6056376","6057398","6059492","6068038","6068142","6068143","6068144","6068484","6068663","6068703","6068778","6069607","6069893","6070388","6070468","6070843","6071370","6073645","6073885","6079653","6081118","6081627","6082045","6083063","6086011","6092713","6093513","6093766","6094057","6094241","6098149","6098181","6098357","6099952","6100520","6101267","6102992","6103158","6104470","6105507","6106394","6106508","6107969","6109096","6109961","6110706","6112659","6113492","6113918","6114147","6114306","6116246","6118008","6118009","6119923","6121734","6121745","6122857"],["34415bear","34435pine","34480raspberry","34555bear","34557bear","34610s","34620raspberry","34625islandview","34630county","34640s","34650bear","34670s","34675bear","34680bear","34745madeline","34805highlander","34830little","34865highlander","34935highlander","34960hidden","34970highlander","34985highlander","35005whitetail","35015highlander","35080whitetail","35225whitetail","35230whitetail","35325whitetail","85060bonnie","85235sunset","85250sunset","85270apostle","85270longwood","85320longwood","85355apostle","85380apostle","85390pinecrest","85395longwood","85420shady","85440apple","85475sunset","85490shady","85495apple","85565eight","85580eight","85635eagle","85640eagle","85640woodland","85645woodland","85655eagle","85659eagle","85670eight","85680woodland","85685eight","85685woodland","85695eight","85705woodland","85745oak"]],"brickyard-creek":["/wi/bayfield/brickyard-creek/",[46.844,-90.792],[76277.13,111167.76],[-368,-555,376,600],["6048478","6049197","6055038","6055262","6056914","6057466","6057536","6057544","6058171","6058178","6058344","6058389","6059284","6059443","6059568","6078810","6078813","6084495","6084747","6085264","6090209","6091177","6091484","6095443","6096207","6101745","6103130","6107576","6114241","6114560","6116284","6118911","6121280","6123765"],["37377jordan","37379jordan","37380roys","37385jordan","37475sophie","37495sophie","37500madeleine","37503madeleine","37510madeleine","37515madeleine","37515sophie","37515white","37520black","37530black","37535madeleine","37555madeleine","37595madeleine","37600madeleine","37600sophie","37605madeleine","37610madeleine","37615brickyard","37620sophie","37625brickyard","37625madeleine","37625sophie","37630brickyard","37640sophie","37645madeleine","37645sophie","37650sophie","37655brickyard","37655madeleine","37655sophie","37670madeleine","37695creek","37705creek","37805tamarack","37807tamarack","37810tamarack","37812tamarack","87566tucker","87568tucker","87570tucker","87576tucker","87600tucker","87644bjorn","87645bjorn","87648bjorn","87662isabel","87770isabel","87785brickyard","87805olivia","87806olivia","87810brickyard","87815olivia","87825olivia","87835olivia","87855olivia","87860olivia","87895brickyard","88005casey","88035casey","88180casey"]],"sawgrass":["/wi/cornucopia/sawgrass/",[46.863,-91.0925],[76250.23,111168.13],[-376,-202,359,244],[],["22860state","22865n","22885tierra","22895tierra","22900tierra","22913n","22940tierra","22980tierra","23015tierra","23048loon","23075loon","23080loon","23145tierra","23190sawgrass","89071coqui","89081coqui","89095aster","89111coqui","89137n","89170meadow","89180meadow","89200meadow","89205n"]],"telemark-village":["/wi/cable/telemark-village/",[46.1855,-91.2495],[77204.07,111154.91],[-999,-832,966,861],[],["14905nordmor","14920nordmor","14925nordmor","14936nordmor","14940nordmor","14950nordmor","14985nordmor","14990nordmor","15060nordmor","15170nordmor","15180nordmor","15190nordmor","15260nordmor","15270nordmor","15280nordmor","15290nordmor","15300nordmor","15310nordmor","15315nordmor","15325nordmor","15335nordmor","15345nordmor","15355nordmor","15385nordmor","15855stormoen","16180village","16260village","16265village","16290village","16305village","16380village","16420village","18320village","41590nordic","41650nordic","41810valhalla","42095spider","42245snow"]],"port-superior":["/wi/bayfield/port-superior/",[46.79,-90.85],[76353.52,111166.71],[-542,-241,659,140],["6046289","6052015","6053041","6053213","6053383","6053396","6054509","6054512","6054689","6054690","6054691","6054692","6054693","6054694","6054695","6054811","6054959","6055555","6056382","6056423","6056793","6056871","6057296","6057365","6057727","6057842","6057947","6058333","6058462","6058477","6058622","6058623","6058878","6058889","6059057","6059108","6074064","6074428","6074751","6076078","6085181","6092012","6092423","6095522","6095723","6096506","6100804","6102621","6102671","6103795","6104680","6110404","6116978","6117920"],["34300port","34405port","34545pumphouse","34580bay","34590bay","34595bay","34600bay","34605pumphouse","34625bay","34645pumphouse","34705pumphouse","34825chequamegon","34855chequamegon","34885chequamegon","34915chequamegon","34970chequamegon","35005chequamegon"]],"lakewoods":["/wi/cable/lakewoods/",[46.1978,-91.125],[77186.85,111155.15],[-406,-355,540,382],[],["21330county","21550county","42560rock","42780oak","42800oak","42805lake","42810lake","42815lake","42820lake","42830lake","42835oak","42840lake","42845oak","42850lake","42850lakewoods","42860lake","42870lake","42890lake","42910lakewoods","42950lakewoods"]]},PARCELS={"1166367062":"6120395","1174463243":"204096","1176731868":"215674","1183967344":"6105469","1183969767":"6109699","1183969808":"6109695","1183971467":"6112523","1183972463":"6114806","1183972757":"6114707","1183973690":"6103984","1183973735":"6106506","1183982911":"6113371","1183982937":"6113372","1183983470":"6114644","1183985213":"6118555","1185745967":"6115871","1186387700":"6117542","1186387900":"6120466","1187111911":"1591416","1189254886":"1596011","1189397286":"1590316","1190675137":"6122581","1191075127":"6119781","1191248435":"215262","1191434156":"1595608","1191543154":"6122140","1191543155":"6122216","1192687978":"6129010","1193194068":"6129160","1194936343":"6123849","1196807637":"6114671","1196830788":"6125550","1196909212":"6126098","1198799223":"6127281","1198987305":"1602522","1199014054":"6126308","1199650287":"6125349","1199688296":"6126550","1200161814":"6124417","1200477329":"6124218","1200828932":"6126731","1201381710":"6127496","1201470876":"6128312","1201749382":"6126955"};
/* The lot map on listing and sold pages: the lake card's sister for a home in one of our subdivisions (Alex 2026-12-29).
   Black and white linework, the home's own lot in the bold line, and only what the lot files hold.
   isgLotCard(host, data, {lots: [index], at: [x, y], page: address, sales: state sales by tax number, room: function})  */
function isgLotCard(host, d, o) {
  var NS = 'http://www.w3.org/2000/svg', mine = (o.lots || []).map(function (i) { return d.lots[i]; }), own = mine[0] || null;
  function is(l) { return mine.indexOf(l) >= 0; }
  function join(a) { a = a.filter(function (v, i) { return v && a.indexOf(v) === i; }); return a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1] : a[0] || ''; }
  function mk(c, p, t, tag) { var e = document.createElement(tag || 'div'); if (c) e.className = c; if (t != null) e.textContent = t; if (p) p.appendChild(e); return e; }
  function el(t, a, p) { var e = document.createElementNS(NS, t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function pts(r) { for (var q = [], i = 0; i < r.length; i += 2) q.push([r[i], r[i + 1]]); return q; }
  function comma(n) { return Math.round(n).toLocaleString('en-US'); }
  host.className = 'isg-lt'; host.innerHTML = '';
  var top = mk('isg-lt__top', host); mk('isg-lt__name', top, d.name);
  var go = o.page ? mk('isg-lt__go', top, 'See More', 'a') : o.back ? mk('isg-lt__go', top, o.back[0], 'button') : null;
  if (go && o.page) { go.href = o.page; go.setAttribute('aria-label', 'See more of ' + d.name); } else if (go) { go.type = 'button'; go.onclick = o.back[1]; }
  if (o.tabs) isgLotTabs(top, o.tabs);
  var box = mk('isg-lt__map', host), svg = el('svg', { role: 'img', 'aria-label': d.parcel ? 'Map of this property and the parcels around it' : 'Map of the lots at ' + d.name }, box), key = mk('isg-lt__key', box), keyRoom = [];
  mk('isg-lt__note', box, 'Not a survey. Lot lines are approximate.');
  var facts = mk('isg-lt__facts', host);
  function part(h, rows) { rows = rows.filter(function (r) { return r[1]; }); if (!rows.length) return; var p = mk('isg-lt__part', facts); mk('isg-lt__head', p, h); rows.forEach(function (r) { var f = mk('isg-lt__fact', p); mk('isg-lt__k', f, r[0]); var v = mk('', f, r[2] ? null : r[1]); if (r[2]) { mk('isg-lt__ask', v, r[1], 'a').href = (o.page || '').split('/wi/')[0] + r[2]; } }); }
  var water = d.waterName || 'Lake Superior', hi = function (f) { return /above/i.test(f[0]); };
  var plat = own && !/^[0-9]*$/.test(own.s || '') && own.s !== d.name ? own.s : '', acres = mine.reduce(function (a, l) { return a + (l.ac || 0); }, 0);
  /* a condominium has no lot of its own: its unit is marked where the county draws the units apart (ur), else its building */
  var home = own && own.ur && own.ur[o.unit] || null, plan = null;
  if (d.land && !d.ours) facts.style.display = 'none'; else if (d.parcel) part('This property', land());
  else if (own) part('This property', own.u ? [['Unit', own.u[o.unit]], ['Condo', plat], ['Last sold', o.unit && !own.part && last(own, own.u[o.unit])]] : [[mine.length > 1 ? 'Lots' : 'Lot', join(mine.map(function (l) { return l.n; }))], ['Plat', plat], ['Lot size', !o.part && acres && acres.toFixed(2) + ' acres'], ['Elevation', own.up && comma(own.up) + ' ft above ' + water], ['Last sold', mine.length === 1 && !o.part && last(own)]]);
  if (own && own.ur) { plan = el('svg', { 'class': 'isg-lt__plan', role: 'img', 'aria-label': home ? 'Unit ' + own.u[o.unit] + ' in its building' : 'The units in this building' }, facts.lastChild); }
  if (!d.parcel) part('The subdivision', [['Built on', built()]].concat(d.facts || []).sort(function (a, b) { return +/^(lots|homes)/i.test(b[0]) - +/^(lots|homes)/i.test(a[0]); }).map(function (f) { return hi(f) ? ['Elevation', f[1] + ' above ' + water] : f; }));
  if (!d.parcel) part('Sales, last five years', tally());
  var more = mk('isg-lt__more', facts, 'More facts', 'button'); more.type = 'button'; if (d.parcel) more.style.display = 'none';
  more.onclick = function () { var on = host.classList.toggle('is-open'); more.textContent = on ? 'Fewer facts' : 'More facts'; if (!on) draw(); };

  /* a parcel outside our subdivisions (src/parcels): the listing's own acres, then what the county calls the land. Nobody's name is in the file */
  function land() {
    var place = d.town.match(/^(TOWN|CITY|VILLAGE) OF (.+)$/i) || [0, 'Town', d.town], a = o.acres || d.acres;
    return [['Lot size', a && (+a.toFixed(2)).toLocaleString('en-US') + (a === 1 ? ' acre' : ' acres')], ['Dimensions', across()], [name(place[1]), name(place[2])], ['County', name(d.county)], [d.pids.length > 1 ? 'Parcels' : 'Parcel', d.pids.join('\n')]];
  }
  function name(t) { return t.toLowerCase().replace(/(^|[ -])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  /* a lot that is a plain rectangle says how long and wide it is, to the nearest 5 ft */
  function across() {
    if (mine.length !== 1) return ''; var q = pts(own.r), best = null;
    q.forEach(function (p, i) {
      var n = q[(i + 1) % q.length], l = Math.hypot(n[0] - p[0], n[1] - p[1]); if (l < 5) return; var c = (n[0] - p[0]) / l, e = (n[1] - p[1]) / l;
      var u = q.map(function (v) { return v[0] * c + v[1] * e; }), w = q.map(function (v) { return v[1] * c - v[0] * e; }), a = Math.max.apply(0, u) - Math.min.apply(0, u), b = Math.max.apply(0, w) - Math.min.apply(0, w);
      if (!best || a * b < best[0] * best[1]) best = [a, b];
    });
    var area = Math.abs(q.reduce(function (t, p, i) { var n = q[(i + 1) % q.length]; return t + p[0] * n[1] - n[0] * p[1]; }, 0)) / 2;
    if (!best || area < .97 * best[0] * best[1]) return '';
    best = best.map(function (m) { return Math.round(m * 3.28084 / 5) * 5; }).sort(function (a, b) { return a - b; }); return 'About ' + comma(best[0]) + ' by ' + comma(best[1]) + ' ft';
  }
  /* a condominium building's sales sit under each unit's own tax number (l.u) */
  function sold(l) {
    var a = (l.sales || []).map(function (s) { return [s[0], s[1], s[3] || l.pid]; }), units = Object.keys(l.u || {});
    [l.pid].concat(units.filter(function (u) { return u !== l.pid; })).forEach(function (id) { ((o.sales || {})[id] || []).forEach(function (q) { if (!a.some(function (s) { return Math.abs(new Date(s[0]) - new Date(q[0])) <= 75 * 864e5 && Math.abs(s[1] - q[1]) <= q[1] * .03; })) a.push([q[0], q[1], l.u && l.u[id] || l.pid]); }); });
    return a.sort(function (x, y) { return x[0] < y[0] ? 1 : -1; });
  }
  function when(s) { return 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[+s.slice(5, 7) - 1] + ' ' + s.slice(0, 4); }
  function last(l, unit) { var s = sold(l).filter(function (s) { return !unit || s[2] === unit; })[0]; return s && '$' + comma(s[1]) + ', ' + when(s[0]); }
  /* one deed for several lots is one sale, and so are two deeds for one lot in the same days */
  function tally() {
    var from = new Date(); from.setFullYear(from.getFullYear() - 5); from = from.toISOString().slice(0, 10); var seen = [], days = function (a, b) { return Math.abs(new Date(a) - new Date(b)) / 864e5; };
    d.lots.forEach(function (l) { sold(l).forEach(function (s) { if (s[0] >= from && !seen.some(function (q) { return (q[1] === s[1] || q[2] === l.pid + '/' + s[2]) && days(q[0], s[0]) <= 10; })) seen.push([s[0], s[1], l.pid + '/' + s[2]]); }); });
    if (seen.length < 3) return []; seen.sort(function (a, b) { return a[1] - b[1]; });
    var n = seen.length, late = seen.reduce(function (a, b) { return a[0] > b[0] ? a : b; });
    return [['Sold', String(n)], ['Most recent', when(late[0])]];
  }

  /* lots with a building of house size on them, from the county's outlines */
  function built() {
    var n = d.lots.filter(function (l) { var q = pts(l.r); return (d.bld || []).some(function (b) { var p = pts(b), a = 0, c = [0, 0]; p.forEach(function (u, i) { var v = p[(i + 1) % p.length]; a += u[0] * v[1] - v[0] * u[1]; c[0] += u[0] / p.length; c[1] += u[1] / p.length; }); return Math.abs(a) / 2 > 60 && inside(c, q); }); }).length;
    return n && !d.lots.some(function (l) { return l.u; }) ? n + ' of ' + d.lots.length + ' lots' : '';
  }

  /* the building close up, its units numbered as the county has them, the home's own in black. Two that stand on each other share a shape and both numbers */
  function units() {
    if (!plan) return;
    var W = plan.parentNode.clientWidth, H = host.clientWidth < 680 ? 112 : 150, ids = Object.keys(own.ur), R = {}, x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    ids.forEach(function (k) { R[k] = pts(own.ur[k]); R[k].forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
    var s = Math.min((W - 4) / (x1 - x0), (H - 4) / (y1 - y0)), h = Math.ceil((y1 - y0) * s + 4); plan.innerHTML = ''; plan.setAttribute('viewBox', '0 0 ' + W + ' ' + h); plan.style.height = h + 'px';
    function X(p) { return [2 + (p[0] - x0) * s, 2 + (p[1] - y0) * s]; }
    function size(k) { return R[k].reduce(function (a, p, i, r) { var q = r[(i + 1) % r.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0); }
    function mid(k) { return center(R[k]); }
    /* units too small for their numbers (townhouses strung along a drive) stay on the map alone */
    var least = Math.min.apply(0, ids.map(function (k) { return Math.abs(size(k)) / 2 * s * s; }).sort(function (a, b) { return a - b; }).slice(Math.floor(ids.length / 2)));
    plan.style.display = least < 420 ? 'none' : ''; if (least < 420) return;
    var stacks = [], put = [];
    ids.forEach(function (k) { var m = mid(k), t = stacks.filter(function (t) { var c = mid(t[0]); return Math.hypot(c[0] - m[0], c[1] - m[1]) < 2 && Math.abs(size(k) / size(t[0]) - 1) < .2; })[0]; if (t) t.push(k); else stacks.push([k]); });
    /* one drawn across several others is left out unless it is the home itself */
    stacks = stacks.filter(function (t) { return t.indexOf(o.unit) >= 0 || stacks.filter(function (v) { return v !== t && inside(mid(v[0]), R[t[0]]); }).length < 2; });
    /* the home's own shape on top, its number placed first; a number that would touch another is left out */
    stacks.sort(function (a, b) { return (a.indexOf(o.unit) >= 0) - (b.indexOf(o.unit) >= 0); }).forEach(function (t) {
      var on = t.indexOf(o.unit) >= 0;
      el('path', { d: R[on ? o.unit : t[0]].map(function (p, i) { p = X(p); return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + 'Z', fill: on ? '#111' : '#fff', stroke: '#111', 'stroke-width': 1.2, 'stroke-linejoin': 'round' }, plan);
    });
    stacks.reverse().forEach(function (t, i) {
      var on = t.indexOf(o.unit) >= 0, c = X(middle(R[on ? o.unit : t[0]])), say = on ? own.u[o.unit] : t.map(function (q) { return own.u[q]; }).join('/'), w = say.length * 3.2 + 1, q = [c[0] - w, c[1] - 6, c[0] + w, c[1] + 6];
      if (!on && home && [[q[0], q[1]], [q[2], q[1]], [q[0], q[3]], [q[2], q[3]]].some(function (v) { return inside(v, pts(home).map(X)); }) || put.some(function (v) { return q[0] < v[2] && q[2] > v[0] && q[1] < v[3] && q[3] > v[1]; })) return;
      put.push(q); el('text', { x: c[0].toFixed(1), y: (c[1] + 4).toFixed(1), 'text-anchor': 'middle', fill: on ? '#fff' : '#111', 'class': on ? 'is-own' : '' }, plan).textContent = say;
    });
  }
  /* a condominium's map stands on the home's building and the ones around it, close enough to tell the units apart */
  function frame() {
    if (!home) return d.box;
    var b = [1e9, 1e9, -1e9, -1e9], at = center(pts(home)), reach = host.clientWidth < 680 ? 90 : 140;
    function add(r) { pts(r).forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }
    d.lots.forEach(function (l) {
      if (!l.ur || l.s !== own.s) return; var k = Object.keys(l.ur), close = k.filter(function (u) { var c = center(pts(l.ur[u])); return Math.hypot(c[0] - at[0], c[1] - at[1]) < reach; });
      (k.length > 9 ? close : close.length ? k : []).forEach(function (u) { add(l.ur[u]); });
    });
    var more = Math.max(12, (150 - (b[2] - b[0])) / 2), up = Math.max(12, (110 - (b[3] - b[1])) / 2); return [b[0] - more, b[1] - up, b[2] + more, b[3] + up];
  }

  /* the land map two ways, plain or over an aerial photo, with contour lines as a light layer on both (Alex 2026-12-30: "topo should just be a layer on both").
     The photo is fetched when its button is pressed, and goes back to the plain map when it can't be had. The map never waits for the contours */
  /* the outline over the photo: amber is northernwi.realestate's alone, the Inter-State Group site takes white */
  var RIM = /inter-state/.test(location.hostname) ? '#ffffff' : '#EF9F27';
  var look = 'map', sky = {}, topo = {}, bar = null, tabs = {}, WAYS = { map: 'Map', sky: 'Satellite' };
  if (d.land) {
    bar = mk('isg-lt__ways', top); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Map view'); bar.style.visibility = 'hidden';
    Object.keys(WAYS).forEach(function (k) { var b = tabs[k] = mk('isg-lt__way', bar, null, 'button'); b.type = 'button'; mk('', b, WAYS[k], 'span');
      /* the look of the home page's Search and Map pair (Alex 2026-12-30) */
      el('path', { d: k === 'map' ? 'M9 4 3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5ZM9 4v13.5M15 6.5V20' : 'M10 6 6.5 2.5 2.5 6.5 6 10M14 18l3.5 3.5 4-4L18 14M6.5 9.5l5-5 8 8-5 5ZM4 15.5A4.5 4.5 0 0 0 8.5 20M9.7 14.3 7 17' }, el('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, b)); b.onclick = function () { if (look !== k) { look = k; sky.no = 0; draw(); } }; });
  }
  function whole() { return !!(d.land && d.landid && !sky.off); }
  function ways() {
    bar.style.display = whole() ? 'none' : '';
    bar.style.visibility = d.geo ? '' : 'hidden';
    Object.keys(WAYS).forEach(function (k) { var b = tabs[k], it = k === 'sky' ? sky : {}; b.classList.toggle('is-on', look === k); b.setAttribute('aria-pressed', String(look === k)); b.firstChild.textContent = look === k && it.wait ? 'Loading' : it.no ? 'Try again' : WAYS[k]; b.setAttribute('aria-label', it.no ? WAYS[k] + ' did not load, try again' : WAYS[k]); });
  }
  /* the ground the frame covers: its middle, half its width and height in metres, and its corners as latitude and longitude */
  function ground(W, H, s) { var a = d.geo[0], n = d.geo[1], hw = W / 2 / s, hh = H / 2 / s, kx = 111320 * Math.cos(a * Math.PI / 180); return { id: [a, n, Math.round(hw), Math.round(hh)].join(), at: a + ',' + n + ',', hw: hw, hh: hh, kx: kx, w: n - hw / kx, e: n + hw / kx, s: a - hh / 111132, n: a + hh / 111132 }; }
  function late(it, id, way, ok) { if (it.wait !== id) return; it.wait = null; if (ok) it.id = id; else { it.no = 1; if (look === way) look = 'map'; } draw(); }
  function ready(it, q) { return it.id && it.id.indexOf(q.at) === 0; }
  function aerial(W, H, s) {
    if (look !== 'sky' || !d.geo) return null; var q = ground(W, H, s), id = q.id;
    function merc(la, lo) { return [lo * 111319.4908, Math.log(Math.tan((90 + la) * Math.PI / 360)) * 6378137]; }
    if (sky.ask !== id || sky.no) {
      var p = merc(q.s, q.w), t = merc(q.n, q.e), w = Math.min(2000, Math.round(W * Math.min(2, window.devicePixelRatio || 1))), left = 2;
      var tail = '&bboxSR=102100&imageSR=102100&bbox=' + p.concat(t).map(function (v) { return v.toFixed(1); }).join(',') + '&size=' + w + ',' + Math.round(w * (t[1] - p[1]) / (t[0] - p[0]));
      sky.ask = sky.wait = id; sky.no = 0;
      /* the U.S. photo comes in about a second, the state's far sharper one in about five and is laid over it; clear where the state has none, past its border */
      [['far', 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/export?f=image&format=jpg', 20000], ['near', 'https://dnrmaps.wi.gov/arcgis_image/rest/services/DW_Imagery/EN_Image_Basemap_Latest_Leaf_Off/ImageServer/exportImage?f=image&format=jpgpng', 30000]].forEach(function (k) {
        var pic = new Image(), over = 0, clock = setTimeout(function () { end(0); }, k[2]);
        function end(ok) {
          if (over) return; over = 1; clearTimeout(clock); left--; if (sky.ask !== id) return;
          if (ok) { if (sky.id !== id) { sky.far = sky.near = null; sky.box = [-q.hw, -q.hh, 2 * q.hw, 2 * q.hh]; } sky[k[0]] = pic.src; sky.id = id; sky.wait = null; draw(); } else if (!left && sky.id !== id) { sky.ask = null; late(sky, id, 'sky', 0); }
        }
        pic.onload = function () { end(1); }; pic.onerror = function () { end(0); }; pic.src = k[1] + tail;
      });
    }
    return ready(sky, q) ? sky : null;
  }
  /* our own listing with a finished Land id map whose outline agrees with ours: that map is the whole map, no Map or Satellite picker (Alex 2026-12-30: "when we have a landid map on our listing there should be
     no map vs satellite picker. the totality of our custom mapping will be the embedded landid map"). When it can't be had our own map takes its place */
  var live = null, LINES = { way: ['Trail or drive', 2.4, '#111', '0 5', 'round'], power: ['Power line', 1.8, '#0c0f24', '9 3 2 3'], fiber: ['Fiber line', 1.8, '#0c0f24', '3 3'], easement: ['Easement', 2.2, '#686672', '12 5'] };
  function landid() {
    var on = whole(); key.style.display = on ? 'none' : ''; svg.style.visibility = on ? 'hidden' : ''; box.classList.toggle('is-live', on); if (!on) return;
    if (!live) {
      var at = 'https://id.land/maps/' + d.landid + '/embed/unbranded/minimal/1', clock = 0, tap = mk('isg-lt__tap', box, null, 'button');
      live = mk('isg-lt__live', null, null, 'iframe'); live.title = 'Map of this property, by Land id'; live.setAttribute('allowfullscreen', ''); box.insertBefore(live, tap);
      tap.type = 'button'; tap.setAttribute('aria-label', 'Open the map full screen'); tap.isgSay = isgLotSay(tap);
      isgLotFull(tap, at, o.place || d.name, o.root);
      /* a frame that was refused still says it loaded, so a refused fetch wins over it */
      var none = function (sure) { if (!live || (live.isgIn && !sure)) return; clearTimeout(clock); live.remove(); tap.remove(); live = null; sky.off = 1; draw(); if (o.off) o.off(); };
      var go = function () {
        /* a map deleted in Land id: our own takes its place before Land id's error page can show */
        isgLandidAlive(d.landid).then(function (ok) { if (ok) load(); else none(true); });
      };
      var load = function () {
        clock = setTimeout(function () { none(); }, 20000); live.onload = function () { if (!live) return; clearTimeout(clock); live.isgIn = 1; }; live.src = at;
        if (window.fetch) fetch(at, { mode: 'no-cors' }).catch(function () { none(true); });
      };
      /* asked for when the visitor comes near it, so the top of the page loads as before */
      if (window.IntersectionObserver) { var eye = new IntersectionObserver(function (e) { if (e.some(function (v) { return v.isIntersecting; })) { eye.disconnect(); go(); } }, { rootMargin: '700px 0px' }); eye.observe(box); } else go();
    }
    /* the picture's own height: the small print stands under it in the same box */
    [live, live.nextSibling].forEach(function (e) { e.style.height = svg.clientHeight + 'px'; });
    setTimeout(live.nextSibling.isgSay, 60);
  }
  /* that service leaves about one ask in four hanging (12/30/2026): ask again, each time at a new address so the browser does not wait on the first, and take the first answer */
  function again(ask, all) {
    return new Promise(function (yes, no) {
      var kill = [], clocks = [], done = 0, bad = 0, gaps = [0, 900, 2000, 3400, 5200, 7600];
      function end(f, v, k) { if (done) return; done = 1; clocks.forEach(clearTimeout); kill.forEach(function (c, i) { if (c && i !== k) c.abort(); }); f(v); }
      if (all) all.signal.addEventListener('abort', function () { end(no, 0, -1); });
      gaps.forEach(function (ms, k) { clocks.push(setTimeout(function () { var c = kill[k] = window.AbortController ? new AbortController() : null; ask(k, c && c.signal).then(function (v) { if (!v || !v.features) throw 0; end(yes, v, k); }).catch(function () { if (++bad === gaps.length) end(no, 0, -1); }); }, ms)); });
    });
  }
  /* the U.S. Geological Survey's own contour lines: the heavier ones carry their height, hollows carry ticks. A wide view keeps the heavier ones alone */
  function contours(W, H, s) {
    if (!d.geo) return null; var q = ground(W, H, s), id = q.id;
    if (topo.id !== id && topo.wait !== id && topo.bad !== id) {
      var stop = window.AbortController ? new AbortController() : null, last = topo.stop, clock = setTimeout(function () { if (stop) stop.abort(); none(); }, 15000), wide = q.hw > 2600 || q.hh > 2600;
      topo.wait = id; topo.stop = stop; if (last) last.abort();
      var none = function () { if (topo.wait === id) { topo.wait = null; topo.bad = id; } };
      Promise.all((wide ? [25, 33] : [25, 33, 26, 34, 27, 35]).map(function (n) {
        return again(function (k, sig) { return fetch('https://carto.nationalmap.gov/arcgis/rest/services/contours/MapServer/' + n + '/query?f=json&where=' + (k + 1) + '%3D' + (k + 1) + '&outFields=contourelevation,contourinterval&returnGeometry=true&inSR=4326&outSR=4326&geometryType=esriGeometryEnvelope&spatialRel=esriSpatialRelIntersects&geometryPrecision=6&maxAllowableOffset=0.00001&geometry=' + [q.w, q.s, q.e, q.n].map(function (v) { return v.toFixed(6); }).join(','), sig ? { signal: sig } : {}).then(function (r) { return r.json(); }); }, stop)
          .then(function (j) { if (!j.features || j.exceededTransferLimit) throw 0; return j.features.map(function (f) { return { bold: n === 25 || n === 33, low: n > 32, ft: +f.attributes.contourelevation, by: +f.attributes.contourinterval, l: (f.geometry && f.geometry.paths || []).map(function (p) { return p.map(function (c) { return [(c[0] - d.geo[1]) * q.kx, (d.geo[0] - c[1]) * 111132]; }); }) }; }); });
      })).then(function (r) { clearTimeout(clock); if (topo.wait !== id) return; topo.wait = null; topo.id = id; topo.stop = null; topo.lines = [].concat.apply([], r); topo.by = wide ? 0 : topo.lines.reduce(function (m, l) { return m || l.by; }, 0); draw(); }).catch(function () { clearTimeout(clock); none(); });
    }
    return ready(topo, q) ? topo : null;
  }
  /* a subdivision's map wears the area guide map's look (Alex 2026-12-30: "this just seems so plain compared to the area guide one"): height lines to the frame's edge, solid #eee lots parted by white gaps, dark roads, navy water, the home's lot in the for sale blue */
  var sheet = !d.land && !d.parcel; if (sheet) host.classList.add('is-sheet');
  function draw() {
    if (host.classList.contains('is-open')) return;
    var all = host.clientWidth, wide = all >= 680 && !d.land; host.classList.toggle('is-wide', wide);
    var W = box.clientWidth; if (!W) return; units();
    var b = frame(), spare = 26, most = Math.max(home ? 170 : sheet && all < 680 ? 280 : 220, (o.room ? o.room() : 700) - 16 - top.offsetHeight - 12 - (wide ? 0 : facts.offsetHeight + 12) - 56);
    host.classList.toggle('is-low', (o.room ? o.room() : 700) < 320);
    var tall = Math.min(most, wide ? 560 : d.land ? Math.max(340, W * .6) : 480);
    /* the way in from the main road shows wherever the lots stay large enough to read */
    if (sheet && !home && d.show && Math.min((W - 2 * spare) / (d.show[2] - d.show[0]), (tall - 2 * spare) / (d.show[3] - d.show[1])) >= .42) b = d.show;
    var s = Math.min((W - 2 * spare) / (b[2] - b[0]), (tall - 2 * spare) / (b[3] - b[1])), H = Math.round(Math.min(tall, (b[3] - b[1]) * s + 2 * spare));
    /* the ground is drawn only so far to each side: on a wide frame the map comes closer and shifts, so no edge stands empty and no road stops short */
    var side = null, wideEnough = false; if (sheet) {
      side = d.slug === 'lakewoods' ? [-980, 895] : (d.con || []).map(function (l) { return l[1]; }).concat(d.water || []).reduce(function (c, l) { for (var i = 0; i < l.length; i += 2) c = [Math.min(c[0], l[i]), Math.max(c[1], l[i])]; return c; }, [1e9, -1e9]);
      if (W / s > side[1] - side[0]) { var y0 = 1e9, y1 = -1e9; d.lots.forEach(function (l) { pts(l.r).forEach(function (p) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); }); var near = Math.min(W / (side[1] - side[0]) * 1.002, (tall - 16) / (y1 - y0)); if (near > s) { s = near; b = [b[0], y0, b[2], y1]; H = Math.round(Math.min(tall, (y1 - y0) * s + 2 * spare)); } }
      wideEnough = W / s <= side[1] - side[0];
    }
    /* beside a taller facts column the map takes the column's height, as far as its ground reaches, so nothing stands empty above or below it */
    var deep = null; if (sheet && wide && (d.con || []).length) {
      deep = d.con.reduce(function (c, l) { l = l[1]; for (var i = 1; i < l.length; i += 2) c = [Math.min(c[0], l[i]), Math.max(c[1], l[i])]; return c; }, [1e9, -1e9]);
      var column = [].reduce.call(facts.children, function (c, k) { return c + (k.offsetHeight ? k.offsetHeight + 20 : 0); }, -20) - top.offsetHeight - 12 - Math.max(20, key.offsetHeight) - 30;
      H = Math.max(H, Math.round(Math.min(column, (deep[1] - deep[0]) * s)));
    }
    var ox = W / 2 - (b[0] + b[2]) / 2 * s, oy = H / 2 - (b[1] + b[3]) / 2 * s;
    if (deep && H <= (deep[1] - deep[0]) * s) oy = Math.min(-deep[0] * s, Math.max(H - deep[1] * s, oy));
    if (wideEnough) ox = Math.min(-side[0] * s, Math.max(W - side[1] * s, ox));
    function X(p) { return [p[0] * s + ox, p[1] * s + oy]; }
    /* height lines as smooth curves */
    function curve(a) {
      var p = pts(a).map(X), n = p.length, f = function (q, r) { return ((q[0] + r[0]) / 2).toFixed(1) + ' ' + ((q[1] + r[1]) / 2).toFixed(1); }, k = function (q) { return q[0].toFixed(1) + ' ' + q[1].toFixed(1); };
      if (Math.hypot(a[0] - a[a.length - 2], a[1] - a[a.length - 1]) < 15) { p.pop(); n--; var o = 'M' + f(p[n - 1], p[0]); p.forEach(function (q, i) { o += 'Q' + k(q) + ' ' + f(q, p[(i + 1) % n]); }); return o + 'z'; }
      var c = 'M' + k(p[0]); for (var i = 1; i < n - 1; i++) c += 'Q' + k(p[i]) + ' ' + (i === n - 2 ? k(p[n - 1]) : f(p[i], p[i + 1])); return c;
    }
    function path(r, z) { return pts(r).map(function (p, i) { p = X(p); return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + (z ? 'Z' : ''); }
    svg.innerHTML = ''; svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.height = H + 'px';
    var id = 'isg-lt-' + (d.slug || 'm'), defs = el('defs', {}, svg), fade = 22;
    /* everything thins out at the frame, never a cut edge */
    [['x', W], ['y', H]].forEach(function (q) { var g = el('linearGradient', q[0] === 'x' ? { id: id + 'x' } : { id: id + 'y', x2: 0, y2: 1 }, defs); [[0, 0], [fade / q[1], 1], [1 - fade / q[1], 1], [1, 0]].forEach(function (c) { el('stop', { offset: c[0], 'stop-color': '#fff', 'stop-opacity': c[1] }, g); }); });
    var m1 = el('mask', { id: id + 'mx' }, defs), m2 = el('mask', { id: id + 'my' }, defs); el('rect', { width: W, height: H, fill: 'url(#' + id + 'x)' }, m1); el('rect', { width: W, height: H, fill: 'url(#' + id + 'y)' }, m2);
    if (d.golf) mow(defs, id + 'g');
    var land = d.land || sheet ? el('g', {}, svg) : el('g', { mask: 'url(#' + id + 'my)' }, el('g', { mask: 'url(#' + id + 'mx)' }, svg));
    var g = d.golf;
    /* only roads that reach the lots by road inside the frame: a loose stub at the edge is left out */
    function joined() {
      var bits = [], kept = [], more = true;
      d.roads.forEach(function (r) {
        var p = pts(r[2]), run = [];
        function end() { if (run.length > 1) bits.push([r[0], r[1], [].concat.apply([], run), run.filter(clear)]); run = []; }
        p.forEach(function (b, i) {
          if (!i) return; var a = p[i - 1], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6));
          for (var j = i > 1 ? 1 : 0; j <= k; j++) { var q = [a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k], x = X(q); if (x[0] > -4 && x[0] < W + 4 && x[1] > -4 && x[1] < H + 4) run.push(q); else end(); }
        });
        end();
      });
      /* a join at the very edge can't be seen, so it doesn't count */
      function clear(q) { var x = X(q); return x[0] > 8 && x[0] < W - 8 && x[1] > 8 && x[1] < H - 8; }
      function near(a, b, m) { return a.some(function (p) { return b.some(function (q) { return Math.abs(p[0] - q[0]) < m && Math.abs(p[1] - q[1]) < m; }); }); }
      if (d.land && !d.lots.length) return bits;
      var lots = d.lots.map(function (l) { return pts(l.r); });
      bits = bits.filter(function (b) { if (lots.some(function (l) { return near(b[3], l, 30); })) { kept.push(b); return false; } return true; });
      while (more) { more = false; bits = bits.filter(function (b) { if (kept.some(function (k) { return near(b[3], k[3], 8); })) { kept.push(b); more = true; return false; } return true; }); }
      /* a highway carries its sign, and the home's own road its name, so they stay */
      return kept.concat(bits.filter(function (b) { return hwy(b[0]) || ours(b[0]); }));
    }
    if (sheet) (d.con || []).forEach(function (c) { if (c[1].length > 8 && (s > .24 || !(c[0] % 40) || !(c[0] % 100))) el('path', { d: curve(c[1]), fill: 'none', stroke: c[0] % 100 ? '#e3e3e7' : '#d6d6db', 'stroke-width': c[0] % 100 ? 1 : 1.75, 'stroke-linejoin': 'round' }, land); });
    /* anybody's vacant land (land.js), in the look of the lake pages: flat #eee land with solid edges, plain white roads, navy water */
    var air = d.land && aerial(W, H, s), hills = d.land && contours(W, H, s); if (d.land) ways();
    if (d.land) {
      el('rect', { width: W, height: H, fill: '#eee' }, land);
      if (air) { var o0 = X(air.box); ['far', 'near'].forEach(function (k) { if (air[k]) el('image', { href: air[k], x: o0[0], y: o0[1], width: air.box[2] * s, height: air.box[3] * s, preserveAspectRatio: 'none' }, land); }); }
      /* over the photo nothing is tinted, so the ground stays plain to see (Alex 2026-12-30: "satellite is impossible to see"): no owner shades, and wetland is its edge and a few pale tufts */
      if (!air) d.lots.forEach(function (l) { if (l.tone) el('path', { d: path(l.r, 1), fill: l.tone }, land); });
      /* wetland is a pattern over the owners' shades, with its name on it, so it never rests on color alone. One mask holds every piece, so no seam shows between them */
      if ((d.wet || []).length) {
        var bog = el('mask', { id: id + 'm', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: '#fff', 'fill-rule': 'evenodd', stroke: '#fff', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }, bog); });
        marsh(defs, id + 'q', air); var wetBox = el('g', { mask: 'url(#' + id + 'm)' }, land); if (!air) el('rect', { width: W, height: H, fill: '#434e76', 'fill-opacity': .16 }, wetBox);
        if (air) {
          var rim = el('mask', { id: id + 'e', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); [['#fff', 5.2], ['#000', 2.6]].forEach(function (c) { d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: c[0], 'fill-rule': 'evenodd', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round' }, rim); }); });
          /* the edge is dotted, so it never reads as a contour line, and the legend box is dotted the same */
          var dots = el('g', { mask: 'url(#' + id + 'e)' }, land); d.wet.forEach(function (f) { el('path', { d: f.map(function (r) { return path(r, 1); }).join(''), fill: 'none', stroke: '#fff', 'stroke-width': 5.2, 'stroke-dasharray': '2.2 4.4', 'stroke-opacity': .9 }, dots); });
        }
        /* whole tufts are left out under the name, never cut through */
        var tuftGap = el('mask', { id: id + 'n', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); el('rect', { width: W, height: H, fill: '#fff' }, tuftGap);
        el('rect', { width: W, height: H, fill: 'url(#' + id + 'q)', mask: 'url(#' + id + 'n)' }, wetBox);
      }
    }
    if (hills) hills.lines.forEach(function (c) {
      c.l.forEach(function (l) {
        var q = l.map(X), way = q.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('');
        if (air) el('path', { d: way, fill: 'none', stroke: '#0c0f24', 'stroke-opacity': .4, 'stroke-width': c.bold ? 3.4 : 2.6, 'stroke-linejoin': 'round' }, land);
        el('path', { d: way, fill: 'none', stroke: air ? '#fff' : '#686672', 'stroke-opacity': air ? .85 : .6, 'stroke-width': air ? (c.bold ? 1.8 : 1.1) : c.bold ? 1.3 : .7, 'stroke-linejoin': 'round' }, land);
        if (!c.low || Math.hypot(q[0][0] - q[q.length - 1][0], q[0][1] - q[q.length - 1][1]) > 2) return;
        var run = walk(q), turn = q.reduce(function (a, p, i) { var n = q[(i + 1) % q.length]; return a + p[0] * n[1] - n[0] * p[1]; }, 0) > 0 ? 1 : -1, tick = '';
        for (var at = 5; at < run.long - 1; at += 14) { var m = run.at(at), n = run.at(at + 1), k = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1; tick += 'M' + m[0].toFixed(1) + ' ' + m[1].toFixed(1) + 'l' + (-(n[1] - m[1]) / k * 4 * turn).toFixed(1) + ' ' + ((n[0] - m[0]) / k * 4 * turn).toFixed(1); }
        el('path', { d: tick, fill: 'none', stroke: air ? '#fff' : '#686672', 'stroke-opacity': air ? .85 : .6, 'stroke-width': 1 }, land);
      });
    });
    /* the water side of a shore carries thin lines that follow it, so water never reads as empty paper */
    if (!d.parcel && !sheet && (d.water || []).length) {
      var sea = d.water.map(function (r) { return path(r, 1); }).join(''); el('path', { d: sea, 'clip-rule': 'evenodd' }, el('clipPath', { id: id + 'w' }, defs));
      var tide = el('g', { 'clip-path': 'url(#' + id + 'w)' }, land); [[17, '#cfcfd5'], [11, '#b4b4bb'], [5.5, '#8a8a92']].forEach(function (c) { [[2 * c[0] + 1, c[1]], [2 * c[0] - 1, '#fff']].forEach(function (q) { el('path', { d: sea, fill: 'none', stroke: q[1], 'stroke-width': q[0], 'stroke-linejoin': 'round' }, tide); }); });
    }
    if (d.beach) { stipple(defs, id + 'b'); d.beach[1].forEach(function (r) { el('path', { d: path(r, 1), fill: 'url(#' + id + 'b)' }, land); }); }
    (d.land ? [] : d.water || []).forEach(function (r) { el('path', sheet ? { d: path(r, 1), fill: '#0c0f24' } : { d: path(r, 1), fill: 'none', stroke: '#111', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, land); });
    if (air) (d.stream || []).forEach(function (r) { el('path', { d: path(r[1]), fill: 'none', stroke: '#fff', 'stroke-width': 4.5, 'stroke-opacity': .75, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    (d.stream || []).forEach(function (r) { el('path', { d: path(r[1]), fill: 'none', stroke: d.land ? '#0c0f24' : '#111', 'stroke-width': d.land ? 2 : 1.3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    var lakeBox = el('g', { opacity: air ? .6 : 1 }, land); (d.lakes || []).forEach(function (l) { el('path', { d: l[1].map(function (r) { return path(r, 1); }).join(''), fill: '#0c0f24', 'fill-rule': 'evenodd' }, lakeBox); });
    var dug = (d.ponds || []).map(X).filter(function (p) { return p[0] > 16 && p[0] < W - 16 && p[1] > 12 && p[1] < H - 12; });
    /* golf ponds and hole numbers stay out: beside a marked lot they read as other lots */
    /* each road once, in one weight, then the lots over it */
    function hwy(n) { return /highway|hwy/i.test(n) && !/^old /i.test(n); }
    var part = Math.max(1.2, Math.min(5, s * 7)).toFixed(1);
    /* our own outline can differ from the county's (a survey): no neighbor's line runs through it */
    var fence = land; if (d.ours && own) { var off = el('mask', { id: id + 'f', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs); el('rect', { width: W, height: H, fill: '#fff' }, off); mine.forEach(function (l) { el('path', { d: path(l.r, 1), fill: '#000' }, off); }); fence = el('g', { mask: 'url(#' + id + 'f)' }, land); }
    if (sheet) {
      d.lots.forEach(function (l) { if (!(home && l.ur)) el('path', { d: path(l.f || l.r, 1), fill: is(l) && !home ? '#94a6cd' : '#eee', stroke: '#fff', 'stroke-width': part, 'stroke-linejoin': 'round' }, land); });
      if (g) [['f', 'url(#' + id + 'g)'], ['g', '#9ca8a0'], ['b', '#fff'], ['w', '#0c0f24']].forEach(function (k) { el('path', { d: (g[k[0]] || []).map(function (r) { return path(r, 1); }).join(''), fill: k[1] }, land); });
    } else d.lots.forEach(function (l) { if (!is(l) && !(home && l.ur)) el('path', { d: path(l.f || l.r, 1), fill: 'none', stroke: d.land ? '#fff' : '#a3a3aa', 'stroke-width': W < 500 ? .8 : 1, 'stroke-linejoin': 'round' }, fence); });
    function ours(n) { return !!o.road && (n.toLowerCase() === o.road.toLowerCase() || shot(n).toLowerCase() === o.road.toLowerCase()); }
    var drawn = joined();
    drawn.forEach(function (r) { el('path', { d: path(r[2]), fill: 'none', stroke: d.land ? '#fff' : sheet ? '#31303f' : '#dcdce1', 'stroke-width': d.land ? hwy(r[0]) ? 7 : r[0] ? 5 : 3 : sheet ? (hwy(r[0]) ? 1 : 0) + Math.max(1.8, Math.min(3.4, 1 + s * 4)) : hwy(r[0]) ? 5 : 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, land); });
    /* close up, a condominium building is its units */
    var split = home ? d.lots.filter(function (l) { return l.ur; }) : [];
    (air ? [] : d.bld || []).forEach(function (r) { var q = split.length && pts(r); if (!split.some(function (l) { return inside(center(q), pts(l.r)) || Object.keys(l.ur).some(function (k) { return inside(center(pts(l.ur[k])), q); }); })) el('path', { d: path(r, 1), fill: '#a3a3aa' }, land); });
    split.forEach(function (l) { Object.keys(l.ur).forEach(function (k) { if (k !== o.unit) el('path', { d: path(l.ur[k], 1), fill: '#e4e4e7', stroke: '#8a8a92', 'stroke-width': .9, 'stroke-linejoin': 'round' }, land); }); });
    if (home && sheet) el('path', { d: path(home, 1), fill: '#fff', stroke: '#fff', 'stroke-width': 5, 'stroke-linejoin': 'round' }, svg);
    if (home) el('path', { d: path(home, 1), fill: '#111', stroke: '#111', 'stroke-width': 1.4, 'stroke-linejoin': 'round' }, svg);
    if (d.parcel) outline(); else if (!home) mine.forEach(function (own) { el('path', { d: path(own.f || own.r, 1), fill: 'none', stroke: '#31303f', 'stroke-width': 1.8, 'stroke-linejoin': 'round' }, svg); });
    if (own && !home && !d.parcel) (d.bld || []).forEach(function (r) { var c = center(pts(r)); if (mine.some(function (l) { return inside(c, pts(l.r)); })) el('path', { d: path(r, 1), fill: '#686672' }, svg); });

    /* what we drew on our own Land id map: trails and drives, lines and places (its parcel lines are never copied) */
    var said = {}, spots = [];
    (d.marks || []).forEach(function (m) {
      var k = LINES[m[0]]; if (!k) { var c = X(m[2]); if (c[0] > 14 && c[0] < W - 14 && c[1] > 12 && c[1] < H - 12) spots.push([m[1], c]); return; }
      if (!pts(m[2]).map(X).some(function (c) { return c[0] > 0 && c[0] < W && c[1] > 0 && c[1] < H; })) return; said[m[0]] = 1; stroke(svg, path(m[2]), k);
    });

    /* recorded walking paths, dotted as on any trail map, over the lots they cross */
    var walks = (d.paths || []).map(function (r) { return pts(r[1]).map(X); }), trail = el('g', { mask: 'url(#' + id + 'my)' }, el('g', { mask: 'url(#' + id + 'mx)' }, svg));
    (d.paths || []).forEach(function (r) { [['#fff', 5], ['#111', 2.4]].forEach(function (c, i) { el('path', { d: path(r[1]), fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-linejoin': 'round', 'stroke-linecap': 'round', 'stroke-dasharray': i ? '0 5' : 'none' }, trail); }); });

    /* one bold line around everything for sale; where it is several parcels, the lines between them stay thin. What lies on the land shows through */
    function outline() {
      var rim = el('mask', { id: id + 'o', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: W, height: H }, defs), all = mine.map(function (l) { return path(l.r, 1); });
      el('rect', { width: W, height: H, fill: '#fff' }, rim); all.forEach(function (p) { el('path', { d: p, fill: '#000', stroke: '#000', 'stroke-width': .8 }, rim); });
      if (d.land) el('path', { d: all.join(''), fill: 'none', stroke: air ? '#0c0f24' : '#fff', 'stroke-width': air ? 14 : 10, 'stroke-linejoin': 'round', mask: 'url(#' + id + 'o)' }, svg);
      if (all.length > 1) all.forEach(function (p) { el('path', { d: p, fill: 'none', stroke: air ? RIM : '#777', 'stroke-width': air ? 1.5 : 1 }, svg); });
      el('path', { d: all.join(''), fill: 'none', stroke: air ? RIM : d.land ? '#0c0f24' : '#111', 'stroke-width': air ? 9 : d.land ? 6 : 5.4, 'stroke-linejoin': 'round', mask: 'url(#' + id + 'o)' }, svg);
    }

    /* names: nothing may stand on the pin, the lot, another name or out of the frame */
    var took = [], names = el('g', {}, svg), pin = null, edges = d.parcel ? mine.map(function (l) { var q = pts(l.r).map(X); return q.concat([q[0]]); }) : [];
    if (!d.parcel) mine.forEach(function (own) { var q = pts(own.f || own.r).map(X), xs = q.map(function (p) { return p[0]; }), ys = q.map(function (p) { return p[1]; }); took.push([Math.min.apply(0, xs) - 3, Math.min.apply(0, ys) - 3, Math.max.apply(0, xs) + 3, Math.max.apply(0, ys) + 3]); });
    split.forEach(function (l) { Object.keys(l.ur).forEach(function (k) { var q = pts(l.ur[k]).map(X), x = q.map(function (p) { return p[0]; }), y = q.map(function (p) { return p[1]; }); took.push([Math.min.apply(0, x), Math.min.apply(0, y), Math.max.apply(0, x), Math.max.apply(0, y)]); }); });
    /* an outlined parcel needs no pin (Alex 2026-12-30) */
    if (own && d.parcel) pin = null; else if (own) pin = middle(pts(home || own.f || own.r)); else if (d.pin) pin = d.pin;
    var bare = took.length;
    if (pin) { pin = X(pin); took.push([pin[0] - 10, pin[1] - 27, pin[0] + 10, pin[1] + 2]); }
    var bogs = d.land ? (d.wet || []).map(function (f) { return f.map(function (r) { return pts(r).map(X); }); }) : [];
    dug.forEach(function (p) { pond(land, p[0], p[1], 1); took.push([p[0] - 13, p[1] - 9, p[0] + 13, p[1] + 9]); });
    if (pin) marker(svg, pin[0], pin[1], 1);
    spots.forEach(function (c) { el('circle', { cx: c[1][0], cy: c[1][1], r: 5, fill: '#283362', stroke: '#fff', 'stroke-width': 2 }, svg); took.push([c[1][0] - 7, c[1][1] - 7, c[1][0] + 7, c[1][1] + 7]); });
    function free(b) { return b[0] > 4 && b[1] > 4 && b[2] < W - 4 && b[3] < H - 4 && !took.some(function (t) { return b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]; }) && !edges.some(function (l) { return cross(l, [b[0] - 2, b[1] - 2, b[2] + 2, b[3] + 2]); }); }
    function soaked(p) { return bogs.some(function (f) { return f.reduce(function (c, r) { return inside(p, r) ? !c : c; }, false); }) && !(d.water || []).some(function (r) { return inside(p, pts(r).map(X)); }); }
    var meter = document.createElement('canvas').getContext('2d');
    function shot(n) { return n.replace(/ Avenue$/, ' Ave').replace(/ Boulevard$/, ' Blvd').replace(/ Drive$/, ' Dr').replace(/ Road$/, ' Rd').replace(/ Lane$/, ' Ln').replace(/ Street$/, ' St').replace(/ Trail$/, ' Trl').replace(/ Circle$/, ' Cir'); }
    spots.forEach(function (c) {
      meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText(c[0]).width, x = c[1][0], y = c[1][1];
      [[x + 10, y], [x - 10 - w, y], [x - w / 2, y - 15], [x - w / 2, y + 15], [x + 7, y - 13], [x + 7, y + 13], [x - 7 - w, y - 13], [x - 7 - w, y + 13]].some(function (q) {
        var b = [q[0] - 1, q[1] - 7, q[0] + w + 1, q[1] + 7]; if (!free(b)) return false; took.push(b); el('text', { x: q[0], y: q[1] + 4, 'class': 'isg-lt__road', style: 'font-weight:500;fill:#0c0f24;stroke:#fff' }, names).textContent = c[0]; return true;
      });
    });
    /* the water by name, where it is widest: larger than a road's name, on two lines when that lets it be larger still */
    (d.lakes ? d.lakes.filter(function (l) { return l[0]; }) : [[d.waterName, d.water]]).forEach(function (lake) {
      if (!lake[0]) return; var best = null, lakes = (lake[1] || []).map(function (q) { return pts(q).map(X); }), two = lake[0].split(' ');
      two = two.length > 1 ? [two.slice(0, -1).join(' '), two[two.length - 1]] : [lake[0]];
      [[17, two], [15, two], [15, [lake[0]]], [13, two], [12, [lake[0]]], [12, two]].forEach(function (f) {
        if (best) return; meter.font = '500 ' + f[0] + 'px Roboto, sans-serif'; var w = Math.max.apply(0, f[1].map(function (t) { return meter.measureText(t).width; })), h = f[1].length * f[0] * 1.2;
        for (var y = h / 2 + 8; y < H - h / 2 - 8; y += 6) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 6) {
          var box = [x - w / 2 - 5, y - h / 2 - 2, x + w / 2 + 5, y + h / 2 + 2]; if (!free(box)) continue;
          lakes.forEach(function (l) { if (!inside([x, y], l) || cross(l.concat([l[0]]), box)) return; var g = Math.min(gap(l, [x - w / 2, y]), gap(l, [x + w / 2, y]), 60) - Math.hypot(x - W / 2, y - H / 2) / 40; if (!best || g > best[0]) best = [g, x, y, box, f]; });
        }
      });
      if (!best) return; took.push(best[3]); var f = best[4]; f[1].forEach(function (t, i) { el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: best[1].toFixed(1), y: (best[2] + (i - (f[1].length - 1) / 2) * f[0] * 1.2 + f[0] * .35).toFixed(1), style: 'font-size:' + f[0] + 'px' + (d.land || sheet ? ';fill:#fff;stroke:#0c0f24' : '') }, names).textContent = t; });
    });
    var rows = {}; d.roads.forEach(function (r) { if (r[0]) (rows[r[0]] = rows[r[0]] || []).push(pts(r[2])); });
    var brooks = {}; (d.stream || []).forEach(function (r) { if (!r[0]) return; brooks[r[0]] = 1; (rows[r[0]] = rows[r[0]] || []).push(pts(r[1])); });
    function serves(n) { return rows[n].reduce(function (c, line) { return c + d.lots.filter(function (l) { return !is(l) && line.some(function (p) { return pts(l.r).some(function (q) { return Math.hypot(p[0] - q[0], p[1] - q[1]) < 30; }); }); }).length; }, 0) || (d.lots.some(function (l) { var q = pts(l.r); return rows[n].some(function (line) { return line.some(function (p) { return inside(p, q) || gap(q.concat([q[0]]), p) < 30; }); }); }) ? .5 : 0); }
    var road = o.road ? Object.keys(rows).filter(function (n) { return shot(n).toLowerCase() === o.road.toLowerCase() || n.toLowerCase() === o.road.toLowerCase(); })[0] : null;
    var list = Object.keys(rows).map(function (n) { return [n, n === road ? 1e6 : serves(n)]; }).filter(function (r) { return (r[1] > 0 || hwy(r[0]) || d.parcel || sheet && drawn.some(function (q) { return q[0] === r[0] && walk(pts(q[2]).map(X)).long > 90; })) && (brooks[r[0]] || drawn.some(function (q) { return q[0] === r[0]; })); }).sort(function (a, b) { return b[1] - a[1]; });
    var missed = [], lines = d.roads.map(function (r) { return [r[0], pts(r[2]).map(X)]; }).concat((d.stream || []).map(function (r) { return [r[0], pts(r[1]).map(X)]; }));
    /* a level name never lies across another road, where it would read as that road's */
    function others(n, q) { return lines.some(function (r) { return r[0] !== n && cross(r[1], q); }); }
    /* a name that covers most of its own short road reads as the next road's */
    function hides(run, cells) { for (var j = 0, c = 0; j <= 20; j++) { var p = run.at(run.long * j / 20); if (cells.some(function (q) { return p[0] > q[0] && p[0] < q[2] && p[1] > q[1] && p[1] < q[3]; })) c++; } return c > 10; }
    function gap(l, m) { for (var i = 1, g = 1e9; i < l.length; i++) { var a = l[i - 1], b = l[i], x = b[0] - a[0], y = b[1] - a[1], q = x * x + y * y, t = q ? Math.max(0, Math.min(1, ((m[0] - a[0]) * x + (m[1] - a[1]) * y) / q)) : 0; g = Math.min(g, Math.hypot(a[0] + x * t - m[0], a[1] + y * t - m[1])); } return g; }
    /* the line from a name to its road may not cross another road */
    function leads(n, a, b) { var far = Math.hypot(b[0] - a[0], b[1] - a[1]), walked = strict ? 6 : far / 4, end = strict ? far : far * .7; for (var i = walked; i < end; i += 4) { var x = a[0] + (b[0] - a[0]) * i / far, y = a[1] + (b[1] - a[1]) * i / far, q = [x - 2, y - 2, x + 2, y + 2]; if (others(n, q) || walks.some(function (l) { return cross(l, q); })) return true; } return false; }
    function clears(b) { return !took.slice(bare).some(function (t) { return b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1]; }); }
    /* where that line meets the name, and the ground it takes: it never runs through another name, and no name is set on it */
    function meets(m, w, c) { return [Math.max(m[0] - w / 2 - 2, Math.min(m[0] + w / 2 + 2, c[0])), Math.max(m[1] - 6, Math.min(m[1] + 6, c[1]))]; }
    function string(m, w, c) { var a = meets(m, w, c), far = Math.hypot(a[0] - c[0], a[1] - c[1]), k = Math.max(1, Math.ceil(far / 4)), q = []; for (var i = 0; i <= k; i++) { var x = c[0] + (a[0] - c[0]) * i / k, y = c[1] + (a[1] - c[1]) * i / k; q.push([x - 2.5, y - 2.5, x + 2.5, y + 2.5]); } return q; }
    function nearest(n, m) { var mineAt = 1e9, near = 1e9; lines.forEach(function (r) { var g = gap(r[1], m); if (r[0] === n) mineAt = Math.min(mineAt, g); else near = Math.min(near, g); }); return mineAt < near; }
    function cross(l, q) { for (var i = 1; i < l.length; i++) { var a = l[i - 1], b = l[i]; if (a[0] <= q[0] && b[0] <= q[0] || a[0] >= q[2] && b[0] >= q[2] || a[1] <= q[1] && b[1] <= q[1] || a[1] >= q[3] && b[1] >= q[3]) continue; var k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)); for (var j = 0; j <= k; j++) { var x = a[0] + (b[0] - a[0]) * j / k, y = a[1] + (b[1] - a[1]) * j / k; if (x > q[0] && x < q[2] && y > q[1] && y < q[3]) return true; } } return false; }
    list.filter(function (r) { return hwy(r[0]); }).forEach(function (r) { sign(r[0]); });
    /* the public beach by name, level on it or just off it, never on the path or the shore line */
    (function () {
      if (!d.beach) return; meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText(d.beach[0]).width, best = null, sand = d.beach[1].map(function (r) { return pts(r).map(X); }), end = walks[0] ? walks[0][walks[0].length - 1] : [W / 2, H / 2];
      for (var y = 14; y < H - 10; y += 4) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 4) {
        var box = [x - w / 2 - 3, y - 8, x + w / 2 + 3, y + 8]; if (!free(box) || (d.water || []).some(function (l) { l = pts(l).map(X); return inside([x, y], l) || cross(l, box); }) || walks.some(function (l) { return cross(l, box); })) continue;
        var g = Math.min.apply(0, sand.map(function (l) { return inside([x, y], l) ? 0 : gap(l, [x, y]); })); if (g > 16) continue;
        var c = g * 2 + (others('', box) ? 30 : 0) + Math.hypot(x - end[0], y - end[1]) / 4; if (!best || c < best[0]) best = [c, x, y, box];
      }
      if (!best) return; took.push(best[3]); el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: best[1].toFixed(1), y: best[2] + 4, style: 'font-size:12px' }, names).textContent = d.beach[0];
    })();
    /* where the highway leaves the map, the town it goes to */
    (d.toward || []).forEach(function (r) {
      var text = 'To ' + r[0], best = null, at = X([r[1], r[2]]); meter.font = '400 12px Roboto, sans-serif'; var w = meter.measureText(text).width + 16;
      for (var y = 12; y < H - 8; y += 4) for (var x = w / 2 + 6; x < W - w / 2 - 6; x += 4) { if (Math.hypot(x - w / 2 - at[0], y - at[1]) > 70) continue; var q = [x - w / 2 - 2, y - 8, x + w / 2 + 2, y + 8]; if (!free(q) || others('', q) || walks.some(function (l) { return cross(l, q); }) || (d.water || []).some(function (l) { return cross(pts(l).map(X), q); }) || inside([x, y], pts(d.water[0]).map(X))) continue; var c = Math.hypot(x - w / 2 - at[0], y - at[1]) + ((d.bld || []).some(function (l) { return cross(pts(l).map(X), q); }) ? 25 : 0) + (d.lots.some(function (l) { return cross(pts(l.r).map(X), q) || inside([x, y], pts(l.r).map(X)); }) ? 200 : 0); if (!best || c < best[0]) best = [c, x, y, q]; }
      if (!best || best[0] > 70) return; took.push(best[3]); var x = best[1] - w / 2, y = best[2];
      el('path', { d: 'M' + (x + 10) + ' ' + (y - 4) + 'L' + (x + 2) + ' ' + (y + 4) + 'M' + (x + 2) + ' ' + (y - 2) + 'V' + (y + 4) + 'H' + (x + 8), fill: 'none', stroke: '#686672', 'stroke-width': 1.4 }, names);
      el('text', { 'class': 'isg-lt__road', x: (x + 16).toFixed(1), y: y + 4, style: 'font-size:12px' }, names).textContent = text;
    });
    /* a road left without a name goes first in the next try; the try that names the most roads is drawn */
    var seas = [], wade = false, began = 0; if (sheet && (d.water || []).length) { var pool = document.createElement('canvas'), ink; pool.width = Math.ceil(W); pool.height = Math.ceil(H); ink = pool.getContext('2d'); d.water.forEach(function (r) { ink.beginPath(); pts(r).map(X).forEach(function (p) { ink.lineTo(p[0], p[1]); }); ink.fill(); }); seas = ink.getImageData(0, 0, pool.width, pool.height).data; }
    var tries = 0, base = took, pick = null, turn = list.filter(function (r) { return !hwy(r[0]); }), strict = true, small = 0, dry = true;
    for (var trial = 0; trial < (d.parcel ? 1 : walks.length ? 30 : sheet ? 12 : 6); trial++) {
      /* the last tries let a name nearer the path or the next road, before a road goes without its name */
      strict = walks.length && trial < 17; dry = walks.length && trial < 27; small = trial > 4 && trial < 27 ? (trial > 10 && trial < 17 || trial > 21 ? 9.5 : 10.5) : 0;
      if (!trial) began = Date.now(); else if (sheet && !walks.length && trial > 5 && Date.now() - began > 600) break;
      wade = sheet && !walks.length && trial > 6; tries = trial; took = base.slice(); missed = []; var set = []; turn.forEach(function (r) { place(r, set); });
      var score = (!walks.length || strict ? 0 : dry ? 300 : 500) + missed.reduce(function (c, n) { return c + (n === road ? 1e6 : sheet && !serves(n) ? 40 : 1000) + serves(n); }, 0) + set.reduce(function (c, b) { return c + b[1].c / 100; }, 0);
      if (!pick || score < pick[0]) pick = [score, set, missed, took, walks.length && (dry ? strict ? 0 : 1 : 2)];
      if (!missed.length) break; turn = turn.filter(function (r) { return missed.indexOf(r[0]) >= 0 && (!sheet || r[1]); }).concat(turn.filter(function (r) { return missed.indexOf(r[0]) < 0 && (!sheet || r[1]); }), sheet ? turn.filter(function (r) { return !r[1]; }) : []);
    }
    took = pick[3]; missed = pick[2]; var shoal = null;
    pick[1].forEach(function (q) {
      var b = q[1]; if (b.on) tie(b);
      if (d.land && !b.on) beside(b, q[0]);
      /* a name that has to cross the shore is dark on the land and white on the water */
      (b.wet === 2 ? [0, 1] : [b.wet]).forEach(function (wet, twice) {
      if (twice && !shoal) { shoal = el('clipPath', { id: id + 'w' }, defs); d.water.forEach(function (r) { el('path', { d: path(r, 1) }, shoal); }); }
      el('text', { 'class': 'isg-lt__road' + (soaked(b.m) ? ' is-wet' : ''), 'text-anchor': 'middle', transform: 'translate(' + b.m[0].toFixed(1) + ' ' + b.m[1].toFixed(1) + ') rotate(' + (b.t * 180 / Math.PI).toFixed(1) + ')', dy: 4, style: 'font-size:' + b.s + 'px' + (wet ? ';fill:#fff;stroke:#0c0f24' : '') }, twice ? el('g', { 'clip-path': 'url(#' + id + 'w)' }, names) : names).textContent = q[0];
      });
    });
    /* as on the lake maps, a name stands beside its road or river, on one ground, clear of the outline */
    function beside(b, text) {
      meter.font = '400 ' + b.s + 'px Roboto, sans-serif'; var w = meter.measureText(text).width / 2 + 3, c = Math.cos(b.t), n = Math.sin(b.t), edge = own ? pts(own.r).map(X) : [], best = null;
      [-13, 13, -17, 17, -22, 22].forEach(function (o) {
        var m = [b.m[0] - n * o, b.m[1] + c * o], cost = Math.abs(o) / 10, wet = 0;
        [-1, -.5, 0, .5, 1].forEach(function (k) { var x = m[0] + c * w * k, y = m[1] + n * w * k; if (x < 6 || x > W - 6 || y < 9 || y > H - 9) cost += 50; if (soaked([x, y])) wet++;
          edge.forEach(function (e, i) { var f = edge[(i + 1) % edge.length], dx = f[0] - e[0], dy = f[1] - e[1], u = Math.max(0, Math.min(1, ((x - e[0]) * dx + (y - e[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(e[0] + u * dx - x, e[1] + u * dy - y) < 9) cost += 8; }); });
        if (wet && wet < 5) cost += 6;
        [-1, -.5, 0, .5, 1].forEach(function (k) { var x = m[0] + c * w * k, y = m[1] + n * w * k; if (lines.some(function (r) { return cross(r[1], [x - 5, y - 6, x + 5, y + 6]); })) cost += 5; });
        if (others('', [m[0] - Math.abs(c) * w, m[1] - Math.abs(n) * w - 6, m[0] + Math.abs(c) * w, m[1] + Math.abs(n) * w + 6])) cost += 10;
        if (!best || cost < best[0]) best = [cost, m];
      });
      if (best[0] < 50) b.m = best[1];
      for (var k = -1; k <= 1; k += .25) took.push([b.m[0] + c * w * k - 6, b.m[1] + n * w * k - 9, b.m[0] + c * w * k + 6, b.m[1] + n * w * k + 9]);
    }
    /* a name never stands on the walking path */
    function onWalk(cells) { return dry && walks.some(function (l) { return cells.some(function (q) { return cross(l, [q[0], q[1] + 1, q[2], q[3] - 1]); }); }); }
    /* a name lies wholly on land, or wholly on the water, where it is white: never across the shore. 0 land, 1 water, 2 across */
    function afloat(cells) { var n = 0, all = 0; cells.forEach(function (q) { [[0, 1], [2, 1], [0, 3], [2, 3]].forEach(function (k) { all++; if (seas[(Math.round(q[k[1]]) * Math.ceil(W) + Math.round(q[k[0]])) * 4 + 3] > 99) n++; }); }); return !n ? 0 : n === all ? 1 : 2; }
    function place(r, set) {
      var n = r[0], text = shot(n), size = 12, best = null;
      (small ? (n === road ? [[12, 1], [10.5, 1], [12, 2], [10.5, 2], [small, 3]] : [[small, 1], [small, 2]]) : W < 500 && n !== road ? [[12, 1], [10.5, 1]] : [[12, 1], [10.5, 1], [12, 2], [10.5, 2], [12, 3], [10.5, 3]].slice(0, n === road ? 6 : 4)).forEach(function (trial) { if (best) return; size = trial[0]; var pass = trial[1];
      meter.font = '400 ' + size + 'px Roboto, sans-serif'; var w = meter.measureText(text).width;
      rows[n].forEach(function (line) {
        var px = line.map(X), run = walk(px);
        for (var at = w / 2; at <= run.long - w / 2; at += 6) {
          var a = run.at(at - w / 2), z = run.at(at + w / 2), c = run.at(at), t = Math.atan2(z[1] - a[1], z[0] - a[0]);
          var bow = 0; for (var k = 0; k <= 8; k++) { var p = run.at(at - w / 2 + w * k / 8); bow = Math.max(bow, Math.abs((p[0] - a[0]) * Math.sin(t) - (p[1] - a[1]) * Math.cos(t))); }
          if (bow > 5) continue; if (t > Math.PI / 2) t -= Math.PI; if (t < -Math.PI / 2) t += Math.PI;
          /* a stream is a dark line, so its name stands beside it */
          (brooks[n] ? [10, -10] : sheet ? [11, -11] : [0]).forEach(function (off) {
            var mid = [(a[0] + z[0]) / 2 - off * Math.sin(t), (a[1] + z[1]) / 2 + off * Math.cos(t)], cells = tiles(mid, t, w); if (!cells.every(free) || onWalk(cells) || seas.length && !wade && afloat(cells) || off && cells.some(function (q) { return others('', [q[0] + 4, q[1] + 4, q[2] - 4, q[3] - 4]); })) return;
            var cost = bow * 2 + Math.abs(t) * 4 + Math.abs(at - run.long / 2) / run.long * 6; if (!best || cost < best.c) best = { c: cost, m: mid, t: t, k: cells, s: size };
          });
        }
      });
      /* too short or too bent to carry its name: level beside it */
      if (!best) rows[n].forEach(function (line) {
        var px = line.map(X), run = walk(px);
        for (var at = 0; at <= run.long; at += 5) {
          var c = run.at(at), stub = Math.abs(at - run.long / 2) / run.long * 14 + (others(n, [c[0] - 7, c[1] - 7, c[0] + 7, c[1] + 7]) ? 30 : 0);
          /* the dot stands well clear of the next road, so it can't be read as that one's */
          var clear = n === road ? 11 : 8; if (strict && pass < 3 && others(n, [c[0] - clear, c[1] - clear, c[0] + clear, c[1] + clear])) continue;
          /* close by first, then a little way off, where only the line to the road says whose name it is */
          [[w / 2 + 6, 0], [-w / 2 - 6, 0], [0, -11], [0, 11], [w / 2 + 16, 0], [-w / 2 - 16, 0], [w / 2 + 12, -14], [w / 2 + 12, 14], [-w / 2 - 12, -14], [-w / 2 - 12, 14], [0, -22], [0, 22]].concat(n === road || walks.length || tries > 2 ? [[w / 2 + 30, 0], [-w / 2 - 30, 0], [w / 2 + 46, 0], [-w / 2 - 46, 0], [0, 38], [0, 54], [w / 2 + 12, 24], [-w / 2 - 12, 24], [w / 2 + 12, -24], [-w / 2 - 12, -24], [0, 30], [0, -30]] : []).concat(tries > 2 ? [[0, -38], [0, -54], [w / 2 + 12, 40], [-w / 2 - 12, 40], [w / 2 + 12, -40], [-w / 2 - 12, -40], [w / 2 + 24, 32], [-w / 2 - 24, 32], [w / 2 + 24, -32], [-w / 2 - 24, -32], [w / 2 - 6, 24], [6 - w / 2, 24], [w / 2 - 6, -24], [6 - w / 2, -24]] : []).concat(n === road && tries > 2 ? [[w / 2 + 64, 0], [-w / 2 - 64, 0], [w / 2 + 40, 40], [-w / 2 - 40, 40], [w / 2 + 40, -40], [-w / 2 - 40, -40], [0, 70], [0, -70], [w / 2 + 14, 56], [-w / 2 - 14, 56], [w / 2 + 14, -56], [-w / 2 - 14, -56]] : []).forEach(function (v, i) {
            var far = i > 3, mid = [c[0] + v[0], c[1] + v[1]], cost = 40 + i + stub + (far ? 25 : 0) + (i > 11 ? 20 : 0), cells = tiles(mid, 0, w), wet = seas.length ? afloat(cells) : 0; if (wet) cost += wet > 1 ? 60 : 12; if (wet > 1 && !wade || best && cost >= best.c || !cells.every(free) || onWalk(cells)) return;
            if (brooks[n] && cells.some(function (q) { return others('', q); })) return;
            var room = far && strict ? 4 : 0, over = cells.some(function (q) { return others(n, [q[0] - room, q[1] - room, q[2] + room, q[3] + room]); }); if (far ? over || leads(n, c, mid) : pass < 3 && (!nearest(n, mid) || over && pass < 2)) return;
            if (n !== road && hides(run, cells) || !string(mid, w, c).every(clears)) return; best = { c: cost, m: mid, t: 0, k: cells, s: size, w: w, on: c, wet: wet };
          });
        }
      });
      });
      if (!best) { missed.push(n); return; }
      took = took.concat(best.k, best.on ? string(best.m, best.w, best.on) : []); set.push([text, best]);
    }
    /* a name beside its road is tied to it: a thin line from the name to a dot on the road */
    function tie(b) {
      var at = meets(b.m, b.w, b.on), x = at[0], y = at[1];
      el('path', { d: 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + b.on[0].toFixed(1) + ' ' + b.on[1].toFixed(1), fill: 'none', stroke: '#686672', 'stroke-width': 1 }, names); el('circle', { cx: b.on[0].toFixed(1), cy: b.on[1].toFixed(1), r: 2, fill: '#686672' }, names);
    }
    /* a pond the state marks only as a point says what it is */
    dug.forEach(function (p) { meter.font = '500 12px Roboto, sans-serif'; var w = meter.measureText('Pond').width / 2 + 3; [[0, 20], [0, -18], [16 + w, 0], [-16 - w, 0]].some(function (o) { var x = p[0] + o[0], y = p[1] + o[1], q = [x - w, y - 7, x + w, y + 7]; if (!free(q) || others('', q)) return false; el('text', { 'class': 'isg-lt__road isg-lt__water', 'text-anchor': 'middle', x: x.toFixed(1), y: (y + 4.2).toFixed(1) }, names).textContent = 'Pond'; took.push(q); return true; }); });
    if (d.land) bogName();
    /* the height on a heavy contour line, along it, on the straightest free stretch: one to a line, and a second far off on a long one */
    if (hills) hills.lines.forEach(function (c) {
      if (!c.bold || !(c.ft > 0)) return; var text = c.ft.toLocaleString('en-US') + ' ft'; meter.font = '500 11px Roboto, sans-serif'; var w = meter.measureText(text).width + 6;
      c.l.forEach(function (l) {
        var run = walk(l.map(X)), set = [];
        for (var turns = 0; turns < 2; turns++) {
          var best = null;
          for (var at = w / 2; at <= run.long - w / 2; at += 8) {
            var a = run.at(at - w / 2), z = run.at(at + w / 2), m = run.at(at), t = Math.atan2(z[1] - a[1], z[0] - a[0]), bow = 0; if (set.some(function (u) { return Math.hypot(u[0] - m[0], u[1] - m[1]) < 420; })) continue;
            for (var k = 1; k < 6; k++) { var p = run.at(at - w / 2 + w * k / 6); bow = Math.max(bow, Math.abs((p[0] - a[0]) * Math.sin(t) - (p[1] - a[1]) * Math.cos(t))); }
            if (bow > 5) continue; if (t > Math.PI / 2) t -= Math.PI; if (t < -Math.PI / 2) t += Math.PI;
            var cost = bow + Math.abs(t) * 3; if (best && cost >= best[0]) continue; var cells = tiles(m, t, w); if (!cells.every(free) || cells.some(function (q) { return others('', q) || (d.water || []).some(function (l) { l = pts(l).map(X); return inside([(q[0] + q[2]) / 2, (q[1] + q[3]) / 2], l) || cross(l, q); }); })) continue; best = [cost, m, t, cells];
          }
          if (!best) break; set.push(best[1]); took = took.concat(best[3]);
          el('text', { 'class': 'isg-lt__road isg-lt__feet' + (soaked(best[1]) ? ' is-wet' : ''), 'text-anchor': 'middle', transform: 'translate(' + best[1][0].toFixed(1) + ' ' + best[1][1].toFixed(1) + ') rotate(' + (best[2] * 180 / Math.PI).toFixed(1) + ')', dy: 4 }, names).textContent = text;
        }
      });
    });
    function bogName() {
      var c = own ? X(middle(pts(own.r))) : [W / 2, H / 2], w, at = []; meter.font = '500 13px Roboto, sans-serif'; w = meter.measureText('Wetland').width / 2 + 8;
      for (var y = 16; y < H - 16; y += 14) for (var x = w + 6; x < W - w - 6; x += 14) at.push([x, y, Math.hypot(x - c[0], y - c[1] - 34) + (own && !mine.some(function (l) { return inside([x, y], pts(l.r).map(X)); }) ? 1e4 : 0)]);
      at.sort(function (a, b) { return a[2] - b[2]; });
      at.some(function (p) {
        var q = [p[0] - w, p[1] - 13, p[0] + w, p[1] + 13]; if (!free(q) || others('', q)) return false;
        if (![[0, 1], [0, 3], [2, 1], [2, 3]].every(function (k) { return soaked([q[k[0]], q[k[1]]]); }) || !soaked(p)) return false;
        el('text', { 'class': 'isg-lt__road is-wet', 'text-anchor': 'middle', x: p[0].toFixed(1), y: (p[1] + 4.5).toFixed(1), style: 'font-size:13px;font-weight:500;stroke-width:4px;fill:#0c0f24' }, names).textContent = 'Wetland'; took.push(q);
        for (var j = -1; j * 32 < H; j++) for (var i = -1; i * 40 < W; i++) [[10, 8], [30, 24]].forEach(function (c) { var x = c[0] + i * 40, y = c[1] + j * 32; if (x + 8 > q[0] && x - 8 < q[2] && y + 5 > q[1] + 2 && y - 6 < q[3] - 2) el('rect', { x: x - 9, y: y - 7, width: 18, height: 13, fill: '#000' }, tuftGap); });
        return true;
      });
    }
    svg.setAttribute('data-missed', missed.join(', ')); svg.setAttribute('data-loose', pick[4] || 0);
    function sign(n) {
      var t = (n.match(/([A-Z]{1,2}|[0-9]+)$/) || [])[1]; if (!t) return; var b = null, w = t.length > 1 ? 24 : 18;
      rows[n].forEach(function (line) { var run = walk(line.map(X)); for (var at = 20; at < run.long - 20; at += 8) { var c = run.at(at), q = [c[0] - w / 2 - 3, c[1] - 12, c[0] + w / 2 + 3, c[1] + 12]; if (!b && c[0] > 26 && c[0] < W - 26 && c[1] > 15 && c[1] < H - 15 && free(q)) { b = c; took.push(q); } } });
      if (!b) return; if (d.land) el('rect', { x: b[0] - w / 2 - 2, y: b[1] - 10, width: w + 4, height: 20, rx: /county|^co /i.test(n) ? 0 : 10, fill: '#fff', stroke: '#0c0f24', 'stroke-width': 1.6 }, names); else el('rect', { x: b[0] - w / 2, y: b[1] - 9, width: w, height: 18, fill: '#0c0f24' }, names); var e = el('text', { x: b[0], y: b[1] + 4, 'text-anchor': 'middle', fill: d.land ? '#0c0f24' : '#fff', style: 'font:700 12px Roboto,sans-serif' }, names); e.textContent = t;
    }
    /* the shorter list under the photo keeps the longer one's room, so the page never moves on a switch */
    if (d.land) key.style.minHeight = air && key.offsetHeight ? key.offsetHeight + 'px' : '';
    if (sheet && W >= 400) heights();
    /* each line's height once, down the right side, round hundreds first, as on the subdivision's own page */
    function heights() {
      var x = W - 22, all = [], put = [];
      (d.con || []).forEach(function (c) { var q = pts(c[1]).map(X); q.forEach(function (v, i) { var u = q[i - 1]; if (!i || (u[0] < x - 12) === (v[0] < x - 12)) return; var y = u[1] + (v[1] - u[1]) * (x - 12 - u[0]) / (v[0] - u[0]); if (y > 10 && y < H - 10) all.push([y, c[0]]); }); });
      all.sort(function (a, b) { return (a[1] % 100 ? 1 : 0) - (b[1] % 100 ? 1 : 0) || a[0] - b[0]; }).forEach(function (h) {
        var q = [x - 32, h[0] - 7, x + 4, h[0] + 7];
        if (put.some(function (t) { return Math.abs(t[0] - h[0]) < 13 || t[1] === h[1] && Math.abs(t[0] - h[0]) < H / 2; }) || !free(q) || others('', q) || (d.bld || []).concat(d.bld2 || []).some(function (r) { return cross(pts(r).map(X), q); })) return;
        if (d.lots.some(function (l) { var r = pts(l.r).map(X); return [-32, -14, 2].some(function (e) { return inside([x + e, h[0]], r); }); }) || (d.water || []).some(function (r) { r = pts(r).map(X); return inside([x - 14, h[0]], r) || cross(r, q); })) return;
        put.push(h);
      });
      if (put.length > 1) put.sort(function (a, b) { return a[0] - b[0]; }).forEach(function (h, i) {
        var at = { 'class': 'isg-lt__road', y: (h[0] + 4).toFixed(1), style: 'font-size:11px;' + (h[1] % 100 ? '' : 'font-weight:700') }; at.x = x; at['text-anchor'] = 'end'; el('text', at, names).textContent = comma(h[1]);
        if (!i) { at.x = x + 4; at['text-anchor'] = 'start'; at.style = 'font-size:11px'; el('text', at, names).textContent = 'ft'; }
      });
    }
    key.innerHTML = ''; key.style.minHeight = '';
    if (d.land) {
      /* only what is on the picture is named; until the data comes everything is, and that room is kept */
      var seen = function (f) { var q = pts(f[0] || []).map(X), u = q.map(function (t) { return t[0]; }), v = q.map(function (t) { return t[1]; }); return q.length > 2 && Math.min.apply(0, u) < W && Math.max.apply(0, u) > 0 && Math.min.apply(0, v) < H && Math.max.apply(0, v) > 0; }, wetHere = !d.got || (d.wet || []).some(seen), blueHere = !d.got || (d.lakes || []).some(function (l) { return seen(l[1]); });
      if (d.pin) legend('Approximate location', function (v) { marker(v, 9, 23, .82); }, 18, 24); else legend('This property', function (v) { if (air) el('rect', { x: 2, y: 3, width: 24, height: 16, fill: '#686672', stroke: '#0c0f24', 'stroke-width': 4 }, v); el('rect', { x: 2, y: 3, width: 24, height: 16, fill: 'none', stroke: air ? RIM : '#0c0f24', 'stroke-width': air ? 2.5 : 3 }, v); }, 28, 22);
      if (!air && d.lots.some(function (l) { return l.tone; })) legend('Neighbors shaded by owner', function (v) { ['#e4e4e7', '#dcdce1', '#cfcfd5'].forEach(function (c, i) { el('rect', { x: i * 9.33, y: 2, width: 9.34, height: 18, fill: c }, v); }); }, 28, 22);
      if (wetHere) legend('Mapped wetland', function (v) { el('rect', { x: 0, y: 2, width: 28, height: 18, fill: air ? '#686672' : '#eee' }, v); el('rect', air ? { x: 1.5, y: 3.5, width: 25, height: 15, fill: 'none', stroke: '#fff', 'stroke-width': 1.5, 'stroke-dasharray': '1.6 2.4' } : { x: 0, y: 2, width: 28, height: 18, fill: '#434e76', 'fill-opacity': .16 }, v); tuft(v, 14, 11.5, air); }, 28, 22);
      if (blueHere) legend('Open water', function (v) { el('rect', { x: 0, y: 2, width: 28, height: 18, fill: '#0c0f24' }, v); }, 28, 22);
      /* its place is kept from the start, so nothing moves when the lines arrive */
      legend(hills && !hills.by ? 'Contour lines' : 'Contour lines, every ' + (hills && hills.by || 10) + ' ft', function (v) { [[6, .8], [11, 1.5], [16, .8]].forEach(function (c) { el('path', { d: 'M0 ' + c[0] + 'q7-5 14 0t14 0', fill: 'none', stroke: '#686672', 'stroke-width': c[1] }, v); }); }, 28, 22);
      var hill = key.lastChild; if (!hills || !hills.lines.length) hill.style.visibility = 'hidden';
      Object.keys(LINES).forEach(function (k) { if (said[k]) legend(LINES[k][0], function (v) { stroke(v, 'M2 11H28', LINES[k]); }, 30, 22); });
      if (dug.length) legend('Small pond', function (v) { pond(v, 14, 11, 1); }, 28, 22);
      if (!air && (d.bld || []).length) legend('Buildings', function (v) { el('rect', { x: 5, y: 5, width: 11, height: 11, fill: '#a3a3aa' }, v); }, 20, 22);
      key.appendChild(hill);
      if (!d.got) keyRoom = [W, key.offsetHeight]; else if (keyRoom[0] === W) key.style.minHeight = keyRoom[1] + 'px';
      landid();
    } else if (pin) legend('This property', function (v) { marker(v, 9, 23, .82); }, 18, 24);
    if (d.paths) legend(d.paths[0][0], function (v) { el('path', { d: 'M3 11H27', fill: 'none', stroke: '#111', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-dasharray': '0 5' }, v); }, 30, 22);
    if (g) { legend('Golf course © OpenStreetMap', function (v) { mow(el('defs', {}, v), id + 'k'); el('path', { d: 'M3 12C3 4 25 2 27 9S20 20 12 19 3 18 3 12Z', fill: 'url(#' + id + 'k)' }, v); }, 30, 22); }
  }
  function stroke(p, line, k) { [['#fff', k[1] + 2.6, 'none'], [k[2], k[1], k[3]]].forEach(function (c) { el('path', { d: line, fill: 'none', stroke: c[0], 'stroke-width': c[1], 'stroke-dasharray': c[2], 'stroke-linejoin': 'round', 'stroke-linecap': k[4] || 'butt' }, p); }); }
  /* mown stripes, as on the subdivision's own page, so the course never reads as a lot or a road */
  function mow(p, n) { var h = el('pattern', { id: n, width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, p); el('rect', { width: 8, height: 8, fill: '#c3cbc6' }, h); el('rect', { width: 4, height: 8, fill: '#b7c0ba' }, h); }
  /* wetland carries the marsh grass of a topo map (Alex 2026-12-30) */
  function tuft(p, x, y, pale) { el('path', { transform: 'translate(' + x + ' ' + y + ')', d: 'M-7 4H7M0 1.5V-5M-2.6 1.5L-4.6-3.4M2.6 1.5L4.6-3.4', fill: 'none', stroke: pale ? '#fff' : '#434e76', 'stroke-width': 1.3, 'stroke-linecap': 'round' }, p); }
  /* a pond the state knows only as a point: one drawn size, the shape of a pond, with ripples */
  function pond(p, x, y, k) { var m = el('g', { transform: 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') scale(' + k + ')' }, p); el('path', { d: 'M-11 1C-12-4-6-7-1-6S6-8 10-4 11 5 5 6-1 5-5 7-10 5-11 1Z', fill: '#0c0f24', stroke: '#fff', 'stroke-width': 1.5 }, m); el('path', { d: 'M-6-.8q2-1.6 4 0t4 0M-2 2.8q2-1.6 4 0t4 0', fill: 'none', stroke: '#fff', 'stroke-width': 1, 'stroke-linecap': 'round' }, m); }
  function marsh(p, n, pale) {
    var k = pale ? 2 : 1, h = el('pattern', { id: n, width: 40 * k, height: 32 * k, patternUnits: 'userSpaceOnUse' }, p);
    [[10, 8], [30, 24]].forEach(function (c) { tuft(h, c[0] * k, c[1] * k, pale); });
  }
  /* the beach is dotted, as sand is on a survey map */
  function stipple(p, n) { var h = el('pattern', { id: n, width: 5, height: 5, patternUnits: 'userSpaceOnUse' }, p); [[1.2, 1.2], [3.7, 3.7]].forEach(function (c) { el('circle', { cx: c[0], cy: c[1], r: .75, fill: '#77777f' }, h); }); }
  function legend(t, f, w, h) { var s = document.createElement('span'), v = el('svg', { width: w, height: h, style: 'width:' + w + 'px;flex:none', 'aria-hidden': 'true' }, s); f(v); s.appendChild(document.createTextNode(t)); key.appendChild(s); }
  /* on a community map the pin is amber with a hole for its dot, as on the Just Sold cards (Alex 2027-01-02: "don't put a brand blue pointer on a Navy blue shaded parcel") */
  function marker(p, x, y, k, pale) { var m = el('g', { transform: 'translate(' + x + ' ' + y + ') scale(' + k + ')' }, p); el('path', { d: 'M0 0C-3-6-9-10-9-17A9 9 0 1 1 9-17C9-10 3-6 0 0Z' + (d.land ? '' : 'M-3.4-17a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0-6.8 0Z'), 'fill-rule': 'evenodd', fill: pale ? '#fff' : d.land ? '#283362' : '#EF9F27' }, m); if (d.land) el('circle', { cx: 0, cy: -17, r: 3.4, fill: pale ? '#0c0f24' : '#fff' }, m); }
  function center(p) { return p.reduce(function (a, q) { return [a[0] + q[0] / p.length, a[1] + q[1] / p.length]; }, [0, 0]); }
  function inside(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  /* the roomiest point of a lot, so the pin never stands on its line */
  function middle(r) {
    var xs = r.map(function (p) { return p[0]; }), ys = r.map(function (p) { return p[1]; }), x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys), best = [-1];
    for (var i = 1; i < 16; i++) for (var j = 1; j < 16; j++) { var p = [x0 + (x1 - x0) * i / 16, y0 + (y1 - y0) * j / 16]; if (!inside(p, r)) continue;
      for (var m = 1e9, a = 0; a < r.length; a++) { var u = r[a], v = r[(a + 1) % r.length], dx = v[0] - u[0], dy = v[1] - u[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - u[0]) * dx + (p[1] - u[1]) * dy) / l)) : 0; m = Math.min(m, Math.hypot(u[0] + dx * t - p[0], u[1] + dy * t - p[1])); }
      if (m > best[0]) best = [m, p]; }
    return best[1] || r[0];
  }
  function walk(p) { var L = [0]; for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { long: L[L.length - 1], at: function (d) { for (var i = 1; i < L.length - 1 && L[i] < d; i++); var t = L[i] > L[i - 1] ? (d - L[i - 1]) / (L[i] - L[i - 1]) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; } }; }
  function tiles(m, t, w) { for (var a = [], n = Math.max(1, Math.ceil(w / 12)), i = 0; i < n; i++) { var u = -w / 2 + w * (i + .5) / n, c = [m[0] + u * Math.cos(t), m[1] + u * Math.sin(t)], h = 8; a.push([c[0] - h, c[1] - h, c[0] + h, c[1] + h]); } return a; }
  draw(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  var was = innerWidth; window.addEventListener('resize', function () { if (innerWidth !== was) { was = innerWidth; draw(); } });
  /* the land map keeps its room first and gets its data later */
  return { draw: draw, fill: function (n) { d = n; mine = d.lots.filter(function (l) { return l.own; }); own = mine[0] || null; draw(); } };
}

/* whether Land id still has the map (Alex 2027-01-01: "if a landid map ever gets deleted make sure the site does not break in its absense"). Its public record answers 404, or carries the day it was deleted.
   No answer at all is not a no: then the frame's own checks decide */
function isgLandidAlive(code) {
  var all = isgLandidAlive.all = isgLandidAlive.all || {};
  return all[code] || (all[code] = new Promise(function (done) {
    if (!/^[0-9a-f]{32}$/.test(code)) return done(false);
    if (!window.fetch) return done(true);
    setTimeout(function () { done(true); }, 3000);
    fetch('https://gateway.id.land/api/maps/' + code + '/share.json').then(function (r) {
      if (r.status === 404 || r.status === 410 || r.status === 401 || r.status === 403) return done(false);
      return r.ok ? r.json().then(function (j) { done(!j.deleted_at); }) : done(true);
    }).catch(function () { done(true); });
  }));
}
/* two maps of one home behind a pair of buttons, as Map and Satellite: {names: [first, second], on: 0 or 1, pick: function (n)} */
function isgLotTabs(into, t) {
  var bar = document.createElement('div'); bar.className = 'isg-lt__ways isg-lt__pair'; bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', 'Which map');
  t.names.forEach(function (n, i) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'isg-lt__way' + (i === t.on ? ' is-on' : ''); b.textContent = n; b.setAttribute('aria-pressed', String(i === t.on));
    b.onclick = function () { if (i !== t.on) t.pick(i); }; bar.appendChild(b);
  });
  into.insertBefore(bar, into.querySelector('.isg-dm-go,.isg-lt__go')); if (into.classList.contains('isg-lt__top')) { into.classList.add('has-tabs'); var nm = into.querySelector('.isg-lt__name'); if (nm && nm.textContent.length > 30) nm.classList.add('is-long'); } return bar;
}

/* "Tap for full screen", as every other map on the site says it (isg-pinch): it fades in once the whole map is on the screen, goes after 2.5 seconds or when the map opens, and comes once a visit
   (Alex 2027-01-02: "This needs to dismiss itself after a moment like the others do"; then, at 4 seconds, "takes a little too long"). The map still opens on a tap after it has gone */
function isgLotSay(tap) {
  var said = 0;
  function look() {
    if (said) return; var b = tap.getBoundingClientRect(); if (!b.width || !b.height) return;
    var h = document.querySelector('.sp-header'), p = h && getComputedStyle(h).position, r = h && h.getBoundingClientRect(), t = r && (p === 'fixed' || p === 'sticky') && r.top <= 0 ? Math.max(0, r.bottom) : 0;
    var from = Math.max(b.top, t), to = Math.min(b.bottom, window.innerHeight), room = window.innerHeight - t;
    if (to - from < (b.height > room ? room * .9 : b.height * .95)) return;
    said = 1; window.removeEventListener('scroll', look); window.removeEventListener('resize', look);
    var s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.style.top = Math.round((from + to) / 2 - b.top) + 'px';
    s.innerHTML = '<svg viewBox="0 0 28 28"><circle class="isg-lt-p0" cx="14" cy="14" r="3.5" fill="currentColor"/><g fill="none" stroke="currentColor" stroke-width="2.5"><path class="isg-lt-p1" d="M2 8V2H8"/><path class="isg-lt-p2" d="M20 2H26V8"/><path class="isg-lt-p3" d="M26 20V26H20"/><path class="isg-lt-p4" d="M8 26H2V20"/></g></svg>Tap for full screen';
    tap.appendChild(s); setTimeout(function () { s.classList.add('is-on'); }, 30);
    function off() { s.classList.remove('is-on'); setTimeout(function () { s.remove(); }, 300); }
    setTimeout(off, 2500); tap.addEventListener('click', off);
  }
  window.addEventListener('scroll', look, { passive: true }); window.addEventListener('resize', look); return look;
}

/* a phone or tablet: the map on the page only opens full screen, under the shared top bar (Alex 2026-12-26: "Any map on a scrollable page should behave that way"). An up or down swipe scrolls the page;
   a tap, a long press, a sideways drag or two fingers opens it; the X, Escape and the phone's Back close it on the same spot */
function isgLotFull(tap, at, title, root) {
  var layer = null, said = 0, x0 = 0, y0 = 0, hold = 0, tries = 0;
  function bar() { if (window.isgMapBar || document.getElementById('isg-lbbar')) return; var f = document.createElement('script'); f.id = 'isg-lbbar'; f.async = true; f.src = root + 'js/isg-mapbar-0434895f.js'; document.head.appendChild(f); }
  function open() {
    clearTimeout(hold); if (layer || tries) return; bar(); tries = 100;
    (function wait() { if (window.isgMapBar) { tries = 0; return build(); } if (--tries) setTimeout(wait, 60); })();
  }
  function build() {
    layer = document.createElement('div'); layer.className = 'isg-lt-fs'; layer.setAttribute('role', 'dialog'); layer.setAttribute('aria-label', 'Map of ' + title); document.body.appendChild(layer);
    window.isgMapBar(layer, { title: title, reset: function () {}, close: shut });
    var f = document.createElement('iframe'); f.title = 'Map of ' + title + ', by Land id'; f.src = at; layer.appendChild(f);
    var n = document.createElement('div'); n.className = 'isg-lt-fs__say'; n.textContent = 'Not a survey. Lot lines are approximate.'; layer.appendChild(n);
    document.documentElement.classList.add('isg-lt-big'); history.pushState({ isgMap: 1 }, ''); said = 1;
    var x = layer.querySelector('.is-close'); if (x) x.focus({ preventScroll: true });
  }
  function shut() { if (!layer) return; var l = layer; layer = null; document.documentElement.classList.remove('isg-lt-big'); if (said) { said = 0; history.back(); } l.remove(); tap.focus({ preventScroll: true }); }
  window.addEventListener('popstate', function () { if (layer) { said = 0; shut(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  tap.addEventListener('click', open); tap.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  tap.addEventListener('touchstart', function (e) { bar(); if (e.touches.length > 1) return open(); x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; clearTimeout(hold); hold = setTimeout(open, 550); }, { passive: true });
  tap.addEventListener('touchmove', function (e) { var a = Math.abs(e.touches[0].clientX - x0), b = Math.abs(e.touches[0].clientY - y0); if (a > 8 || b > 8) clearTimeout(hold); if (a > 24 && a > 2 * b) open(); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(function (n) { tap.addEventListener(n, function () { clearTimeout(hold); }, { passive: true }); });
}
/* Which place, and which of its lots, a listing is. x: {ids: [listing number], slug: address part of the page's address, at: [lat, lon] or null, acres}.
   Nothing is kept by hand. A lot is named only when the listing number, the house number, "Lot N" or the acreage says so;
   a home that only stands inside the place gets the map with no lot marked. Returns null, or {lots: [indexes], part: only part of that lot, unit: tax number of the condominium unit, when the listing names it}. */
function isgLotMatch(d, x) {
  function pts(r) { for (var q = [], i = 0; i < r.length; i += 2) q.push([r[i], r[i + 1]]); return q; }
  function away(p, q) {
    for (var i = 0, j = q.length - 1, m = 1e9, on = false; i < q.length; j = i++) {
      var a = q[j], b = q[i], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)) : 0;
      m = Math.min(m, Math.hypot(a[0] + dx * t - p[0], a[1] + dy * t - p[1]));
      if ((b[1] > p[1]) !== (a[1] > p[1]) && p[0] < (a[0] - b[0]) * (p[1] - b[1]) / (a[1] - b[1]) + b[0]) on = !on;
    }
    return on ? 0 : m;
  }
  var all = d.lots.map(function (l, i) { return { l: l, i: i, d: 1e9 }; }), slug = x.slug.toLowerCase();
  var said = slug.match(/(?:^|-)lots?-([0-9]+)(?:-|$)/) || slug.match(/^([0-9]{1,3})-[a-z]/);
  /* a lot that contradicts the listing's own lot number, or is much smaller than the land for sale, is not marked; one much larger (a unit on shared land) is marked without its size */
  function only(a) {
    var sum = a.reduce(function (t, n) { return t + (n.l.ac || 0); }, 0), shared = a.some(function (n) { return n.l.u; });
    if (said && a.every(function (n) { return n.l.n && n.l.n !== said[1]; })) return { lots: [] };
    if (!shared && x.acres && sum && x.acres > sum * 1.3) return { lots: [] };
    return { lots: a.map(function (n) { return n.i; }), unit: a.length === 1 ? unit(a[0].l) : null, part: !shared && !!x.acres && x.acres < sum * .6 };
  }
  /* a condominium unit: the listing number names it, else the address does (34590-Bay-View-Rd-801) */
  var words = slug.split('-').slice(1);
  function unit(l) {
    if (!l.u) return null;
    var s = (l.sales || []).filter(function (q) { return q[3] && x.ids.indexOf(String(q[2])) >= 0; })[0];
    return Object.keys(l.u).filter(function (k) { return s ? l.u[k] === s[3] : words.indexOf(l.u[k].toLowerCase()) >= 0; })[0] || null;
  }
  var known = all.filter(function (n) { return (n.l.sales || []).some(function (s) { return x.ids.indexOf(String(s[2])) >= 0; }) || (n.l.mls || []).some(function (m) { return x.ids.indexOf(String(m)) >= 0; }); });
  if (known.length) return only(known);
  if (x.at) { var p = [(x.at[1] - d.at[1]) * d.k[0], (d.at[0] - x.at[0]) * d.k[1]]; all.forEach(function (n) { n.d = away(p, pts(n.l.r)); }); }
  var near = all.filter(function (n) { return n.d < 130; }).sort(function (a, b) { return a.d - b.d; });
  var house = slug.match(/^([0-9]{4,6})-([a-z]+)/);
  if (house) {
    var h = (x.at ? near : all).filter(function (n) { return n.l.addr && n.l.addr.toLowerCase().replace(/[^a-z0-9]+/g, '').indexOf(house[1] + house[2]) === 0; });
    /* buildings that share a house number are told apart by the unit */
    var own = h.filter(function (n) { return unit(n.l); }); if (own.length) h = own;
    if (h.length) return only([h[0]]);
  }
  if (!near.length) return null;
  if (said) { var m = near.filter(function (n) { return n.l.n === said[1]; }); if (m.length && !/lots-/.test(slug)) return m[0].d < 60 || m.length === 1 ? only([m[0]]) : { lots: [] }; }
  if (x.acres) {
    var same = near.filter(function (n) { return n.d < 40 && Math.abs((n.l.ac || 0) - x.acres) < .025; });
    if (same.length && (same[0].d === 0 || same.length === 1)) return only([same[0]]);
    for (var i = 0; i < near.length; i++) for (var j = i + 1; j < near.length; j++) if (near[i].d < 60 && near[j].d < 60 && near[i].l.ac && near[j].l.ac && Math.abs(near[i].l.ac + near[j].l.ac - x.acres) < .015 && near[i].l.s === near[j].l.s) return only([near[i], near[j]]);
  }
  return near[0].d < 10 ? { lots: [] } : null;
}
/* Vacant land for sale: a light parcel map with mapped wetlands and open water, and the "Request a Map" panel at its foot (Alex 2026-12-29).
   It draws itself in the visitor's browser from free public services, so nothing is stored, scheduled or paid for:
   parcels: State Cartographer's statewide layer; wetlands and water: Wisconsin DNR; roads: US Census.
   The land is outlined when the parcel under the pin fits the listing's acres, or that parcel with same-owner parcels beside it does; else the map is centered on the pin and says so.
   A service that is down or changed means no map: the panel stays, the page is untouched. An owner's name only sorts the neighboring parcels into shades of grey (Alex 2026-12-29): it is never shown or written on the page. */
/* parcels: the DNR's copy of the statewide layer answers in under a second; the State Cartographer's own copy hung for Alex and in 10 of 10 tries (2026-12-30), so it is the second choice */
var DNP = 'https://dnrmaps.wi.gov/arcgis/rest/services/DW_Map_Dynamic/EN_County_Tax_Parcels_WTM_Ext_Dynamic_L16/MapServer/0', PAR = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0',
  DNR = 'https://dnrmaps.wi.gov/arcgis/rest/services/', WET = DNR + 'DW_Map_Dynamic/WT_Wisconsin_Wetland_Inventory_NWI_WTM_Ext_Dynamic_L16/MapServer/',
  HYD = DNR + 'WT_SWDV/WY_INLAND_WATER_RESOURCES/MapServer/', CEN = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/';

/* q: {at: [lat, lon], acres} -> promise of {own, near, wet, water, stream, roads, half}; metres from the middle, y down */
function isgLandPull(q) {
  var lat = q.at[0], lon = q.at[1], kx = q.k ? q.k[0] : 111320 * Math.cos(lat * Math.PI / 180), ky = q.k ? q.k[1] : 111132;
  function ask(u, half, fields, fine, where, from) {
    var p = new URLSearchParams({ f: 'json', geometry: [lon - half / kx, lat - half / ky, lon + half / kx, lat + half / ky].map(function (v) { return v.toFixed(5); }).join(','), geometryType: 'esriGeometryEnvelope', inSR: 4326, outSR: 4326,
      spatialRel: 'esriSpatialRelIntersects', outFields: fields, geometryPrecision: q.mine ? 6 : 5, maxAllowableOffset: (fine / 1e5).toFixed(6) }); if (where) p.set('where', where); if (from) p.set('resultOffset', from);
    var c = window.AbortController && new AbortController(), t = setTimeout(function () { if (c) c.abort(); }, 15000);
    return fetch(u + '/query?' + p, c ? { signal: c.signal } : {}).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(t); if (!j.features) throw new Error('no answer'); var g = j.features.filter(function (f) { return f.geometry; });
      /* a layer hands out 1,000 shapes at a time: in a town the rest are asked for too */
      return u === DNP && j.exceededTransferLimit && (from || 0) < 4000 ? ask(u, half, fields, fine, where, (from || 0) + j.features.length).then(function (n) { return g.concat(n); }) : g; });
  }
  function m(p) { return [(p[0] - lon) * kx, (lat - p[1]) * ky]; }
  function rings(f) { return (f.geometry.rings || f.geometry.paths).map(function (r) { return r.map(m); }); }
  var side = Math.sqrt((q.acres || 5) * 4046.86), shape = Math.max(1.1, q.shape || 1.62), half = Math.min(3000, q.mine ? Math.max(q.box[2], q.box[3]) * shape * 1.05 : Math.max(180, side * 1.75)), fine = half / 400;
  /* the first copy that answers counts; one that fails or holds nothing here leaves it to the next */
  function sure(half, fields, fine) {
    return new Promise(function (ok, no) {
      var left = 4, empty = 0, timers = [[DNP, 0], [DNP, 2000], [PAR, 2500], [PAR, 7000]].map(function (c) { return setTimeout(function () {
        ask(c[0], half, fields, fine).then(function (f) { if (f.length) { timers.forEach(clearTimeout); ok(f); } else { empty = 1; end(); } }, end);
      }, c[1]); });
      function end(e) { if (--left) return; if (empty) ok([]); else no(e); }
    });
  }
  function soft(p) { return p.catch(function () { return []; }); }
  /* no named road in the picture: it reaches to the nearest one, up to half a mile off */
  var ways = Promise.all([2, 6, 8].map(function (l) { return soft(ask(CEN + l, half + 800, 'NAME', fine)); })).then(function (g) { return g[0].concat(g[1], g[2]).map(function (f) { return { n: f.attributes.NAME, r: rings(f) }; }); });
  function go(last) { return Promise.all([q.bare ? [] : (q.mine ? soft : function (p) { return p; })(sure(half, 'OWNERNME1,GISACRES,DEEDACRES', fine)), ways]).then(function (f) {
    var roads = f[1], all = f[0].map(function (x) { var r = rings(x); return { r: r, ac: area(r) / 4046.86, deed: +x.attributes.DEEDACRES || +x.attributes.GISACRES || 0, who: String(x.attributes.OWNERNME1 || '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim() }; });
    if (!all.length && !q.bare && !q.mine) return null;
    /* a listing of ours: its outline was matched by hand and stays as it is; the state's copy of the same land is left out, and with no answer the stored neighbors stand in */
    if (q.mine) { all = all.filter(function (a) { return !isgLandSame(a.r, q.mine); }); if (!all.length) all = q.near.map(function (r) { return { r: r, ac: 0, deed: 0, who: '' }; }); }
    var hit = q.mine ? null : isgLandFit(all, q.acres), own = q.mine ? { all: q.mine.map(function (r) { return { r: r, ac: area(r) / 4046.86 }; }) } : hit ? { all: hit.i.map(function (i) { return all[i]; }) } : null; if (own) { own.r = [].concat.apply([], own.all.map(function (a) { return a.r; })); own.ac = own.all.reduce(function (s, a) { return s + a.ac; }, 0); }
    var b = own ? bounds([].concat.apply([], own.r)) : [0, 0, 0, 0];
    var pad = own ? Math.max(b[2] - b[0], b[3] - b[1]) * .08 + 12 : Math.max(120, side * .95), v = [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad], near = null, ins = Math.max(12, Math.min(45, (v[3] - v[1]) * .15));
    /* what the picture shows already: it is wider than it is tall */
    var wx = Math.max(0, ((v[3] - v[1]) * shape - (v[2] - v[0])) / 2), u = [v[0] - wx + ins, v[1] + ins, v[2] + wx - ins, v[3] - ins], named = roads.filter(function (w) { return w.n; });
    (named.length ? named : roads).forEach(function (w) { w.r.forEach(function (l) { l.forEach(function (p, i) {
      if (!i) return; var a = l[i - 1], n = Math.max(1, Math.ceil(Math.hypot(p[0] - a[0], p[1] - a[1]) / 25));
      for (var k = 0; k <= n; k++) { var x = a[0] + (p[0] - a[0]) * k / n, y = a[1] + (p[1] - a[1]) * k / n, d = Math.hypot(Math.max(u[0] - x, 0, x - u[2]), Math.max(u[1] - y, 0, y - u[3])); if (!near || d < near[0]) near = [d, x, y]; }
    }); }); });
    if (q.mine) v = q.box; else if (near && near[0] > 0 && near[0] < 800) v = [Math.min(v[0], near[1] - ins), Math.min(v[1], near[2] - ins), Math.max(v[2], near[1] + ins), Math.max(v[3], near[2] + ins)];
    var mid = [(v[0] + v[2]) / 2, (v[1] + v[3]) / 2], hx = (v[2] - v[0]) / 2, hy = (v[3] - v[1]) / 2, view = Math.max(hx, hy);
    /* a long parcel, a pin at its end or a road farther off reaches past the first look: one wider look */
    var need = view * shape + Math.max(Math.abs(mid[0]), Math.abs(mid[1])); if (!last && need > half && half < 3000) { half = Math.min(3000, need * 1.05); return go(1); }
    lon += mid[0] / kx; lat -= mid[1] / ky;
    function shift(l) { return l.map(function (r) { return r.map(function (p) { return [p[0] - mid[0], p[1] - mid[1]]; }); }); }
    all.forEach(function (a) { a.r = shift(a.r); }); if (own) own.r = [].concat.apply([], own.all.map(function (a) { return a.r; })); roads = roads.map(function (w) { return { n: w.n, r: shift(w.r) }; });
    var wide = view * shape * 1.03;
    /* wetlands are the point of the map: when the state's layer does not answer there is no map, never one that reads as dry */
    return Promise.all([ask(WET + 2, wide, 'OBJECTID', fine), ask(WET + 8, wide, 'OBJECTID', fine), ask(HYD + 3, wide, 'WATERBODY_ROW_NAME', fine), soft(ask(HYD + 2, wide, q.mine ? '*' : 'ROW_NAME', fine)),
      /* ponds, open water and ditches the wetland inventory holds and the lake layer leaves out, and dug ponds it marks with a point only (Alex 2026-12-30: "missing any surface water layers?") */
      soft(ask(WET + 12, wide, 'OBJECTID', fine)), soft(ask(WET + 11, wide, 'OBJECTID', fine)), soft(ask(WET + 5, wide, 'OBJECTID', fine, "WETLAND_SYMBOL_DESC LIKE '%pond%' AND WETLAND_SYMBOL_DESC NOT LIKE 'Filled%'"))]).then(function (g) {
      var d = { geo: [lat, lon], ponds: [], own: own && own.r, parts: own ? own.all.length : 0, near: all.filter(function (a) { return !own || own.all.indexOf(a) < 0; }), box: [-hx, -hy, hx, hy], at: [-mid[0], -mid[1]], roads: roads, half: view, acres: own ? own.ac : 0 };
      var edge = wide * 1.02; function cut(f) { return rings(f).map(function (l) { return isgLandCut(l, edge); }).filter(function (l) { return l.length > 2; }); }
      d.wet = g[0].concat(g[1]).map(cut); d.water = g[2].map(function (f) { return { n: f.attributes.WATERBODY_ROW_NAME, r: isgLandShore(cut(f)) }; });
      g[4].concat(g[5]).forEach(function (f) { var c = cut(f); if (c.length) d.water.push({ n: '', r: isgLandShore(c) }); });
      g[6].forEach(function (f) { d.ponds.push(m([f.geometry.x, f.geometry.y])); });
      d.stream = g[3].map(function (f) { return { n: q.mine && f.attributes.RIVER_SYS_NAME || f.attributes.ROW_NAME, r: rings(f) }; }); if (q.mine) d.parts = q.parts;
      return d;
    });
  }); }
  return go();
  function area(rs) { return Math.abs(rs.reduce(function (s, r) { for (var i = 0, a = 0; i < r.length; i++) { var n = r[(i + 1) % r.length]; a += r[i][0] * n[1] - n[0] * r[i][1]; } return s + a / 2; }, 0)); }
  function bounds(r) { return r.reduce(function (b, p) { return [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }, [1e9, 1e9, -1e9, -1e9]); }
}

/* within 10% of the listed acres and no more than 1 acre off (Alex 2026-12-29) */
/* which land is for sale: {i: [places in all], off}. One parcel under the pin that fits the listing's acres, or that parcel with the ones beside it
   held by the same owner when together they do (Alex 2026-12-30: a Brule listing of three forties showed only a pin). Never a guess: two ways to reach the acres means none */
function isgLandFit(all, acres) {
  if (!acres) return null;
  function fits(geo, deed) { var o = Math.min(Math.abs(geo - acres), deed ? Math.abs(deed - acres) : 1e9); return o <= 1 && o / acres <= .1 ? o / acres : -1; }
  function off(a) { return Math.min(Math.abs(a.ac - acres), a.deed ? Math.abs(a.deed - acres) : 1e9) / acres; }
  function on(rs) { return rs.reduce(function (c, r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > 0) !== (r[j][1] > 0) && 0 < (r[i][0] - r[j][0]) * -r[j][1] / (r[i][1] - r[j][1]) + r[j][0]) c = !c; return c; }, false); }
  var hits = all.map(function (a, i) { return { i: i, on: on(a.r), off: off(a) }; }), under = hits.filter(function (h) { return h.on; }), mine = under.filter(function (h) { return h.off <= .1 && h.off * acres <= 1; }).sort(function (a, b) { return a.off - b.off; })[0];
  function reach(a) { return Math.min.apply(0, a.r[0].map(function (p) { return Math.hypot(p[0], p[1]); })); }
  if (mine) return mine.off > .03 && hits.some(function (h) { return !h.on && h.off < .01 && reach(all[h.i]) < 120; }) ? null : { i: [mine.i], off: mine.off };
  var base = under.sort(function (a, b) { return all[a.i].ac - all[b.i].ac; })[0]; if (!base || !isgLandNamed(all[base.i].who) || all[base.i].ac > acres) return null;
  var kin = hits.filter(function (h) { return h !== base && all[h.i].who === all[base.i].who && all[h.i].ac > .02; }).map(function (h) { return h.i; }), set = [base.i];
  for (var k = 0; k < set.length; k++) kin = kin.filter(function (i) { if (!isgLandTouch(all[set[k]].r, all[i].r)) return true; set.push(i); return false; });
  if (set.length < 2 || set.length > 14) return null;
  function sum(l) { return l.reduce(function (s, i) { return [s[0] + all[i].ac, s[1] + (all[i].deed || all[i].ac)]; }, [0, 0]); }
  var t = sum(set), f = fits(t[0], t[1]); if (f >= 0) return { i: set, off: f };
  if (Math.max(t[0], t[1]) < acres) return null;
  /* the owner holds more than is for sale: only when one connected choice of parcels, and no other, comes to the acres */
  var link = set.map(function (a) { return set.reduce(function (m, b, n) { return a !== b && isgLandTouch(all[a].r, all[b].r) ? m | 1 << n : m; }, 0); }), good = [];
  for (var m = 3; m < 1 << set.length && good.length < 2; m += 2) {
    var l = set.filter(function (a, n) { return m >> n & 1; }), u = sum(l), g = fits(u[0], u[1]); if (g < 0 || g > .02) continue;
    for (var got = 1, was = 0; got !== was;) { was = got; for (var n = 0; n < set.length; n++) if (got >> n & 1) got |= link[n] & m; }
    if (got === m) good.push({ i: l, off: g, part: 1 });
  }
  return good.length === 1 ? good[0] : null;
}
function isgLandNamed(who) { return who && !/^(NOT AVAILABLE|UNKNOWN|N A|OWNER)/.test(who); }
/* side by side, or across a road: 25 metres apart at most */
function isgLandTouch(a, b) {
  function box(rs) { return rs.reduce(function (o, r) { r.forEach(function (p) { o = [Math.min(o[0], p[0]), Math.min(o[1], p[1]), Math.max(o[2], p[0]), Math.max(o[3], p[1])]; }); return o; }, [1e9, 1e9, -1e9, -1e9]); }
  var A = box(a), B = box(b), G = 25; if (A[0] - B[2] > G || B[0] - A[2] > G || A[1] - B[3] > G || B[1] - A[3] > G) return false;
  function near(x, y) { return x.some(function (r) { return r.some(function (p) { return y.some(function (s) { for (var i = 1; i < s.length; i++) { var u = s[i - 1], v = s[i], dx = v[0] - u[0], dy = v[1] - u[1], t = Math.max(0, Math.min(1, ((p[0] - u[0]) * dx + (p[1] - u[1]) * dy) / (dx * dx + dy * dy || 1))); if (Math.hypot(u[0] + dx * t - p[0], u[1] + dy * t - p[1]) <= G) return true; } return false; }); }); }); }
  return near(a, b) || near(b, a);
}
/* a shape cut to the picture. The state answers with whole lakes: all of Lake Superior came back for a lot on Madeline Island and froze the page (2026-12-30) */
function isgLandCut(l, e) {
  [[0, 1], [0, -1], [1, 1], [1, -1]].forEach(function (s) {
    var o = [], k = s[0], g = s[1];
    for (var i = 0, j = l.length - 1; i < l.length; j = i++) {
      var a = l[j], b = l[i], da = e - g * a[k], db = e - g * b[k];
      if (da < 0 !== db < 0) { var t = da / (da - db), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; q[k] = g * e; o.push(q); }
      if (db >= 0) o.push(b);
    }
    l = o;
  });
  return l;
}
/* islands are joined to their lake's outline by a line there and back, so every later step can take a lake one outline at a time and an island is never water */
function isgLandShore(rs) {
  function size(l) { for (var i = 0, a = 0; i < l.length; i++) { var n = l[(i + 1) % l.length]; a += l[i][0] * n[1] - n[0] * l[i][1]; } return a / 2; }
  function holds(l, p) { for (var i = 0, j = l.length - 1, c = false; i < l.length; j = i++) if ((l[i][1] > p[1]) !== (l[j][1] > p[1]) && p[0] < (l[j][0] - l[i][0]) * (p[1] - l[i][1]) / (l[j][1] - l[i][1]) + l[i][0]) c = !c; return c; }
  var all = rs.map(function (l) { return { l: l, a: size(l), left: Math.abs(size(l)) }; }).filter(function (x) { return x.left > 1; }).sort(function (a, b) { return b.left - a.left; });
  var lakes = [];
  all.forEach(function (x) {
    var home = lakes.filter(function (k) { return k.a > 0 !== x.a > 0 && k.left >= x.left - 1; }), at = home.filter(function (k) { return x.l.some(function (p, i) { return !(i % 5) && holds(k.l, p); }); })[0] || home.filter(function (k) { return Math.abs(k.left - x.left) < 1; })[0];
    if (!at) { lakes.push(x); return; }
    at.isles = (at.isles || []).concat([x.l]); at.left -= x.left;
  });
  return lakes.filter(function (k) { return k.left > 1; }).map(function (k) { return (k.isles || []).reduce(function (o, i) { return o.concat([k.l[0]], i, [i[0], k.l[0]]); }, k.l); });
}
/* the pull, as the file src/lot-card/lot-card.js draws */
function isgLandCard(g, slug, ours) {
  function flat(r) { return [].concat.apply([], r.map(function (p) { return [+p[0].toFixed(1), +p[1].toFixed(1)]; })); }
  function real(n) { return /unnamed/i.test(n || '') ? '' : n || ''; }
  function road(n) { return (n || '').replace(/^(County|Co) (Rd|Road|Hwy|Highway|Trunk Hwy) /i, 'County Hwy ').replace(/^State (Rte|Rd|Road|Highway|Trunk Hwy) /i, 'State Hwy ').replace(/^(National Forest Develop(ment)? Rd|National Forest Dev Rd|Forest Service Rd|Nf|Fr|Fs) /i, 'Forest Rd '); }
  var lots = [], roads = [], bare = [], lakes = {}, d = { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', box: g.box };
  if (!ours) (g.own || []).forEach(function (r) { lots.push({ own: 1, r: flat(r) }); }); isgLandShade(g.near).forEach(function (a) { a.r.forEach(function (r) { lots.push({ r: flat(r), tone: a.tone }); }); });
  if (ours) { lots = lots.concat(ours.lots.filter(function (l) { return l.own; })); d.ours = 1; d.bld = ours.bld; d.landid = ours.landid; d.marks = ours.marks; }
  g.roads.forEach(function (r) { var n = road(r.n); r.r.forEach(function (p) { (n ? roads : bare).push([n, 'Town', flat(p)]); }); });
  g.water.forEach(function (w, i) { var n = real(w.n), k = n || ' ' + i; (lakes[k] = lakes[k] || [n, []])[1].push.apply(lakes[k][1], w.r.map(flat)); });
  d.lots = lots; d.roads = bare.concat(isgRoadTidy(roads, slug)); d.lakes = Object.keys(lakes).map(function (k) { return lakes[k]; }); d.water = [].concat.apply([], d.lakes.map(function (l) { return l[1]; }));
  d.stream = isgStreamDry([].concat.apply([], g.stream.map(function (s) { return s.r.map(function (r) { return [real(s.n), flat(r)]; }); })), d.water);
  d.got = 1; d.geo = g.geo; d.ponds = g.ponds; d.wet = g.wet.map(function (rs) { return rs.map(flat); }); if (!g.own) d.pin = g.at;
  return d;
}
/* a parcel file of our own (parcels/) in the land map's look, its middle moved to the middle of the picture: what shows until the state has answered, and all that shows if it never does */
function isgLandOwn(f) {
  var b = f.box, cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, hx = (b[2] - b[0]) / 2, hy = (b[3] - b[1]) / 2, o = {};
  function mv(r) { return r.map(function (v, i) { return +(v - (i % 2 ? cy : cx)).toFixed(1); }); }
  Object.keys(f).forEach(function (k) { o[k] = f[k]; });
  o.land = o.ours = 1; o.slug = 'land'; o.box = [-hx, -hy, hx, hy]; o.geo = [f.at[0] - cy / f.k[1], f.at[1] + cx / f.k[0]];
  o.lots = f.lots.filter(function (l) { return !l.own; }).map(function (l) { return { r: mv(l.r), tone: '#eeeeee' }; }).concat(f.lots.filter(function (l) { return l.own; }).map(function (l) { return { own: 1, pid: l.pid, r: mv(l.r), tone: '#eeeeee' }; }));
  o.roads = f.roads.map(function (r) { return [r[0], r[1], mv(r[2])]; }); o.stream = (f.stream || []).map(function (r) { return [r[0], mv(r[1])]; }); o.bld = (f.bld || []).map(mv);
  o.water = (f.water || []).map(mv); o.lakes = o.water.length ? [[f.waterName || '', o.water]] : []; o.wet = []; o.ponds = [];
  if (f.marks) o.marks = f.marks.map(function (m) { return [m[0], m[1], mv(m[2])]; });
  return o;
}
/* what isgLandPull asks for a file like that */
function isgLandAsk(o, shape) {
  function ring(l) { for (var q = [], i = 0; i < l.r.length; i += 2) q.push([l.r[i], l.r[i + 1]]); return [q]; }
  return { at: o.geo, k: o.k, box: o.box, shape: shape, parts: Math.max(1, o.pids.length), mine: o.lots.filter(function (l) { return l.own; }).map(ring), near: o.lots.filter(function (l) { return !l.own; }).map(ring) };
}
/* whether a parcel is the land in these outlines: more than half of it lies inside them */
function isgLandSame(rs, mine) {
  function on(rs, p) { return rs.reduce(function (c, r) { for (var i = 0, j = r.length - 1; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }, false); }
  var b = [1e9, 1e9, -1e9, -1e9], n = 0, hit = 0; rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); });
  for (var i = .5; i < 14; i++) for (var j = .5; j < 14; j++) { var p = [b[0] + (b[2] - b[0]) * i / 14, b[1] + (b[3] - b[1]) * j / 14]; if (!on(rs, p)) continue; n++; if (mine.some(function (m) { return on(m, p); })) hit++; }
  return n > 0 && hit / n > .5;
}
/* neighboring parcels in quiet greys: one owner, one shade; owners side by side get different ones where the four shades allow */
function isgLandShade(near) {
  var by = {}, done = [];
  near.forEach(function (a, i) { var b = [1e9, 1e9, -1e9, -1e9]; a.r.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }); a.b = b; var k = a.who && !/^(NOT AVAILABLE|UNKNOWN|N A|OWNER)/.test(a.who) ? a.who : ' ' + i; (by[k] = by[k] || []).push(a); });
  Object.keys(by).sort(function (x, y) { return by[y].length - by[x].length; }).forEach(function (k) {
    var full = [0, 0, 0, 0]; done.forEach(function (o) { by[k].forEach(function (a) { o.p.forEach(function (c) { if (a.b[0] < c.b[2] + 15 && a.b[2] > c.b[0] - 15 && a.b[1] < c.b[3] + 15 && a.b[3] > c.b[1] - 15) full[o.t] += 1; }); }); });
    var t = 0, first = done.length % 4; for (var i = 0; i < 4; i++) { var c = (first + i) % 4; if (!i || full[c] < full[t]) t = c; } done.push({ p: by[k], t: t }); by[k].forEach(function (a) { a.tone = ['#eeeeee', '#e4e4e7', '#dcdce1', '#cfcfd5'][t]; });
  });
  return near;
}
/* the line under the title */
function isgLandSay(g) {
  return 'Locations are approximate, not a survey.';
}
function isgLandNotes(note, no, ours, landid) {
  note.textContent = '';
  (landid ? ['Not a survey. Lot lines are approximate.', 'Map by Land id. Not provided by the MLS. '] : ['Not a survey. Lot lines are approximate.', 'Wetland boundaries are approximate and are not a wetland delineation.', 'Sources: Wisconsin DNR, Wisconsin State Cartographer\u2019s Office, U.S. Census Bureau, U.S. Geological Survey (elevation and imagery)' + (ours ? ', FEMA (buildings)' : '') + '. Not provided by the MLS. ']).forEach(function (t) { var e = document.createElement('div'); e.textContent = t; note.appendChild(e); });
  var a = document.createElement('a'); a.textContent = 'Report an error'; a.href = 'mailto:ashland@northernwi.realestate?subject=' + encodeURIComponent('Parcel map on ' + (no ? 'MLS ' + no : document.title)); note.lastChild.appendChild(a);
}
/* One property's parcel map file: its own parcel(s), the parcels around it, named roads, buildings and water, from public services that answer any page.
   isgParcelPull(q) -> promise of the file src/lot-card/lot-card.js draws, or null.
   q: {id, at: [lat, lon], con: 'BAYFIELD', pids: [parcel numbers]}  a listing matched by hand, or
      {id, at, slug: address part of the page's address, acres}      a new listing: drawn only when the parcel under its pin has its house number, its road and about its acres.
   ring: [[lon, lat], ...]  the property's own outline from a survey's calls, for a piece the county has not drawn yet: pids is then the parcel it comes out of, acres the survey's.
   No owner's name is ever asked for. */
function isgParcelPull(q) {
  var SW = 'https://services3.arcgis.com/n6uYoouQZW75n5WI/arcgis/rest/services/Wisconsin_Statewide_Parcels_DB/FeatureServer/0/query', TIGER = 'https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/Transportation/MapServer/',
    HOMES = 'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0/query', DNR = 'https://dnrmaps.wi.gov/arcgis/rest/services/WT_SWDV/WY_INLAND_WATER_RESOURCES/MapServer/';
  var F = q.at[0] * Math.PI / 180, k = [111412.84 * Math.cos(F) - 93.5 * Math.cos(3 * F), 111132.92 - 559.82 * Math.cos(2 * F) + 1.175 * Math.cos(4 * F)], at = q.at;
  function ask(u, p, soft) {
    var s = new URLSearchParams(Object.assign({ f: 'json', where: '1=1', outSR: 4326, inSR: 4326, geometryPrecision: 6, spatialRel: 'esriSpatialRelIntersects' }, p));
    function go(n) { return fetch(u + (/query$/.test(u) ? '' : '/query'), { method: 'POST', body: s }).then(function (r) { return r.json(); }).then(function (j) { if (!j.features) throw new Error(u.slice(8, 40) + ' ' + JSON.stringify(j.error)); return j.features; }).catch(function (e) { if (n) return new Promise(function (d) { setTimeout(d, 700); }).then(function () { return go(n - 1); }); if (soft) return []; throw e; }); }
    return go(2);
  }
  function box(b) { return { geometryType: 'esriGeometryEnvelope', geometry: [at[1] + b[0] / k[0], at[0] - b[3] / k[1], at[1] + b[2] / k[0], at[0] - b[1] / k[1]].map(function (v) { return v.toFixed(6); }).join(',') }; }
  function m(p) { return [+((p[0] - at[1]) * k[0]).toFixed(1), +((at[0] - p[1]) * k[1]).toFixed(1)]; }
  function size(r) { for (var i = 0, a = 0; i < r.length; i++) { var p = r[i], n = r[(i + 1) % r.length]; a += p[0] * n[1] - n[0] * p[1]; } return Math.abs(a) / 2; }
  function bounds(rs) { var b = [1e9, 1e9, -1e9, -1e9]; rs.forEach(function (r) { r.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; }); }); return b; }
  function flat(r) { return [].concat.apply([], r); }
  /* points that lie on the line between their neighbors say nothing */
  function thin(r, t) {
    if (r.length < 5) return r; var keep = r.map(function () { return 0; }); keep[0] = keep[r.length - 1] = 1;
    (function cut(a, b) { var w = 0, at = 0; for (var i = a + 1; i < b; i++) { var dx = r[b][0] - r[a][0], dy = r[b][1] - r[a][1], l = Math.hypot(dx, dy), d = l ? Math.abs((r[i][0] - r[a][0]) * dy - (r[i][1] - r[a][1]) * dx) / l : Math.hypot(r[i][0] - r[a][0], r[i][1] - r[a][1]); if (d > w) { w = d; at = i; } } if (w > t) { keep[at] = 1; cut(a, at); cut(at, b); } })(0, r.length - 1);
    return r.filter(function (p, i) { return keep[i]; });
  }
  function ring(r) { r = r.map(m); var a = r[0], z = r[r.length - 1]; if (Math.hypot(a[0] - z[0], a[1] - z[1]) < .3) r.pop(); return thin(r.concat([r[0]]), .4).slice(0, -1); }
  function within(p, r) { for (var i = 0, j = r.length - 1, c = false; i < r.length; j = i++) if ((r[i][1] > p[1]) !== (r[j][1] > p[1]) && p[0] < (r[j][0] - r[i][0]) * (p[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; }
  /* a ring cut to a box */
  function clip(r, b) {
    [[0, b[0], 1], [0, b[2], -1], [1, b[1], 1], [1, b[3], -1]].forEach(function (s) { var o = []; r.forEach(function (z, i) { var a = r[(i + r.length - 1) % r.length], ia = (a[s[0]] - s[1]) * s[2] >= 0, iz = (z[s[0]] - s[1]) * s[2] >= 0; if (ia !== iz) { var t = (s[1] - a[s[0]]) / (z[s[0]] - a[s[0]]); o.push([+(a[0] + (z[0] - a[0]) * t).toFixed(1), +(a[1] + (z[1] - a[1]) * t).toFixed(1)]); } if (iz) o.push(z); }); r = o; }); return r;
  }
  /* road names as the lot map writes them */
  function named(n) { return (n || '').replace(/^(County|Co) (Rd|Road|Hwy|Highway|Trunk Hwy) /i, 'County Hwy ').replace(/^State (Rte|Rd|Road|Highway|Trunk Hwy) /i, 'State Hwy ').replace(/^(State|County|US) Hwy ([0-9]+|[A-Z]{1,2}) [NSEW]$/i, '$1 Hwy $2').replace(/^(National Forest Develop(ment)? Rd|National Forest Dev Rd|Forest Service Rd|Nf|Fr|Fs) /i, 'Forest Rd '); }
  var FIELDS = 'PARCELID,SITEADRESS,PLACENAME,CONAME,GISACRES,DEEDACRES,PROPCLASS,AUXCLASS';
  function key(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function mine() {
    if (q.pids) return ask(SW, { where: "CONAME='" + q.con + "' AND PARCELID IN ('" + q.pids.join("','") + "')", outFields: FIELDS }).then(function (f) { return f.length === q.pids.length ? f : null; });
    return ask(SW, { geometry: q.at[1] + ',' + q.at[0], geometryType: 'esriGeometryPoint', outFields: FIELDS }).then(function (f) {
      f = f.filter(function (p) { return p.geometry && p.attributes.PARCELID; }); if (f.length !== 1) return null;
      var a = f[0].attributes, big = f[0].geometry.rings.reduce(function (s, r) { return s + size(ring(r)); }, 0) / 4046.86, own = key(a.SITEADRESS).split(' '), said = key(q.slug).split(' ');
      var door = /^[0-9]{2,6}[nsew]?$/.test(said[0]) && own[0] === said[0] && own.slice(1, 4).some(function (w) { return w.length > 2 && said.indexOf(w) > 0; });
      var acres = +q.acres || 0, off = acres ? Math.min(Math.abs(big - acres), Math.abs((+a.DEEDACRES || 1e9) - acres)) / acres : 1;
      return door && (!acres || off < .1) ? f : null;
    });
  }
  return mine().then(function (own) {
    if (!own) return null;
    if (q.ring) own = [{ attributes: Object.assign({}, own[0].attributes, { PARCELID: '', DEEDACRES: q.acres }), geometry: { rings: [q.ring] } }];
    var rings = [], a0 = own[0].attributes, b0 = bounds(flat(own.map(function (f) { return f.geometry.rings.map(function (r) { return r.map(m); }); })));
    at = [+(at[0] - (b0[1] + b0[3]) / 2 / k[1]).toFixed(6), +(at[1] + (b0[0] + b0[2]) / 2 / k[0]).toFixed(6)];
    own.forEach(function (f) { var rs = f.geometry.rings.map(ring), most = Math.max.apply(0, rs.map(size)); rs.forEach(function (r) { if (size(r) > Math.max(25, most * .002)) rings.push([f.attributes.PARCELID, r]); }); });
    var b = bounds(rings.map(function (r) { return r[1]; })), w = b[2] - b[0], h = b[3] - b[1], pad = Math.max(55, .4 * Math.max(w, h));
    var view = [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad], far = Math.max(view[2] - view[0], view[3] - view[1]), wide = [-1.15 * far - 40, -.85 * far - 40, 1.15 * far + 40, .85 * far + 40], reach = [wide[0] - 700, wide[1] - 700, wide[2] + 700, wide[3] + 700];
    var gen = { maxAllowableOffset: far > 900 ? .00001 : .000003 };
    return Promise.all([ask(SW, Object.assign(box(wide), gen, { outFields: 'PARCELID' })), Promise.all([2, 6, 8].map(function (l) { return ask(TIGER + l, Object.assign(box(reach), { outFields: 'NAME,MTFCC' })); })), ask(HOMES, Object.assign(box(wide), { outFields: 'OBJECTID' }), 1), ask(DNR + 3, Object.assign(box(wide), { outFields: 'WATERBODY_ROW_NAME,HYDROTYPE', maxAllowableOffset: .00001 }), 1), ask(DNR + 2, Object.assign(box(wide), { outFields: '*', maxAllowableOffset: .00001 }), 1)]).then(function (g) {
      var ids = own.map(function (f) { return f.attributes.PARCELID; }), lots = rings.map(function (r) { return { pid: r[0], own: 1, r: flat(r[1]) }; }), seen = {}, roads = [];
      g[0].forEach(function (f) { if (!f.geometry || ids.indexOf(f.attributes.PARCELID) >= 0) return; f.geometry.rings.forEach(function (r) { r = ring(r); if (r.length < 3 || size(r) < 20) return; r = clip(r, reach); if (r.length < 3) return; var s = flat(r); if (seen[s]) return; seen[s] = 1; lots.push({ r: s }); }); });
      flat(g[1]).forEach(function (f) { var n = named(f.attributes.NAME); if (!n || !f.geometry) return; f.geometry.paths.forEach(function (p) { p = flat(thin(p.map(m), .8)); if (seen[n + p]) return; seen[n + p] = 1; roads.push([n, f.attributes.MTFCC === 'S1740' ? 'Private' : 'Town', p]); }); });
      /* land with no road beside it: the picture reaches to the nearest one, up to half a mile off */
      var near = null; roads.forEach(function (r) { for (var i = 0; i < r[2].length - 3; i += 2) { var n = Math.max(1, Math.ceil(Math.hypot(r[2][i + 2] - r[2][i], r[2][i + 3] - r[2][i + 1]) / 25)); for (var j = 0; j <= n; j++) { var x = r[2][i] + (r[2][i + 2] - r[2][i]) * j / n, y = r[2][i + 1] + (r[2][i + 3] - r[2][i + 1]) * j / n, d = Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3])); if (!near || d < near[0]) near = [d, x, y]; } } });
      if (near && near[0] > pad - 25 && near[0] < 800) view = [Math.min(view[0], near[1] - 60), Math.min(view[1], near[2] - 60), Math.max(view[2], near[1] + 60), Math.max(view[3], near[2] + 60)];
      var bld = [], water = [], names = {}, stream = [];
      /* what no frame can show is left out: the picture is never wider than about one and a half times its height */
      var cx = (view[0] + view[2]) / 2, cy = (view[1] + view[3]) / 2, hw = Math.max((view[2] - view[0]) * .58, (view[3] - view[1]) * .75) + 25, hh = (view[3] - view[1]) * .6 + (view[2] - view[0]) * .06 + 25, edge = [cx - hw, cy - hh, cx + hw, cy + hh].map(Math.round);
      function shows(r) { var x = [1e9, 1e9, -1e9, -1e9]; for (var i = 0; i < r.length; i += 2) x = [Math.min(x[0], r[i]), Math.min(x[1], r[i + 1]), Math.max(x[2], r[i]), Math.max(x[3], r[i + 1])]; return x[0] < edge[2] && x[2] > edge[0] && x[1] < edge[3] && x[3] > edge[1]; }
      function pairs(r) { for (var o = [], i = 0; i < r.length; i += 2) o.push([r[i], r[i + 1]]); return o; }
      lots = lots.filter(function (l) { if (l.own) return true; if (!shows(l.r)) return false; l.r = flat(clip(pairs(l.r), edge)); return l.r.length > 5; });
      /* a road's far points go, never one between two that show */
      roads = roads.filter(function (r) { return shows(r[2]); }).map(function (r) { var p = pairs(r[2]), a = 0, z = p.length - 1; while (a < z - 1 && !shows(flat(p.slice(a, a + 2)))) a++; while (z > a + 1 && !shows(flat(p.slice(z - 1, z + 1)))) z--; return [r[0], r[1], flat(p.slice(a, z + 1))]; });
      g[2].forEach(function (f) { if (!f.geometry) return; var r = ring(f.geometry.rings[0]); if (size(r) >= 25 && shows(flat(r))) bld.push(flat(r)); });
      g[3].forEach(function (f) { if (!f.geometry) return; var n = f.attributes.WATERBODY_ROW_NAME; f.geometry.rings.forEach(function (r) { r = clip(ring(r), edge); if (r.length < 3 || size(r) < 120) return; water.push(flat(thin(r, 1))); if (n && !/unnamed/i.test(n)) names[n] = (names[n] || 0) + size(r); }); });
      g[4].forEach(function (f) { if (!f.geometry) return; var n = f.attributes.RIVER_SYS_NAME || f.attributes.ROW_NAME || f.attributes.STREAM_NAME || ''; f.geometry.paths.forEach(function (p) { if (shows(flat(p.map(m)))) stream.push([/unnamed/i.test(n) ? '' : n, flat(thin(p.map(m), 1))]); }); });
      roads = isgRoadTidy(roads, q.slug); var name = Object.keys(names).sort(function (x, y) { return names[y] - names[x]; })[0];
      return { slug: 'p' + q.id, name: 'Parcel Map', parcel: 1, at: at, k: k.map(function (v) { return +v.toFixed(2); }), town: own.map(function (f) { return f.attributes.PLACENAME; }).filter(Boolean)[0] || '', county: a0.CONAME || '', pids: ids, acres: +(rings.reduce(function (s, r) { return s + size(r[1]); }, 0) / 4046.86).toFixed(2), deeded: own.map(function (f) { return f.attributes.DEEDACRES; }), tax: own.map(function (f) { return f.attributes.AUXCLASS || ''; }), lots: lots, roads: roads, road: isgOwnRoad(roads, q.slug || '') || '', bld: bld, water: water, waterName: name || '', stream: isgStreamDry(stream, water), box: view.map(Math.round) };
    });
  });
}
/* said: the listing's address, whose own road keeps the listing's spelling.
   The Census lists many roads twice, under two spellings: each keeps one name, highways the name on their signs */
function isgRoadTidy(roads, said) {
  var US = { 2: 1, 8: 1, 45: 1, 51: 1, 53: 1, 61: 1, 63: 1 }, best = {}, seen = {};
  function one(n) {
    n = n.replace(/^Old County ?highway ([A-Z]+)( Rd)?$/i, 'Old County Hwy $1').replace(/^[NSEW] (Co|County) (Rd|Hwy) /i, 'County Hwy ').replace(/^[NSEW] ((US|State) Hwy [0-9]+)$/i, '$1');
    n = n.replace(/^Old ([0-9]+)( [NSEW])?$/i, 'Old Hwy $1$2').replace(/^Hwy ([0-9]+)$/i, function (m, d) { return (US[d] ? 'US Hwy ' : 'State Hwy ') + d; });
    return n.replace(/(County Hwy )([A-Za-z]{1,2})$/, function (m, a, b) { return a + b.toUpperCase(); });
  }
  function key(n) { return n.toLowerCase().replace(/^[nsew] /, '').replace(/ /g, ''); }
  roads = roads.map(function (r) { return [one(r[0]), r[1], r[2]]; }).filter(function (r) { return !/^[0-9]+(st|nd|rd|th)$/i.test(r[0]); });
  function rank(n) { return (/^[NSEW] /.test(n) ? 100 : 0) - n.split(' ').length; }
  roads.forEach(function (r) { var k = key(r[0]); if (!best[k] || rank(r[0]) < rank(best[k])) best[k] = r[0]; });
  roads = roads.map(function (r) { return [best[key(r[0])], r[1], r[2]]; }).filter(function (r) { var k = r[0] + r[2]; return seen[k] ? 0 : (seen[k] = 1); });
  var own = isgOwnRoad(roads, said || ''), word = String(said || '').split(/[- ,]+/);
  if (own && !hwy(own)) {
    var w = own.split(' '), dir = /^[NSEW]$/.test(w[0]) ? 1 : 0, base = w.slice(dir).filter(function (v) { return !TYPE.test(v) && !/^[NSEW]$/.test(v); }), at = -1;
    word.forEach(function (v, i) { if (at < 0 && base.every(function (b, j) { return (word[i + j] || '').toLowerCase() === b.toLowerCase(); })) at = i; });
    if (at >= 0) { var now = own, mixed = /[a-z]/.test(word.slice(at, at + base.length).join('')) && /[A-Z]/.test(word[at]); if (mixed) now = now.replace(new RegExp(base.join(' '), 'i'), word.slice(at, at + base.length).join(' ')); var t = word[at + base.length] || ''; if (TYPE.test(t)) now = now.split(' ').map(function (v) { return TYPE.test(v) ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : v; }).join(' '); roads.forEach(function (r) { if (r[0] === own) r[0] = now; }); own = now; }
  }
  /* one road under two names keeps the listing's, else the fuller one; a highway's sign and its street name both stay */
  var pts = {}; roads.forEach(function (r) { var o = pts[r[0]] = pts[r[0]] || {}; for (var i = 2; i < r[2].length; i += 2) { var e = [Math.round(r[2][i - 2] / 2) + ',' + Math.round(r[2][i - 1] / 2), Math.round(r[2][i] / 2) + ',' + Math.round(r[2][i + 1] / 2)].sort().join(' '); o[e] = Math.hypot(r[2][i] - r[2][i - 2], r[2][i + 1] - r[2][i - 1]); } });
  function worth(n) { return n === own ? 1e6 : (/^forest rd/i.test(n) ? 0 : 1e3) + long(pts[n], pts[n]) / 1e3 + n.length / 1e4; }
  function long(a, b) { return Object.keys(a).reduce(function (t, k) { return t + (b[k] ? a[k] : 0); }, 0); }
  var gone = {}; Object.keys(pts).sort(function (a, b) { return worth(a) - worth(b); }).forEach(function (a) { if (a === own || hwy(a)) return; Object.keys(pts).forEach(function (b) { if (b !== a && !gone[b] && !hwy(b) && worth(b) > worth(a) && long(pts[a], pts[b]) >= .6 * long(pts[a], pts[a])) gone[a] = b; }); });
  return roads.filter(function (r) { return !gone[r[0]]; });
  
}
var TYPE = /^(rd|road|dr|drive|ln|lane|st|street|ave|avenue|ct|court|cir|circle|trl|tr|trail|way|blvd|pl|pkwy|ter)$/i;
function hwy(n) { return /highway|hwy/i.test(n) && !/^old /i.test(n); }
/* the road a listing's address names, among the roads on its map */
function isgOwnRoad(roads, said) {
  var t = '-' + said.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/highway/g, 'hwy').replace(/-(co|cty)-(rd|hwy)-/, '-county-hwy-') + '-';
  return roads.map(function (r) { return r[0]; }).filter(function (n) {
    var w = n.toLowerCase().split(' '); if (hwy(n) || /^old hwy/i.test(n)) return t.indexOf('-' + w.filter(function (v, i) { return i < 3 || !/^[nsew]$/.test(v); }).join('-') + '-') >= 0;
    w = w.filter(function (v, i) { return !(i === 0 && /^[nsew]$/.test(v)); }); if (w.length > 1) w = /^[nsew]$/.test(w[w.length - 1]) && TYPE.test(w[w.length - 2]) ? w.slice(0, -2).concat(t.indexOf('-' + w.join('-') + '-') >= 0 ? w.slice(-2) : w.slice(-2, -1)) : TYPE.test(w[w.length - 1]) ? w.slice(0, -1) : w;
    return t.indexOf('-' + w.join('-') + '-') >= 0;
  }).sort(function (a, b) { return b.length - a.length; })[0];
}
/* a stream drawn as water has no line down its middle */
function isgStreamDry(stream, water) {
  function wet(x, y) { return water.some(function (r) { for (var i = 0, j = r.length - 2, c = false; i < r.length; j = i, i += 2) if ((r[i + 1] > y) !== (r[j + 1] > y) && x < (r[j] - r[i]) * (y - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; }); }
  var out = []; stream.forEach(function (s) {
    var run = []; function end() { if (run.length > 2) out.push([s[0], run]); run = []; }
    for (var i = 0; i < s[1].length; i += 2) { var x = s[1][i], y = s[1][i + 1]; if (i) { var a = s[1][i - 2], b = s[1][i - 1], n = Math.max(1, Math.ceil(Math.hypot(x - a, y - b) / 5)); for (var j = 1; j < n; j++) { var u = a + (x - a) * j / n, v = b + (y - b) * j / n; if (wet(u, v)) { if (run.length) { run.push(+u.toFixed(1), +v.toFixed(1)); end(); } } else if (!run.length) run.push(+u.toFixed(1), +v.toFixed(1)); } } if (wet(x, y)) end(); else run.push(x, y); }
    end();
  }); return out;
}
/* Listing and sold pages on both sites: a home in one of our subdivisions gets the lot map above Key Details, beside the lake or river map when it has one, a button for each.
   PLACES (written by build.py): slug: [page, at, k, reach of its lots in metres, listing numbers, house number and street].
   Every other listing of our own gets a map of its parcel (Alex 2026-12-29): PARCELS (from parcels/): listing id: MLS number. On the water it goes into the lake or river map, else it stands alone. */
(function () {
  if (!/^[/](listing-detail|sold-listing[/]detail)[/]/.test(location.pathname)) return;
  var ROOT = document.currentScript ? document.currentScript.src.replace(/js[/][^/]*$/, '') : '', BASE = (document.currentScript && document.currentScript.src.replace(/js[/][^/]*$/, 'community/')) || '';
  var ISG = /(^|[.])inter-state[.]realestate$/.test(location.hostname), HOME = ISG ? 'https://northernwi.realestate' : '';
  var H = document.documentElement, slug = decodeURIComponent(location.pathname.replace(/[/]+$/, '').split('/').pop()), files = {}, tries = 0, host = null;
  function get(s) { return files[s] || (files[s] = fetch(BASE + s + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })); }
  /* Land id maps put on a listing by hand (Alex 2027-01-01: "when I ask (and only when I specifically ask) landid maps get embedded for other listings"): data/landid-maps.json on main, {listing id: [share code, MLS number, a word of its road]}.
     Read at every visit, so a map goes on or comes off with no new build. No sold page shows a Land id map, ours included (Alex 2027-01-01: "lets suppress them on sales altogether. I dont want someone relying on a landid map as if it were a survey post-closing") */
  var SOLD = !/^[/]listing-detail[/]/.test(location.pathname), sent = window.fetch ? fetch('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/main/data/landid-maps.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }) : Promise.resolve({});
  function page() { return (location.pathname.match(/[/]([0-9]{9,11})(?:[/]|$)/) || [])[1]; }
  function closed() { return SOLD || /^(sold|closed)/i.test(row('Status') || row('Listing Status')); }
  function asked(x) {
    var late = new Promise(function (done) { setTimeout(function () { done({}); }, 6000); });
    return Promise.race([sent, late]).then(function (j) {
      var m = j.maps || {}, e = m[page()] || Object.keys(m).map(function (k) { return m[k]; }).filter(function (v) { return v[1] && v[2] && x.ids.indexOf(String(v[1])) >= 0 && ('-' + slug.toLowerCase() + '-').indexOf('-' + v[2].toLowerCase() + '-') >= 0; })[0];
      if (!e || closed()) return '';
      return isgLandidAlive(e[0]).then(function (ok) { return ok ? e[0] : ''; });
    }).catch(function () { return ''; });
  }
  function sales() {
    function read(u) { return fetch(u).then(function (r) { if (!r.ok) throw 0; return r.json(); }); }
    return read('https://raw.githubusercontent.com/ISGRE715/northernwi-realestate-site/claude/project-thread-ffulzj/community/sales.json').catch(function () { return read(BASE + 'sales.json'); }).then(function (j) { return j.sales || {}; }).catch(function () { return {}; });
  }
  function all(sel) { return [].slice.call(document.querySelectorAll(sel)); }
  function row(name) {
    var k = all(ISG ? '.info-title' : '.lofty-key').filter(function (e) { return e.textContent.trim() === name; })[0], v = k && (k.nextElementSibling || k.parentNode);
    return v ? v.textContent.trim() : '';
  }
  function where() {
    var hit = null;
    if (ISG) {
      all('.md-map iframe, iframe[src*="maps.google"], iframe[data-src*="maps.google"]').forEach(function (e) { var m = !hit && decodeURIComponent(e.getAttribute('src') || e.getAttribute('data-src') || '').match(/[?&]q=(-?[0-9.]+),(-?[0-9.]+)/); if (m) hit = [+m[1], +m[2]]; });
      /* a sold page's own data is a rough point up to a mile off, so there only its map counts */
      if (!hit && !/^[/]sold-listing/.test(location.pathname)) all('script[type="application/ld+json"]').forEach(function (e) { var m = !hit && e.textContent.match(/"latitude"[: "]*(-?[0-9.]+)"?[, ]*"longitude"[: "]*(-?[0-9.]+)/); if (m) hit = [+m[1], +m[2]]; });
      return hit;
    }
    all('input[type=hidden]').forEach(function (i) {
      if (hit || i.value.indexOf('mapCenter') < 0) return;
      try { var c = JSON.parse(i.value); c = c.mapCenter || (c.data && c.data.mapCenter); if (+c.lat && +c.lng) hit = [+c.lat, +c.lng]; } catch (e) {}
    });
    return hit;
  }
  function spot() {
    var t = all(ISG ? '.detail-info-group .detail-title' : '.lofty-info-title').filter(function (e) { return /^key details$/i.test(e.textContent.trim()); })[0];
    return ISG ? t && t.closest('.key-info') : t;
  }
  function acres() { var t = row('Lot Size').replace(/,/g, ''), n = parseFloat(t); return !n ? 0 : /acre/i.test(t) ? n : /sq/i.test(t) ? n / 43560 : 0; }
  function place(x) {
    var house = (x.slug.toLowerCase().match(/^([0-9]{4,6})-([a-z]+)/) || []).slice(1).join('');
    return Object.keys(PLACES).filter(function (s) {
      var q = PLACES[s], b = q[3], p = x.at && [(x.at[1] - q[1][1]) * q[2][0], (q[1][0] - x.at[0]) * q[2][1]];
      return p ? p[0] > b[0] - 130 && p[0] < b[2] + 130 && p[1] > b[1] - 130 && p[1] < b[3] + 130 : x.ids.some(function (i) { return q[4].indexOf(i) >= 0; }) || house && q[5].indexOf(house) >= 0;
    });
  }
  /* the height a visitor sees at once, as on the lake maps (src/depth/loader.js) */
  var probe;
  function room() {
    if (!probe) { probe = document.createElement('div'); probe.style.cssText = 'position:fixed;top:0;left:-9px;width:1px;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(probe); }
    function bar(sel, least) { return all(sel).reduce(function (m, e) { return /fixed|sticky/.test(getComputedStyle(e).position) ? Math.max(m, e.offsetHeight) : m; }, least); }
    var phone = ISG ? document.body.classList.contains('mobile') : innerWidth < 992;
    return Math.min(innerHeight, probe.offsetHeight || innerHeight) - 24 -
      (ISG ? bar('.pc-fixed-banner,.mobile-fixed-banner', phone ? 86 : 111) + bar('.detail-bottom-menu', phone ? 65 : 0) : bar('.sp-header', phone ? 88 : 164) + bar('.lofty-mobile-fix-bottom', phone ? 70 : 0));
  }
  /* the page already waits for its photo (html.isg-ldh); it waits for this map too, so nothing moves once it shows */
  var hold = document.createElement('style'); hold.textContent = 'html.isg-lth body{opacity:0 !important}html.isg-ltw .isg-dm{display:none!important}'; document.head.appendChild(hold);
  function show() { H.classList.remove('isg-lth'); H.classList.remove('isg-ltw'); }
  /* our own listing, and its parcel file: matched by hand for the ones in PARCELS; a newer one is looked up in the county's lines and drawn only when its house number and road agree.
     EVERY opens the look-up to everybody's listings */
  var EVERY = false;
  function ours() {
    /* the page's own line only: the cards of similar homes further down carry one too */
    var t = all(ISG ? '.mls-provided' : '.lofty-detail-info .lofty-mls-info').filter(function (e) { return !e.closest('.lofty-house-item,.house-item'); }).map(function (e) { return e.textContent.trim().toLowerCase(); }).filter(function (v) { return v.indexOf('listed by') === 0; })[0] || '';
    return /\bdempsey\b/.test(t) && /\bale/.test(t) || /\bshaffer\b/.test(t) && /\bdav/.test(t) || /\bsmith\b/.test(t) && /\bgis/.test(t);
  }
  function parcel(x) {
    var id = (location.pathname.match(/[/]([0-9]{9,11})(?:[/]|$)/) || [])[1];
    if (!PARCELS[id]) id = Object.keys(PARCELS).filter(function (k) { return x.ids.indexOf(PARCELS[k]) >= 0; })[0];
    if (id) return fetch(ROOT + 'parcels/' + id + '.json').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    return x.at && (EVERY || ours()) ? isgParcelPull({ id: 'new', at: x.at, slug: slug, acres: x.acres }).catch(function () { return null; }) : Promise.resolve(null);
  }
  /* whether the page has a lake or river map is known when src/depth/loader.js says so */
  function lakeKnown() { return new Promise(function (done) { var n = 0; (function look() { var v = H.getAttribute('data-isg-dm'); if (v || n++ > 60) return done(v === '1' ? document.querySelector('.isg-dm') : null); setTimeout(look, 50); })(); }); }
  function alone(x) {
    return parcel(x).then(function (d) {
      if (!d) return x.code ? guest(x) : land(x);
      if (x.code) d.landid = x.code; else if (closed()) delete d.landid;
      return Promise.resolve(d.landid ? isgLandidAlive(d.landid) : true).then(function (ok) { if (!ok) delete d.landid; return lakeKnown(); }).then(function (lake) {
        css(); var o = { acres: x.acres, road: d.road, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG) };
        if (lake && lake.isgLand) return within(lake, d, o);
        host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (host.parentNode) keep(full(host, d, o, 1), 1);
      });
    });
  }
  /* a Land id map he asked for, on a listing we have no parcel file of: in place of the land map, or behind its own button on a lake or river map. When Land id fails the page is as it would have been without it */
  function bare(x) { return { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', lots: [], roads: [], box: [-1, -1, 1, 1], landid: x.code }; }
  function guest(x) {
    return lakeKnown().then(function (lake) {
      css(); var o = { acres: x.acres, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG) };
      if (lake) return within(lake, bare(x), o, 1);
      host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) { host = null; return; }
      o.off = function () { var h = host, b = h.getBoundingClientRect(); host = null; h.remove(); x.code = ''; if (b.bottom < 0) scrollBy(0, -b.height); land(x); };
      keep(only(host, bare(x), o, 1), 1);
    });
  }
  /* the card when Land id's map is all there is to show */
  function only(el, d, o, foot) {
    var card = isgLotCard(el, d, o), say = document.createElement('div'); el.classList.add('isg-land'); say.className = 'isg-land__say'; say.textContent = isgLandSay(); el.querySelector('.isg-lt__top').insertBefore(say, o.tabs ? null : el.querySelector('.isg-lt__name').nextSibling);
    isgLandNotes(el.querySelector('.isg-lt__note'), o.no, 0, 1); if (foot && !SOLD) { var cta = document.createElement('div'); cta.id = 'isg-land-cta'; el.appendChild(cta); }
    card.draw(); return card;
  }
  /* one map section, a button for each map it has (Alex 2027-01-02: "let's make this a system that shows between two to three tabs whereas when there is a lake and community map it would be lake community ... and if it's a lake and community and I have a land ID map that would be lake community map").
     box: the lake or river card, which is then the first button, or an empty section. views: [{name, make(el, tabs, off)}], each drawn when it is first opened. on: the one open at the start */
  function deck(box, lake, views, on) {
    var title = lake && lake.querySelector('.isg-dm-name').parentNode, was = 0, gone = [];
    if (lake) views = [{ name: isgWater(lake) }].concat(views); else box.classList.add('isg-lt-two');
    var names = views.map(function (v) { return v.name; });
    views.forEach(function (v, i) { if (lake && !i) return; v.el = document.createElement('section'); v.el.hidden = true; box.appendChild(v.el); });
    if (lake) isgLotTabs(title, { names: names, on: 0, pick: pick }); if (lake && lake.isgLot) lake.isgLot([]); /* drawn again around the buttons */
    function trim() { [].forEach.call(box.querySelectorAll('.isg-lt__pair'), function (bar) { gone.forEach(function (i) { bar.children[i].hidden = true; }); if (names.length - gone.length < 2) bar.hidden = true; }); }
    function show(n) {
      on = n; if (lake) lake.classList.toggle('is-lot', n > 0);
      views.forEach(function (v, i) { if (v.el) v.el.hidden = i !== n; }); var v = views[n];
      if (v.el && !v.card) v.card = v.make(v.el, { names: names, on: n, pick: pick }, function () { if (gone.indexOf(n) < 0) gone.push(n); trim(); if (on === n) show(0); }); else if (v.el) v.card.draw();
      if (gone.length) trim();
    }
    function pick(n) {
      show(n); var f = (views[on].el || title).querySelector('.isg-lt__pair .is-on'); if (f) f.focus({ preventScroll: true });
      var t = box.getBoundingClientRect().top; if (t < 0) scrollBy(0, t - 100);
    }
    setInterval(function () { var w = box.clientWidth; if (was && w && w !== was && views[on].el) views[on].card.draw(); was = w || was; }, ISG ? 1000 : 400);
    show(on || 0);
  }
  function isgWater(lake) { return /river|creek|brook|branch|fork/i.test(lake.querySelector('.isg-dm-name').textContent) ? 'River' : 'Lake'; }
  /* the Land id map as one of those buttons */
  function third(x) { return { name: 'Map', make: function (el, tabs, off) { return only(el, bare(x), { acres: x.acres, room: room, no: x.ids[0], root: ROOT, place: isgLotPlace(ISG), tabs: tabs, off: off }); } }; }
  /* anybody's vacant land for sale in Wisconsin: the light wetland map (land.js), with the "Request a Map" panel at its foot (Alex 2026-12-29).
     Its room is kept from the start, so the page does not move when it is drawn; no answer from the map services, no map */
  function land(x) {
    if (!/^[/]listing-detail[/]/.test(location.pathname) || !x.at || !/land|lot/i.test(row('Property Type')) || !/^wi/i.test(row('State') || (document.title.match(/, (WI)\b/) || [])[1] || '')) return;
    css(); host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) { host = null; return; }
    var card = isgLotCard(host, { land: 1, parcel: 1, slug: 'land', name: 'Parcel Map', lots: [], roads: [], box: [-1, -1, 1, 1] }, { room: room }), say = document.createElement('div'), cta = document.createElement('div');
    host.classList.add('isg-land'); say.className = 'isg-land__say'; say.innerHTML = '&nbsp;'; host.querySelector('.isg-lt__top').appendChild(say); cta.id = 'isg-land-cta'; host.appendChild(cta);
    isgLandNotes(host.querySelector('.isg-lt__note'), x.ids[0]); card.draw(); keep(card, 1);
    function gone() { var h = host, b = h.getBoundingClientRect(); host = null; h.remove(); if (b.bottom < 0) scrollBy(0, -b.height); }
    var svg = host.querySelector('.isg-lt__map svg'), W = svg.clientWidth, H = svg.clientHeight;
    var q = { at: x.at, acres: x.acres, shape: Math.max(W, H) / (Math.min(W, H) - 52) }, over = 0, shown = 0, trying = null;
    function show(g) { if (!host) return; shown = 1; say.textContent = isgLandSay(g); host.querySelector('.isg-lt__note').firstChild.hidden = !g.own; card.fill(isgLandCard(g, slug)); }
    /* parcel lines slow to come: the wetlands and water are drawn without them around the pin, and the lines join when they arrive */
    var wait = setTimeout(function () { trying = isgLandPull({ at: q.at, acres: q.acres, shape: q.shape, bare: 1 }).then(function (g) { if (!over) show(g); }).catch(function () {}); }, 4500);
    isgLandPull(q).then(function (g) { over = 1; clearTimeout(wait); if (g) show(g); else if (host) gone(); }).catch(function () { clearTimeout(wait); (trying || Promise.resolve()).then(function () { if (!shown && host) gone(); }); });
  }
  /* our own listing's parcel: everything the land map shows, around the outline matched by hand (Alex 2026-12-30: "this is unacceptable there is basically fuck all on this map").
     The stored file is drawn at once in the same frame; wetlands, water and the neighbors' greys join it, and if the state never answers it stands as it is */
  function full(el, f, o, foot) {
    var d = isgLandOwn(f), say = document.createElement('div'), over = 0, lost = 0; o.lots = d.lots.map(function (l, i) { return l.own ? i : -1; }).filter(function (i) { return i >= 0; });
    var card = isgLotCard(el, d, o); el.classList.add('isg-land'); el.classList.add('is-ours'); say.className = 'isg-land__say'; say.innerHTML = '&nbsp;'; el.querySelector('.isg-lt__top').appendChild(say);
    if (foot && /^[/]listing-detail[/]/.test(location.pathname)) { var cta = document.createElement('div'); cta.id = 'isg-land-cta'; el.appendChild(cta); }
    var note = el.querySelector('.isg-lt__note'); if (d.landid) { isgLandNotes(note, o.no, 0, 1); say.textContent = isgLandSay(); } else isgLandNotes(note, o.no, d.bld.length);
    if (d.landid) { o.off = function () { isgLandNotes(note, o.no, d.bld.length); pull(); }; card.draw(); return card; }
    card.draw(); pull(); return card;
    function pull() {
    var svg = el.querySelector('.isg-lt__map svg'), W = svg.clientWidth || 1, H = svg.clientHeight || 1, q = isgLandAsk(d, Math.max(W, H) / Math.max(60, Math.min(W, H) - 52));
    /* never a map that reads as dry: when the state doesn't answer, it says so */
    function none() { if (++lost < 2) return; d.got = 1; say.textContent = 'Wetland data is not available right now.'; card.fill(d); }
    function show(g) { lost = -9; say.textContent = isgLandSay(g); card.fill(isgLandCard(g, slug, d)); }
    var wait = setTimeout(function () { var p = {}; for (var k in q) p[k] = q[k]; p.bare = 1; isgLandPull(p).then(function (g) { if (!over) show(g); }).catch(none); }, 4500);
    isgLandPull(q).then(function (g) { over = 1; clearTimeout(wait); show(g); }).catch(none);
    }
  }
  /* on the water: the land is outlined on the lake or river map, and a button turns the same card to the lot close up */
  function within(lake, d, o, alone_) {
    var name = lake.querySelector('.isg-dm-name'), title = name && name.parentNode; if (!title || lake.querySelector('.isg-lt')) return;
    if (!alone_) { var note = document.createElement('div'); note.className = 'isg-lt__note isg-lt-note'; note.textContent = 'Not a survey. Lot lines are approximate.'; lake.appendChild(note); }
    if (d.landid) deck(lake, lake, [{ name: 'Map', make: function (el, tabs, off) { o.tabs = tabs; if (alone_) o.off = off; return (alone_ ? only : full)(el, d, o); } }]);
    else {
      var b = document.createElement('button'), near = document.createElement('section'), card = null;
      b.type = 'button'; b.className = 'isg-dm-go isg-lt-turn'; b.textContent = 'Parcel Map'; title.appendChild(b); lake.appendChild(near); near.hidden = true; b.onclick = function () { turn(true); };
      o.back = [isgWater(lake) + ' Map', function () { turn(false); b.focus({ preventScroll: true }); }];
    }
    function turn(on) {
      lake.classList.toggle('is-lot', on); near.hidden = !on;
      if (on && !card) { card = full(near, d, o); keep(card); } else if (on) card.draw();
      if (on) { var f = near.querySelector('.isg-lt__go'); if (f) f.focus({ preventScroll: true }); }
      var top = lake.getBoundingClientRect().top; if (top < 0) scrollBy(0, top - 100);
    }
    if (!alone_) lake.isgLand(d.lots.filter(function (l) { return l.own; }).map(function (l) { for (var p = [], i = 0; i < l.r.length; i += 2) p.push([d.at[0] - l.r[i + 1] / d.k[1], d.at[1] + l.r[i] / d.k[0]]); return p; }));
  }
  /* the street for the full screen bar, as the page writes it */
  function isgLotPlace(idx) {
    var e = all(idx ? '.address .street, .address-container .street' : '.isg-ld-head .lofty-address-text').filter(function (e) { return e.textContent.trim(); })[0], t = e ? e.textContent.replace(/\s+/g, ' ').trim() : '';
    return t.split(',')[0].trim() || 'Parcel Map';
  }
  function css() { if (document.getElementById('isg-lot-css')) return; var st = document.createElement('style'); st.id = 'isg-lot-css'; st.textContent = ISG ? lofty(CSS) : CSS; document.head.appendChild(st); }
  function keep(card, put_) { var e = host, was = 0; setInterval(function () { if (put_) put(); var w = e ? e.clientWidth : innerWidth; if (was && w !== was) card.draw(); was = w; }, ISG ? 1000 : 400); }
  /* above Key Details */
  function put() {
    var key = spot(), lake = document.querySelector('.isg-dm'); if (!host || !key) return;
    var next = lake && lake.parentNode === key.parentNode ? lake : key;
    if (host.nextElementSibling !== next) key.parentNode.insertBefore(host, next);
  }
  /* Lofty's own names for the two typefaces, one name for each weight, and its white lifted panel */
  function lofty(css) {
    return css.replace(/font:([0-9]+) ([^;}]*?)(Roboto|Manrope),/g, 'font:400 $2font-$3-$1,$3,').replace('font-family:Roboto,', 'font-family:font-Roboto-400,Roboto,').replace('font-weight:700', 'font-family:font-Roboto-700,Roboto') +
      '.isg-lt-fs .isg-mbar__t{font-family:font-Manrope-800,Manrope,sans-serif!important;font-weight:400!important}.isg-lt{background:#fff;border-top:0;padding:24px;margin:0 0 32px;box-shadow:var(--isg-sh-2,0 8px 24px rgba(12,15,36,.12))}@media(max-width:767px){.isg-lt{padding:18px 15px}}' ;
  }
  function road(d) {
    return d.roads.map(function (r) { return r[0]; }).filter(function (n) { var w = n.toLowerCase().split(' '); if (w.length > 1) w.pop(); return ('-' + slug.toLowerCase() + '-').indexOf('-' + w.join('-') + '-') >= 0; }).sort(function (a, b) { return b.length - a.length; })[0];
  }
  function start() {
    var at = where();
    if ((!at || !spot()) && ISG && ++tries < 60) return setTimeout(start, 250); // Lofty draws the page after it loads
    if (!spot()) return;
    var id = (row('MLS Listing ID') + ' ' + document.title).match(/(?:LSA|MLS#?)[A-Z]*([0-9]{6,8})/), x = { ids: id ? [id[1]] : [], slug: slug, at: at, acres: acres() }, near = place(x);
    if (near.length) H.classList.add('isg-ltw'); if (H.classList.contains('isg-ldh')) { H.classList.add('isg-lth'); setTimeout(show, near.length ? 2500 : 1200); }
    asked(x).then(function (code) { x.code = code; begin(x, near); });
  }
  function begin(x, near) {
    if (!near.length) {
      if (H.classList.contains('isg-ldh') && (Object.keys(PARCELS).some(function (k) { return location.pathname.indexOf('/' + k) > 0; }) || ours())) { H.classList.add('isg-lth'); setTimeout(show, 2500); } else if (!x.code) show();
      return alone(x).then(show, show);
    }
    /* a lake map that is ready first waits for its buttons */
    H.classList.add('isg-ltw'); if (H.classList.contains('isg-ldh')) H.classList.add('isg-lth'); setTimeout(show, 2500);
    var money = sales();
    near.reduce(function (p, s) {
      return p.then(function (done) { return done || get(s).then(function (d) { var m = d && isgLotMatch(d, x); return m && { d: d, m: m, s: s }; }); });
    }, Promise.resolve(null)).then(function (hit) {
      return !hit ? alone(x) : money.then(function (sold) {
        css(); return lakeKnown().then(function (lake) {
          function lot(el, tabs) { return isgLotCard(el, hit.d, { lots: hit.m.lots, part: hit.m.part, unit: hit.m.unit, page: HOME + PLACES[hit.s][0], sales: sold, room: room, road: road(hit.d), tabs: tabs }); }
          function views() { return [{ name: 'Community', make: lot }].concat(x.code ? third(x) : []); }
          function ready(e) { return e && e.querySelector('.isg-dm-name'); }
          if (ready(lake)) return deck(lake, lake, views());
          host = document.createElement('section'); host.style.gridColumn = '1 / -1'; put(); if (!host.parentNode) return;
          if (x.code) deck(host, null, views()); else keep(lot(host));
          /* a lake map that comes late joins it, and the map being looked at stays open */
          var n = 0, late = setInterval(function () { var e = document.querySelector('.isg-dm'); if (++n > 60) clearInterval(late); if (!ready(e)) return put(); clearInterval(late); var h = host; host = null; h.remove(); deck(e, e, views(), 1); }, 250);
          setInterval(put, ISG ? 1000 : 400);
        });
      });
    }).then(show, show);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
})();

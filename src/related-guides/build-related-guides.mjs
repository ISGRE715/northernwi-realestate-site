import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

// Build against the exact pinned assets served by /wi/bayfield/ on 2027-01-01.
// No edits to the published main branch or WordPress are made by this build.
const dir = path.dirname(fileURLToPath(import.meta.url));
const source=(file)=>[path.join(dir,file),path.resolve(dir,'../../js',file)].find(x=>fs.existsSync(x))||path.join(dir,file);
const oldSite = fs.readFileSync(source('isg-site-4e3d8790.min.js'), 'utf8');
const oldWater = fs.readFileSync(source('isg-water-159c0c69.min.js'), 'utf8');
const pilot = '/wi/bayfield/';

function once(s, from, to) {
  if (s.split(from).length !== 2) throw Error('Expected exactly one source anchor: ' + from.slice(0, 100));
  return s.replace(from, () => to);
}

// Lift the native Bayfield renderer verbatim. Existing community cards still
// use the same WordPress photo loading, card markup, sorting and grid balancing.
const renderStart = oldSite.indexOf('var g=function(e,L){L.forEach(function(L){');
const renderEnd = oldSite.indexOf(';g(e,L);if(t.__water)', renderStart);
if (renderStart < 0 || renderEnd < 0) throw Error('Native renderer not found');
const native = oldSite.slice(renderStart + 'var g='.length, renderEnd);
let renderer = once(native, 'function(e,L){', 'function renderGuideCards(e,L){window.__isgPlaceImg=window.__isgPlaceImg||{};');
// A water catalogue record carries real lake geometry. Use the existing area
// photo when available; otherwise feed that actual geometry into the native
// map-art fallback. Existing community records are never affected by this rule.
renderer = once(renderer, 'var r=document.createElement("a");r.className="isg-place";',
  'if(!i&&L.__isgRelatedWater&&t.AREA_IMG&&t.AREA_IMG[L.link]){i=t.AREA_IMG[L.link][1]||t.AREA_IMG[L.link][0]}var r=document.createElement("a");r.className="isg-place";');
renderer = once(renderer, 'var g=(t.PLACES[d]||{}).ring;',
  'var g=(t.PLACES[d]||{}).ring;if(!g&&L.__isgRelatedWater){g=L.__isgRelatedWater.ring}');

// The existing water module supplies authoritative guide URLs plus lake geometry.
// Install the shared renderer before it can deliver its asynchronous catalogue.
// Bayfield is the only enabled test page; no sitewide activation by default.
const related = String.raw`
function isgRelatedPath(value) {
  try {
    var parsed = new URL(String(value||""), location.origin);
    if (parsed.origin !== location.origin || parsed.search || parsed.hash) return "";
    return parsed.pathname.replace(/\/+$/, "") + "/";
  } catch (error) { return ""; }
}
function isgRelatedGuideRows(rows) {
  var seen = Object.create(null);
  return (Array.isArray(rows) ? rows : []).filter(function(row) {
    if (!row || (!row.page && !row.sup) || row.river || row.soft) return false;
    var href = isgRelatedPath(row.href);
    if (!/^\/wi\/[^/]+(?:\/[^/]+)*\/$/.test(href) || href === isgRelatedPath(location.pathname) || seen[href]) return false;
    seen[href] = true;
    return true;
  }).map(function(row) {
    var ring = Array.isArray(row.ll) ? row.ll.map(function(p) { return {lng:Number(p[0]),lat:Number(p[1])}; }).filter(function(p){return Number.isFinite(p.lat)&&Number.isFinite(p.lng);}) : null;
    return {link:isgRelatedPath(row.href), name:String(row.name||""), ring:ring};
  }).filter(function(row){return row.name;});
}
function isgRelatedCardRecords(rows, wpPages) {
  var pages = Object.create(null);
  (Array.isArray(wpPages) ? wpPages : []).forEach(function(page) {
    if (page && page.link) pages[isgRelatedPath(page.link)] = page;
  });
  return rows.map(function(row) {
    // Match WordPress by canonical URL, not lake name (duplicate names exist).
    var wp = pages[row.link] || {};
    var box = document.createElement("textarea"); box.textContent=row.name;
    return Object.assign({},wp,{link:row.link,title:wp.title||{rendered:box.innerHTML},__isgRelatedWater:row});
  });
}
function installRelatedAreaLakes() {
  var enabled = t.RELATED_GUIDE_CARDS || (t.RELATED_GUIDE_CARDS = {"/wi/bayfield/":{communities:true,lakes:true}});
  var cfg = enabled[isgRelatedPath(location.pathname)];
  if (!cfg) return;
  // The existing native places slot on Bayfield is preserved byte-for-byte.
  // For future enabled area guides without that slot, build the same empty
  // skeleton and let the same d() backend load published child guides.
  if(cfg.communities && !document.querySelector("#isg-sec-places")){
    var forSale=document.getElementById("isg-sec-forsale");
    if(forSale && forSale.parentNode){
      var slot=document.createElement("div");
      slot.id="isg-sec-places";slot.className="isg-sec isg-sec-places isg-slot";slot.style.display="none";
      var container=document.createElement("div");container.className="cbl__container container";
      var heading=document.createElement("h2");heading.className="cb-title h2";heading.textContent="Communities in "+z();
      var cards=document.createElement("div");cards.className="isg-places";
      container.appendChild(heading);container.appendChild(cards);slot.appendChild(container);
      forSale.parentNode.insertBefore(slot,forSale);
    }
  }
  if(!cfg.lakes)return;
  var records = [], generation = 0, scheduled = false, observer = null, signature = "", pendingSignature = "";
  function findAnchor(){return document.getElementById("isg-sec-fs-waterfront");}
  function removeOrHide(){var section=document.getElementById("isg-sec-related-lakes");if(section){section.remove();}signature="";pendingSignature="";}
  function render() {
    scheduled=false;
    var anchor=findAnchor();
    if(!anchor || !records.length){if(!records.length)removeOrHide();return;}
    var current=records.map(function(row){return row.link;}).join("|");
    if(pendingSignature===current || (signature===current && document.getElementById("isg-sec-related-lakes")))return;
    pendingSignature=current;
    var version=++generation;
    // One batched WordPress request for featured images; the catalogue itself
    // determines which lake guides exist. Never make a request per lake.
    var slugs=records.map(function(row){return row.link.split("/").filter(Boolean).pop();});
    var query=new URLSearchParams({slug:slugs.join(","),per_page:"100",_embed:"wp:featuredmedia"});
    fetch("/wp-json/wp/v2/pages?"+query.toString()).then(function(response){if(!response.ok)throw Error("Guide media request failed");return response.json();}).catch(function(){return [];}).then(function(pages){
      if(version!==generation || !records.length || !findAnchor()){if(pendingSignature===current)pendingSignature="";return;}
      // Refuse to replace the existing community component. A new lake section
      // reuses its native grid, typography, links and renderer.
      var section=document.getElementById("isg-sec-related-lakes");
      if(!section){
        section=document.createElement("div");section.id="isg-sec-related-lakes";section.className="isg-related-lakes";
        section.style.marginTop="40px";
        var h=document.createElement("h2");h.className="cb-title h2";h.textContent="Lakes in "+z();section.appendChild(h);
        var grid=document.createElement("div");grid.className="isg-places";grid.dataset.done="1";section.appendChild(grid);
        findAnchor().appendChild(section);
      }
      var grid=section.querySelector(".isg-places");
      grid.innerHTML="";grid.className="isg-places";
      renderGuideCards(grid,isgRelatedCardRecords(records,pages));
      // The site's existing one/two-listing rows fill the available width.
      // The same behavior for a lone lake: a single full-width card, no controls.
      if(records.length===1){grid.firstElementChild.style.gridColumn="1 / -1";}
      signature=current;pendingSignature="";
      if(observer){observer.disconnect();observer=null;}
    });
  }
  function schedule(){if(!scheduled){scheduled=true;Promise.resolve().then(render);}}
  t.renderRelatedWaterGuides=function(rows) {
    var next=isgRelatedGuideRows(rows);
    var key=next.map(function(row){return row.link;}).join("|");
    if(key!==records.map(function(row){return row.link;}).join("|"))generation++;
    records=next;
    if(!records.length){removeOrHide();return;}
    schedule();
    // The listing categories may be built after the water catalogue. Observe
    // only until the waterfront category exists, then disconnect.
    if(!findAnchor() && !observer){
      var root=document.getElementById("isg-sec-forsale")||document.getElementById("content-area");
      if(root){observer=new MutationObserver(function(){if(findAnchor()){observer.disconnect();observer=null;schedule();}});observer.observe(root,{childList:true,subtree:true});}
    }
  };
  if(t.relatedWaterGuideRows)t.renderRelatedWaterGuides(t.relatedWaterGuideRows);
}
`;

const nativeVar = 'var g='+native;
let site = once(oldSite,nativeVar,'var g=renderGuideCards');
site=once(site,'function d(){var e=document.querySelector(".isg-places")',renderer+'\n'+related+'\nfunction d(){var e=document.querySelector(".isg-places")');
site=once(site,'s();d();Z();w();B();','s();installRelatedAreaLakes();d();Z();w();B();');
let water=once(oldWater,'function ye(t,i,r,u){var c=document.getElementById("isg-sec-waters");',
  'function ye(t,i,r,u){e.relatedWaterGuideRows=i;if(typeof e.renderRelatedWaterGuides==="function"){e.renderRelatedWaterGuides(i)}var c=document.getElementById("isg-sec-waters");');

// Write versioned output names and a small testable extraction of the original
// shared renderer and the new water-card bridge, not a duplicate page template.
const out=path.join(dir,'related-guides-build');
fs.mkdirSync(out,{recursive:true});
const name=(prefix,content)=>prefix+'-'+ createHash('sha256').update(content).digest('hex').slice(0,8)+'.js';
const files={[name('isg-site',site)]:site,[name('isg-water',water)]:water};
for(const [file,content] of Object.entries(files)){fs.writeFileSync(path.join(out,file),content);}
fs.writeFileSync(path.join(out,'related-guide-functions.js'),renderer+'\n'+related);
fs.writeFileSync(path.join(out,'manifest.json'),JSON.stringify({pilot,source:{site:'js/isg-site-4e3d8790.min.js@6c77d6e5effdeb130ff04c9734e0bfccaa600a60',water:'js/isg-water-159c0c69.min.js@69b3240b78f22f5cc02e8e28084d222840b016cc'},built:Object.keys(files),enabledOnly:[pilot]},null,2));
console.log(JSON.stringify({pilot,files:Object.keys(files)}));


import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const dir=path.dirname(fileURLToPath(import.meta.url));
const old=fs.readFileSync([path.join(dir,'isg-site-4e3d8790.min.js'),path.resolve(dir,'../../js/isg-site-4e3d8790.min.js')].find(x=>fs.existsSync(x)),'utf8');
const code=fs.readFileSync(path.join(dir,'related-guides-build','related-guide-functions.js'),'utf8');
const native=old.slice(old.indexOf('var g=function(e,L){L.forEach(function(L){')+'var g='.length,old.indexOf(';g(e,L);if(t.__water)'));
const ring=old.slice(old.indexOf('function c(t){var e=t.map(function(t){return t.lat})'),old.indexOf('function d(){var e=document.querySelector(".isg-places")'));
const layout=old.slice(old.indexOf('t.arrangeRows=function(t,e){'),old.indexOf(';function r(e){',old.indexOf('t.arrangeRows=function(t,e){')))+';';

class Node {
  constructor(tag){this.tagName=tag.toUpperCase();this.children=[];this.dataset={};this.style={};this.className='';this.id='';this.href='';this._text='';this._html='';this.parentNode=null;}
  get classList(){return {add:(...v)=>{this.className=[...new Set([...this.className.split(/\s+/).filter(Boolean),...v])].join(' ');}};}
  appendChild(el){if(el.parentNode){el.parentNode.children=el.parentNode.children.filter(x=>x!==el);}el.parentNode=this;this.children.push(el);return el;}
  remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this);this.parentNode=null;}
  get firstElementChild(){return this.children[0]||null;}
  querySelectorAll(sel){const matches=n=>sel.startsWith('.')?n.className.split(/\s+/).includes(sel.slice(1)):sel[0]==='#'?n.id===sel.slice(1):n.tagName===sel.toUpperCase();return this.children.flatMap(n=>[...(matches(n)?[n]:[]),...n.querySelectorAll(sel)]);}
  querySelector(sel){return this.querySelectorAll(sel)[0]||null;}
  set textContent(v){this._text=String(v);this._html=this._text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}
  get textContent(){return this._text;}
  set innerHTML(v){this._html=String(v);this._text=this._html.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');if(v==='')this.children=[];}
  get innerHTML(){return this._html;}
  get value(){return this._text;}
}
const root=new Node('div');root.id='content-area';
const anchor=new Node('div');anchor.id='isg-sec-fs-waterfront';root.appendChild(anchor);
const community=new Node('div');community.id='isg-sec-places';root.appendChild(community);
const doc={createElement:t=>new Node(t),getElementById:id=>root.id===id?root:root.querySelector('#'+id),querySelector:sel=>root.querySelector(sel)};
let fetchCount=0;
const areaImgs={'/wi/lake-superior/':['image-original','https://assets.agentfire3.com/uploads/sites/2744/2026/11/lake-superior-wisconsin-area-photo-1024x768.fit.jpg']};
const scope={URL,URLSearchParams,Promise,document:doc,location:{origin:'https://northernwi.realestate',pathname:'/wi/bayfield/'},window:{__isgPlaceImg:{}},t:{PLACES:{},AREA_IMG:areaImgs,placeFor:()=>null},z:()=> 'Bayfield',MutationObserver:class{observe(){}disconnect(){}},fetch:async()=>{fetchCount++;return{ok:true,json:async()=>[]}}};
vm.createContext(scope);
vm.runInContext(ring+'\n'+layout+'\n'+code+'\nvar nativeGuideCards='+native+';',scope);

const photos=[
  ['Apostle Highlands','apostle-highlands',2093,'apostle-highlands-bayfield-768x576.fit.jpg'],
  ['Bayfield Condos','condos',2122,'bayfield-on-the-lake-bayfield-condominium-768x768.fit.jpg'],
  ['Bolder Pointe','bolder-pointe',2130,'bolder-pointe-bayfield-wi-aerial-view-768x384.fit.jpg'],
  ['Brickyard Creek','brickyard-creek',2089,'PXL-20250522-195255734-Copy-768x768.fit.jpg'],
  ['Port Superior','port-superior',2131,'port-superior-wi-aerial-view-768x384.fit.jpg'],
].map(([name,slug,id,img])=>({id,title:{rendered:name},link:'https://northernwi.realestate/wi/bayfield/'+slug+'/',_embedded:{'wp:featuredmedia':[{media_details:{width:768,height:576,sizes:{medium_large:{source_url:'https://assets.agentfire3.com/'+img}}}}]}}));
const baseline=new Node('div');baseline.className='isg-places';
const actual=new Node('div');actual.className='isg-places';community.appendChild(actual);
scope.nativeGuideCards(baseline,photos);
scope.renderGuideCards(actual,photos);
const snapshot=n=>({tag:n.tagName,cls:n.className,href:n.href,style:n.style,text:n.textContent,html:n.innerHTML,children:n.children.map(snapshot)});
assert.deepEqual(snapshot(actual),snapshot(baseline),'Existing Bayfield cards must render identically');
console.log('PASS: existing Bayfield five-card layout, order, links, titles and image styles exactly match the original renderer');

const rows=[
  {name:'Lake Superior',href:'/wi/lake-superior/',sup:[[[0,1],[2,3]]],type:'Great Lake'},
  {name:'Raspberry River',href:'',river:1,type:'River'},
  {name:'Sand River',href:'/listing/?condition=example',river:1,soft:1,type:'River'},
  {name:'Lake Superior',href:'https://northernwi.realestate/wi/lake-superior/',sup:[[]]},
  {name:'Unbuilt lake',href:'/listing/?condition=example',page:0,soft:1},
];
const selected=scope.isgRelatedGuideRows(rows);
assert.equal(selected.length,1);assert.equal(selected[0].link,'/wi/lake-superior/');
scope.installRelatedAreaLakes();
scope.t.renderRelatedWaterGuides(rows);
scope.t.renderRelatedWaterGuides(rows);
await new Promise(r=>setImmediate(r));
const section=doc.getElementById('isg-sec-related-lakes');
assert.ok(section,'water section missing');
assert.equal(section.parentNode,anchor,'section positioned under waterfront listings');
const cards=section.querySelectorAll('.isg-place');
assert.equal(cards.length,1);assert.equal(cards[0].href,'/wi/lake-superior/');
assert.equal(cards[0].querySelector('.isg-place__name').textContent,'Lake Superior');
assert.equal(cards[0].style.gridColumn,'1 / -1');assert.ok(cards[0].querySelector('.isg-place__img').style.backgroundImage.includes('lake-superior'));
assert.equal(fetchCount,1,'deduplicates media request');
assert.deepEqual(snapshot(actual),snapshot(baseline),'Community grid changed after adding lake');
console.log('PASS: Bayfield adds one full-width Lake Superior card, photo and ordinary hyperlink; excludes rivers and non-guide search URLs');
scope.t.renderRelatedWaterGuides(rows);
await new Promise(r=>setImmediate(r));assert.equal(root.querySelectorAll('#isg-sec-related-lakes').length,1);assert.equal(fetchCount,1);
console.log('PASS: repeated catalogue updates are idempotent');
scope.t.renderRelatedWaterGuides([]);
assert.equal(doc.getElementById('isg-sec-related-lakes'),null);
console.log('PASS: no lake guides = no lake section');
const geometry=[[-91,46],[-91.01,46.01],[-91.02,46]];
scope.t.renderRelatedWaterGuides([{name:'Lake A',href:'/wi/lake-a-123456/',page:1,ll:geometry},{name:'Lake B',href:'/wi/lake-b-123457/',page:1,ll:geometry}]);
await new Promise(r=>setImmediate(r));
const pair=doc.getElementById('isg-sec-related-lakes').querySelectorAll('.isg-place');
assert.equal(pair.length,2);
assert.ok(pair.every(x=>x.style.gridColumn==='span 3'));
assert.ok(pair.every(x=>x.querySelector('.isg-place__img--ring').innerHTML.includes('<polygon')));
console.log('PASS: two guides use the native balanced two-card row; map artwork is based on actual catalogue coordinates');
const other={...scope,location:{origin:scope.location.origin,pathname:'/wi/burnett-county/'},t:{...scope.t,renderRelatedWaterGuides:undefined}};
vm.createContext(other);vm.runInContext(code,other);other.installRelatedAreaLakes();assert.equal(other.t.renderRelatedWaterGuides,undefined);
console.log('PASS: no activation outside the Bayfield pilot');


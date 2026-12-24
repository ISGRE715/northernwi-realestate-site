/* MOCKUP ONLY, never load on the live site for visitors. The statewide map drawn in the look of the large lake map. */
(async function(){
var D=(DATA),NS='http://www.w3.org/2000/svg',s=document.querySelector('svg.isg-wi__svg'),box=s.closest('.isg-wi'),NAVY='#0C0F24';
box.classList.remove('is-lay');s.style.background='#eee';
var vb=s.getAttribute('viewBox').split(' ').map(Number),u=vb[2]/s.getBoundingClientRect().width,PH=matchMedia('(max-width:767px)').matches;
function el(t,a,p,x){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(x!=null)e.textContent=x;if(p)p.appendChild(e);return e}
var st=document.createElement('style');st.id='isg-wi-mock';st.textContent=
'.isg-wi__svg .isg-wi__land,.isg-wi__svg .isg-wi__sl,.isg-wi__svg .isg-wi__mn{fill:#eee}'+
'.isg-wi__svg .isg-wi__sup{fill:#2f3758}.isg-wi__svg .isg-wi__nem{fill:#2f3758}'+
'.isg-wi__svg .isg-wi__lk{fill:#afb0b6}.isg-wi__svg .isg-wi__lk.own{fill:#2f3758}'+
'.isg-wi__svg .isg-wi__rv{stroke:#b9bac1;stroke-width:1px}'+
'.isg-wi__svg .isg-wi__hw{stroke:#fff}.isg-wi__svg .isg-wi__hw-US{stroke-width:5px}.isg-wi__svg .isg-wi__hw-WI{stroke-width:3.4px}.isg-wi__svg .isg-wi__hw-CX,.isg-wi__svg .isg-wi__hw-CTH{stroke-width:2px}'+
'.isg-wi__svg .isg-wi__labels .isg-wi__t{font-family:Roboto,sans-serif!important;fill:'+NAVY+';stroke:#eee;stroke-width:'+3*u+'px;letter-spacing:.018em;word-spacing:0;font-weight:400}'+
'.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c1{font-size:'+19*u+'px;font-weight:700}.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c2{font-size:'+16*u+'px;font-weight:700}.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c3{font-size:'+14*u+'px}'+
'.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__ct{font-size:'+13*u+'px;font-weight:400;fill:#686672;letter-spacing:.14em;stroke:#dcdce1}'+
'.isg-wi__svg .isg-wi__c.is-on .isg-wi__land,.isg-wi__svg .isg-wi__c.is-on .isg-wi__zp{fill:#dcdce1}.isg-wi__svg .isg-wi__lx{fill:#dcdce1}.isg-wi__svg .isg-wi__cl .isg-wi__t{stroke:#dcdce1}'+
'.isg-wi__svg .isg-wi__zg,.isg-wi__svg .isg-wi__zo{fill:#283362;stroke:#283362}.isg-wi__svg .isg-wi__t.isg-wi__wh{fill:#fff!important;stroke:#283362!important}'+
'#isgwi-gcr{fill:#fff!important}.mkl text{font-family:Roboto,sans-serif;letter-spacing:.018em}';
if(PH)st.textContent+='.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c1{font-size:'+16*u+'px}.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c2{font-size:'+14*u+'px}.isg-wi__svg .isg-wi__labels .isg-wi__t.isg-wi__c3{font-size:'+12.5*u+'px}.isg-wi__svg .isg-wi__hw-US{stroke-width:3px}.isg-wi__svg .isg-wi__hw-WI{stroke-width:2.2px}.isg-wi__svg .isg-wi__hw-CX{stroke-width:1.4px}.isg-wi__svg .isg-wi__rv{stroke-width:.7px}';document.head.appendChild(st);
s.querySelectorAll('#isgwi-tree circle').forEach(function(c){c.setAttribute('fill','#dddde1')});
/* Lake Superior stays one flat blue: no depth shading, lines or numbers (Alex 2026-12-24) */
var sup=s.querySelectorAll('path.isg-wi__sup'),top=s.querySelector('.isg-wi__sup2')||sup[sup.length-1],defs=s.querySelector('defs');
var cp=el('clipPath',{id:'mk-sup'},defs);[].forEach.call(sup,function(p){if(p.getAttribute('d'))el('path',{d:p.getAttribute('d'),'clip-rule':'evenodd'},cp)});
var tr=s.querySelector('.isg-wi__top rect');if(tr)el('rect',{x:-100,y:-440,width:1300,height:442},cp);
var gr=el('linearGradient',{id:'mk-gr',gradientUnits:'userSpaceOnUse',x1:800,x2:846,y1:0,y2:0},defs);el('stop',{offset:0,'stop-color':'#fff'},gr);el('stop',{offset:1,'stop-color':'#000'},gr);
var mk=el('mask',{id:'mk-e',maskUnits:'userSpaceOnUse',x:-100,y:-500,width:1300,height:1500},defs);el('rect',{x:-100,y:-500,width:1300,height:1500,fill:'url(#mk-gr)'},mk);
var dp=el('g',{'clip-path':'url(#mk-sup)','pointer-events':'none','class':'mkd'});top.parentNode.insertBefore(dp,top.nextSibling);
var dg=el('g',{},dp),lf=el('g',{mask:'url(#mk-e)'},dp),tone={50:'#384268',200:'#2a3152',400:'#222845',600:'#1a1f39'};
[].forEach(function(k){el('path',{d:D.fill[k],fill:tone[k],'fill-rule':'evenodd'},dg)});
var busy=[];
function clear(b,m){m=m||0;return !busy.some(function(q){return b[0]-m<q[2]&&b[2]+m>q[0]&&b[1]-m<q[3]&&b[3]+m>q[1]})}
var num=el('g',{'class':'mkl','pointer-events':'none'}),cut=el('mask',{id:'mk-cut',maskUnits:'userSpaceOnUse',x:-100,y:-500,width:1300,height:1500},defs);el('rect',{x:-100,y:-500,width:1300,height:1500,fill:'#fff'},cut);
var lg=el('g',{mask:'url(#mk-cut)'},lf);
[].forEach(function(k){D.line[k].forEach(function(l){el('path',{d:'M'+l.map(function(p){return p.join(' ')}).join('L'),fill:'none',stroke:'#fff','stroke-width':1,'vector-effect':'non-scaling-stroke','stroke-opacity':.8,'stroke-dasharray':{50:'7 3',200:'9 3 1.5 3',400:'5 3',600:'.1 3.6'}[k],'stroke-linecap':k==='600'?'round':'butt'},lg)})});
/* lakes with a page keep the blue, every other water is grey */
var R=await window.ISG.wiLakes(),lk=[].slice.call(s.querySelectorAll('.isg-wi__lk')),ov=s.querySelector('.isg-wi__ov'),own=el('g',{mask:'url(#isgwi-fade)','pointer-events':'none'}),
 hit=el('path',{d:R.filter(function(r){return r[0]&&r[9]}).map(function(r){return r[9]}).join(''),fill:'none',stroke:'none','stroke-width':12,transform:'scale(.1)'},s);
ov.parentNode.insertBefore(own,ov.nextSibling);
lk.forEach(function(p){var P=p.parentNode,tm=P!==s&&P.getAttribute('transform'),m=P!==s&&P.transform&&P.transform.baseVal.consolidate(),M=m?m.matrix:null,d=(p.getAttribute('d')||'').split('M').filter(Boolean).filter(function(q){
  var n=q.match(/-?[0-9]*[.]?[0-9]+/g).map(Number),x=n[0],y=n[1],ok=0,all=0,step=Math.max(1,Math.floor(n.length/2/8)),x0=x,x1=x;
  for(var i=2,k=0;i+1<n.length;i+=2,k++){x+=n[i];y+=n[i+1];if(k%step)continue;var X=x,Y=y;if(M){X=x*M.a+M.e;Y=y*M.d+M.f}all++;var c=pt(X*10,Y*10);if((X<252&&Y>120&&Y<215)||hit.isPointInFill(c)||hit.isPointInStroke(c))ok++}
  return all&&ok/all>.45}).map(function(q){return 'M'+q}).join('');
 if(!d)return;var c=el('path',{d:d,'class':'isg-wi__lk own'});if(p.getAttribute('fill-rule'))c.setAttribute('fill-rule',p.getAttribute('fill-rule'));if(tm){el('g',{transform:tm},own).appendChild(c)}else own.appendChild(c)});
hit.remove();
var rd=el('g',{mask:'url(#isgwi-fade)','pointer-events':'none'});own.parentNode.insertBefore(rd,own.nextSibling);
s.querySelectorAll('.isg-wi__hw-US,.isg-wi__hw-WI').forEach(function(h){if(h.closest('.isg-wi__c'))return;var P=h.parentNode,q=P!==s&&P.getAttribute('transform');(q?el('g',{transform:q},rd):rd).appendChild(h.cloneNode(true))});
/* highway signs as on the lake map: white, navy edge */
s.querySelectorAll('.isg-wi__sh').forEach(function(g){var t=g.querySelector('text').textContent,x=+g.dataset.x,y=+g.dataset.y,S=PH?.8:1,w=(t.length*7+13)*u*S,h=17*u*S;g.textContent='';g.setAttribute('transform','translate('+x+','+y+')');
 el('rect',{x:-w/2,y:-h/2,width:w,height:h,rx:h/2,style:'fill:#fff;stroke:'+NAVY+';stroke-width:'+1.5*u+'px'},g);el('text',{y:3.8*u*S,style:'font:700 '+10.8*u*S+'px Roboto,sans-serif;fill:'+NAVY+';text-anchor:middle'},g,t)});
if(document.fonts){await Promise.all(['400 14px Roboto','500 14px Roboto','700 14px Roboto'].map(function(f){return document.fonts.load(f)}));}
var labs=s.querySelector('.isg-wi__labels');labs.parentNode.insertBefore(num,labs);var fg=el('linearGradient',{id:'mk-f',gradientUnits:'userSpaceOnUse',x1:0,x2:0,y1:775,y2:893},defs);el('stop',{offset:0,'stop-color':'#fff','stop-opacity':0},fg);el('stop',{offset:1,'stop-color':'#fff'},fg);num.parentNode.insertBefore(el('rect',{x:-500,y:775,width:3000,height:900,fill:'url(#mk-f)','pointer-events':'none'}),s.querySelector('.isg-wi__shs'));
function vis(e){for(;e&&e!==s;e=e.parentNode){var c=getComputedStyle(e);if(c.display==='none'||c.opacity==='0')return false}return true}
s.querySelectorAll('.isg-wi__rest text').forEach(function(t){var b=t.getBBox();busy.push([b.x,b.y+b.height*.15,b.x+b.width,b.y+b.height*.9])});
s.querySelectorAll('.isg-wi__sh').forEach(function(g){if(!vis(g))return;var x=+g.dataset.x,y=+g.dataset.y;busy.push([x-13*u,y-9*u,x+13*u,y+9*u])});
/* the white text panel covers part of the lake */
var gc=s.querySelector('#isgwi-gcr'),gb=gc&&gc.getBBox();
function pt(x,y){var p=s.createSVGPoint();p.x=x;p.y=y;return p}
var inland=s.querySelectorAll('.isg-wi__sl,.isg-wi__c .isg-wi__land');
function wet(x,y){if(gb&&x>gb.x-2&&x<gb.x+gb.width+3&&y<gb.y+gb.height)return false;var p=pt(x,y);return (y<2&&x>420)||[].some.call(sup,function(q){return q.tagName==='path'&&q.isPointInFill(p)})}
function text(rows,x,y,a){var g=el('text',Object.assign({'text-anchor':'middle'},a),num),z=a['font-size'];rows.forEach(function(r,i){el('tspan',{x:x,y:y+z*.36+(i-(rows.length-1)/2)*z*1.12},g,r)});return g}
function size(rows,z,w){var t=text(rows,0,-900,{'font-size':z,'font-weight':w}),b=t.getBBox();t.remove();return [b.width,z*1.12*rows.length]}
function water(b){for(var i=0;i<=6;i++)for(var j=0;j<=2;j++)if(!wet(b[0]+(b[2]-b[0])*i/6,b[1]+(b[3]-b[1])*j/2))return false;return true}
if(!PH)D.names.forEach(function(n){var z=n[1]*u,q=size(n[0],z,n[2]),done=n[3].some(function(p){var b=[p[0]-q[0]/2,p[1]-q[1]/2,p[0]+q[0]/2,p[1]+q[1]/2];if(!clear(b,3*u)||!water(b))return false;busy.push(b);var t=text(n[0],p[0],p[1],{'font-size':z,'font-weight':n[2],fill:'#fff'});if(n[4])t.setAttribute('style','letter-spacing:'+n[4]);el('rect',{x:b[0]-3*u,y:b[1]-1*u,width:q[0]+6*u,height:q[1]+2*u,fill:'#000'},cut);return true});if(!done)console.log('no room '+n[0].join(' '))});
/* depth numbers in a gap in their own line */
var used=[];[].forEach(function(k){var c=[];D.line[k].forEach(function(l){for(var i=2;i+2<l.length;i++){var a=l[i-2],b=l[i+2];if(l[i][0]>vb[0]+8&&l[i][0]<800&&l[i][1]>-24&&Math.abs(b[1]-a[1])<1.1*Math.abs(b[0]-a[0]))c.push(l[i])}});
 var n=0;c.some(function(p){if(n>=4)return true;if(used.some(function(q){return Math.hypot(q[0]-p[0],q[1]-p[1])<(q[2]===k?110:26)}))return false;var q=size([k+' ft'],12*u,500),b=[p[0]-q[0]/2,p[1]-q[1]/2,p[0]+q[0]/2,p[1]+q[1]/2];if(!clear(b,4*u)||!water(b))return false;busy.push(b);used.push([p[0],p[1],k]);n++;el('rect',{x:b[0]-3*u,y:b[1],width:q[0]+6*u,height:q[1],fill:'#000'},cut);text([k+' ft'],p[0],p[1],{'font-size':12*u,'font-weight':500,fill:'#fff'});return false})});
if(PH){var q0=size(['Lake Superior'],19*u,700),c0=[Math.min(vb[0]+vb[2]-q0[0]/2-8*u,840),150];text(['Lake Superior'],c0[0],c0[1],{'font-size':17*u,'font-weight':700,fill:'#fff'})}
/* the larger lakes by name, beside their own shore; a thin line only where there is no room */
var rings=R.filter(function(r){return r[9]&&r[3]>60}).map(function(r){var n=r[9].match(/-?[0-9.]+/g).map(Number),p=el('path',{d:r[9],transform:'scale(.1)',fill:'none'},num),b=p.getBBox();p.__r=r;return {r:r,p:p,b:[b.x/10,b.y/10,(b.x+b.width)/10,(b.y+b.height)/10]}});
function inLake(b,skip){return rings.some(function(o){if(o===skip||(skip&&o.r[3]<900))return false;var q=o.b;if(b[0]>q[2]||b[2]<q[0]||b[1]>q[3]||b[3]<q[1])return false;for(var i=0;i<=8;i++)for(var j=0;j<=2;j++)if(o.p.isPointInFill(pt((b[0]+(b[2]-b[0])*i/8)*10,(b[1]+(b[3]-b[1])*j/2)*10)))return true;return false})}
var ways=[].slice.call(s.querySelectorAll('.isg-wi__hw-US,.isg-wi__hw-WI')).filter(function(h){return h.parentNode.parentNode===s&&!h.closest('.isg-wi__c')&&!h.parentNode.getAttribute('transform')});
var probe=ways.map(function(h){return el('path',{d:h.getAttribute('d'),fill:'none',stroke:'none','stroke-width':4*u},num)});
function onRoad(b){for(var i=0;i<=12;i++)for(var j=0;j<=3;j++){var q=pt(b[0]+(b[2]-b[0])*i/12,b[1]+(b[3]-b[1])*j/3);if(probe.some(function(p){return p.isPointInStroke(q)}))return true}return false}
if(!PH)D.lakes.forEach(function(nm){var o=rings.filter(function(o){return o.r[1]===nm[0]})[0];if(!o){console.log('missing '+nm[0]);return}
 var z=13*u,best=null,m=18*u,L=o.b,cx=(L[0]+L[2])/2,cy=(L[1]+L[3])/2,W=L[2]-L[0],H=L[3]-L[1];
 [nm[1],nm[2]].filter(Boolean).forEach(function(rows,ri){var q=size(rows,z,400);[5,16,5,16,34].forEach(function(far,fi){if(best)return;var strict=fi<2;var f=far*u,cand=[];[0,-.3,.3].forEach(function(e){cand.push([L[2]+f+q[0]/2,cy+e*H],[L[0]-f-q[0]/2,cy+e*H],[cx+e*W,L[1]-f-q[1]/2],[cx+e*W,L[3]+f+q[1]/2])});
  cand.some(function(p){var b=[p[0]-q[0]/2,p[1]-q[1]/2,p[0]+q[0]/2,p[1]+q[1]/2];if(b[0]<vb[0]+5*u||b[2]>vb[0]+vb[2]-8*u||!clear(b,5*u)||inLake(b)||inLake([b[0]-m,b[1]-m,b[2]+m,b[3]+m],o)||(strict&&onRoad(b)))return false;if(fi>3){var hx=Math.max(b[0],Math.min(b[2],cx)),hy=Math.max(b[1],Math.min(b[3],cy));for(var g=1;g<16;g++){var lx=hx+(cx-hx)*g/16,ly=hy+(cy-hy)*g/16;if(!clear([lx,ly,lx,ly],2*u))return false}}best=[rows,p,b,fi>3?2:0];return true})})});
 if(!best){console.log('no room '+nm[0]);return}busy.push(best[2]);
 if(best[3]>1){var b=best[2],x=Math.max(b[0],Math.min(b[2],cx)),y=Math.max(b[1],Math.min(b[3],cy));el('path',{d:'M'+x+' '+y+'L'+cx+' '+cy,stroke:'#686672','stroke-width':1,'vector-effect':'non-scaling-stroke'},num)}
 text(best[0],best[1][0],best[1][1],{'font-size':z,'font-weight':400,fill:NAVY,stroke:'#eee','stroke-width':3*u,'paint-order':'stroke','stroke-linejoin':'round'})});
window.__mk='done '+num.querySelectorAll('text').length;
})().catch(function(e){window.__mk='ERR '+e.stack});

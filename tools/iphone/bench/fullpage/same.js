// same page: read both GL canvases right after draw at several views, hash and return as compact pngs compare via global store
return (async function(){var W=window,D=document,wait=function(ms){return new Promise(function(r){setTimeout(r,ms)})};var s=D.querySelector('svg.isg-wi__svg');
var out={rest:[]};function grab(){return ['A','B'].map(function(q){var c=D.querySelector('.isg-wi__cv'+q),g=c.getContext('webgl');var b=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,b);var h=5381,sum=0;for(var i=0;i<b.length;i++){h=((h*33)^b[i])>>>0;sum+=b[i]}return [c.width,c.height,h,sum,g.getError()]})}
scrollTo(0,s.getBoundingClientRect().top+scrollY-100);await wait(800);
var r=s.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,p=D.elementFromPoint(x,y);if(!s.contains(p))p=s;p.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y}));await wait(5500);
var C=ISG.wiCrop,dr=s.__isgdrv;dr.begin();var asp=innerHeight/innerWidth,o=[],cw=D.querySelector('.isg-wi__cvA').width;
function px(){return ['A','B'].map(function(q){var c=D.querySelector('.isg-wi__cv'+q),g=c.getContext('webgl'),b=new Uint8Array(c.width*c.height*4);g.readPixels(0,0,c.width,c.height,g.RGBA,g.UNSIGNED_BYTE,b);return b})}
[1.02,2,3.3,6].forEach(function(z){var w=C.VW/z,h=w*asp,x=C.VX+(C.VW-w)*.4,y=(C.H-h)*.35,k=cw/w,n=0;if(z<1.1){y=0}
dr.view([x,y,w,h]);dr.view([x+1/k,y,w,h]);x+=1/k;
[[7,3],[-12,5],[30,-20],[0,40],[55,0],[-90,-61],[-3,-8],[14,14],[-25,60],[9,-70],[60,60],[1,1]].forEach(function(m){x+=m[0]/k;y+=m[1]/k;dr.view([x,y,w,h])});
var a=px();window.__fr.forEach(function(f){f()});var X=x;dr.view([x,y,w,h]);var b=px();
o.push([z].concat([0,1].map(function(i){var mx=0,c=0,big=0,sum=0;for(var j=0;j<a[i].length;j++){var d=Math.abs(a[i][j]-b[i][j]);sum+=b[i][j];if(d){c++;if(d>mx)mx=d;if(d>40)big++}}return {max:mx,diff:c,big:big,of:a[i].length,sum:sum}})))});
return o})()
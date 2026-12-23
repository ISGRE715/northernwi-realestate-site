window.OBL=(function(){
const C=40075016.686,cache={};
function xy(lat,lng,z){const n=256*2**z,s=Math.sin(lat*Math.PI/180);return[(lng+180)/360*n,(0.5-Math.log((1+s)/(1-s))/(4*Math.PI))*n]}
async function img(u){for(let k=0;k<3;k++){try{const r=await fetch(u,{signal:AbortSignal.timeout(15000)});if(r.ok)return await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'})}catch(e){}}return null}
async function mos(kind,z,lat,lng,rad){const res=C*Math.cos(lat*Math.PI/180)/(256*2**z),[cx,cy]=xy(lat,lng,z),r=rad/res;
 const x0=Math.floor((cx-r)/256),x1=Math.floor((cx+r)/256),y0=Math.floor((cy-r)/256),y1=Math.floor((cy+r)/256);
 const key=[kind,z,x0,x1,y0,y1].join();if(cache[key])return cache[key];
 const w=(x1-x0+1)*256,h=(y1-y0+1)*256,cv=new OffscreenCanvas(w,h),g=cv.getContext('2d',{willReadFrequently:true});let miss=0;const jobs=[];
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)jobs.push([x,y]);
 await Promise.all([...Array(8)].map(async()=>{while(jobs.length){const[x,y]=jobs.pop();const b=await img(kind=='i'?`https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/${z}/${y}/${x}`:`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${z}/${x}/${y}.png`);if(b)g.drawImage(b,(x-x0)*256,(y-y0)*256);else miss++}}));
 const d=g.getImageData(0,0,w,h).data;let o={z,w,h,ox:x0*256,oy:y0*256,miss,res};
 if(kind=='i')o.d=d;else{const e=new Float32Array(w*h);for(let i=0;i<w*h;i++)e[i]=d[i*4]*256+d[i*4+1]+d[i*4+2]/256-32768;o.d=e}
 return cache[key]=o}
function elv(m,x,y){const fx=x-.5,fy=y-.5,ix=Math.floor(fx),iy=Math.floor(fy);if(ix<0||iy<0||ix>=m.w-1||iy>=m.h-1)return null;const a=fx-ix,b=fy-iy,i=iy*m.w+ix,d=m.d;return(d[i]*(1-a)+d[i+1]*a)*(1-b)+(d[i+m.w]*(1-a)+d[i+m.w+1]*a)*b}
function col(m,x,y,o){const fx=x-.5,fy=y-.5,ix=Math.floor(fx),iy=Math.floor(fy);if(ix<0||iy<0||ix>=m.w-1||iy>=m.h-1)return false;const a=fx-ix,b=fy-iy,i=(iy*m.w+ix)*4,r=m.w*4,d=m.d;if(!d[i+3]||!d[i+7]||!d[i+r+3]||!d[i+r+7])return false;for(let c=0;c<3;c++)o[c]=(d[i+c]*(1-a)+d[i+4+c]*a)*(1-b)+(d[i+r+c]*(1-a)+d[i+r+4+c]*a)*b;return true}
/* The close-up photo comes from another flight than the wide one, so its colors differ.
   Give each patch (about 100 m) of the close-up the average and the contrast of the same patch in the wide photo. */
function tone(a,b,cell){const q=2**(a.z-b.z),st=Math.max(1,Math.round(q)),n=Math.max(8,Math.round(cell/a.res)),gw=Math.ceil(a.w/n)+1,gh=Math.ceil(a.h/n)+1,A=new Float64Array(gw*gh*6),B=new Float64Array(gw*gh*6),N=new Float64Array(gw*gh);
 for(let y=0;y+st<=a.h;y+=st)for(let x=0;x+st<=a.w;x+=st){const bx=Math.floor((a.ox+x)/q)-b.ox,by=Math.floor((a.oy+y)/q)-b.oy;if(bx<0||by<0||bx>=b.w||by>=b.h)continue;
  const j=(by*b.w+bx)*4;if(!b.d[j+3])continue;let u=[0,0,0],k=0;for(let yy=0;yy<st;yy+=2)for(let xx=0;xx<st;xx+=2){const i=((y+yy)*a.w+x+xx)*4;if(!a.d[i+3])continue;k++;for(let c=0;c<3;c++)u[c]+=a.d[i+c]}if(!k)continue;
  const g=Math.round(y/n)*gw+Math.round(x/n);N[g]++;for(let c=0;c<3;c++){const v=u[c]/k,t=b.d[j+c];A[g*6+c]+=v;A[g*6+3+c]+=v*v;B[g*6+c]+=t;B[g*6+3+c]+=t*t}}
 const G=new Float32Array(gw*gh*6),P=[];
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)for(let c=0;c<3;c++){let k=0,a1=0,a2=0,b1=0,b2=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=gw||Y>=gh)continue;const g=Y*gw+X;k+=N[g];a1+=A[g*6+c];a2+=A[g*6+3+c];b1+=B[g*6+c];b2+=B[g*6+3+c]}
  const g=(y*gw+x)*6;if(!k){G[g+c]=1;continue}a1/=k;b1/=k;const va=Math.max(1,a2/k-a1*a1),vb=Math.max(1,b2/k-b1*b1);G[g+c]=Math.min(1.5,Math.max(.75,Math.sqrt(vb/va)));P[c]=[a1,b1];if(c==2){const s=(G[g]+G[g+1]+G[g+2])/3;for(let e=0;e<3;e++){G[g+e]=s;G[g+3+e]=P[e][1]-P[e][0]*s}}}
 const d=new Uint8ClampedArray(a.d.length);
 for(let y=0;y<a.h;y++){const fy=y/n,iy=Math.min(gh-2,Math.floor(fy)),v=fy-iy;for(let x=0;x<a.w;x++){const i=(y*a.w+x)*4;if(!a.d[i+3])continue;const fx=x/n,ix=Math.min(gw-2,Math.floor(fx)),u=fx-ix,g=(iy*gw+ix)*6,h=g+gw*6,w0=(1-u)*(1-v),w1=u*(1-v),w2=(1-u)*v,w3=u*v;
  for(let c=0;c<3;c++)d[i+c]=a.d[i+c]*(G[g+c]*w0+G[g+6+c]*w1+G[h+c]*w2+G[h+6+c]*w3)+G[g+3+c]*w0+G[g+9+c]*w1+G[h+3+c]*w2+G[h+9+c]*w3;d[i+3]=255}}
 return Object.assign({},a,{d})}
async function render(p){const W=p.w||1400,H=p.h||700,S=p.ss||1.5,w=Math.round(W*S),h=Math.round(H*S),R=Math.PI/180;
 const D=p.dist,F=p.far||40000,ex=p.ex||1.5,b=p.brg*R;
 const kx=1/(111320*Math.cos(p.lat*R)),ky=1/110574;
 const cla=p.lat-Math.cos(b)*D*ky,clo=p.lng-Math.sin(b)*D*kx;
 const at=(d)=>[cla+Math.cos(b)*d*ky,clo+Math.sin(b)*d*kx];
 const mid=at(D*1.0),mf=at(F*.45);
 let [i1,i2,i3,e1,e2]=await Promise.all([mos('i',p.z||16,mid[0],mid[1],p.rad||Math.max(1500,D*1.25)),mos('i',p.z2||14,...at(D*2.4),D*3.2),mos('i',p.z3||11,mf[0],mf[1],F*.75),mos('e',13,...at(D*1.6),D*2.6),mos('e',10,mf[0],mf[1],F*.75)]);
 if(p.match)i1=tone(i1,i2,p.match);
 const L=[i1,i2,i3].map(m=>{const c=xy(cla,clo,m.z);return{m,x:c[0]-m.ox,y:c[1]-m.oy,k:1/m.res}}),E=[e1,e2].map(m=>{const c=xy(cla,clo,m.z);return{m,x:c[0]-m.ox,y:c[1]-m.oy,k:1/m.res}});
 const hgt=(dx,dy)=>{for(const e of E){const v=elv(e.m,e.x+dx*e.k,e.y-dy*e.k);if(v!==null)return v}return 183};
 const ground=hgt(Math.sin(b)*D,Math.cos(b)*D),cam=ground*ex+p.up;
 const f=(w/2)/Math.tan((p.fov||50)*R/2),hor=h*(p.hor??.2);
 const out=new ImageData(w,h),o=out.data,cc=[0,0,0],hz=p.haze||[205,219,232],top=p.sky||[96,146,196];
 for(let y=0;y<h;y++){const t=Math.min(1,Math.max(0,1-y/Math.max(1,hor)));const q=Math.pow(t,1.5);for(let x=0;x<w;x++){const i=(y*w+x)*4;for(let c=0;c<3;c++)o[i+c]=hz[c]*(1-q)+top[c]*q;o[i+3]=255}}
 const sb=Math.sin(b),cb=Math.cos(b),gn=p.gain||1.25,ga=p.gam||.85,sa=p.sat||1.15;
 for(let x=0;x<w;x++){const u=(x-w/2)/f;let yb=h,d=p.near||60;
  while(d<F&&yb>0){const dx=sb*d+cb*u*d,dy=cb*d-sb*u*d;const z=hgt(dx,dy)*ex;let ys=Math.round(hor+(cam-z+d*d/14600000)/d*f);
   if(ys<yb){let ok=false;for(const l of L){if(col(l.m,l.x+dx*l.k,l.y-dy*l.k,cc)&&(cc[0]+cc[1]+cc[2]>3)){ok=true;break}}
    if(ok){const g=cc[0]*.3+cc[1]*.59+cc[2]*.11,hf=1-Math.exp(-Math.pow(d/(p.hz||26000),1.3));for(let c=0;c<3;c++){let v=g+(cc[c]-g)*sa;v=255*Math.pow(Math.max(0,Math.min(1,v*gn/255)),ga);cc[c]=v*(1-hf)+hz[c]*hf}
     for(let y=Math.max(0,ys);y<yb;y++){const i=(y*w+x)*4;o[i]=cc[0];o[i+1]=cc[1];o[i+2]=cc[2]}yb=Math.max(0,ys)}}
   d+=Math.max(p.st||1.2,d*d/(f*(p.up))*.6)}}
 const c1=new OffscreenCanvas(w,h);c1.getContext('2d').putImageData(out,0,0);const c2=new OffscreenCanvas(W,H),g2=c2.getContext('2d');g2.imageSmoothingQuality='high';g2.drawImage(c1,0,0,W,H);
 const bl=await c2.convertToBlob({type:'image/jpeg',quality:p.q||.86});return{url:URL.createObjectURL(bl),blob:bl,miss:[i1,i2,i3,e1,e2].map(m=>m.miss),ground,hgt,cam:{lat:cla,lng:clo,b,cam,f:f/S,hor:hor/S,ex,w:W,h:H}}}
async function flat(p){const m=await mos('i',p.z,p.lat,p.lng,p.rad*2.4);const c=xy(p.lat,p.lng,p.z),W=p.w||1400,H=p.h||700,s=p.rad*2/m.res;const t=new OffscreenCanvas(m.w,m.h);t.getContext('2d').putImageData(new ImageData(m.d,m.w,m.h),0,0);const o=new OffscreenCanvas(W,H),g=o.getContext('2d');g.imageSmoothingQuality='high';g.filter='brightness(1.18) saturate(1.1)';const hh=s*H/W;g.drawImage(t,c[0]-m.ox-s/2,c[1]-m.oy-hh/2,s,hh,0,0,W,H);const bl=await o.convertToBlob({type:'image/jpeg',quality:.86});return{url:URL.createObjectURL(bl),blob:bl,miss:m.miss}}
return{render,flat}})();

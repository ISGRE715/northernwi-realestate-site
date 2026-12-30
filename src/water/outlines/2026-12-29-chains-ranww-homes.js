const fs=require('fs'),R='/home/user/northernwi-realestate-site/';
const HS=s=>{let a=5381;for(let i=0;i<s.length;i++)a=((a<<5)+a^s.charCodeAt(i))|0;return (a>>>0).toString(16)};
const src=fs.readFileSync('/tmp/ch/q.txt','utf8').trimEnd();console.log('q',src.length,HS(src));
let t=fs.readFileSync(R+'js/isg-water-fb20bef4.min.js','utf8');
const PIP=(y,x,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){if((r[i][0]>y)!==(r[j][0]>y)&&x<(r[j][1]-r[i][1])*(y-r[i][0])/(r[j][0]-r[i][0])+r[i][1])c=!c}return c};
const K=0.7,all={};
for(const line of src.split('\n')){const [s,q]=line.split('|');
 const i=t.search(new RegExp('\\["/wi/[a-z-]+/'+s+'/"'));if(i<0)throw s;
 const m=t.slice(i).match(/"(-?\d+,-?\d+(?:,-?\d+){10,})"/);const n=m[1].split(',').map(Number);
 let a=n[0],b=n[1];let r=[[a/1e5,b/1e5]];for(let k=2;k<n.length;k+=2){a+=n[k];b+=n[k+1];r.push([a/1e5,b/1e5])}
 const o=r[0].slice(),n0=r.length;
 const Q=q.split(' ').map(x=>{const [u,v]=x.split(',').map(Number);return {la:Math.round(o[0]*1e6+u)/1e6,ln:Math.round(o[1]*1e6+v)/1e6}});
 const near=(h)=>{let b=null;for(let i=0;i<r.length;i++){const a=r[i],c=r[(i+1)%r.length];const ax=a[1]*K,ay=a[0],cx=c[1]*K,cy=c[0],hx=h.ln*K,hy=h.la;const dx=cx-ax,dy=cy-ay,L=dx*dx+dy*dy||1e-18;let t=((hx-ax)*dx+(hy-ay)*dy)/L;t=Math.max(0,Math.min(1,t));const px=ax+t*dx,py=ay+t*dy,d=Math.hypot(hx-px,hy-py);if(!b||d<b.d)b={d,i,px,py,l:Math.sqrt(L),dx:dx/Math.sqrt(L),dy:dy/Math.sqrt(L),t}}return b};
 let left=Q.slice(),g=0;while(g++<200){left=left.filter(h=>!PIP(h.la,h.ln,r));if(!left.length)break;left.sort((a,b)=>near(b).d-near(a).d);const h=left[0],b=near(h);const hx=h.ln*K,hy=h.la;let nx=hx-b.px,ny=hy-b.py;const m=Math.hypot(nx,ny)||1e-9;nx/=m;ny/=m;const e=0.0002,w=0.00025,tx=b.dx,ty=b.dy;const lo=Math.max(0,b.t*b.l-w),hi=Math.min(b.l,b.t*b.l+w);const a=r[b.i];const A=[a[0]+ty*lo,(a[1]*K+tx*lo)/K],D=[a[0]+ty*hi,(a[1]*K+tx*hi)/K];const B=[hy+ny*e-ty*w*.7,(hx+nx*e-tx*w*.7)/K],C=[hy+ny*e+ty*w*.7,(hx+nx*e+tx*w*.7)/K];r.splice(b.i+1,0,A,B,C,D)}
 r=r.map(p=>[+p[0].toFixed(5),+p[1].toFixed(5)]).filter((p,i,a)=>!i||p[0]!==a[i-1][0]||p[1]!==a[i-1][1]);
 const I=r.map(p=>p.map(v=>Math.round(v*1e5)));const e=[...I[0]];for(let k=1;k<I.length;k++)e.push(I[k][0]-I[k-1][0],I[k][1]-I[k-1][1]);
 const at=i+m.index+1;if(t.substr(at,m[1].length)!==m[1])throw 'pos';
 t=t.slice(0,at)+e.join(',')+t.slice(at+m[1].length);
 console.log(s,n0,r.length,HS(JSON.stringify(r)),'out',Q.filter(h=>!PIP(h.la,h.ln,r)).length);all[s]=r}
fs.writeFileSync('/tmp/ch/isg-water-new.js',t);fs.writeFileSync('/tmp/ch/rings.json',JSON.stringify(all));

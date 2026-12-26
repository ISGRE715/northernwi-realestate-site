// Home page swaps shared by site4.patch.js (no change in look) and site5.patch.js (with the Featured Areas photos by need).
//
// 1. The photo grid under the reviews. The script wrote each of the eight photos at 600 wide, and the home section block then added a
//    1,200 wide version with a size hint of the full screen width, so every phone with a sharp screen, and every computer, downloaded
//    all eight twice: 0.65 MB, then 2.05 MB more, for photos shown 173 to 386 wide on a phone (measured 2026-12-26 at pixel ratios 1.75,
//    2 and 3, and at 1707 wide). Now each photo is written once with six widths to choose from and a size hint that matches its slot in
//    the mosaic and its own shape, so the browser takes one file, as sharp as the screen can show (Chrome 159 and Safari's engine both
//    take the first width that is at least hint x pixel ratio). data-isg-sharp="1" tells the home section block to leave the photo alone.
//    A hint is an upper bound of max(slot width, slot height x photo width / height). The hints belong to the mosaic styles in the home
//    page's own style block (2 columns under 992px with rows of clamp(120px,28vw,220px), 4 columns above with rows of
//    clamp(150px,15vw,236px); photo 3 is the big one, photo 6 the tall one) and to the photos in the list (1 and 3 are 16:9, 6 is 3:4,
//    the rest 4:3; read from the photo server 2026-12-26). Change them together.
//
// 2. The layout of the home page's top section walks the Lake Superior shoreline point by point: Xt (where land begins under the text,
//    25 columns from the bottom up and up to 52 more for phones) and the panel layout C (33 columns). Both run about seven times while
//    the page loads, and each run asks the browser about 11,000 times whether a point is in the lake (about 0.1 s a run in Safari's
//    engine). The answer for a point only depends on where the map sits on the screen and on its shapes, so isgLandMemo keeps the
//    answers per point until one of those changes, and does not ask at all about a point outside the lake's bounding box. Same answers,
//    so the layout is the same to the pixel. It keeps the answers for the last four positions of the map, not one: Xt measures with
//    the map's top margin taken off and C measures after Xt has put it back, so the two take turns, and with one position kept each
//    threw the other's answers away (measured: 43% fewer questions with one, see the hr runs for four). What the key holds, and why:
//      the inverse screen matrix of the map (a point is given in screen pixels), the length of both shapes' d (new map data),
//      window.__isgEarlyHdr (the home section block answers the header's own question itself while that is set),
//      and whether the lake shape is drawn at all (a shape that is not drawn answers false for every point).
module.exports = [
  {
    why: 'home photo grid: one right-sized download per photo instead of two (600 wide, then 1,200 wide)',
    find: '\'<div class="isg-hx__g">\'+L.map(function(t){return\'<img loading="lazy" alt="" src="https://cdn.chime.me/image/fs/cmsbuild/\'+t+\'-jpeg.webp">\'}).join("")+"</div>"',
    put: '\'<div class="isg-hx__g">\'+L.map(function(t,e){var u="https://cdn.chime.me/image/fs/cmsbuild/",i=e===2?"(min-width:992px) calc(54vw + 15px), (max-width:428px) 438px, calc(100vw + 11px)":e===5?"(min-width:992px) 25vw, (max-width:369px) 185px, 50vw":e===0?"(min-width:992px) 27vw, (max-width:427px) 214px, 50vw":"(min-width:992px) 25vw, 50vw";if(t.indexOf("w600_")<0){return\'<img loading="lazy" alt="" src="\'+u+t+\'-jpeg.webp">\'}return\'<img loading="lazy" alt="" data-isg-sharp="1" sizes="\'+i+\'" srcset="\'+[400,500,600,800,1e3,1200].map(function(e){return u+t.replace("w600_","w"+e+"_")+"-jpeg.webp "+e+"w"}).join(", ")+\'" src="\'+u+t+\'-jpeg.webp">\'}).join("")+"</div>"'
  },
  {
    why: 'isgLandMemo: the land test for a screen point, kept per point until the map moves or its shapes change; points outside the lake\'s box are not asked',
    find: 'function Xt(e){var L=e.querySelector(".isg-wi-home"),',
    put: 'function isgLandMemo(n,B,A,W){var d=(n.getAttribute("d")||"").length+","+(B?(B.getAttribute("d")||"").length:-1),s=[A.a,A.b,A.c,A.d,A.e,A.f,window.__isgEarlyHdr?1:0,d,n.getClientRects().length].join(),p=n.__isgPF||(n.__isgPF={k:[],m:{}}),c=p.m[s]||function(){p.k.push(s);if(p.k.length>4){delete p.m[p.k.shift()]}return p.m[s]={m:new Map}}(),b=n.__isgBB&&n.__isgBB.d===d?n.__isgBB:function(){var t=null;try{t=n.getBBox()}catch(t){}var e={d:d,ok:!!(t&&t.width>0&&t.height>0),x0:t?t.x-.01:0,y0:t?t.y-.01:0,x1:t?t.x+t.width+.01:0,y1:t?t.y+t.height+.01:0};if(e.ok){n.__isgBB=e}return e}();return function(t,e){var i=c.m.get(t);if(!i){i=new Map;c.m.set(t,i)}var a=i.get(e);if(a!==undefined){return a}var L=new DOMPoint(t,e).matrixTransform(A);W.x=L.x;W.y=L.y;a=L.y>2&&!((!b.ok||L.x>=b.x0&&L.x<=b.x1&&L.y>=b.y0&&L.y<=b.y1)&&n.isPointInFill(W))&&!(B&&L.x<600&&!B.isPointInFill(W));i.set(e,a);return a}}function Xt(e){var L=e.querySelector(".isg-wi-home"),'
  },
  {
    why: 'top section layout (Xt) uses the kept answers',
    find: 'N=function(t,e){var L=new DOMPoint(t,e).matrixTransform(A);W.x=L.x;W.y=L.y;return L.y>2&&!n.isPointInFill(W)&&!(B&&L.x<600&&!B.isPointInFill(W))};',
    put: 'N=isgLandMemo(n,B,A,W);'
  },
  {
    why: 'home panel layout (C) uses the kept answers: its water test is the land test turned round',
    find: 'var h=function(t,e){var L=new DOMPoint(t,e).matrixTransform(u);f.x=L.x;f.y=L.y;return L.y<=2||i.isPointInFill(f)||m&&L.x<600&&!m.isPointInFill(f)};',
    put: 'var hL=isgLandMemo(i,m,u,f),h=function(t,e){return!hL(t,e)};'
  }
];

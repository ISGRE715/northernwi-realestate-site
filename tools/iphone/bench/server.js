// serves the saved pages to any browser, as a touch phone. PORT 8080
const http=require('http'),fs=require('fs'),D=__dirname+'/',W=D+'wi/';
const T='/home/claude/w/site/tools/iphone/',probe=require(T+'probe.js'),work=require(T+'work.js');
const shim=`<script>window.__raf=window.requestAnimationFrame;(function(){var m=window.matchMedia;window.matchMedia=function(q){return m.call(window,q.replace(/\\(hover: ?none\\)|\\(pointer: ?coarse\\)/g,'(min-width:1px)').replace(/\\(hover: ?hover\\)|\\(pointer: ?fine\\)/g,'(max-width:1px)'))};if(!('ontouchstart' in window)){window.ontouchstart=null}try{Object.defineProperty(navigator,'maxTouchPoints',{get:function(){return 5}})}catch(e){}})();(${probe})();if(!/nowork/.test(location.search))(${work})()</script>`;
const cp=require('child_process');const cdn=t=>t.replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/ISGRE715\/northernwi-realestate-site@/g,'/cdn/');
const css=t=>t.replace(/\(hover: ?none\)|\(pointer: ?coarse\)/g,'(min-width:1px)').replace(/\(hover: ?hover\)|\(pointer: ?fine\)/g,'(max-width:1px)');
const cssIn=h=>h.replace(/<style[^>]*>[\s\S]*?<\/style>/g,css);
http.createServer((q,r)=>{const u=q.url,f=(p,t,x)=>{let b=fs.readFileSync(p);if(x)b=x(b.toString());r.writeHead(200,{'content-type':t,'access-control-allow-origin':'*'});r.end(b)};
const g=u.match(/^\/cdn\/([0-9a-z]+)\/([^?]+)/);if(g){try{const b=cp.execFileSync('git',['-C','/home/claude/w/site','show',g[1]+':'+g[2]],{maxBuffer:1e8,stdio:['ignore','pipe','ignore']});r.writeHead(200,{'content-type':/json/.test(g[2])?'application/json':/css/.test(g[2])?'text/css':'application/javascript'});return r.end(/js(on)?$/.test(g[2])?cdn(b.toString()):b)}catch(e){r.writeHead(404);return r.end('')}}
if(u.includes('/fonts/'))return f(W+'fonts/'+u.split('/').pop(),'font/woff2');
if(u.startsWith('/bundle.js'))return f(process.env.BUNDLE||W+'out/isg-site-495c2be2.min.js','application/javascript',cdn);
if(u.startsWith('/mapbar.js'))return f(W+'mapbar.js','application/javascript');
if(u.startsWith('/water.js'))return f(W+'water.js','application/javascript',cdn);
if(u.includes('isg-wi-lakes'))return f(W+'lakes.json','application/json');
if(u.includes('isg-mapdata'))return f(D+'isg-mapdata-1ae379bb.json','application/json');
if(u.includes('wi-stats'))return f(D+'wi-stats.json','application/json');
if(/^\/wi\/(\?|$)/.test(u)){let h=fs.readFileSync(W+'index.html','utf8').replace('<!--FOLD-->',()=>fs.readFileSync(process.env.FOLD||W+'fold_zj.html','utf8')+(fs.existsSync(D+'pinch.html')?fs.readFileSync(D+'pinch.html','utf8'):'')+(process.env.EXTRA?fs.readFileSync(process.env.EXTRA,'utf8'):''));h=cssIn(h).replace('<title>',()=>shim+'<title>').replace('</body>','<div style="height:900px"></div></body>');r.writeHead(200,{'content-type':'text/html'});return r.end(h)}
r.writeHead(404,{'content-type':'application/json','access-control-allow-origin':'*'});r.end('{}')}).listen(+process.env.PORT||8080);

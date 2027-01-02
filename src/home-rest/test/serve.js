/* serves the saved home page; our own files come from GitHub, Google's type sheets from Google, everything else is refused */
const fs=require('fs'),cp=require('child_process'),crypto=require('crypto');
const T={js:'application/javascript',json:'application/json',css:'text/css',woff2:'font/woff2'};
function get(u){const f=__dirname+'/cache/'+crypto.createHash('md5').update(u).digest('hex');
 if(!fs.existsSync(f)){try{cp.execFileSync('curl',['-sf','-m','40','-A','Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36','-o',f,u]);}catch(e){fs.writeFileSync(f,'');}}
 const b=fs.readFileSync(f);return b.length?b:null;}
const miss=new Set();
module.exports=(html)=>async r=>{const u=new URL(r.request().url()),H={'access-control-allow-origin':'*'};
 if(u.hostname==='northernwi.realestate'){if(u.pathname==='/')return r.fulfill({contentType:'text/html; charset=utf-8',body:html});
  if(u.pathname.includes('wp-json'))return r.fulfill({contentType:'application/json',body:'[]'});
  if(u.pathname.includes('admin-ajax')){await new Promise(y=>setTimeout(y,500));return r.fulfill({contentType:'application/json',body:JSON.stringify(u.searchParams.get('action')==='lofty_idx_api'?{data:{counts:0,listings:[]}}:[])});}
  miss.add(u.pathname);return r.abort();}
 let src=null;
 if(u.hostname==='cdn.jsdelivr.net'&&/^\/gh\/ISGRE715\//i.test(u.pathname))src='https://raw.githubusercontent.com'+u.pathname.slice(3).replace('@','/');
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))src=u.href;
 if(!src){miss.add(u.hostname+u.pathname);return r.abort();}
 const b=get(src);if(!b){miss.add('EMPTY '+src);return r.abort();}
 const ext=u.hostname==='fonts.googleapis.com'?'css':u.pathname.split('.').pop();return r.fulfill({headers:H,contentType:T[ext]||'application/octet-stream',body:b});};
module.exports.miss=miss;

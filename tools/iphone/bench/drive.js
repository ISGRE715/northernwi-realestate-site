const {Builder,Browser,Capabilities}=require('selenium-webdriver'),fs=require('fs'),T='/home/claude/w/site/tools/iphone/',work=require(T+'work.js'),probe=require(T+'probe.js');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
exports.open=async function(engine,w,h){
 if(engine==='safari'){const c=new Capabilities();c.set('browserName','MiniBrowser');c.set('webkitgtk:browserOptions',{binary:'/usr/lib/x86_64-linux-gnu/webkit2gtk-4.1/MiniBrowser',args:['--automation','--geometry='+w+'x'+h]});
  const d=await new Builder().usingServer('http://127.0.0.1:4567').withCapabilities(c).build();await d.manage().setTimeouts({script:60000,pageLoad:60000});await d.manage().window().setRect({x:0,y:0,width:w,height:h});
  return {go:u=>d.get(u),js:(s,...a)=>d.executeScript('return ('+s+').apply(null,arguments)',...a),shot:async f=>fs.writeFileSync(f,await d.takeScreenshot(),'base64'),close:()=>d.quit()}}
 const {chromium}=require('/opt/node-tools/node_modules/playwright');const b=await chromium.launch({headless:false,args:['--no-sandbox']}).catch(()=>chromium.launch());const x=await b.newContext({viewport:{width:w,height:h},deviceScaleFactor:+process.env.GDK_SCALE||1});const p=await x.newPage();
 return {go:u=>p.goto(u),js:(s,...a)=>p.evaluate('('+s+').apply(null,'+JSON.stringify(a)+')'),shot:f=>p.screenshot({path:f}),close:()=>b.close()}};
exports.wait=wait;exports.watch=String(work.watch);exports.read=String(probe.read);

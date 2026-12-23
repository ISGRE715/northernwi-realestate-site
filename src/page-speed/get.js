// ISG_GET: shared request, separate copies, failures not kept
const s=require('fs').readFileSync('site.new.js','utf8');const f=s.slice(0,s.indexOf('function ISG_NEAR'));global.window={};let n=0,ok=true;
global.fetch=async()=>{n++;return{ok,text:async()=>ok?'{"data":{"listings":[1,2]}}':'<html>'}};
const G=new Function(f+';return ISG_GET')();(async()=>{const[a,b]=await Promise.all([G('x'),G('x')]);a.data.listings.push(3);console.log('requests',n,'separate',b.data.listings.length===2);
ok=false;await G('y').catch(()=>{});await new Promise(r=>setTimeout(r));ok=true;await G('y');console.log('retry after failure',n===3)})();

// processor time used by the page's own process while nothing is touched, seconds per second
const D=require('./drive'),{execSync}=require('child_process');const [,,port,eng='safari']=process.argv;
const cpu=()=>+execSync("ps -eo pid,comm,args | grep -E 'WebKitWebProces|type=renderer' | grep -v grep | awk '{print $1}' | xargs -I{} cat /proc/{}/stat | awk '{s+=$14+$15}END{print s}'",{shell:'/bin/bash'}).toString();
(async()=>{const b=await D.open(eng,412,760);try{await b.go('http://127.0.0.1:'+port+'/wi/?nowork');await D.wait(12000);const o=[];for(let i=0;i<14;i++){const a=cpu(),t=Date.now();await D.wait(1000);o.push(Math.round((cpu()-a)/100/((Date.now()-t)/1000)*100)+'%')}
const f=await b.js('async function(ms){return await ('+D.watch+')(ms)}',2000).catch(()=>({}));console.log(eng,port,'idle processor',o.join(' '),'running',JSON.stringify((f.running||[]).slice(0,3)))}finally{await b.close()}})()

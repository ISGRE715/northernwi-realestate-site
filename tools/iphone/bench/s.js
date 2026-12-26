// repeat: scrolling with the prompt up, and full screen at rest with the prompt up
const D=require('./drive');const port=process.argv[2];(async()=>{const b=await D.open('safari',412,760);const act=(fn,ms)=>b.js('async function(ms){var w=('+D.watch+')(ms);('+fn+')();return await w}',ms);const out=[];
try{for(let k=0;k<3;k++){await b.go('http://127.0.0.1:'+port+'/wi/?nowork');await D.wait(5500);await b.js('function(){window.__w={by:{}};var e=document.querySelector(".isg-wi__svg");scrollTo(0,e.getBoundingClientRect().top+scrollY-200)}');await D.wait(500);
const sc='function(){var i=0,t=setInterval(function(){scrollBy(0,i<30?14:-14);if(++i>60)clearInterval(t)},16)}';
const on=await b.js(()=>!!document.querySelector('.isg-pinch.is-on'));const a=await act(sc,1100);const rest=await act('function(){}',800);await D.wait(4500);const c=await act(sc,1100);const rest2=await act('function(){}',800);
out.push([on,'scroll+prompt',a.fps,'still+prompt',rest.fps,'scroll',c.fps,'still',rest2.fps].join(' '))}}finally{await b.close()}console.log(port,out.join('\n     '))})()

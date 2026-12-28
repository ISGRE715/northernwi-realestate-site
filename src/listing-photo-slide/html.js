const fs=require('fs');
module.exports=function(t){t=String(t);if(process.env.NEWBLK){const s=t.indexOf('<script id="isg-ld-page"');const e=t.indexOf('</script>',s)+9;if(s<0)throw 'no block';t=t.slice(0,s)+fs.readFileSync(process.env.NEWBLK,'utf8').trim()+t.slice(e)}return t};

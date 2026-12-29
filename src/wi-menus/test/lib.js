const cp=require('child_process');
exports.go=async o=>{const r=await require('./opn.js')(o||{});const pg=r.pg;await pg.evaluate(()=>document.querySelector('svg.isg-wi__svg').scrollIntoView({block:'center'}));await pg.waitForTimeout(700);
const v=pg.viewportSize();await pg.touchscreen.tap(v.width/2,v.height/2);await pg.waitForTimeout(1300);
r.tap=async(t,w)=>{const l=typeof t==='string'?pg.locator(t).first():t;await l.scrollIntoViewIfNeeded();const b=await l.boundingBox();await pg.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);await pg.waitForTimeout(w||900)};
/* two halves: this browser drops the map's picture from a whole-window shot when something covers part of it (the live version too) */
r.shot=async n=>{const h=Math.round(v.height/2),f='s/'+n;await pg.screenshot({path:f+'_a.png',clip:{x:0,y:0,width:v.width,height:h}});await pg.screenshot({path:f+'_b.png',clip:{x:0,y:h,width:v.width,height:v.height-h}});
cp.execSync(`python3 -c "from PIL import Image;a=Image.open('${f}_a.png');b=Image.open('${f}_b.png');o=Image.new('RGB',(a.width,a.height+b.height));o.paste(a,(0,0));o.paste(b,(0,a.height));o.save('${f}.png')" && rm ${f}_a.png ${f}_b.png`)};return r};

const fs=require('fs');const sq=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]];const P=(p,c)=>({type:'Feature',properties:p,geometry:{type:'Polygon',coordinates:[c]}});
const L=[];for(let i=0;i<9;i++)L.push(P({n:'Lake '+i,name:'Lake '+i},sq(-91.5+(i%3)*.2,45.9+Math.floor(i/3)*.08,.03,.02)));
fs.writeFileSync('geo.json',JSON.stringify({lakes:L,rivers:[{type:'Feature',properties:{n:'River'},geometry:{type:'LineString',coordinates:Array.from({length:60},(_,i)=>[-91.55+i*.01,45.95+Math.sin(i/6)*.03])}}],zips:[P({z:'54843'},sq(-91.62,45.84,.8,.36))]}));

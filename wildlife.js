'use strict';
// Small roadside animals, low-poly in WebGL and shaded sprites in the software renderer.
// Only the closest four models animate; terrain placement is checked once at creation.
window.createLifeWildlife=function(route,branches){
 const anchors=[],clearance=(x,z)=>Math.min(route.distance(x,z),...branches.map(b=>b.route.distance(x,z)));
 const habitat={
 '住宅・学園':['dog','cat','rabbit','dog'],
 '都市・商業':['cat','dog','pigeon','cat'],
 '遊園地・レジャー':['rabbit','dog','duck','squirrel'],
 'スポーツ・港町':['dog','duck','cat','pigeon'],
 '田園・公園':['sheep','cow','horse','rabbit','duck'],
 '山岳・森林':['deer','fox','squirrel','rabbit'],
 '海岸・リゾート':['duck','rabbit','dog','pigeon']
 };
 const countByZone={};
 for(const rr of [{route,start:0,end:route.points.length-1},...branches]){
  for(let i=rr.start+2;i<rr.end-1;i+=3){
   const p=rr.route.at(i);
   for(const s of [i%2?1:-1,i%2?-1:1]){
    const x=p.x+s*Math.cos(p.yaw)*4.0,z=p.z-s*Math.sin(p.yaw)*4.0,zone=route.zone(x,z);
    if(clearance(x,z)<3.25||clearance(x,z)>4.7||anchors.some(a=>Math.hypot(a.x-x,a.z-z)<3.8))continue;
    let reach=1.15;
    for(const d of [-1,-.5,.5,1])if(clearance(x+Math.sin(p.yaw)*d*reach,z+Math.cos(p.yaw)*d*reach)<3.15)reach=.35;
    const pool=habitat[zone]||habitat['田園・公園'],k=countByZone[zone]||0;countByZone[zone]=k+1;
    anchors.push({x,z,yaw:p.yaw,seed:i*1.73+anchors.length*.31,kind:pool[k%pool.length],reach});
    break;
   }
  }
 }
 const shades={dog:'#b78049',cat:'#dcaa7b',rabbit:'#f6ebd8',sheep:'#fff4de',cow:'#f7f1e4',horse:'#8e5738',deer:'#c38d59',fox:'#e58a43',squirrel:'#a66a40',duck:'#f5efce',pigeon:'#a7afb9'};
 function draw(t,cam,mode,{sphere,box,quad}){
  if(mode===2)return;
  const sec=t/1000,near=anchors.map(a=>({a,d:Math.hypot(a.x-cam[0],a.z-cam[2])})).filter(v=>v.d<30).sort((a,b)=>a.d-b.d).slice(0,4);
  for(const {a} of near){
   const k=a.kind,phase=sec*(k==='rabbit'||k==='squirrel'?.85:.55)+a.seed,walk=Math.sin(phase)*a.reach,dir=Math.cos(phase)>0?a.yaw:a.yaw+Math.PI;
   let x=a.x+Math.sin(a.yaw)*walk,z=a.z+Math.cos(a.yaw)*walk;
   const hop=(k==='rabbit'||k==='squirrel')?Math.pow(Math.max(0,Math.sin(sec*5+a.seed)),2)*.12:0;
   const ground=route.height(x,z)+.045+hop,cs=Math.cos(dir),sn=Math.sin(dir),
   scale={dog:.91,cat:.65,rabbit:.58,sheep:1,cow:1.15,horse:1.13,deer:1.03,fox:.88,squirrel:.48,duck:.65,pigeon:.43}[k],
   p=(r,f,h)=>[x+r*scale*cs+f*scale*sn,ground+h*scale,z-r*scale*sn+f*scale*cs],
   ball=(r,f,h,rx,ry,rz,col)=>sphere(...p(r,f,h),rx*scale,ry*scale,rz*scale,col,0),
   limb=(r,f,h,l,w,col,n)=>{const stride=Math.sin(sec*7+a.seed+n*Math.PI)*.11;box(...p(r,f+stride,h),w*scale,l*scale,w*scale,col,dir)},
   eyes=(r,f,h)=>{for(let side of [-1,1])ball(side*r,f,h,.038,.043,.036,'#302c2b')},
   fur=shades[k],tailWave=Math.sin(sec*5+a.seed)*.13;
   if(k==='duck'||k==='pigeon'){
    const duck=k==='duck',bill=duck?'#e6a32e':'#5b646c';for(let side of [-1,1])limb(side*.11,.02,0,.18,.08,duck?'#d78b23':'#b08787',side>0?0:1);
    ball(0,0,.34,.25,.22,.37,fur);for(let side of [-1,1])ball(side*.20,-.04,.35,.11,.145,.26,duck?'#fdf9ea':'#7e8c9d');
    ball(0,.24,.55,.15,.19,.15,duck?'#fffaf0':'#658a85');ball(0,.32,.68,.16,.15,.16,duck?'#fffaf0':'#8f9aa7');ball(0,.47,.64,.105,.055,.15,bill);eyes(.105,.40,.71);ball(0,-.33,.39,.12,.10,.17,fur);continue;
   }
   if(k==='rabbit'||k==='squirrel'){
    ball(0,-.08,.31,.25,.26,.31,fur);ball(0,.22,.50,.19,.21,.22,fur);ball(0,.39,.45,.12,.08,.12,'#ece1ce');eyes(.13,.36,.56);
    for(let side of [-1,1]){ball(side*.10,.19,k==='rabbit'?.78:.68,.07,k==='rabbit'?.25:.12,.085,fur);ball(side*.10,.242,k==='rabbit'?.80:.70,.04,k==='rabbit'?.18:.065,.035,'#db9d9e');ball(side*.19,-.08,.12,.10,.08,.18,fur);ball(side*.12,.26,.10,.075,.075,.13,fur)}
    if(k==='rabbit')ball(0,-.38,.34,.13,.13,.13,'#fff9ed');else{ball(tailWave,-.31,.65,.16,.36,.20,'#94603e');ball(tailWave,-.26,.91,.14,.17,.15,'#b97b49')}continue;
   }
   const tall=['cow','horse','deer'].includes(k),legH=tall?.70:k==='sheep'?.37:.32,bodyY=tall?.89:.49,headY=tall?1.22:.69;
   for(const r of [-.20,.20])for(const f of [-.27,.27])limb(r,f,0,legH,tall?.105:.105,k==='sheep'?'#80766a':k==='cow'?'#57514b':k==='fox'?'#744633':fur,r*f>0?0:1);
   if(k==='sheep'){
    ball(0,0,.54,.36,.30,.49,'#fff5dc');for(const f of [-.30,0,.30])ball(0,f,.68,.31,.25,.26,'#fffdf0');
    ball(0,.46,.62,.20,.24,.20,'#ac9f91');ball(0,.58,.49,.15,.12,.14,'#d9c9ad');for(const r of [-.21,.21])ball(r,.41,.70,.16,.075,.10,'#b3a393');eyes(.105,.58,.68);continue;
   }
   ball(0,0,bodyY,tall?.32:.26,tall?.30:.21,tall?.54:.43,fur);
   if(k==='cow'){
    ball(.23,-.19,.95,.11,.20,.22,'#5c4f45');ball(-.23,.20,.95,.10,.20,.21,'#5c4f45');ball(0,.43,1.12,.24,.30,.24,fur);ball(0,.65,.98,.23,.14,.19,'#dfb0a6');for(let s of [-1,1]){ball(s*.24,.42,1.30,.14,.085,.10,'#5d514b');ball(s*.19,.42,1.46,.07,.13,.065,'#eee4ce')}eyes(.15,.58,1.24);
   }else if(k==='horse'||k==='deer'){
    ball(0,.30,1.13,.17,.39,.21,fur);ball(0,.45,1.43,.17,.21,.28,fur);ball(0,.64,1.33,.14,.16,.22,k==='horse'?'#714633':'#dfb88c');eyes(.12,.56,1.48);
    for(let side of [-1,1]){ball(side*.12,.40,1.62,.065,.15,.075,fur);if(k==='deer'){// Small forked antlers.
       let u=p(side*.10,.36,1.64);box(...u,.045*scale,.30*scale,.045*scale,'#8e6547',dir);let v=p(side*.16,.40,1.82);box(...v,.045*scale,.17*scale,.045*scale,'#8e6547',dir);
    }}if(k==='horse')ball(0,.17,1.30,.12,.39,.16,'#5c392b');else{for(let side of [-1,1])ball(side*.27,-.09,.99,.08,.075,.095,'#efd9ba')}
   }else{
    ball(0,.34,headY,.21,.22,.23,fur);
    if(k==='dog'){for(let side of [-1,1])ball(side*.18,.34,.69,.095,.19,.11,'#795234');ball(0,.56,.61,.15,.12,.18,'#f4d1aa');ball(0,.70,.62,.075,.06,.065,'#343033');eyes(.12,.54,.72)}
    else{for(let side of [-1,1]){ball(side*.14,.34,.88,.075,.15,.08,fur);ball(side*.14,.395,.89,.04,.08,.04,'#e0a09c')}ball(0,.52,.61,.15,.10,k==='fox'?.20:.11,'#fff0da');ball(0,k==='fox'?.69:.60,.64,.065,.055,.065,'#343033');eyes(.13,.52,.73);if(k==='fox')ball(0,.30,.48,.13,.12,.15,'#fff0da')}
   }
   if(k==='fox') {ball(tailWave,-.53,.53,.18,.17,.35,fur);ball(tailWave,-.78,.55,.14,.14,.16,'#fff3dd')}
   else if(k==='cat') {ball(tailWave,-.44,.69,.06,.27,.075,'#b18361')}
   else if(k==='deer') {ball(0,-.51,.93,.09,.10,.15,'#eee0c6')}
   else {ball(tailWave,-.48,tall?.78:.67,.07,tall?.36:.22,.075,k==='horse'?'#5c392b':'#9c693e')}
  }
  // Occasional flocks: gulls by the water, swallows in town, woodland birds in the hills.
  const fly=sec%21;if(fly>11)return;
  const p=route.at(Math.min(route.points.length-1,Math.max(0,Math.round(route.points.reduce((best,v,i)=>Math.hypot(v.x-cam[0],v.z-cam[2])<Math.hypot(route.points[best].x-cam[0],route.points[best].z-cam[2])?i:best,0)/12)*12+5)));
  const area=route.zone(p.x,p.z),coast=area.includes('海')||area.includes('港'),forest=area.includes('山'),col=coast?'#faf7e8':forest?'#a79571':'#6d849e',wing=coast?'#f7f5e9':forest?'#c4b18a':'#7894ab',tipCol=coast?'#687580':'#394c60';
  for(let k=0;k<3;k++){
   const x=p.x+(fly-5.5)*2.2-k*1.05,z=p.z+Math.sin(fly*.22+k*.45)*4+k*1.3,y=Math.max(route.height(x,z),p.y)+8.5+k*.38,flap=Math.sin(sec*9+k*1.3)*.31,span=coast?.88:forest?.62:.70;
   sphere(x,y,z,.18,.12,.24,col,0);
   for(const side of [-1,1]){
    const root=[x,y,z],tip=[x-.18,y+flap,z+side*span],mid=[x+.19,y+flap*.48,z+side*span*.48],back=[x-.27,y-.035,z+side*.27];
    quad(root,mid,tip,back,wing);quad(back,tip,[tip[0]-.09,tip[1]-.025,tip[2]-side*.18],root,tipCol);
   }
  }
 }
 return {draw,animals:anchors.map(a=>a.kind)};
};

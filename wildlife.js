'use strict';
// Species-specific, ground-contact gait and precomputed obstacle-free wandering tracks.
// All expensive path validation is done once; render at most four nearby animals.
window.createLifeWildlife=function(route,branches,obstacles=[]){
 const anchors=[],clearance=(x,z)=>route.roadClearance?route.roadClearance(x,z):Math.min(route.distance(x,z),...branches.map(b=>b.route.distance(x,z)));
 const habitat={
 '住宅・学園':['dog','cat','rabbit','dog'],
 '都市・商業':['cat','dog','pigeon','cat'],
 '遊園地・レジャー':['rabbit','dog','duck','squirrel'],
 'スポーツ・港町':['dog','duck','cat','pigeon'],
 '田園・公園':['sheep','cow','horse','rabbit','duck'],
 '山岳・森林':['deer','fox','squirrel','rabbit'],
 '海岸・リゾート':['duck','rabbit','dog','pigeon']
 };
 const types={dog:[.91,.85,.74,.43],cat:[.65,.62,.63,.40],rabbit:[.58,.50,.70,.43],sheep:[1,.84,.47,.33],cow:[1.15,1.03,.43,.32],horse:[1.13,1.06,.83,.50],deer:[1.03,.93,.83,.48],fox:[.88,.94,.69,.44],squirrel:[.48,.48,.65,.40],duck:[.65,.53,.36,.26],pigeon:[.43,.37,.48,.29]};
 const obstacleBins=new Map(),cell=5;
 for(const o of obstacles){if(!Number.isFinite(o.x+o.z+o.r))continue;for(let x=Math.floor((o.x-o.r-1.6)/cell);x<=Math.floor((o.x+o.r+1.6)/cell);x++)for(let z=Math.floor((o.z-o.r-1.6)/cell);z<=Math.floor((o.z+o.r+1.6)/cell);z++){let key=x+','+z;if(!obstacleBins.has(key))obstacleBins.set(key,[]);obstacleBins.get(key).push(o)}}
 function safe(x,z,r){if(route.landDepth(x,z)<r+2||clearance(x,z)<2.38+r+.16)return false;return !(obstacleBins.get(Math.floor(x/cell)+','+Math.floor(z/cell))||[]).some(o=>Math.hypot(o.x-x,o.z-z)<o.r+r+.12)}
 // Rounded, closed routes avoid teleporting or turning instantly. Test the full swept body.
 function makeTrack(x,z,yaw,major,minor,r){const path=[],N=64,cs=Math.cos(yaw),sn=Math.sin(yaw);let length=0;
  for(let i=0;i<=N;i++){let a=i/N*Math.PI*2,xx=x+Math.sin(a)*major*sn+Math.cos(a)*minor*cs,zz=z+Math.sin(a)*major*cs-Math.cos(a)*minor*sn;
   if(!safe(xx,zz,r+.08))return null;let y=route.height(xx,zz);if(i){let last=path.at(-1),d=Math.hypot(xx-last.x,zz-last.z);if(Math.abs(y-last.y)>d*.48+.025)return null;length+=d;
   if(!safe((last.x+xx)/2,(last.z+zz)/2,r+.08))return null}
   path.push({x:xx,z:zz,y,s:length,a});}
  return {path,length,major,minor,yaw,x,z};
 }
 const countByZone={};
 for(const rr of [{route,start:0,end:route.points.length-1},...branches]){
  for(let i=rr.start+1.5;i<rr.end-1;i+=2.6){const p=rr.route.at(i);
   let made=false;
   for(const side of [Math.floor(i)%2?1:-1,Math.floor(i)%2?-1:1]){if(made)break;for(const offset of [4.15,5.0,6.0,7.15,8.2]){let x=p.x+side*Math.cos(p.yaw)*offset,z=p.z-side*Math.sin(p.yaw)*offset,zone=route.zone(x,z),pool=habitat[zone]||habitat['田園・公園'],idx=countByZone[zone]||0,kind=pool[idx%pool.length],r=types[kind][1];
    if(anchors.some(a=>Math.hypot(a.x-x,a.z-z)<a.track.major+1.2+r+a.radius+.6)||!safe(x,z,r+.08))continue;
    let track=null;for(let [major,minor] of [[1.32,.62],[.95,.46],[.67,.38]]){track=makeTrack(x,z,p.yaw,major,minor,r);if(track)break}
    if(!track)continue;countByZone[zone]=idx+1;anchors.push({x,z,track,radius:r,seed:i*1.73+anchors.length*.31,kind});made=true;break
   }}
  }
 }
 // Distance-based animation: gradual slowdown, a short pause, and gradual restart.
 function motion(a,sec){const [scale,radius,speed,stride]=types[a.kind],cycle=15,walk=12.5,ramp=.75,clock=sec+a.seed*2.19,turns=Math.floor(clock/cycle),local=clock-turns*cycle;
  let elapsed,rate;if(local<ramp){elapsed=local*local/(2*ramp);rate=local/ramp}else if(local<walk-ramp){elapsed=local-ramp/2;rate=1}else if(local<walk){let left=walk-local;elapsed=walk-ramp-left*left/(2*ramp);rate=left/ramp}else{elapsed=walk-ramp;rate=0}
  const travel=(turns*(walk-ramp)+elapsed)*speed+a.seed*.48,L=a.track.length,dist=((travel%L)+L)%L,arr=a.track.path;let lo=0,hi=arr.length-1;while(hi-lo>1){let m=(lo+hi)>>1;if(arr[m].s<=dist)lo=m;else hi=m}
  let A=arr[lo],B=arr[hi],t=(dist-A.s)/(B.s-A.s||1),angle=A.a+(B.a-A.a)*t,cs=Math.cos(a.track.yaw),sn=Math.sin(a.track.yaw),dx=Math.cos(angle)*a.track.major*sn-Math.sin(angle)*a.track.minor*cs,dz=Math.cos(angle)*a.track.major*cs+Math.sin(angle)*a.track.minor*sn;
  return {x:A.x+(B.x-A.x)*t,z:A.z+(B.z-A.z)*t,dir:Math.atan2(dx,dz),gait:travel/(stride*scale),rate,scale,stride,speed};
 }
 const shades={dog:'#b78049',cat:'#dcaa7b',rabbit:'#f6ebd8',sheep:'#fff4de',cow:'#f7f1e4',horse:'#8e5738',deer:'#c38d59',fox:'#e58a43',squirrel:'#a66a40',duck:'#f5efce',pigeon:'#a7afb9'};
 function draw(t,cam,mode,{sphere,box,quad}){
  if(mode===2)return;
  const sec=t/1000,near=anchors.map(a=>({a,d:Math.hypot(a.x-cam[0],a.z-cam[2])})).filter(v=>v.d<30).sort((a,b)=>a.d-b.d).slice(0,4);
  for(const {a} of near){
   const k=a.kind,m=motion(a,sec),{x,z,dir,scale,gait,rate,stride}=m,cs=Math.cos(dir),sn=Math.sin(dir),ground=route.height(x,z),
   hopping=k==='rabbit'||k==='squirrel',smallBird=k==='duck'||k==='pigeon',
   hop=hopping?Math.pow(Math.max(0,Math.sin(gait*Math.PI*2)),1.5)*.18*rate:0,
   bob=(smallBird?.021:.024)*Math.sin(gait*Math.PI*4)*rate+hop,
   p=(r,f,h)=>[x+r*scale*cs+f*scale*sn,ground+h*scale,z-r*scale*sn+f*scale*cs],
   ball=(r,f,h,rx,ry,rz,col)=>sphere(...p(r,f,h+bob+(f>.26&&h>.43?Math.sin(gait*Math.PI*2)*.022*rate:0)),rx*scale,ry*scale,rz*scale,col,0),
   footBall=(r,f,h,rx,ry,rz,col)=>sphere(...p(r,f,h),rx*scale,ry*scale,rz*scale,col,0),
   // Jointed tapered limbs, oriented between hip/knee/ankle instead of vertical sliding cubes.
   segment=(A,B,w0,w1,col)=>{let a=p(...A),b=p(...B),u=b.map((v,j)=>v-a[j]),len=Math.hypot(...u)||1;u=u.map(v=>v/len);let v=[cs,0,-sn],dot=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];v=v.map((x,i)=>x-u[i]*dot);let vl=Math.hypot(...v)||1;v=v.map(x=>x/vl);let w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const ring=(P,r,i)=>P.map((x,j)=>x+(v[j]*Math.cos(i*Math.PI/3)+w[j]*Math.sin(i*Math.PI/3))*r*scale);for(let i=0;i<6;i++)quad(ring(a,w0,i),ring(a,w0,i+1),ring(b,w1,i+1),ring(b,w1,i),col)},
   limb=(r,f,hip,liftMax,thickness,col,offset,hoof=false)=>{let cyc=((gait+offset)%1+1)%1,stance=.62,delta,lift=0,extent=stride*stance/2;
    if(cyc<stance)delta=extent*(1-2*cyc/stance);else{let v=(cyc-stance)/(1-stance);delta=-extent+2*extent*(v*v*(3-2*v));lift=liftMax*Math.sin(v*Math.PI)}
    delta*=rate;lift*=rate;let ff=f+delta,wp=p(r,ff,0),floor=(route.height(wp[0],wp[2])-ground)/scale,footY=floor+.025+lift;
    let knee=[r,f+delta*.48+(f>.12?.075:-.075),Math.max(footY+.06,(hip+bob+footY)*.49)],ankle=[r,ff,footY+.035];segment([r,f,hip+bob],knee,thickness*.59,thickness*.40,col);segment(knee,ankle,thickness*.40,thickness*.36,col);footBall(r,ff+.028,footY+.032,thickness*.56,.043,thickness*.75,hoof?'#5a5147':col)
   },
   eyes=(r,f,h)=>{for(let side of [-1,1])ball(side*r,f,h,.038,.043,.036,'#302c2b')},
   fur=shades[k],tailWave=Math.sin(sec*3.1+a.seed)*.12;
   if(k==='duck'||k==='pigeon'){
    const duck=k==='duck',bill=duck?'#e6a32e':'#5b646c';for(let side of [-1,1])limb(side*.11,.02,.22,.085,.070,duck?'#d78b23':'#b08787',side>0?0:.5);
    ball(0,0,.34,.25,.22,.37,fur);for(let side of [-1,1])ball(side*.20,-.04,.35,.11,.145,.26,duck?'#fdf9ea':'#7e8c9d');
    ball(0,.24,.55,.15,.19,.15,duck?'#fffaf0':'#658a85');ball(0,.32,.68,.16,.15,.16,duck?'#fffaf0':'#8f9aa7');ball(0,.47,.64,.105,.055,.15,bill);eyes(.105,.40,.71);ball(0,-.33,.39,.12,.10,.17,fur);continue;
   }
   if(k==='rabbit'||k==='squirrel'){
    ball(0,-.08,.31,.25,.26,.31,fur);ball(0,.22,.50,.19,.21,.22,fur);ball(0,.39,.45,.12,.08,.12,'#ece1ce');eyes(.13,.36,.56);
    for(let side of [-1,1]){ball(side*.10,.19,k==='rabbit'?.78:.68,.07,k==='rabbit'?.25:.12,.085,fur);ball(side*.10,.242,k==='rabbit'?.80:.70,.04,k==='rabbit'?.18:.065,.035,'#db9d9e');limb(side*.18,-.14,.26,.115,.12,fur,0);limb(side*.12,.23,.32,.09,.08,fur,.42)}
    if(k==='rabbit')ball(0,-.38,.34,.13,.13,.13,'#fff9ed');else{ball(tailWave,-.31,.65,.16,.36,.20,'#94603e');ball(tailWave,-.26,.91,.14,.17,.15,'#b97b49')}continue;
   }
   const tall=['cow','horse','deer'].includes(k),legH=tall?.70:k==='sheep'?.37:.32,bodyY=tall?.89:.49,headY=tall?1.22:.69;
   for(const r of [-.20,.20])for(const f of [-.27,.27]){let phase=(r>0?.5:0)+(f>0?.25:0);limb(r,f,legH+.08,tall?.19:.12,tall?.12:.115,k==='sheep'?'#80766a':k==='cow'?'#57514b':k==='fox'?'#744633':fur,phase,tall||k==='sheep')}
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
 return {draw,animals:anchors.map(a=>a.kind),paths:anchors.map(a=>({kind:a.kind,radius:a.radius,track:a.track})),sample:(i,t)=>motion(anchors[i],t)};
};

'use strict';
// Lightweight animated 3D wildlife, created only near the camera. No extra assets or requests.
window.createLifeWildlife=function(route,branches){
 const anchors=[];const clearance=(x,z)=>Math.min(route.distance(x,z),...branches.map(b=>b.route.distance(x,z)));
 for(let i=2;i<route.points.length-2;i+=4){
  const p=route.at(i);
  for(const s of [i%8===2?1:-1,i%8===2?-1:1]){
   const x=p.x+s*Math.cos(p.yaw)*3.85,z=p.z-s*Math.sin(p.yaw)*3.85;
   if(clearance(x,z)>3.0){anchors.push({x,z,yaw:p.yaw,side:s,seed:i*1.7,kind:i%8===2?'dog':'sheep'});break}
  }
 }
 function draw(t,cam,mode,{sphere,box,quad}){
  if(mode===2)return;
  const sec=t/1000,near=anchors.filter(a=>Math.hypot(a.x-cam[0],a.z-cam[2])<30).sort((a,b)=>Math.hypot(a.x-cam[0],a.z-cam[2])-Math.hypot(b.x-cam[0],b.z-cam[2])).slice(0,4);
  for(const a of near){
   const phase=sec*.55+a.seed,walk=Math.sin(phase)*1.25,dir=Math.cos(phase)>0?a.yaw:a.yaw+Math.PI;
   let x=a.x+Math.sin(a.yaw)*walk,z=a.z+Math.cos(a.yaw)*walk;
   if(clearance(x,z)<2.9){x=a.x;z=a.z}
   const y=route.height(x,z)+.06,cs=Math.cos(dir),sn=Math.sin(dir),p=(r,f,h)=>[x+r*cs+f*sn,y+h,z-r*sn+f*cs],s=a.kind==='dog'?.80:1;
   const ball=(r,f,h,rx,ry,rz,c)=>{let q=p(r*s,f*s,h*s);sphere(...q,rx*s,ry*s,rz*s,c,0)};
   const leg=(r,f,k)=>{let stride=Math.sin(sec*8+a.seed+k*Math.PI)*.11,foot=p(r*s,(f+stride)*s,0);box(...foot,.115*s,.39*s,.13*s,a.kind==='dog'?'#a57348':'#716b60',dir)};
   for(const r of [-.20,.20])for(const f of [-.26,.26])leg(r,f,(r*f>0)?0:1);
   if(a.kind==='dog'){
    ball(0,0,.48,.27,.23,.48,'#b78049');ball(0,.39,.68,.22,.21,.24,'#c58b57');ball(0,.57,.61,.15,.12,.18,'#f4d1aa');ball(0,.72,.62,.075,.06,.065,'#343033');
    for(const r of [-.18,.18]){ball(r,.35,.70,.095,.19,.11,'#795234');ball(r*.68,.54,.72,.037,.045,.035,'#342e2b')}
    ball(Math.sin(sec*6+a.seed)*.13,-.47,.62,.075,.23,.075,'#9c693e');
   }else{
    ball(0,0,.51,.36,.30,.49,'#fff5dc');for(const f of [-.30,0,.30])ball(0,f,.66,.31,.25,.26,'#fffdf0');
    ball(0,.46,.62,.20,.24,.20,'#ac9f91');ball(0,.58,.49,.15,.12,.14,'#d9c9ad');for(const r of [-.21,.21]){ball(r,.41,.70,.16,.075,.10,'#b3a393');ball(r*.5,.58,.68,.035,.04,.035,'#393330')}
   }
  }
  // A small flock crosses the sky during a short part of each cycle.
  const fly=sec%21;if(fly>11)return;
  const p=route.at(Math.min(route.points.length-1,Math.max(0,Math.round(route.points.reduce((best,v,i)=>Math.hypot(v.x-cam[0],v.z-cam[2])<Math.hypot(route.points[best].x-cam[0],route.points[best].z-cam[2])?i:best,0)/12)*12+5)));
  for(let k=0;k<3;k++){
   const x=p.x+(fly-5.5)*2.2-k*1.05,z=p.z+Math.sin(fly*.22+k*.45)*4+k*1.3,y=Math.max(route.height(x,z),p.y)+8.5+k*.38,flap=Math.sin(sec*9+k*1.3)*.31;
   sphere(x,y,z,.18,.12,.24,'#faf8e9',0);
   for(const side of [-1,1]){
    let root=[x,y,z],tip=[x-.18,y+flap,z+side*.86],mid=[x+.19,y+flap*.48,z+side*.38],back=[x-.27,y-.035,z+side*.27];
    quad(root,mid,tip,back,'#f5f4e9');
    quad(back,tip,[tip[0]-.09,tip[1]-.025,tip[2]-side*.18],root,'#66747b');
   }
  }
 }
 return {draw};
};

(function(root){
const knots=[[-31,-29],[-20,-27],[-10,-31],[3,-27],[15,-30],[27,-26],[33,-18],[30,-11],[19,-13],[8,-10],[-4,-14],[-17,-11],[-29,-10],[-34,-2],[-28,5],[-17,2],[-6,6],[6,2],[19,6],[30,3],[35,11],[30,19],[18,16],[6,20],[-5,15],[-17,20],[-30,18],[-34,26],[-25,32],[-12,28],[1,33],[15,29],[30,32]];
const height=(x,z)=>{let edge=Math.max(0,Math.max(-z-43,-x-48)),ridge=Math.min(1,edge/15)*(6+3*Math.sin(x*.15+z*.22)+2.5*Math.sin(x*.34-z*.13)+1.2*Math.sin(x*.64+z*.45));return ridge+4.8*Math.exp(-((x+28)**2/380+(z-22)**2/330))+3.5*Math.exp(-((x-47)**2/275+(z+14)**2/260))+1.4*Math.exp(-((x-21)**2/360+(z-25)**2/250))};
// Crossfall-free paved road bed. A single elevation serves every material layer.
function grade(x,z,yaw){let c=Math.cos(yaw),s=Math.sin(yaw),h=height(x,z);for(let d of [-2.45,-1.2,1.2,2.45])h=Math.max(h,height(x+c*d,z-s*d));return h+.24}
const zone=(x,z)=>z>31?'海岸・リゾート':x<-18&&z>5?'山岳・森林':x>36&&z<-3?'遊園地・レジャー':x>33&&z>=-3?'スポーツ・港町':z<-19?'住宅・学園':z<12?'都市・商業':'田園・公園';
knots.forEach(k=>{k[0]*=1.25;k[1]*=1.25});
function route(count){const samples=[];let total=0;for(let i=0;i<knots.length-1;i++){let a=knots[Math.max(0,i-1)],b=knots[i],c=knots[i+1],d=knots[Math.min(knots.length-1,i+2)];for(let j=0;j<(i===knots.length-2?41:40);j++){let t=j/40,t2=t*t,t3=t2*t;let v=[0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3));if(samples.length)total+=Math.hypot(v[0]-samples.at(-1).x,v[1]-samples.at(-1).z);samples.push({x:v[0],z:v[1],s:total})}}
const step=total/(count-1);function at(v){let s=Math.max(0,Math.min(total,v*step)),lo=0,hi=samples.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(samples[m].s<s)lo=m;else hi=m}let a=samples[lo],b=samples[hi],t=(s-a.s)/(b.s-a.s||1);let na=samples[Math.max(0,lo-1)],nb=samples[Math.min(samples.length-1,hi+1)],yaw=Math.atan2(nb.x-na.x,nb.z-na.z);let x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;return {x,z,y:grade(x,z,yaw),yaw}}
// Roads follow the terrain; no elevated crossings.
const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function lift(){return 0}
const points=Array.from({length:count},(_,i)=>at(i));
function edge(v){let p=at(v),a=at(v-.12),b=at(v+.12),yaw=Math.atan2(b.x-a.x,b.z-a.z);if(v<0||v>count-1){let q=v<0?points[0]:points[count-1],sign=v<0?-1:1,offset=Math.abs(v-(v<0?0:count-1))*step;p={x:q.x+Math.sin(q.yaw)*offset*sign,z:q.z+Math.cos(q.yaw)*offset*sign};yaw=q.yaw}return [p,yaw]}
function section(v,width){let [p,yaw]=edge(v),w=width/2;return [[p.x-Math.cos(yaw)*w,p.z+Math.sin(yaw)*w],[p.x+Math.cos(yaw)*w,p.z-Math.sin(yaw)*w]]}
function tile(i,width=3.45,gap=.045){let a=section(i-.5+gap,width),b=section(i+.5-gap,width);return [a[0],a[1],b[1],b[0]]}
function strip(i,width=3.45,gap=0,segments=6){let a=i-.5+gap,b=i+.5-gap;return Array.from({length:segments+1},(_,j)=>section(a+(b-a)*j/segments,width))}
function section3(n,width){let [p,yaw]=edge(n),y=grade(p.x,p.z,yaw);return section(n,width).map(([x,z])=>[x,y,z])}
function fixedSections(lo,hi,make){
 // All layers use identical longitudinal knots. Trim only by linear interpolation.
 const step=1/16,at=n=>{let k=Math.floor(n/step+1e-7),t=(n-k*step)/step,a=make(k*step),b=make((k+1)*step);return a.map((v,i)=>v.map((x,j)=>x+(b[i][j]-x)*t))};
 let out=[at(lo)];for(let k=Math.floor(lo/step+1e-7)+1;k*step<hi-1e-7;k++)out.push(make(k*step));out.push(at(hi));return out;
}
function surfaceStrip(i,width,gap=0,segments=6){let a=i-.5+gap,b=i+.5-gap;return fixedSections(a,b,n=>section3(n,width))}
function distance(x,z){let d=Infinity;for(let i=0;i<samples.length-1;i+=2){let a=samples[i],b=samples[Math.min(i+2,samples.length-1)],dx=b.x-a.x,dz=b.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(x-a.x-t*dx,z-a.z-t*dz))}return d}
function branch(b){
const a=points[b.start],d=points[b.end];
// All events retain their indices; branch centre-lines now have distinct entries and exits.
const inner=b.id==='career'?[[28,-42],[39,-44],[52,-40],[61,-31],[60,-21],[55,-13],[47,-8],[38,-7],[29,-7],[20,-6],[13,-7]]:
 [[38,-1],[53,-.5],[68,5],[81,16],[76,27],[62,33],[43,34],[25,32],[13,30]];
const cp=[[a.x,a.z],...inner,[d.x,d.z]],v=[];let length=0;
for(let i=0;i<cp.length-1;i++){
let p=cp[Math.max(0,i-1)],q=cp[i],r=cp[i+1],s=cp[Math.min(cp.length-1,i+2)];
for(let j=0;j<(i===cp.length-2?41:40);j++){let t=j/40,t2=t*t,t3=t2*t;
let [x,z]=[0,1].map(k=>.5*(2*q[k]+(-p[k]+r[k])*t+(2*p[k]-5*q[k]+4*r[k]-s[k])*t2+(-p[k]+3*q[k]-3*r[k]+s[k])*t3));
if(v.length)length+=Math.hypot(x-v.at(-1).x,z-v.at(-1).z);v.push({x,z,s:length});}}
const step=length/(b.end-b.start);
function at(n){let len=Math.max(0,Math.min(length,(n-b.start)*step)),lo=0,hi=v.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(v[m].s<len)lo=m;else hi=m}let p=v[lo],q=v[hi],t=(len-p.s)/(q.s-p.s||1),x=p.x+(q.x-p.x)*t,z=p.z+(q.z-p.z)*t,yaw=Math.atan2(v[Math.min(v.length-1,hi+1)].x-v[Math.max(0,lo-1)].x,v[Math.min(v.length-1,hi+1)].z-v[Math.max(0,lo-1)].z);return{x,z,y:grade(x,z,yaw),yaw}}
function section(n,width){let p=at(n),w=width/2;return [[p.x-Math.cos(p.yaw)*w,p.z+Math.sin(p.yaw)*w],[p.x+Math.cos(p.yaw)*w,p.z-Math.sin(p.yaw)*w]]}
function tile(i,width=3.38,gap=.022){let p=strip(i,width,gap,1);return [p[0][0],p[0][1],p[1][1],p[1][0]]}
// The neutral fork pavement is shared; keep every printed event outside that junction.
function limits(i,gap){let lo=Math.max(b.start,i-.5+gap),hi=Math.min(b.end,i+.5-gap);
if(i===b.start+1){while(lo<hi-.15&&distance(at(lo).x,at(lo).z)<4.3)lo+=.025}
if(i===b.end-1){while(hi>lo+.15&&distance(at(hi).x,at(hi).z)<4.3)hi-=.025}
return [lo,hi]}
function strip(i,width=3.45,gap=0,segments=6,printed=false){let [lo,hi]=printed?limits(i,gap):[Math.max(b.start,i-.5+gap),Math.min(b.end,i+.5-gap)];return Array.from({length:segments+1},(_,j)=>section(lo+(hi-lo)*j/segments,width))}
function distanceBranch(x,z){let d=Infinity;for(let i=0;i<v.length-1;i+=2){let a=v[i],q=v[Math.min(i+2,v.length-1)],dx=q.x-a.x,dz=q.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(x-a.x-t*dx,z-a.z-t*dz))}return d}
function surfaceStrip(i,width,gap=0,segments=6,printed=false){let [lo,hi]=printed?limits(i,gap):[Math.max(b.start,i-.5+gap),Math.min(b.end,i+.5-gap)];return fixedSections(lo,hi,n=>{let p=at(n),taper=.20+.80*smooth(Math.min(n-b.start,b.end-n)/.58);return section(n,width*taper).map(([x,z])=>[x,p.y,z])})}
return {at,tile,strip,section,surfaceStrip,distance:distanceBranch,step,total:length,limits,lift:()=>0}}
return {points,at,tile,strip,section,section3,surfaceStrip,distance,step,total,branch,height,zone,lift}}
if(typeof module!=='undefined')module.exports=route;else root.makeLifeRoute=route
})(globalThis);

(function(root){
const knots=[[-31,-29],[-20,-27],[-10,-31],[3,-27],[15,-30],[27,-26],[33,-18],[30,-11],[19,-13],[8,-10],[-4,-14],[-17,-11],[-29,-10],[-34,-2],[-28,5],[-17,2],[-6,6],[6,2],[19,6],[30,3],[35,11],[30,19],[18,16],[6,20],[-5,15],[-17,20],[-30,18],[-34,26],[-25,32],[-12,28],[1,33],[15,29],[30,32]];
const height=(x,z)=>{let edge=Math.max(0,Math.max(-z-43,-x-48)),ridge=Math.min(1,edge/15)*(6+3*Math.sin(x*.15+z*.22)+2.5*Math.sin(x*.34-z*.13)+1.2*Math.sin(x*.64+z*.45));return ridge+4.8*Math.exp(-((x+28)**2/380+(z-22)**2/330))+3.5*Math.exp(-((x-47)**2/275+(z+14)**2/260))+1.4*Math.exp(-((x-21)**2/360+(z-25)**2/250))};
const zone=(x,z)=>z>31?'海岸・リゾート':x<-18&&z>5?'山岳・森林':x>36&&z<-3?'遊園地・レジャー':x>33&&z>=-3?'スポーツ・港町':z<-19?'住宅・学園':z<12?'都市・商業':'田園・公園';
knots.forEach(k=>{k[0]*=1.25;k[1]*=1.25});
function route(count){const samples=[];let total=0;for(let i=0;i<knots.length-1;i++){let a=knots[Math.max(0,i-1)],b=knots[i],c=knots[i+1],d=knots[Math.min(knots.length-1,i+2)];for(let j=0;j<(i===knots.length-2?41:40);j++){let t=j/40,t2=t*t,t3=t2*t;let v=[0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3));if(samples.length)total+=Math.hypot(v[0]-samples.at(-1).x,v[1]-samples.at(-1).z);samples.push({x:v[0],z:v[1],s:total})}}
const step=total/(count-1);function at(v){let s=Math.max(0,Math.min(total,v*step)),lo=0,hi=samples.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(samples[m].s<s)lo=m;else hi=m}let a=samples[lo],b=samples[hi],t=(s-a.s)/(b.s-a.s||1);let na=samples[Math.max(0,lo-1)],nb=samples[Math.min(samples.length-1,hi+1)],yaw=Math.atan2(nb.x-na.x,nb.z-na.z);let x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;return {x,z,y:height(x,z),yaw}}
const points=Array.from({length:count},(_,i)=>at(i));
function edge(v){let p=at(v),a=at(v-.12),b=at(v+.12),yaw=Math.atan2(b.x-a.x,b.z-a.z);if(v<0||v>count-1){let q=v<0?points[0]:points[count-1],sign=v<0?-1:1,offset=Math.abs(v-(v<0?0:count-1))*step;p={x:q.x+Math.sin(q.yaw)*offset*sign,z:q.z+Math.cos(q.yaw)*offset*sign};yaw=q.yaw}return [p,yaw]}
function section(v,width){let [p,yaw]=edge(v),w=width/2;return [[p.x-Math.cos(yaw)*w,p.z+Math.sin(yaw)*w],[p.x+Math.cos(yaw)*w,p.z-Math.sin(yaw)*w]]}
function tile(i,width=3.45,gap=.045){let a=section(i-.5+gap,width),b=section(i+.5-gap,width);return [a[0],a[1],b[1],b[0]]}
function strip(i,width=3.45,gap=0,segments=6){let a=i-.5+gap,b=i+.5-gap;return Array.from({length:segments+1},(_,j)=>section(a+(b-a)*j/segments,width))}
function distance(x,z){let d=Infinity;for(let i=0;i<samples.length;i+=4)d=Math.min(d,Math.hypot(x-samples[i].x,z-samples[i].z));return d}
function branch(b){
let a=points[b.start],d=points[b.end],c1=b.controls[0],c2=b.controls[1],v=[],length=0;
// Quintic Bézier meets both roads with exactly the same tangent.
let tangent=10,cp=[[a.x,a.z],[a.x+Math.sin(a.yaw)*tangent,a.z+Math.cos(a.yaw)*tangent],c1,c2,[d.x-Math.sin(d.yaw)*tangent,d.z-Math.cos(d.yaw)*tangent],[d.x,d.z]];
for(let k=0;k<=256;k++){let t=k/256,u=1-t,weights=[u**5,5*u**4*t,10*u**3*t*t,10*u*u*t**3,5*u*t**4,t**5],x=cp.reduce((n,p,i)=>n+p[0]*weights[i],0),z=cp.reduce((n,p,i)=>n+p[1]*weights[i],0);if(v.length)length+=Math.hypot(x-v.at(-1).x,z-v.at(-1).z);v.push({x,z,s:length})}
let step=length/(b.end-b.start);
function at(n){let len=Math.max(0,Math.min(length,(n-b.start)*step)),lo=0,hi=v.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(v[m].s<len)lo=m;else hi=m}let a=v[lo],q=v[hi],t=(len-a.s)/(q.s-a.s||1);let x=a.x+(q.x-a.x)*t,z=a.z+(q.z-a.z)*t;let yaw=n<=b.start?points[b.start].yaw:n>=b.end?points[b.end].yaw:Math.atan2(v[Math.min(v.length-1,hi+1)].x-v[Math.max(0,lo-1)].x,v[Math.min(v.length-1,hi+1)].z-v[Math.max(0,lo-1)].z);return{x,z,y:height(x,z),yaw}}
function section(n,width){let a=at(n),w=width/2;return [[a.x-Math.cos(a.yaw)*w,a.z+Math.sin(a.yaw)*w],[a.x+Math.cos(a.yaw)*w,a.z-Math.sin(a.yaw)*w]]}
function tile(i,width=3.4,gap=.035){let a=section(i-.5+gap,width),b=section(i+.5-gap,width);return [a[0],a[1],b[1],b[0]]}
function strip(i,width=3.45,gap=0,segments=6){let a=Math.max(b.start,i-.5+gap),d=Math.min(b.end,i+.5-gap);return Array.from({length:segments+1},(_,j)=>section(a+(d-a)*j/segments,width))}
function distance(x,z){let d=Infinity;for(let i=0;i<v.length;i+=3)d=Math.min(d,Math.hypot(x-v[i].x,z-v[i].z));return d}return {at,tile,strip,section,distance,step,total:length}}
return {points,at,tile,strip,section,distance,step,total,branch,height,zone}}
if(typeof module!=='undefined')module.exports=route;else root.makeLifeRoute=route
})(globalThis);

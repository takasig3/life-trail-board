(function(root){
const knots=[[-31,-29],[-20,-27],[-10,-31],[3,-27],[15,-30],[27,-26],[33,-18],[30,-11],[19,-13],[8,-10],[-4,-14],[-17,-11],[-29,-10],[-34,-2],[-28,5],[-17,2],[-6,6],[6,2],[19,6],[30,3],[35,11],[30,19],[18,16],[6,20],[-5,15],[-17,20],[-30,18],[-34,26],[-25,32],[-12,28],[1,33],[15,29],[30,32]];
// A scalloped, rounded island with coves, headlands and a continuous sloping coast.
const landDepth=(x,z)=>{let u=(x-17)/93,v=(z+4)/64,a=Math.atan2(v,u),r=1+.078*Math.sin(a*3+.7)+.045*Math.sin(a*5-1.1)+.027*Math.sin(a*9+.8);return (r-(Math.abs(u)**2.85+Math.abs(v)**2.85)**(1/2.85))*60};
const smoothstep=(a,b,v)=>{let t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
const inland=(x,z)=>{let ridge=5.8*Math.exp(-((x+50)**2/350+(z+30)**2/900))+8.8*Math.exp(-((x+14)**2/1050+(z+51)**2/100))+6.8*Math.exp(-((x+48)**2/150+(z-13)**2/760))+4.6*Math.exp(-((x+28)**2/380+(z-22)**2/330))+2.8*Math.exp(-((x-47)**2/275+(z+14)**2/260));ridge+=9.2*Math.exp(-((x+36)**2/170+(z+49)**2/65))+7.2*Math.exp(-((x-5)**2/240+(z+49)**2/80))+7.9*Math.exp(-((x+56)**2/55+(z-4)**2/170));return ridge+.45+.25*Math.sin(x*.12+z*.15)+.22*Math.cos(x*.21-z*.18)+Math.max(0,ridge*.035)*Math.sin(x*.20+z*.17)};
const height=(x,z)=>{let d=landDepth(x,z);return -.82+(inland(x,z)+.82)*smoothstep(0,9,d)};
function coastPoint(a,d=0){let lo=0,hi=1.6;for(let i=0;i<20;i++){let t=(lo+hi)/2,x=17+93*Math.cos(a)*t,z=-4+64*Math.sin(a)*t;if(landDepth(x,z)>d)lo=t;else hi=t}let t=(lo+hi)/2;return [17+93*Math.cos(a)*t,-4+64*Math.sin(a)*t]}
function terrain(emit,ground=height){
 const N=144,ring=(a,d,y)=>{let [x,z]=coastPoint(a,d);return [x,y,z]};
 // Offshore shallows trace the real coastline rather than a rectangular beach.
 for(let i=0;i<N;i++){let a=i*Math.PI*2/N,b=(i+1)*Math.PI*2/N;for(let [outer,inner,col] of [[-10,-5,'#42b8d3'],[-5,-2,'#60cbd8'],[-2,.2,'#91e0dc']]){let p=ring(a,outer,-1.04),q=ring(b,outer,-1.04),r=ring(b,inner,-1.04),s=ring(a,inner,-1.04);emit(p,s,r,col,'water');emit(p,r,q,col,'water')}}
 const step=1.75;
 const clip=(pts)=>{let out=[];for(let i=0;i<pts.length;i++){let a=pts[i],b=pts[(i+1)%pts.length],da=landDepth(...a),db=landDepth(...b);if(da>=0)out.push(a);if((da>=0)!==(db>=0)){let t=da/(da-db);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out};
 const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
 const colAt=(x,z)=>{let d=landDepth(x,z),h=height(x,z),grass=h>6.4?'#75965d':h>4.3?'#7e9e68':z>24?'#a6bd83':z<-20?'#a1bb79':'#9db87b';if(d>7)return grass;let south=smoothstep(18,40,z),sand=mix('#a9b7a0','#eacb91',south),shore=mix('#93aaa0','#e4bc82',south),beach=mix(shore,sand,smoothstep(0,3,d));return mix(beach,grass,smoothstep(3,7,d))};

 for(let x=-90;x<125;x+=step)for(let z=-82;z<75;z+=step){let cells=[[[x,z],[x,z+step],[x+step,z+step]],[[x,z],[x+step,z+step],[x+step,z]]];for(let cell of cells){let p=clip(cell);if(p.length<3)continue;let cx=p.reduce((n,a)=>n+a[0],0)/p.length,cz=p.reduce((n,a)=>n+a[1],0)/p.length,col=colAt(cx,cz),v=p.map(([x,z])=>[x,ground(x,z),z]);for(let i=1;i<v.length-1;i++)emit(v[0],v[i],v[i+1],col,'land')}}
}
// Crossfall-free paved road bed. A single elevation serves every material layer.
function grade(x,z,yaw){return height(x,z)+.10}
const zone=(x,z)=>z>31?'海岸・リゾート':x<-18&&z>5?'山岳・森林':x>36&&z<-3?'遊園地・レジャー':x>33&&z>=-3?'スポーツ・港町':z<-19?'住宅・学園':z<12?'都市・商業':'田園・公園';
knots.forEach(k=>{k[0]*=1.25;k[1]*=1.25});
function route(count){const samples=[];let total=0;for(let i=0;i<knots.length-1;i++){let a=knots[Math.max(0,i-1)],b=knots[i],c=knots[i+1],d=knots[Math.min(knots.length-1,i+2)];for(let j=0;j<(i===knots.length-2?41:40);j++){let t=j/40,t2=t*t,t3=t2*t;let v=[0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t2+(-a[k]+3*b[k]-3*c[k]+d[k])*t3));if(samples.length)total+=Math.hypot(v[0]-samples.at(-1).x,v[1]-samples.at(-1).z);samples.push({x:v[0],z:v[1],s:total})}}
const step=total/(count-1);function at(v){let s=Math.max(0,Math.min(total,v*step)),lo=0,hi=samples.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(samples[m].s<s)lo=m;else hi=m}let a=samples[lo],b=samples[hi],t=(s-a.s)/(b.s-a.s||1);let na=samples[Math.max(0,lo-1)],nb=samples[Math.min(samples.length-1,hi+1)],yaw=Math.atan2(nb.x-na.x,nb.z-na.z);let x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t;return {x,z,y:grade(x,z,yaw),yaw}}
// Precompute the road-bed corridors and a small spatial index; no per-frame terrain scans.
const bins=new Map(),mainBins=new Map(),branchCache=new Map(),bucket=7;
function addCorridor(list,main=false){for(let i=0;i<list.length-1;i++){let a=list[i],b=list[i+1],seg={a,b};for(let x=Math.floor((Math.min(a.x,b.x)-6)/bucket);x<=Math.floor((Math.max(a.x,b.x)+6)/bucket);x++)for(let z=Math.floor((Math.min(a.z,b.z)-6)/bucket);z<=Math.floor((Math.max(a.z,b.z)+6)/bucket);z++){let k=x+','+z;for(let map of main?[bins,mainBins]:[bins]){if(!map.has(k))map.set(k,[]);map.get(k).push(seg)}}}}
function nearest(x,z,map=bins){let list=map.get(Math.floor(x/bucket)+','+Math.floor(z/bucket))||[],best={d:Infinity,y:height(x,z)+.1};for(let {a,b} of list){let dx=b.x-a.x,dz=b.z-a.z,k=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1))),d=Math.hypot(x-a.x-k*dx,z-a.z-k*dz);if(d<best.d)best={d,y:a.y+(b.y-a.y)*k}}return best}
addCorridor(Array.from({length:(count-1)*8+1},(_,i)=>at(i/8)),true);
function ground(x,z){let n=nearest(x,z),base=height(x,z);if(n.d>=5.8)return base;return (n.y-.18)*(1-smoothstep(2.95,5.8,n.d))+base*smoothstep(2.95,5.8,n.d)}
function clipBranch(poly,threshold=2.25){let result=[];for(let i=0;i<poly.length;i++){let a=poly[i],b=poly[(i+1)%poly.length],da=nearest(a[0],a[2],mainBins).d-threshold,db=nearest(b[0],b[2],mainBins).d-threshold;da=Math.min(10,da);db=Math.min(10,db);if(da>=0)result.push(a);if((da>=0)!==(db>=0)){let t=da/(da-db),p=a.map((v,j)=>v+(b[j]-v)*t);result.push(p)}}return result}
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
if(branchCache.has(b.id))return branchCache.get(b.id);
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
function at(n){let len=Math.max(0,Math.min(length,(n-b.start)*step)),lo=0,hi=v.length-1;while(hi-lo>1){let m=(hi+lo)>>1;if(v[m].s<len)lo=m;else hi=m}let p=v[lo],q=v[hi],t=(len-p.s)/(q.s-p.s||1),x=p.x+(q.x-p.x)*t,z=p.z+(q.z-p.z)*t,yaw=Math.atan2(v[Math.min(v.length-1,hi+1)].x-v[Math.max(0,lo-1)].x,v[Math.min(v.length-1,hi+1)].z-v[Math.max(0,lo-1)].z);let near=nearest(x,z,mainBins),blend=smoothstep(2.4,5.2,near.d);return{x,z,y:near.y*(1-blend)+grade(x,z,yaw)*blend,yaw}}
function section(n,width){let p=at(n),w=width/2;return [[p.x-Math.cos(p.yaw)*w,p.z+Math.sin(p.yaw)*w],[p.x+Math.cos(p.yaw)*w,p.z-Math.sin(p.yaw)*w]]}
function tile(i,width=3.38,gap=.022){let p=strip(i,width,gap,1);return [p[0][0],p[0][1],p[1][1],p[1][0]]}
// The neutral fork pavement is shared; keep every printed event outside that junction.
function limits(i,gap){let lo=Math.max(b.start,i-.5+gap),hi=Math.min(b.end,i+.5-gap);
const safe=n=>section(n,3.38).every(([x,z])=>nearest(x,z,mainBins).d>2.48);
while(lo<hi-.20&&!safe(lo))lo+=.018;
while(hi>lo+.20&&!safe(hi))hi-=.018;
return [lo,hi]}
function strip(i,width=3.45,gap=0,segments=6,printed=false){let [lo,hi]=printed?limits(i,gap):[Math.max(b.start,i-.5+gap),Math.min(b.end,i+.5-gap)];return Array.from({length:segments+1},(_,j)=>section(lo+(hi-lo)*j/segments,width))}
function distanceBranch(x,z){let d=Infinity;for(let i=0;i<v.length-1;i+=2){let a=v[i],q=v[Math.min(i+2,v.length-1)],dx=q.x-a.x,dz=q.z-a.z,t=Math.max(0,Math.min(1,((x-a.x)*dx+(z-a.z)*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,Math.hypot(x-a.x-t*dx,z-a.z-t*dz))}return d}
function surfaceStrip(i,width,gap=0,segments=6,printed=false){let [lo,hi]=printed?limits(i,gap):[Math.max(b.start,i-.5+gap),Math.min(b.end,i+.5-gap)];return fixedSections(lo,hi,n=>{let p=at(n),taper=.20+.80*smooth(Math.min(n-b.start,b.end-n)/.58);return section(n,width*taper).map(([x,z])=>[x,p.y,z])})}
const out={at,tile,strip,section,surfaceStrip,distance:distanceBranch,step,total:length,limits,lift:()=>0,clipPavement:clipBranch,edgeClear:(p)=>nearest(p[0],p[2],mainBins).d>=2.25};branchCache.set(b.id,out);addCorridor(Array.from({length:(b.end-b.start)*12+1},(_,i)=>at(b.start+i/12)));return out}
return {points,at,tile,strip,section,section3,surfaceStrip,distance,step,total,branch,height:ground,roadClearance:(x,z)=>nearest(x,z).d,zone,lift,landDepth,coastPoint,terrain:emit=>terrain(emit,ground)}}
if(typeof module!=='undefined')module.exports=route;else root.makeLifeRoute=route
})(globalThis);

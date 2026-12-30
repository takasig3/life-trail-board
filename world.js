'use strict';
// Shared 3D landscape; image-generated scanned-surface atlas, mapped by material.
window.lifeMaterial=function(col,nY=0){let h=typeof col==='string'?col.toLowerCase():'';if(!h)return -1;
const groups=[
['#e5cda9','#e5d4b9','#e5d5bb','#b8b3a0','#c5c3b9','#c2c4bd','#b9b1a1','#d4c5a7','#e0c9a2','#f3d7aa'],
['#ffe0ac','#f7c3ab','#bde8f1','#fff0c4','#e6c8f6','#e9d8b9','#d8e2e0','#e8c3ae','#f1e5ce','#fff3d2','#f2dba3','#e4e2d9'],
['#d95139','#da6b44','#a66a51','#dc6356','#b94f48','#a85b48','#d4514d'],
['#346eac','#416c9b','#58666a'],
['#efad2d','#f5d57c'],
['#8b65bf','#cf6571'],
['#2ca8ad'],
['#a1bb79','#a4bd7f','#9db87b','#75965d','#73965f','#7e9e68','#a6bd83','#a5bc80','#b0c38a','#b1b99c','#abb49a','#b7c1a3','#7ca366','#73a96e','#789b64','#629b56','#6aa45d','#9ebd7e'],
['#4ba83e','#67b63f','#77c34c','#48a34b','#50a854','#5caf56','#238d5b','#38a866','#47b66b','#6bc773','#4ca64b','#64b653','#78c75a','#4c9262'],
['#896044','#72543a','#856b4c','#735849','#886b4c','#655039','#b67b42'],
['#cbb9a2','#85948b','#759783','#6f8968','#6e8a69','#a7aaa5','#b4b6a7'],
['#46a5c4','#6cb8ce','#4694a8','#387f9c','#51c7eb','#a8eff9'],
['#e9d6a0','#d4c5a7','#e0c9a2'],
['#fff1db','#eee1c5','#fff9e3','#fff3d6','#f7e4bd','#e4e2d9','#b8673c','#3b87a8','#529654','#a264b7','#bc7636'],
['#6ca8ce','#416b80','#6c9bab','#5e8596','#385e6c','#597b8a','#7ea9bc','#47677b','#b9eff8'],
['#515659','#515b60','#a7b5c2','#425e7d','#53748a','#454c4e']
];return groups.findIndex(g=>g.includes(h))};
// Brighter painted 3D palette: soft, saturated materials instead of photo-heavy surfaces.
const lifePalette={
'#a1bb79':'#90d063','#a4bd7f':'#91d164','#9db87b':'#90d063','#75965d':'#6ebd69','#73965f':'#74bf6b','#7e9e68':'#79c36d','#a6bd83':'#95d57b','#a5bc80':'#98d57a','#b0c38a':'#a3d881','#b1b99c':'#9cd487','#abb49a':'#a6d78e','#b7c1a3':'#a0d28a',
'#e9d8b9':'#ffdf9d','#d8e2e0':'#b9e6f5','#e8c3ae':'#ffc5ad','#f1e5ce':'#fff0bc','#875745':'#da6b44','#a66a51':'#df8860','#58666a':'#416c9b','#a5b6bc':'#86b9e5','#c5bfab':'#f3d48d','#b4cbd0':'#aff0e0','#d1d5ca':'#e0e2fb',
'#356b3c':'#3ba75e','#426f42':'#55ba55','#578349':'#74cb60','#4c7946':'#5cba5d','#305a3a':'#238d5b','#3c6a43':'#38a866','#397d4c':'#47b66b','#5b9255':'#6bc773','#47784c':'#61bf67','#528c54':'#6acc64','#659b62':'#91d974','#46a5c4':'#34bce7','#6cb8ce':'#60c5ea','#e9d6a0':'#f9dc8c','#85948b':'#83b6a0','#6f8968':'#68ac79','#515659':'#587b97','#515b60':'#587b97','#c5c3b9':'#e8edf0','#c2c4bd':'#dae5e7','#b8b3a0':'#d7e3d8','#72543a':'#996342','#597b8a':'#57aee6','#7ea9bc':'#79c6f2','#416b80':'#488dd0','#6c9bab':'#6db9e9','#5e8596':'#569ed5','#385e6c':'#3177b5','#7ca366':'#97d273','#73a96e':'#83d067','#629b56':'#57b966','#be9668':'#eac17c','#f5d57c':'#ffd95e','#e0c9a2':'#ffe3b8'};
Object.assign(lifePalette,{'#a1bb79':'#83b76b','#a4bd7f':'#8bbe72','#9db87b':'#7fb368','#75965d':'#71a667','#73965f':'#6ca064','#7e9e68':'#7aab71','#a6bd83':'#9fc18b','#a5bc80':'#98be85','#b0c38a':'#a8c493','#b1b99c':'#a2bb89','#abb49a':'#9eb684','#b7c1a3':'#aec497','#ffe0ac':'#f3d8b2','#f7c3ab':'#eabeaa','#bde8f1':'#bbd7dc','#fff0c4':'#f3e4c3','#e6c8f6':'#ded0e5','#d95139':'#c26c52','#346eac':'#4c7b99','#efad2d':'#d4ac5d','#8b65bf':'#927da8','#2ca8ad':'#4b9590','#4ba83e':'#519149','#67b63f':'#699f4d','#77c34c':'#84ac5c','#48a34b':'#4c8755','#238d5b':'#367650','#38a866':'#438457','#47b66b':'#508e5f','#6bc773':'#70a466'});
window.lifeColor=c=>lifePalette[c]||c;
window.buildLifeWorld=function(route,clear,box,cone,roof,quad,sign,sphere){
const h=route.height,rand=n=>((Math.sin(n*91.13+34.2)*43758.5453)%1+1)%1;
const B=(x,y,z,w,a,d,c,yaw=0)=>box(x,y+h(x,z),z,w,a,d,c,yaw);
const C=(x,y,z,r,a,c,n=10)=>cone(x,y+h(x,z),z,r,a,c,n);
const R=(x,y,z,w,d,a,c)=>roof(x,y+h(x,z),z,w,d,a,c);
function crown(x,y,z,rx,ry,rz,col,seed){sphere(x,y,z,rx,ry,rz,col,0)}
function tree(x,z,k=1){let seed=Math.abs(Math.round(x*72+z*31)),g=h(x,z),r=rand(seed),t=(1.32+r*.75)*k,close=clear(x,z)<10;
cone(x,g,z,.19*k,t+.83*k,'#896044',10,.44);
if(r>.24){
let cols=['#4ba83e','#67b63f','#77c34c','#48a34b'],base=cols[seed%4],lean=(rand(seed+311)-.5)*.50*k;
sphere(x+lean,g+t+1.01*k,z,.88*k,1.17*k,.91*k,base,close?2:0);
let n=close?7:4;for(let i=0;i<n;i++){let a=i*2.399+seed,rr=(.37+rand(seed+i*17)*.47)*k,px=x+lean+Math.cos(a)*rr,pz=z+Math.sin(a)*rr,cy=g+t+(.50+rand(seed+i*9)*1.19)*k,rad=(.49+rand(seed+i*19)*.28)*k;
sphere(px,cy,pz,rad*(.90+rand(seed+i*23)*.3),rad*(1.02+rand(seed+i*13)*.48),rad,cols[(seed+i)%4],close?1:0)}
}else{
for(let i=0;i<4;i++){let rr=(.94-i*.19)*k,yy=g+(.68+i*.57)*k;cone(x,yy,z,rr,1.15*k,['#238d5b','#38a866','#47b66b','#6bc773'][i],12,.10)}
}}
function flowers(x,z,y,n=5){for(let j=0;j<n;j++){let a=j*2.4,xx=x+Math.cos(a)*.27,zz=z+Math.sin(a)*.21;B(xx,y,zz,.052,.15,.052,'#4f9b48');sphere(xx,h(xx,zz)+y+.18,zz,.105,.085,.105,['#ffd34d','#f76b9c','#ff866b','#fff4b5'][j%4],0)}}
function tint(col,v){return '#'+[1,3,5].map(i=>Math.max(0,Math.min(255,parseInt(col.slice(i,i+2),16)+v)).toString(16).padStart(2,'0')).join('')}
function tiledRoof(x,y,z,w,d,a,col,detail){let g=h(x,z),Y=y+g;
 // Narrow overlapping courses on both sloping planes, with visible eaves and rounded ridge.
 for(let side of [-1,1]){for(let j=0;j<6;j++){let t=j/6,u=(j+1)/6,Y1=Y+a*t+.018,Y2=Y+a*u+.018,Z1=z+side*d/2*(1-t),Z2=z+side*d/2*(1-u);let n=detail?8:1;
 for(let i=0;i<n;i++){let l=x-w/2+w*i/n,r=x-w/2+w*(i+1)/n;let cc=tint(col,((i*7+j*13)%5-2)*3);quad([l,Y1,Z1],[l,Y2,Z2],[r-.01,Y2,Z2],[r-.01,Y1,Z1],cc)}
 let off=.026;quad([x-w/2,Y1+off,Z1+side*.025],[x+w/2,Y1+off,Z1+side*.025],[x+w/2,Y1+.016,Z1-side*.035],[x-w/2,Y1+.016,Z1-side*.035],tint(col,-17));}}
 if(detail){for(let i=0;i<Math.ceil(w/.38);i++){let xx=x-w/2+.19+i*.38;sphere(xx,Y+a+.035,z,.23,.095,.13,col,0)}}}
function house(x,z,k){buildLifeHouse(x,z,k,{height:h,clear,box,quad,cone,sphere})}
function building(x,z,k){let height=2.6+rand(k)*5.6,col=['#a5b6bc','#c5bfab','#b4cbd0','#d1d5ca'][k%4];B(x,.02,z,3.3,.15,3.3,'#c2c4bd');B(x,.17,z,2.3,height,2.2,col);for(let y=.65;y<height;y+=.68){for(let a of [-.72,0,.72]){B(x+a,y,z+1.12,.43,.34,.045,'#416b80');B(x+1.17,y,z+a,.045,.34,.43,'#6c9bab')}B(x,y,z-1.12,1.72,.34,.045,'#5e8596');B(x-1.17,y,z,.045,.34,1.72,'#5e8596')}B(x,height+.17,z,2.5,.12,2.4,'#7d8b91');B(x,height+.29,z,.8,.48,.7,'#b7c4c3');B(x,height+.77,z,.06,.6,.06,'#687d86');B(x,.18,z+1.16,1.95,.64,.08,'#385e6c');B(x,.51,z+1.24,2.10,.18,.15,['#be694d','#426d85','#7c8b62'][k%3]);for(let a of [-.6,.6])B(x+a,.18,z+1.25,.04,.66,.04,'#c5c9c5');if(k%3===0)B(x,.17,z-.1,2.48,.12,2.32,'#9ba9a8');for(let a of [-.98,.98])B(x+a,.20,z+1.13,.11,height-.07,.10,'#d2d6d1')}
function park(x,z){let yy=h(x,z);B(x,.05,z,3.6,.08,3.6,'#f3d7aa');cone(x,yy+.13,z,1.13,.20,'#e8e8d7',24,1);cone(x,yy+.34,z,.98,.06,'#51c7eb',24,1);cone(x,yy+.40,z,.20,.75,'#d9f3f9',15,.8);cone(x,yy+.95,z,.50,.15,'#e7f5e9',20,1);sphere(x,yy+1.17,z,.13,.38,.13,'#a8eff9',0);for(let i=0;i<5;i++){let a=i*2*Math.PI/5;let xx=x+Math.cos(a)*.43,zz=z+Math.sin(a)*.43;sphere(xx,yy+.74,zz,.065,.32,.065,'#9de6f4',0)}for(let side of [-1,1]){B(x+side*1.35,.15,z,.45,.18,.92,'#b67b42');B(x+side*1.50,.33,z,.13,.43,.92,'#b67b42');flowers(x+side*1.2,z+.9,.13,3)}}
function lamp(x,z){B(x,0,z,.27,.12,.27,'#53748a');cone(x,h(x,z)+.12,z,.075,1.42,'#425e7d',10,.76);sphere(x,h(x,z)+1.67,z,.17,.23,.17,'#fff6bb',0);cone(x,h(x,z)+1.87,z,.21,.13,'#425e7d',10,.25)}
const reserved=(x,z)=> (Math.hypot(x-87,z+15)<11||Math.hypot(x-94,z-17)<12||Math.hypot(x-23,z-50)<9||Math.hypot(x+48,z-19)<7||z>43);
for(let zz=-47;zz<44;zz+=5.7)for(let xx=-49;xx<103;xx+=5.7){let k=Math.abs(Math.round((xx+zz*12)*17)),r=rand(k),x=xx+(rand(k+123)-.5)*1.35,z=zz+(rand(k+426)-.5)*1.35,d=clear(x,z);if(d<5.0||reserved(x,z)||r<.10)continue;let area=route.zone(x,z);if(area==='都市・商業'&&r>.26){if(r>.65)house(x,z,k);else building(x,z,k)}else if(area==='山岳・森林'||area==='田園・公園'){tree(x,z,1+r*.6);if(r>.6)tree(x+1,z+.7,.72)}else if(area==='住宅・学園'&&r>.26)house(x,z,k);else if(area==='海岸・リゾート'){if(r>.5)house(x,z,k);else tree(x,z,.95)}else if(r>.59)house(x,z,k);else if(r>.28)park(x,z);else tree(x,z)}
for(let i=0;i<route.points.length;i+=3){let p=route.points[i],x=p.x+Math.cos(p.yaw)*2.8,z=p.z-Math.sin(p.yaw)*2.8;if(clear(x,z)>2.45)lamp(x,z)}
// Roadside infrastructure: raised curbs, stone barriers, guardrails and trees along curves.
function railSegment(a,b,width,col){let dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,w=width/2,len=Math.hypot(dx,dz)||1,nx=-dz/len*w,nz=dx/len*w;quad([a.x+nx,a.y,a.z+nz],[b.x+nx,b.y,b.z+nz],[b.x-nx,b.y,b.z-nz],[a.x-nx,a.y,a.z-nz],col)}
const routes=[{at:route.at,start:0,end:route.points.length-1},...Engine.branches.map(b=>({at:route.branch(b).at,start:b.start,end:b.end}))];
for(let rr of routes)for(let i=rr.start;i<rr.end;i+=1){let a=rr.at(i),b=rr.at(i+1),area=route.zone(a.x,a.z);if(a.y-h(a.x,a.z)>.15||b.y-h(b.x,b.z)>.15)continue;for(let side of [-1,1]){let shift=(p,d,y)=>{let x=p.x+Math.cos(p.yaw)*d*side,z=p.z-Math.sin(p.yaw)*d*side;return {x,z,y:h(x,z)+y}};
let A=shift(a,2.20,.17),B2=shift(b,2.20,.17);
if(clear(A.x,A.z)>1.95&&clear(B2.x,B2.z)>1.95){railSegment(A,B2,.27,area==='都市・商業'?'#a7aaa5':'#b4b6a7');if(area==='山岳・森林'||area==='海岸・リゾート'){let aa=shift(a,2.5,.79),bb=shift(b,2.5,.79);if(clear(aa.x,aa.z)>2.25&&clear(bb.x,bb.z)>2.25){railSegment(aa,bb,.16,'#cbd0ce');box(aa.x,aa.y-.68,aa.z,.13,.69,.13,'#99a5a5')}}else if(i%3===0){let t=shift(a,2.95,.03);if(clear(t.x,t.z)>2.7){B(t.x,t.y-h(t.x,t.z),t.z,.42,.17,.42,'#a5aea2');B(t.x,.18,t.z,.09,1.53,.09,'#596d71');B(t.x+.20,1.61,t.z,.43,.11,.19,'#50646d');B(t.x+.32,1.56,t.z,.20,.06,.2,'#f4e6bc')}}}
if(i%2===0&&area==='住宅・学園'){let q=shift(a,3.1,0);if(clear(q.x,q.z)>2.9)sphere(q.x,h(q.x,q.z)+.17,q.z,.32,.23,.31,'#78c75a',0)}
}}

// Colourful flower beds and fences along safe clear verges.
for(let i=2;i<route.points.length-2;i+=2){let p=route.points[i],side=i%4?1:-1,x=p.x+Math.cos(p.yaw)*3.45*side,z=p.z-Math.sin(p.yaw)*3.45*side;if(clear(x,z)<3.0)continue;let r=rand(i+9);if(r<.62){B(x,.025,z,.75,.08,.72,'#78c977');flowers(x,z,.11,5)}else if(r>.78){for(let j=-1;j<=1;j++)B(x+j*.22,.02,z,.07,.43,.08,'#fff9e3');B(x,.19,z,.65,.08,.08,'#fff9e3')}}
// Amusement park: Ferris wheel, carousel and colourful entrance plaza.
let ax=88,az=-15;B(ax,.03,az,16,.16,15,'#e0c9a2');B(ax,.2,az,14,.06,13,'#9ebd7e');
function beam(a,b,w,col){let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz),u=[dx/len,dy/len,dz/len],v=Math.abs(u[1])>.9?[1,0,0]:[-u[2],0,u[0]],vl=Math.hypot(...v)||1;v=v.map(t=>t*w/(2*vl));let k=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];let ps=(p,i,j)=>p.map((t,n)=>t+i*v[n]+j*k[n]);for(let i of [-1,1]){quad(ps(a,i,-1),ps(b,i,-1),ps(b,i,1),ps(a,i,1),col);quad(ps(a,-1,i),ps(b,-1,i),ps(b,1,i),ps(a,1,i),col)}}
let cy=h(ax,az)+5.7,rad=4.4;for(let i=0;i<16;i++){let a=i*Math.PI/8,b=(i+1)*Math.PI/8,pt=[ax+Math.cos(a)*rad,cy+Math.sin(a)*rad,az],qt=[ax+Math.cos(b)*rad,cy+Math.sin(b)*rad,az];beam(pt,qt,.15,'#f1e8d5');beam([ax,cy,az],pt,.075,'#d9e6e8');box(pt[0],pt[1]-.40,az,.65,.57,.65,['#eb785d','#4ca9cf','#f2ce68','#9c7fc5'][i%4])}beam([ax-2,h(ax,az)+.1,az+1.4],[ax,cy,az],.25,'#758f9a');beam([ax+2,h(ax,az)+.1,az+1.4],[ax,cy,az],.25,'#758f9a');
B(ax-4,.15,az+4,3.5,.24,3.5,'#f5d57c');C(ax-4,2.1,az+4,2.05,.85,'#dc6356',12);for(let i=0;i<8;i++){let a=i*Math.PI/4;B(ax-4+1.15*Math.cos(a),.4,az+4+1.15*Math.sin(a),.11,1.75,.11,'#f9edcb');B(ax-4+1.15*Math.cos(a),.42,az+4+1.15*Math.sin(a),.48,.48,.48,['#548fae','#f2b75b','#ce6864'][i%3])}B(ax+4,.2,az+4,3,1.6,2.4,'#f2dba3');R(ax+4,1.8,az+4,3.3,2.7,.8,'#cf6571');
// Baseball stadium, diamond, bases, stands, scoreboard and floodlights.
let sx=96,sz=17;B(sx,.05,sz,17,.12,16,'#aeb7ac');B(sx,.18,sz,13.3,.10,12.7,'#629b56');let sy=h(sx,sz)+.31;quad([sx,sy,sz-3.8],[sx+3.8,sy,sz],[sx,sy,sz+3.8],[sx-3.8,sy,sz],'#be9668');quad([sx,sy+.015,sz-2.55],[sx+2.55,sy+.015,sz],[sx,sy+.015,sz+2.55],[sx-2.55,sy+.015,sz],'#6aa45d');for(let [dx,dz] of [[0,-3.6],[3.6,0],[0,3.6],[-3.6,0]])B(sx+dx,.34,sz+dz,.52,.08,.52,'#f7f5e9',Math.PI/4);B(sx,.32,sz,.75,.075,.75,'#bd9566');for(let i=0;i<5;i++){B(sx-7-i*.34,.18+i*.22,sz,.38,.30,13,'#d4d0c4');B(sx+7+i*.34,.18+i*.22,sz,.38,.30,13,'#d4d0c4');B(sx,.18+i*.22,sz+6.7+i*.38,13,.30,.38,'#c4ced0')}B(sx,.23,sz-6.7,5.2,2,.30,'#344e55');B(sx,1.1,sz-6.9,4.4,.7,.08,'#718c8d');for(let dx of [-7,7])for(let dz of [-6,6]){B(sx+dx,.2,sz+dz,.16,5,.16,'#9babae');B(sx+dx,5.05,sz+dz,1.1,.55,.27,'#fff2c5')}
// Mountain ridge is part of the continuous terrain, not separate cones. Forests extend to the horizon.
for(let i=0;i<52;i++){let x=-67+rand(i+40)*105,z=-63+rand(i+80)*15;if(clear(x,z)>4.5)tree(x,z,.9+rand(i+98)*.8)}
for(let i=0;i<32;i++){let x=-66+rand(i+401)*14,z=-31+rand(i+810)*70;if(clear(x,z)>4)tree(x,z,1+rand(i+89)*.7)}
// Beach and sea, yacht marina, lighthouse. Terrain transitions from board to waterfront.
for(let x=-76;x<112;x+=4){B(x,.01,46,4,.04,5.5,'#e9d6a0');B(x,-.055,49,4,.04,1,'#d4e9e5')}box(20,-.32,76,200,.12,56,'#46a5c4');box(20,-.30,53,190,.05,7,'#6ecbdf');for(let i=0;i<13;i++){let x=-48+i*9;box(x,-.18,52+(i%3)*4,3.5,.02,.09,'#bde9ed')}
for(let i=0;i<5;i++){let x=8+i*3.4,z=52+(i%2)*2;box(x,-.05,z,1.15,.34,2.8,'#f5f2e4');box(x,.29,z,.66,.32,1,'#4a7fa0');box(x,.29,z,.07,2.7,.07,'#e8e7d5');quad([x,.42,z],[x,2.87,z],[x+1.18,.48,z],[x,.42,z],'#faf1de')}B(27,.05,47,5,.14,5,'#b6a28a');for(let i=0;i<6;i++)B(27,i*.55,47,1.35,.55,1.35,i%2?'#d4514d':'#f2f1df');B(27,3.3,47,1.55,.45,1.55,'#6fa9bc');C(27,3.75,47,1.05,.65,'#b94f48',10);
// Oversized finish gate: gold trimmed double-sided arch, checkered panels and a readable 3D GOAL sign.
const goal=route.points[route.points.length-1],gs=Math.sin(goal.yaw),gc=Math.cos(goal.yaw),gy=goal.y;
const gp=(a,y,b)=>[goal.x+a*gc+b*gs,gy+y,goal.z-a*gs+b*gc];
const gb=(a,y,b,w,hh,d,col)=>{let q=gp(a,y,b);box(q[0],q[1],q[2],w,hh,d,col,goal.yaw)};
for(let side of [-1,1]){gb(side*2.6,.05,0,1.05,.28,1.4,'#c5c1af');gb(side*2.6,.33,0,.71,3.8,.65,'#31595e');gb(side*2.6,3.87,0,.90,.28,.88,'#e2aa42');gb(side*2.6,1.0,.36,.60,2.5,.09,'#f7e2ad');for(let j=0;j<5;j++)for(let k=0;k<2;k++)gb(side*2.6+(k-.5)*.27,1.05+j*.42,.415,.26,.40,.03,(j+k)%2?'#324b54':'#faf7eb')}
gb(0,4.08,0,6.25,.82,.68,'#b47d24');gb(0,4.23,0,5.90,.52,.75,'#f8d474');gb(0,4.94,0,5.85,.18,.72,'#f8e6a8');
if(sign){sign(gp(2.55,4.84,-.40),gp(2.55,4.16,-.40),gp(-2.55,4.16,-.40),gp(-2.55,4.84,-.40),'GOAL');sign(gp(-2.55,4.84,.40),gp(-2.55,4.16,.40),gp(2.55,4.16,.40),gp(2.55,4.84,.40),'GOAL')}
for(let i=0;i<8;i++)gb((i-3.5)*.44,.30,-.6,.43,.028,.48,i%2?'#344d55':'#f5f4eb');
for(let side of [-1,1]){gb(side*3.10,.15,-1.4,.3,4.1,.3,'#a5a9a4');let q=gp(side*3.10,4.03,-1.4);cone(q[0],q[1],q[2],.22,.28,'#e8bb52',8)}
// Puffy stylised clouds on the horizon.
for(let i=0;i<9;i++){let x=-71+i*22,z=-91-(i%3)*8,y=17+rand(i+305)*12;for(let j=0;j<4;j++){let g=j-1.5;crown(x+g*2.4,y+Math.sin(j*1.6)*.8,z+(j%2)*1.1,3.2,1.65+rand(i*8+j)*1.4,2.1,'#f1f9ff',i*25+j)}}
for(let i=0;i<4;i++){let x=122+i*4,z=-45+i*25,y=18+i*2;for(let j=0;j<3;j++)crown(x+j*2,y+Math.sin(j)*.7,z,3,1.8,2.5,'#f7fbff',100+i*3+j)}
// Coastal landscaping.
for(let i=0;i<18;i++){let x=-45+i*6.5,z=44.9;B(x,.10,z,.22,.95,.22,'#b3b5a5');B(x,.08,z+.55,.66,.15,.65,'#d4c5a7');if(i%3===0){B(x,.06,z+.1,.14,2.5,.14,'#856b4c');for(let j=0;j<5;j++){let a=j*2*Math.PI/5;let px=x+Math.cos(a)*1.05,pz=z+.1+Math.sin(a)*1.05;let y=h(x,z)+2.48;quad([x,y,z+.1],[px,y-.50,pz],[px+.18,y-.42,pz+.17],[x+.12,y+.06,z+.1],'#4c9262')}}}
for(let i=0;i<40;i++){let x=-58+rand(i+311)*140,z=50+rand(i+777)*18;let w=.8+rand(i+51)*3;box(x,-.15,z,w,.025,.04,'#b5dce4')}
};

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
// Capture solid ground-level meshes with the same positions used for rendering.
const solidObstacles=[],rawBox=box,rawCone=cone,rawSphere=sphere;
function obstacle(x,z,r,bottom,top){if(r<.09||!Number.isFinite(r))return;let g=h(x,z);if(bottom>g+1.05||top<g+.29)return;solidObstacles.push({x,z,r})}
box=(x,y,z,w,hh,d,...args)=>{if(hh>.28&&w>.06&&d>.06)obstacle(x,z,Math.hypot(w,d)/2,y,y+hh);return rawBox(x,y,z,w,hh,d,...args)};
cone=(x,y,z,r,hh,...args)=>{if(hh>.30)obstacle(x,z,r,y,y+hh);return rawCone(x,y,z,r,hh,...args)};
sphere=(x,y,z,rx,ry,rz,...args)=>{if(ry>.15&&Math.max(rx,rz)>.18)obstacle(x,z,Math.max(rx,rz),y-ry,y+ry);return rawSphere(x,y,z,rx,ry,rz,...args)};

const B=(x,y,z,w,a,d,c,yaw=0)=>box(x,y+h(x,z),z,w,a,d,c,yaw);
const C=(x,y,z,r,a,c,n=10)=>cone(x,y+h(x,z),z,r,a,c,n);
const R=(x,y,z,w,d,a,c)=>roof(x,y+h(x,z),z,w,d,a,c);
function crown(x,y,z,rx,ry,rz,col,seed){sphere(x,y,z,rx,ry,rz,col,0)}
function tree(x,z,k=1){let seed=Math.abs(Math.round(x*72+z*31)),g=h(x,z),r=rand(seed),t=(1.32+r*.75)*k,close=clear(x,z)<10;
cone(x,g,z,.19*k,t+.83*k,'#896044',10,.44);
if(r>.24){
let cols=['#4ba83e','#67b63f','#77c34c','#48a34b'],base=cols[seed%4],lean=(rand(seed+311)-.5)*.50*k;
sphere(x+lean,g+t+1.01*k,z,.88*k,1.17*k,.91*k,base,close?2:0);
let n=close?8:5;for(let i=0;i<n;i++){let a=i*2.399+seed,rr=(.31+rand(seed+i*17)*.27)*k,px=x+lean+Math.cos(a)*rr,pz=z+Math.sin(a)*rr,cy=g+t+(.50+rand(seed+i*9)*1.19)*k,rad=(.56+rand(seed+i*19)*.28)*k;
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
// Each district has a distinct identity. Landmark footprints are reserved before smaller buildings.
const occupied=[{x:75,z:-23,r:10},{x:96,z:14,r:11},{x:27,z:47,r:4}];
function free(x,z,r){return route.landDepth(x,z)>Math.max(3,r*.85+2)&&clear(x,z)>r+2.6&&!occupied.some(o=>Math.hypot(x-o.x,z-o.z)<r+o.r+.8)}
function put(x,z,r,fn){if(!free(x,z,r))return false;occupied.push({x,z,r});fn(x,z);return true}
function local(x,z,yaw=0){
 const g=h(x,z),c=Math.cos(yaw),s=Math.sin(yaw),p=(a,b,d)=>[x+a*c+d*s,g+b,z-a*s+d*c];
 return {p,b:(a,y,d,w,hh,dep,col)=>box(...p(a,y,d),w,hh,dep,col,yaw),s:(a,y,d,rx,ry,rz,col)=>sphere(...p(a,y,d),rx,ry,rz,col,0),c:(a,y,d,r,hh,col,n=16,top=0)=>cone(...p(a,y,d),r,hh,col,n,top),q:(a,b,c,d,col)=>quad(p(...a),p(...b),p(...c),p(...d),col)};
}
function civic(x,z,type){
 const {b,c,s,q}=local(x,z);let school=type==='school',col=school?'#ecd3a7':'#e8d8bd',roofCol=school?'#a66a51':'#346eac';
 b(0,.02,0,8,.20,5.7,'#e5cda9');b(0,.22,0,6.7,2.7,3.2,col);b(0,2.92,0,7,.16,3.5,'#fff1db');R(x,3.08,z,7.2,3.7,1.1,roofCol);
 for(let xx of [-2.5,-1.25,1.25,2.5])for(let yy of [.85,1.95]){b(xx,yy,1.65,.74,.65,.12,'#fff1db');b(xx,yy+.07,1.72,.58,.50,.06,'#6ca8ce');b(xx,yy+.07,1.77,.05,.50,.04,'#fff1db')}
 b(0,.23,1.76,1.15,1.55,.18,'#416b80');b(0,1.78,1.9,2.2,.16,.75,'#fff1db');for(let xx of [-.94,.94])b(xx,.25,2.16,.15,1.56,.15,'#eee1c5');
 b(0,2.9,0,1.42,1.65,1.42,col);c(0,4.55,0,1.02,.84,roofCol,4);b(0,3.62,.74,.76,.74,.08,'#fff1db');b(0,3.74,.81,.08,.45,.04,'#385e6c');b(.15,3.96,.83,.31,.075,.04,'#385e6c');
 if(school){b(-2,.24,2.35,2.9,.05,1.2,'#d9b784');b(-2,0,2.6,.07,2.7,.07,'#8f9e9d');b(-1.55,2.18,2.6,.9,.45,.04,'#d95139');}
 else{b(0,.21,2.65,6.7,.11,1.30,'#b8b3a0');for(let i of [-2.2,2.2]){b(i,.30,2.65,.90,.15,.4,'#b67b42');b(i,.45,2.85,.9,.25,.09,'#b67b42')}}
}
function plaza(x,z){let {c,b,s}=local(x,z);c(0,.02,0,4.2,.10,'#e5cda9',30,1);c(0,.13,0,3.85,.03,'#f3d7aa',30,1);park(x,z);for(let a of [0,2.1,4.2]){let xx=Math.cos(a)*3.06,zz=Math.sin(a)*3.06;b(xx,.16,zz,.95,.18,.43,'#b67b42');b(xx,.34,zz+.18,.95,.28,.08,'#b67b42');flowers(x+xx*.85,z+zz*.85,.13,4)}}
function storefront(x,z,k){let yaw=clear(x,z+1.6)<clear(x,z-1.6)?0:Math.PI,{b,q}=local(x,z,yaw),wall=['#fff0c4','#bde8f1','#f7c3ab'][k%3];b(0,.03,0,3.9,.14,3.1,'#e5cda9');b(0,.17,0,3.5,2.45,2.65,wall);b(0,2.62,0,3.8,.18,2.95,'#eee1c5');b(0,2.80,0,3.55,.25,2.7,['#a66a51','#346eac','#2ca8ad'][k%3]);b(0,.20,1.34,.78,1.43,.10,'#385e6c');for(let a of [-1.04,1.04]){b(a,.62,1.37,.99,.90,.10,'#fff1db');b(a,.70,1.43,.84,.73,.09,'#6ca8ce');b(a,1.04,1.49,.84,.05,.04,'#fff1db')}for(let j=0;j<12;j++){let a=-1.8+j*.3;q([a,2.05,1.4],[a,1.67,2.05],[a+.3,1.67,2.05],[a+.3,2.05,1.4],j%2?'#fff1db':['#d95139','#346eac','#2ca8ad'][k%3])}b(0,2.16,1.40,2.4,.31,.12,'#fff1db');b(0,2.22,1.48,1.7,.17,.045,['#d95139','#346eac','#2ca8ad'][k%3]);}
function villa(x,z,k){
 let yaw=clear(x,z+2)<clear(x,z-2)?0:Math.PI,{b,q,s,c}=local(x,z,yaw),wall=['#f2e7d6','#e7ddd0','#cfdfdc'][k%3],wood='#b67b42',glass='#527d97';
 b(0,.01,0,4.7,.12,3.5,'#e5cda9');b(-.38,.13,-.12,3.65,2.45,2.75,wall);b(.95,.13,.52,1.65,1.55,2.35,'#e8c3ae');
 b(-.40,2.58,-.12,3.9,.22,3.0,'#58666a');b(.94,1.68,.52,1.87,.15,2.58,'#58666a');b(-.48,.17,1.30,1.74,1.38,.08,glass);
 for(let a of [-1.25,-.68,-.10,.47])b(a,.18,1.36,.038,1.36,.035,'#eee1c5');
 b(.99,.19,1.72,.72,1.32,.09,wood);b(-.45,1.83,1.31,1.86,.45,.09,glass);for(let j=0;j<3;j++)b(-1.08+j*.61,1.83,1.38,.035,.45,.04,'#fff1db');
 b(-.46,1.57,1.57,2.32,.12,.55,'#fff1db');for(let j=0;j<9;j++)b(-1.54+j*.26,1.69,1.79,.045,.43,.045,'#596d71');b(-.46,2.12,1.79,2.29,.055,.055,'#596d71');
 b(-1.75,.17,0,.08,1.42,1.5,glass);for(let j=0;j<6;j++)b(.35,.28+j*.16,1.73,.52,.035,.07,'#e5d4b9');
 b(0,.13,2.18,1.14,.05,.78,'#e5d4b9');for(let side of [-1,1]){b(side*1.68,.14,1.93,.65,.18,.45,'#cbb9a2');for(let j=0;j<3;j++)s(side*1.68+(j-1)*.20,.42,1.93,.17,.20,.16,'#4ba83e')}
}
function glassTower(x,z,k){
 let {b,s}=local(x,z),levels=5+(k%5),w=2.5+(k%3)*.25,d=2.5,gc=['#6ca8ce','#597b8a','#6c9bab'][k%3],trim='#e4e2d9';
 b(0,.01,0,3.9,.14,3.9,'#c2c4bd');b(0,.15,0,w+.45,1.0,d+.43,trim);b(0,.24,d/2+.23,1.58,.76,.08,'#385e6c');
 for(let i=0;i<levels;i++){let y=1.15+i*.61,ww=w-(i>levels-3?.30:0);b(0,y,0,ww,.58,d,gc);b(0,y+.52,0,ww+.16,.09,d+.14,trim);for(let side of [-1,1]){for(let a of [-.73,0,.73]){b(a,y+.05,side*(d/2+.025),.045,.47,.04,'#c5d6d8');b(side*(ww/2+.025),y+.05,a,.04,.47,.045,'#c5d6d8')}}}
 let y=1.15+levels*.61;b(0,y,0,w-.10,.16,d+.06,'#d7d9d1');b(0,y+.16,0,w-.4,.07,d-.24,'#7ca366');for(let j=0;j<3;j++)s(-.62+j*.61,y+.36,-.72,.23,.24,.22,'#4ba83e');b(.55,y+.2,.40,.65,.57,.68,'#e4e2d9');b(.55,y+.77,.40,.10,.78,.10,'#85948b')
}
function orchard(x,z){let {b}=local(x,z);b(0,.025,0,8,.08,5.4,'#b89966');for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){let xx=x+i*1.45,zz=z+j*1.55;B(xx,.10,zz,.24,.36,.24,'#896044');sphere(xx,h(xx,zz)+.78,zz,.56,.63,.55,'#4ba83e',0);for(let k=0;k<3;k++){let a=k*2.1+i; sphere(xx+.40*Math.cos(a),h(xx,zz)+.86,zz+.4*Math.sin(a),.11,.11,.11,'#d95139',0)}}}
function farm(x,z){let {b,q,c}=local(x,z);b(0,.03,0,7.7,.12,6.3,'#c2a16c');b(-1.7,.15,0,3.6,2.2,3.3,'#b94f48');R(x-1.7,2.35,z,3.9,3.6,1.1,'#a66a51');b(-1.7,.15,1.68,1.3,1.55,.13,'#fff1db');b(-1.7,.22,1.76,1.1,1.32,.10,'#896044');for(let i=0;i<4;i++){b(1.5+i*.48,.15,0,.30,.13,4.5,'#6aa45d');for(let j=0;j<7;j++)b(1.5+i*.48,.28,-2+j*.62,.28,.17,.27,'#77c34c')}c(2.2,.12,-2.6,.66,2.4,'#e8e2cf',12,1);c(2.2,2.52,-2.6,.75,.48,'#a66a51',12);}
function windmill(x,z){let g=h(x,z);cone(x,g,z,1.15,3.6,'#fff1db',16,.58);cone(x,g+3.6,z,.85,.72,'#a66a51',12);box(x,g+.12,z+1.02,.55,.90,.10,'#896044');let y=g+3.25;for(let i=0;i<4;i++){let a=i*Math.PI/2+.35,dx=Math.cos(a),dy=Math.sin(a),px=-dy,pz=dx;quad([x+dx*.28+px*.10,y+dy*.28+pz*.10,z+.77],[x+dx*2.5+px*.13,y+dy*2.5+pz*.13,z+.77],[x+dx*2.5+px*.55,y+dy*2.5+pz*.55,z+.77],[x+dx*.7+px*.32,y+dy*.7+pz*.32,z+.77],'#f0e9d2');}sphere(x,y,z+.80,.22,.22,.18,'#896044',0)}
function picnic(x,z,k){let {b,s}=local(x,z,k*.7);b(0,.15,0,1.25,.12,.70,'#b67b42');for(let side of [-1,1]){b(0,.10,side*.62,1.25,.13,.30,'#b67b42');for(let a of [-.48,.48])b(a,.025,side*.62,.12,.17,.12,'#896044')}b(0,.27,0,.05,1.28,.05,'#896044');cone(x,h(x,z)+1.53,z,1.0,.40,k%2?'#d95139':'#346eac',12);flowers(x+.98,z,.03,3)}
// An irregular duck pond with a footbridge and reed beds, built as one coherent park.
function pond(x,z){let g=h(x,z),N=32,rings=[];for(let i=0;i<N;i++){let a=i*2*Math.PI/N,r=1+.11*Math.sin(a*3)+.06*Math.cos(a*5);rings.push([x+4.7*r*Math.cos(a),z+3.45*r*Math.sin(a)])}for(let i=0;i<N;i++){let a=rings[i],b=rings[(i+1)%N],p=[a[0],g+.09,a[1]],q=[b[0],g+.09,b[1]],r=[x+(b[0]-x)*.87,g+.12,z+(b[1]-z)*.87],t=[x+(a[0]-x)*.87,g+.12,z+(a[1]-z)*.87];quad(p,q,r,t,'#b5b59a');quad([x,g+.14,z],t,r,[x,g+.14,z],'#5ab6c7')}for(let i=0;i<9;i++){let a=i*2.4,xx=x+3.55*Math.cos(a),zz=z+2.5*Math.sin(a);sphere(xx,g+.15,zz,.28,.035,.20,'#74a968',0);if(i%2===0)sphere(xx,g+.21,zz,.11,.075,.11,'#f3c9cf',0)}for(let i=0;i<7;i++){let a=i*.46+2.2,xx=x+4.15*Math.cos(a),zz=z+3.0*Math.sin(a);for(let j=0;j<3;j++)cone(xx+j*.12,g+.13,zz,.045,.44+j*.08,'#71894c',6,.1)}for(let i=0;i<9;i++){let zz=z-3.8+i*.95,yy=g+.27+.47*Math.sin(i*Math.PI/8);box(x,yy,zz,1.35,.14,1.0,'#b67b42');for(let side of [-1,1]){box(x+side*.58,yy+.10,zz,.07,.46,.07,'#896044');box(x+side*.58,yy+.5,zz,.08,.08,1,'#b67b42')}}}
function playground(x,z){let {b,c}=local(x,z);c(0,.04,0,3.15,.05,'#d7bb86',24,1);for(let side of [-1,1]){b(-.65,.1,side*.72,.13,1.75,.13,'#346eac');b(.65,.1,side*.72,.13,1.75,.13,'#346eac')}b(0,1.78,0,1.55,.12,1.65,'#d95139');b(0,.06,.1,1.55,.10,1.25,'#b67b42');for(let i=0;i<5;i++)b(-1.65+i*.24,.12+i*.27,-.12,.40,.10,.42,'#f5d57c');for(let i=0;i<5;i++)b(.85+i*.25,1.42-i*.29,.12,.33,.11,.67,'#2ca8ad');picnic(x,z+2.1,7)}
// Landmarks first, exactly one fountain. Lower-density districts leave room for streets and parks.
put(-26,-23,4.45,(x,z)=>civic(x,z,'school'));
put(8,-23,4.25,plaza);
put(-10,-7,4.4,(x,z)=>civic(x,z,'station'));
put(54,18,4.8,farm);put(58,27,3.0,windmill);put(66,18,4.5,orchard);put(66,-8,5.15,pond);put(12,13,3.2,playground);
put(-52,9,2.6,(x,z)=>house(x,z,12));put(-51,29,2.7,(x,z)=>house(x,z,21));
const districts=[
 {x:-28,z:-29,rx:20,rz:13,n:15,kind:'village'},
 {x:11,z:-36,rx:19,rz:14,n:13,kind:'village'},
 {x:-14,z:-8,rx:21,rz:13,n:20,kind:'town'},
 {x:20,z:-13,rx:19,rz:15,n:18,kind:'town'},
 {x:53,z:-28,rx:19,rz:19,n:12,kind:'leisure'},
 {x:69,z:13,rx:20,rz:13,n:12,kind:'leisure'},
 {x:-23,z:17,rx:22,rz:15,n:14,kind:'forest'},
 {x:4,z:24,rx:25,rz:12,n:12,kind:'park'},
 {x:11,z:43,rx:34,rz:9,n:15,kind:'coast'},
 {x:68,z:41,rx:22,rz:12,n:12,kind:'coast'}
];
for(let di=0;di<districts.length;di++){let d=districts[di],count=0;for(let i=0;i<d.n*9&&count<d.n;i++){let k=di*1000+i*7+27,a=rand(k)*Math.PI*2,r=Math.sqrt(rand(k+1)),x=d.x+Math.cos(a)*r*d.rx,z=d.z+Math.sin(a)*r*d.rz,roll=rand(k+2);let model=d.kind==='forest'?'tree':d.kind==='park'?(roll<.65?'tree':'picnic'):d.kind==='town'?(roll<.38?'shop':roll<.72?'building':'house'):d.kind==='leisure'?(roll<.35?'picnic':roll<.65?'tree':'shop'):d.kind==='coast'?(roll<.45?'picnic':roll<.65?'tree':'house'):(roll<.25?'tree':'house');let size=model==='tree'?1.15:model==='picnic'?1.45:model==='building'?1.9:2.45;if(put(x,z,size,(x,z)=>{if(model==='tree')tree(x,z,.85+roll*.5);else if(model==='picnic')picnic(x,z,k);else if(model==='shop')storefront(x,z,k);else if(model==='building'){if(k%3===0)building(x,z,k);else glassTower(x,z,k)}else if(k%3===0)villa(x,z,k);else house(x,z,k)}))count++;}}
for(let i=0;i<route.points.length;i+=3){let p=route.points[i],x=p.x+Math.cos(p.yaw)*2.8,z=p.z-Math.sin(p.yaw)*2.8;if(clear(x,z)>2.45)lamp(x,z)}
// Roadside infrastructure: raised curbs, stone barriers, guardrails and trees along curves.
function railSegment(a,b,width,col){let dx=b.x-a.x,dz=b.z-a.z,dy=b.y-a.y,w=width/2,len=Math.hypot(dx,dz)||1,nx=-dz/len*w,nz=dx/len*w;quad([a.x+nx,a.y,a.z+nz],[b.x+nx,b.y,b.z+nz],[b.x-nx,b.y,b.z-nz],[a.x-nx,a.y,a.z-nz],col)}
const routes=[{at:route.at,start:0,end:route.points.length-1},...Engine.branches.map(b=>({at:route.branch(b).at,start:b.start,end:b.end}))];
for(let rr of routes)for(let i=rr.start;i<rr.end;i+=1){let a=rr.at(i),b=rr.at(i+1),area=route.zone(a.x,a.z);if(a.y-h(a.x,a.z)>.15||b.y-h(b.x,b.z)>.15)continue;for(let side of [-1,1]){let shift=(p,d,y)=>{let x=p.x+Math.cos(p.yaw)*d*side,z=p.z-Math.sin(p.yaw)*d*side;return {x,z,y:h(x,z)+y}};
let A=shift(a,2.20,.17),B2=shift(b,2.20,.17);
if(clear(A.x,A.z)>1.95&&clear(B2.x,B2.z)>1.95){railSegment(A,B2,.27,area==='都市・商業'?'#a7aaa5':'#b4b6a7');if(area==='山岳・森林'||area==='海岸・リゾート'){let aa=shift(a,2.5,.79),bb=shift(b,2.5,.79);if(clear(aa.x,aa.z)>2.25&&clear(bb.x,bb.z)>2.25){railSegment(aa,bb,.16,'#cbd0ce');box(aa.x,aa.y-.68,aa.z,.13,.69,.13,'#99a5a5')}}else if(i%3===0){let t=shift(a,2.95,.03);if(clear(t.x,t.z)>2.7){B(t.x,t.y-h(t.x,t.z),t.z,.42,.17,.42,'#a5aea2');B(t.x,.18,t.z,.09,1.53,.09,'#596d71');B(t.x+.20,1.61,t.z,.43,.11,.19,'#50646d');B(t.x+.32,1.56,t.z,.20,.06,.2,'#f4e6bc')}}}
if(i%2===0&&area==='住宅・学園'){let q=shift(a,3.1,0);if(clear(q.x,q.z)>2.9)sphere(q.x,h(q.x,q.z)+.17,q.z,.32,.23,.31,'#78c75a',0)}
}}

// Terraced walkways and planting strips tied to the road, not isolated props.
for(let i=1;i<route.points.length-2;i++){let a=route.at(i),b=route.at(i+1),zone=route.zone(a.x,a.z);if(!['住宅・学園','都市・商業'].includes(zone))continue;for(let side of [-1,1]){let coords=(p,d)=>{let x=p.x+Math.cos(p.yaw)*d*side,z=p.z-Math.sin(p.yaw)*d*side;return [x,h(x,z)+.024,z]};let A=coords(a,2.56),B2=coords(b,2.56),C2=coords(b,3.05),D=coords(a,3.05);if([A,B2,C2,D,[(A[0]+B2[0])/2,0,(A[2]+B2[2])/2],[(C2[0]+D[0])/2,0,(C2[2]+D[2])/2]].some(p=>clear(p[0],p[2])<2.43))continue;quad(A,B2,C2,D,zone==='都市・商業'?'#cbb9a2':'#e5d4b9');if(i%4===1)for(let j=0;j<3;j++){let p=coords(a,3.25+j*.22);if(clear(p[0],p[2])>3.0)sphere(p[0],p[1]+.17,p[2],.24,.23,.24,['#4ba83e','#67b63f','#77c34c'][j],0)}}}
// Colourful flower beds and fences along safe clear verges.
for(let i=2;i<route.points.length-2;i+=2){let p=route.points[i],side=i%4?1:-1,x=p.x+Math.cos(p.yaw)*3.45*side,z=p.z-Math.sin(p.yaw)*3.45*side;if(clear(x,z)<3.0)continue;let r=rand(i+9);if(r<.62){B(x,.025,z,.75,.08,.72,'#78c977');flowers(x,z,.11,5)}else if(r>.78){for(let j=-1;j<=1;j++)B(x+j*.22,.02,z,.07,.43,.08,'#fff9e3');B(x,.19,z,.65,.08,.08,'#fff9e3')}}
// Amusement park: Ferris wheel, carousel and colourful entrance plaza.
let ax=75,az=-23;C(ax,.03,az,9,.15,'#e0c9a2',36,1);C(ax,.19,az,8.5,.06,'#9ebd7e',36,1);
function beam(a,b,w,col){let dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz),u=[dx/len,dy/len,dz/len],v=Math.abs(u[1])>.9?[1,0,0]:[-u[2],0,u[0]],vl=Math.hypot(...v)||1;v=v.map(t=>t*w/(2*vl));let k=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];let ps=(p,i,j)=>p.map((t,n)=>t+i*v[n]+j*k[n]);for(let i of [-1,1]){quad(ps(a,i,-1),ps(b,i,-1),ps(b,i,1),ps(a,i,1),col);quad(ps(a,-1,i),ps(b,-1,i),ps(b,1,i),ps(a,1,i),col)}}
let cy=h(ax,az)+5.7,rad=4.4;for(let i=0;i<16;i++){let a=i*Math.PI/8,b=(i+1)*Math.PI/8,pt=[ax+Math.cos(a)*rad,cy+Math.sin(a)*rad,az],qt=[ax+Math.cos(b)*rad,cy+Math.sin(b)*rad,az];beam(pt,qt,.15,'#f1e8d5');beam([ax,cy,az],pt,.075,'#d9e6e8');box(pt[0],pt[1]-.40,az,.65,.57,.65,['#eb785d','#4ca9cf','#f2ce68','#9c7fc5'][i%4])}beam([ax-2,h(ax,az)+.1,az+1.4],[ax,cy,az],.25,'#758f9a');beam([ax+2,h(ax,az)+.1,az+1.4],[ax,cy,az],.25,'#758f9a');
B(ax-4,.15,az+4,3.5,.24,3.5,'#f5d57c');C(ax-4,2.1,az+4,2.05,.85,'#dc6356',12);for(let i=0;i<8;i++){let a=i*Math.PI/4;B(ax-4+1.15*Math.cos(a),.4,az+4+1.15*Math.sin(a),.11,1.75,.11,'#f9edcb');B(ax-4+1.15*Math.cos(a),.42,az+4+1.15*Math.sin(a),.48,.48,.48,['#548fae','#f2b75b','#ce6864'][i%3])}B(ax+4,.2,az+4,3,1.6,2.4,'#f2dba3');R(ax+4,1.8,az+4,3.3,2.7,.8,'#cf6571');
// Scenic mini roller coaster circles the back of the amusement park.
let coaster=[];for(let i=0;i<=32;i++){let a=i*2*Math.PI/32,x=ax+6.45*Math.cos(a),z=az+4.4*Math.sin(a)-2.4,y=h(ax,az)+1.45+1.3*(.5+.5*Math.sin(a*2+.4));coaster.push([x,y,z]);if(i%4===0)box(x,h(x,z),z,.18,Math.max(.25,y-h(x,z)),.18,'#a1a9a7')}
for(let i=0;i<coaster.length-1;i++){let a=coaster[i],b=coaster[i+1];for(let side of [-1,1])beam([a[0]+side*.14,a[1],a[2]],[b[0]+side*.14,b[1],b[2]],.075,'#d95139');if(i%2===0)beam([a[0]-.22,a[1]-.07,a[2]],[a[0]+.22,a[1]-.07,a[2]],.11,'#c6b8a6')}
// Baseball stadium, diamond, bases, stands, scoreboard and floodlights.
let sx=96,sz=14;B(sx,.05,sz,17,.12,16,'#aeb7ac');B(sx,.18,sz,13.3,.10,12.7,'#629b56');let sy=h(sx,sz)+.31;quad([sx,sy,sz-3.8],[sx+3.8,sy,sz],[sx,sy,sz+3.8],[sx-3.8,sy,sz],'#be9668');quad([sx,sy+.015,sz-2.55],[sx+2.55,sy+.015,sz],[sx,sy+.015,sz+2.55],[sx-2.55,sy+.015,sz],'#6aa45d');for(let [dx,dz] of [[0,-3.6],[3.6,0],[0,3.6],[-3.6,0]])B(sx+dx,.34,sz+dz,.52,.08,.52,'#f7f5e9',Math.PI/4);B(sx,.32,sz,.75,.075,.75,'#bd9566');for(let i=0;i<5;i++){B(sx-7-i*.34,.18+i*.22,sz,.38,.30,13,'#d4d0c4');B(sx+7+i*.34,.18+i*.22,sz,.38,.30,13,'#d4d0c4');B(sx,.18+i*.22,sz+6.7+i*.38,13,.30,.38,'#c4ced0')}B(sx,.23,sz-6.7,5.2,2,.30,'#344e55');B(sx,1.1,sz-6.9,4.4,.7,.08,'#718c8d');for(let dx of [-7,7])for(let dz of [-6,6]){B(sx+dx,.2,sz+dz,.16,5,.16,'#9babae');B(sx+dx,5.05,sz+dz,1.1,.55,.27,'#fff2c5')}
// Mountain forests follow the natural slopes rather than the board boundary.
for(let i=0;i<130;i++){let x=-72+rand(i+40)*120,z=-69+rand(i+80)*32;if(h(x,z)>2.5&&route.landDepth(x,z)>5&&free(x,z,1.05))put(x,z,1.05,(x,z)=>tree(x,z,.78+rand(i+98)*.65))}
for(let i=0;i<85;i++){let x=-70+rand(i+401)*25,z=-25+rand(i+810)*69;if(h(x,z)>1.4&&route.landDepth(x,z)>5&&free(x,z,1.05))put(x,z,1.05,(x,z)=>tree(x,z,.84+rand(i+89)*.65))}
// Following the curved coast: rocky headlands, soft sand, palms and wave crests.
for(let i=0;i<45;i++){let a=i*Math.PI*2/45,[x,z]=route.coastPoint(a,3.5);if(z>34&&i%2===0){let g=h(x,z);cone(x,g,z,.12,2.2,'#896044',9,.62);for(let j=0;j<6;j++){let t=j*Math.PI/3,xx=x+1.18*Math.cos(t),zz=z+1.18*Math.sin(t);quad([x,g+2.2,z],[xx,g+1.92,zz],[xx+.18*Math.sin(t),g+1.79,zz-.18*Math.cos(t)],[x+.14,g+2.19,z+.12],'#4c9262')}}else if(z<5&&i%3===0){sphere(x,h(x,z)+.18,z,.95,.64,.68,'#85948b',0)}}
for(let i=0;i<70;i++){let a=i*Math.PI*2/70;if(i%3===1)continue;let [x,z]=route.coastPoint(a,-2.7),[x2,z2]=route.coastPoint(a+.023,-2.65);quad([x,-.99,z],[x2,-.99,z2],[x2+.12,-.99,z2+.12],[x+.12,-.99,z+.12],'#d3f3eb')}
// A small harbor and light house, integrated into the bay.
B(27,.05,47,4,.14,4,'#b6a28a');for(let i=0;i<6;i++)B(27,i*.55,47,1.15,.55,1.15,i%2?'#d4514d':'#f2f1df');B(27,3.3,47,1.45,.45,1.45,'#6fa9bc');C(27,3.75,47,1.0,.65,'#b94f48',12);
let harborA=1.32,[px,pz]=route.coastPoint(harborA,1.8),[qx,qz]=route.coastPoint(harborA,-5);let yaw=Math.atan2(qx-px,qz-pz),len=Math.hypot(qx-px,qz-pz),midX=(px+qx)/2,midZ=(pz+qz)/2;box(midX,-.55,midZ,2.3,.23,len,'#b67b42',yaw);for(let i=0;i<6;i++){let f=i/5,x=px+(qx-px)*f,z=pz+(qz-pz)*f;for(let side of [-1,1])box(x+side*Math.cos(yaw)*.91,-1.08,z-side*Math.sin(yaw)*.91,.17,.95,.17,'#896044',yaw)}
for(let i=0;i<4;i++){let a=harborA-.14+i*.085,[x,z]=route.coastPoint(a,-6.1);box(x,-1.01,z,1.05,.32,2.45,'#f5f2e4');box(x,-.69,z,.64,.25,.95,['#4a7fa0','#d95139','#346eac'][i%3]);box(x,-.69,z,.06,2.5,.06,'#e8e7d5');quad([x,-.53,z],[x,1.65,z],[x+1.03,-.52,z],[x,-.53,z],'#faf1de')}
// Oversized finish gate: gold trimmed double-sided arch, checkered panels and a readable 3D GOAL sign.
const goal=route.points[route.points.length-1],gs=Math.sin(goal.yaw),gc=Math.cos(goal.yaw),gy=goal.y;
const gp=(a,y,b)=>[goal.x+a*gc+b*gs,gy+y,goal.z-a*gs+b*gc];
const gb=(a,y,b,w,hh,d,col)=>{let q=gp(a,y,b);box(q[0],q[1],q[2],w,hh,d,col,goal.yaw)};
for(let side of [-1,1]){gb(side*2.6,.05,0,1.05,.28,1.4,'#c5c1af');gb(side*2.6,.33,0,.71,3.8,.65,'#31595e');gb(side*2.6,3.87,0,.90,.28,.88,'#e2aa42');gb(side*2.6,1.0,.36,.60,2.5,.09,'#f7e2ad');for(let j=0;j<5;j++)for(let k=0;k<2;k++)gb(side*2.6+(k-.5)*.27,1.05+j*.42,.415,.26,.40,.03,(j+k)%2?'#324b54':'#faf7eb')}
gb(0,4.08,0,6.25,.82,.68,'#b47d24');gb(0,4.23,0,5.90,.52,.75,'#f8d474');gb(0,4.94,0,5.85,.18,.72,'#f8e6a8');
if(sign){sign(gp(2.55,4.84,-.40),gp(2.55,4.16,-.40),gp(-2.55,4.16,-.40),gp(-2.55,4.84,-.40),'GOAL');sign(gp(-2.55,4.84,.40),gp(-2.55,4.16,.40),gp(2.55,4.16,.40),gp(2.55,4.84,.40),'GOAL')}
for(let i=0;i<8;i++)gb((i-3.5)*.44,.30,-.6,.43,.028,.48,i%2?'#344d55':'#f5f4eb');
for(let side of [-1,1]){gb(side*3.10,.15,-1.4,.3,4.1,.3,'#a5a9a4');let q=gp(side*3.10,4.03,-1.4);cone(q[0],q[1],q[2],.22,.28,'#e8bb52',8)}
// Departure arch behind the starting tile, leaving its artwork and forward road clear.
const start=route.points[0],ss=Math.sin(start.yaw),sc=Math.cos(start.yaw),startY=start.y;
const sp=(a,y,b)=>[start.x+a*sc+(b-1.75)*ss,startY+y,start.z-a*ss+(b-1.75)*sc];
const sb=(a,y,b,w,hh,d,col)=>{let q=sp(a,y,b);box(q[0],q[1],q[2],w,hh,d,col,start.yaw)};
for(let side of [-1,1]){sb(side*2.6,.04,0,.91,.22,1.1,'#c8d4d2');sb(side*2.6,.25,0,.63,3.85,.6,'#2477b2');sb(side*2.6,3.88,0,.77,.30,.78,'#f4f7ef');for(let j=0;j<6;j++)for(let k=0;k<2;k++)sb(side*2.6+(k-.5)*.24,.75+j*.43,-.32,.23,.40,.04,(j+k)%2?'#173c64':'#f5faf9')}
sb(0,4.12,0,6.10,.85,.62,'#174d7d');sb(0,4.92,0,6.10,.13,.69,'#e5f6fd');
if(sign){sign(sp(2.65,4.85,-.40),sp(2.65,4.19,-.40),sp(-2.65,4.19,-.40),sp(-2.65,4.85,-.40),'START');sign(sp(-2.65,4.85,.40),sp(-2.65,4.19,.40),sp(2.65,4.19,.40),sp(2.65,4.85,.40),'START')}
// Puffy stylised clouds on the horizon.
for(let i=0;i<9;i++){let x=-71+i*22,z=-91-(i%3)*8,y=17+rand(i+305)*12;for(let j=0;j<4;j++){let g=j-1.5;crown(x+g*2.4,y+Math.sin(j*1.6)*.8,z+(j%2)*1.1,3.2,1.65+rand(i*8+j)*1.4,2.1,'#f1f9ff',i*25+j)}}
for(let i=0;i<4;i++){let x=122+i*4,z=-45+i*25,y=18+i*2;for(let j=0;j<3;j++)crown(x+j*2,y+Math.sin(j)*.7,z,3,1.8,2.5,'#f7fbff',100+i*3+j)}
// Whole lot footprints include overhangs, porches and garden furniture. Supplement them with roadside solids.
const lots=occupied.map(o=>({...o,r:o.r+(o.r>=2?.64:.20)}));
return {obstacles:lots.concat(solidObstacles.filter(o=>!lots.some(l=>Math.hypot(o.x-l.x,o.z-l.z)+o.r<=l.r)))};
};

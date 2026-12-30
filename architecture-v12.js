'use strict';
// Original modular stylized village assets. All surfaces have volume; the
// facade, roof shell, stone plinth, rounded glass, and furnishings are meshed.
window.buildLifeHouse=function(x,z,seed,api){
 const {height,clear,box,quad,cone,sphere}=api,rand=n=>((Math.sin(n*77.13+83.2)*43758.5453)%1+1)%1;
 const y=height(x,z),s=.85+rand(seed)*.31,kind=seed%5;
 const wall=['#ffe0ac','#f7c3ab','#bde8f1','#fff0c4','#e6c8f6'][seed%5],trim='#fff1db',roof=['#d95139','#346eac','#efad2d','#8b65bf','#2ca8ad'][Math.floor(seed/5)%5],wood=['#b8673c','#3b87a8','#529654','#a264b7','#bc7636'][seed%5];
 const w=(kind===3?3.65:3.05)*s,d=(kind===2?3.15:2.65)*s,h=(kind===1?3.10:kind===4?2.1:2.55)*s;
 // The front is alternately reversed to bring decorated facades toward the road.
 let yaw=0;if(clear(x,z-d/2)<clear(x,z+d/2))yaw=Math.PI;
 if(clear(x+w/2,z)+.4<Math.min(clear(x,z-d/2),clear(x,z+d/2)))yaw=Math.PI/2;
 else if(clear(x-w/2,z)+.4<Math.min(clear(x,z-d/2),clear(x,z+d/2)))yaw=-Math.PI/2;
 const co=Math.cos(yaw),si=Math.sin(yaw),P=(a,b,c)=>[x+a*co+c*si,y+b,z-a*si+c*co];
 const Q=(a,b,c,d,col)=>quad(P(...a),P(...b),P(...c),P(...d),col,true);
 const B=(a,b,c,w,h,d,col)=>{let p=P(a,b,c);box(...p,w,h,d,col,yaw)};
 const S=(a,b,c,rx,ry,rz,col,detail=0)=>{let p=P(a,b,c);sphere(...p,Math.abs(co)*rx+Math.abs(si)*rz,ry,Math.abs(co)*rz+Math.abs(si)*rx,col,detail)};
 const C=(a,b,c,r,h,col,n=16,top=1)=>{let p=P(a,b,c);cone(...p,r,h,col,n,top)};
 function roundRect(W,D,r){let pts=[];for(let [a,c,q] of [[W/2-r,D/2-r,0],[-W/2+r,D/2-r,1],[-W/2+r,-D/2+r,2],[W/2-r,-D/2+r,3]])for(let j=0;j<=3;j++){let t=q*Math.PI/2+j*Math.PI/6;pts.push([a+Math.cos(t)*r,c+Math.sin(t)*r])}return pts}
 function bevel(W,D,Y,H,rad,col){let ring=roundRect(W,D,rad),levels=[[Y,.95],[Y+.06,1],[Y+H-.06,1],[Y+H,.95]];for(let j=0;j<ring.length;j++){let a=ring[j],b=ring[(j+1)%ring.length];for(let i=0;i<levels.length-1;i++){let [l,k]=levels[i],[m,n]=levels[i+1];Q([a[0]*k,l,a[1]*k],[a[0]*n,m,a[1]*n],[b[0]*n,m,b[1]*n],[b[0]*k,l,b[1]*k],col)}}}
 function gable(W,D,Y,R,col,style=0){
   const n=10,roofPt=(i,j)=>{let t=j/n,zz=(t-.5)*D,u=1-Math.abs(2*t-1),yy=Y+R*(style===1?Math.sin(u*Math.PI/2):u**1.05);return [-W/2+W*i/8,yy,zz]};
   // Curved silhouette and staggered overlapping courses: one actual roof shell.
   for(let j=0;j<n;j++){let a=roofPt(0,j),b=roofPt(0,j+1),c=roofPt(8,j+1),d=roofPt(8,j);Q(a,b,c,d,col)}
   for(let j=0;j<n;j++){let a=roofPt(0,j),b=roofPt(0,j+1),c=roofPt(8,j),d=roofPt(8,j+1);Q([b[0],Y-.10,b[2]],b,a,[a[0],Y-.10,a[2]],trim);Q([d[0],Y-.10,d[2]],[c[0],Y-.10,c[2]],c,d,trim)}
   for(let side of [-1,1])B(0,Y-.10,side*D/2,W+.06,.13,.16,trim);
   for(let k=0;k<Math.ceil(W/.37);k++)S(-W/2+.2+k*.37,Y+R+.025,0,.22,.062,.09,col);
 }
 function arch(cx,cy,cz,ww,hh,col,depth=.07){let r=ww/2,top=cy+hh-r;B(cx,cy,cz,ww,hh-r,depth,col);for(let i=0;i<10;i++){let a=i*Math.PI/10,b=(i+1)*Math.PI/10,p=[cx+Math.cos(a)*r,top+Math.sin(a)*r,cz+depth/2],q=[cx+Math.cos(b)*r,top+Math.sin(b)*r,cz+depth/2];Q([cx,top,cz+depth/2],p,q,[cx,top,cz+depth/2],col)}}
 function window(cx,cy,cz,ww,hh,shutters=true){
   if(kind===0||kind===2){arch(cx,cy,cz,ww+.17,hh+.15,trim,.11);arch(cx,cy+.07,cz+.07,ww,hh,'#6ca8ce',.08)}
   else{B(cx,cy,cz,ww+.17,hh+.15,.11,trim);B(cx,cy+.07,cz+.07,ww,hh,.08,'#6ca8ce');}
   B(cx,cy+.09,cz+.14,.045,hh-.09,.035,trim);B(cx,cy+.36*hh,cz+.14,ww,.045,.035,trim);
   B(cx,cy-.07,cz+.12,ww+.30,.10,.28,'#eee1c5');
   if(shutters){for(let side of [-1,1]){let a=cx+side*(ww*.5+.16);B(a,cy+.02,cz+.1,.22,hh*.83,.10,wood);for(let j=1;j<=4;j++)B(a,cy+.03+j*hh*.15,cz+.17,.18,.025,.022,trim)}}
   if(rand(seed+cx*19+cy)> .36){B(cx,cy-.10,cz+.25,ww+.18,.19,.30,'#c77d4f');for(let j=0;j<4;j++){let a=cx+(j-1.5)*ww/4;S(a,cy+.13,cz+.27,.13,.13,.13,'#50a854');S(a,cy+.25,cz+.26,.085,.09,.085,['#f45d88','#fdd35a','#fff0b3','#f77d5a'][j])}}
 }
 B(0,.025,0,w+.85,.12,d+.80,'#e5cda9');bevel(w+.22,d+.22,.13,.25,.19,'#cbb9a2');bevel(w,d,.38,h,.17,wall);
 B(0,.36,0,w+.10,.08,d+.10,trim);B(0,h+.24,0,w+.14,.13,d+.14,trim);
 const rh=(kind===1?1.15:kind===2?1.48:.95)*s;
 gable(w+.46,d+.48,h+.38,rh,roof,kind===2?1:0);
 const front=d/2+.06;
 arch(0,.38,front,.92*s,1.42*s,trim,.12);arch(0,.42,front+.085,.70*s,1.29*s,wood,.11);B(0,.64,front+.16,.49*s,.50*s,.05,wood);S(.23,.96,front+.20,.047,.047,.035,'#ffd767');
 for(let a of [-1,1]){window(a*w*.31,.73,front,.49*s,.65*s,kind!==3);if(h>2.3)window(a*w*.31,h-.62,front,.55*s,.65*s,false)}
 // Side/back windows remain visible as the camera circles around the model.
 for(let a of [-1,1]){B(a*(w/2+.04),.93,0,.10,.69,.78,trim);B(a*(w/2+.10),1.0,0,.06,.54,.62,'#6ca8ce');B(a*(w/2+.14),1.0,0,.035,.54,.045,trim);B(a*w*.28,.85,-d/2-.04,.66,.76,.10,trim);B(a*w*.28,.93,-d/2-.10,.52,.59,.07,'#6ca8ce')}
 for(let j=0;j<3;j++)B(0,.07+j*.09,front+.44-j*.14,1.35*s-j*.08,.09,.54-j*.08,'#e5d4b9');
 if(kind===1){ // small bell tower, arched opening and domed roof
   let a=w*.29,b=-d*.25;C(a,.3,b,.62*s,h+.75,'#fff0c4',20,.96);C(a,h+.88,b,.67*s,.15,trim,20,1);S(a,h+1.22,b,.66*s,.62*s,.66*s,roof,2);S(a,h+1.85,b,.09,.13,.09,'#ffd35e',1)
 }else{B(w*.25,h+.76,-.57,.38,.88,.38,'#bd7960');B(w*.25,h+1.60,-.57,.52,.13,.50,trim)}
 if(kind===3||(kind===4&&rand(seed+17)>.65)){ // Curved striped awning on the boutique.
   let Y=1.77*s;for(let i=0;i<7;i++){let l=-.94+i*.27,r=l+.27,col=i%2?'#fff4d6':roof;
     for(let j=0;j<4;j++){let t=j/4,u=(j+1)/4,p=front+.08+t*.69,q=front+.08+u*.69;Q([l,Y-.29*t*t,p],[l,Y-.29*u*u,q],[r,Y-.29*u*u,q],[r,Y-.29*t*t,p],col)}
     S(l+.135,Y-.31,front+.78,.135,.11,.07,col)
   }
   B(0,1.85*s,front+.02,1.98,.22,.10,trim);B(0,1.91*s,front+.09,1.72,.10,.03,wood);
 }
 if(kind===0){B(0,1.42,front+.31,1.20,.10,.53,'#e5d5bb');B(0,1.52,front+.55,1.2,.43,.06,trim);for(let i=0;i<6;i++)B(-.5+i*.2,1.53,front+.59,.045,.39,.045,wood)}
 // Garden only on available land, hugging the building rather than obstructing the route.
 let garden=P(0,0,front+.93);if(clear(garden[0],garden[2])>3.15){B(0,.055,front+.94,.88,.05,.85,'#e5cda9');for(let side of [-1,1])for(let i=0;i<4;i++){let a=side*(.83+i*.22);S(a,.26,front+.53,.24,.26,.27,'#5caf56');if(i%2===0)S(a,.47,front+.57,.105,.09,.11,i%3?'#fe8ab0':'#ffd95e')}}
};

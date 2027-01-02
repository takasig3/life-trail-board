'use strict';
// One crisp, independently rendered artwork per physical board tile.
// All labels are rasterized into the same UV map as the colored tile surface.
window.LifeTileArt=(()=>{
const colors={start:'#e7f7ed',job:'#ffdc66',income:'#a4e78b',cost:'#ffb5a6',happy:'#d6baf8',pay:'#a0e6d8',raise:'#ffdc66',family:'#d6baf8',house:'#ffe09a',invest:'#a6dcff',chance:'#ffe9a0',growth:'#a0e6d8',finish:'#ffcf62',treasure:'#ffd77e',transfer:'#ddc1fa',sport:'#a0dcfc',insurance:'#c4eaf2',fork:'#ffc67d',child:'#ffb7da'};
const cats={start:'START',job:'仕事',income:'収入',cost:'支出',happy:'幸福',pay:'給料',raise:'昇進',family:'暮らし',house:'住まい',invest:'投資',chance:'挑戦',growth:'資産',finish:'GOAL',treasure:'宝物',transfer:'転職',sport:'競技',insurance:'保険',fork:'分岐',child:'家族'};
const W=336,H=312;
function paint(c,e,i,w=W,h=H){
 c.save();c.scale(w/W,h/H);
 if(e[1]==='start'||e[1]==='finish'){
 const start=e[1]==='start',base=start?'#2077b5':'#ffcf62',ink=start?'#ffffff':'#473514';c.fillStyle=base;c.fillRect(0,0,W,H);
 c.strokeStyle=start?'#bdeeff':'#fff8d3';c.lineWidth=6;c.strokeRect(7,7,W-14,H-14);
 for(let y=0;y<2;y++)for(let x=0;x<12;x++){c.fillStyle=(x+y)%2?'#ffffff':start?'#174c76':'#4a432e';c.fillRect(18+x*25,20+y*19,25,19);c.fillRect(18+x*25,H-58+y*19,25,19)}
 c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.font='900 77px sans-serif';c.fillText(start?'START':'GOAL',W/2,137,W-24);c.font='800 30px sans-serif';c.fillText(start?'出発地点':'到着地点',W/2,205);c.restore();return;
 }
 const col=colors[e[1]]||'#fff4dc';c.fillStyle=col;c.fillRect(0,0,W,H);
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffffff25');g.addColorStop(.8,'#ffffff00');g.addColorStop(1,'#0000000b');c.fillStyle=g;c.fillRect(0,0,W,H);
 c.strokeStyle='#ffffffb0';c.lineWidth=4;c.strokeRect(6,6,W-12,H-12);
 c.textBaseline='middle';c.fillStyle='#244738';c.font='800 27px sans-serif';c.textAlign='left';c.fillText(String(i+1).padStart(2,'0'),17,31);c.textAlign='right';c.fillText(cats[e[1]]||'',W-17,31,160);
 const chars=Array.from(e[0]);let size=40,per=Math.floor((W-26)/size),rows=Math.ceil(chars.length/per);while(rows>4&&size>26){size-=2;per=Math.floor((W-26)/size);rows=Math.ceil(chars.length/per)}
 let lines=[];for(let k=0;k<chars.length;k+=per)lines.push(chars.slice(k,k+per).join(''));
 let lineH=Math.min(45,Math.max(28,size+3)),mid=150,top=mid-(lines.length-1)*lineH/2;c.font='800 '+size+'px sans-serif';c.textAlign='center';c.fillStyle='#163d2a';lines.slice(0,4).forEach((s,k)=>c.fillText(s+(k===3&&lines.length>4?'…':''),W/2,top+k*lineH,W-24));
 let amount=Engine.tileText(e);let af=amount.length>14?24:amount.length>9?29:36;c.font='900 '+af+'px sans-serif';c.fillStyle=e[1]==='cost'?'#963527':'#15553a';c.fillText(amount,W/2,H-34,W-26);
 c.restore();
}
function images(events){return events.map((e,i)=>{let cv=document.createElement('canvas');cv.width=W;cv.height=H;paint(cv.getContext('2d'),e,i);return cv})}
function atlas(events,size,reuse){let cv=reuse||document.createElement('canvas');if(cv.width!==size||cv.height!==size)cv.width=cv.height=size;const c=cv.getContext('2d');c.fillStyle='white';c.fillRect(0,0,size,size);let cols=12,rows=14,w=Math.floor(size/cols),h=Math.floor(size/rows),uv=[];events.forEach((e,i)=>{let x=i%cols*w,y=Math.floor(i/cols)*h;c.save();c.translate(x+3,y+3);paint(c,e,i,w-6,h-6);c.restore();uv.push([(x+4)/size,(y+4)/size,(x+w-4)/size,(y+h-4)/size])});let y=13*h;function sign(x,label,bg,fg){c.fillStyle=bg;c.fillRect(x,y,w,h*.5);c.fillStyle=fg;c.font='900 '+Math.floor(h*.30)+'px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(label,x+w/2,y+h*.25,w-10);return [(x+3)/size,(y+3)/size,(x+w-3)/size,(y+h*.5-3)/size]}return {canvas:cv,uv,goal:sign(0,'GOAL','#f6d16b','#21474a'),start:sign(w,'START','#2477b2','#ffffff')}}

function triangle(c,img,s0,s1,s2,p0,p1,p2){let x=s0[0],y=s0[1],u=s1[0]-x,v=s1[1]-y,r=s2[0]-x,t=s2[1]-y,det=u*t-v*r;if(Math.abs(det)<.001)return;let X=p1[0]-p0[0],Y=p1[1]-p0[1],R=p2[0]-p0[0],T=p2[1]-p0[1];let a=(X*t-R*v)/det,b=(Y*t-T*v)/det,d=(R*u-X*r)/det,e=(T*u-Y*r)/det;
 c.save();c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);c.closePath();c.clip();c.transform(a,b,d,e,p0[0]-a*x-d*y,p0[1]-b*x-e*y);c.drawImage(img,0,0);c.restore()}
function draw(c,img,pairs){if(!pairs||pairs.length<2)return;let n=pairs.length-1;for(let j=0;j<n;j++){let [a,b]=pairs[j],[d,e]=pairs[j+1];if([a,b,d,e].some(p=>p[2]<.32))continue;let y=(1-j/n)*img.height,Y=(1-(j+1)/n)*img.height,w=img.width;triangle(c,img,[w,y],[0,y],[0,Y],a,b,e);triangle(c,img,[w,y],[0,Y],[w,Y],a,e,d)}}
return {colors,paint,images,atlas,draw};
})();

'use strict';
// Shared pointer navigation for both renderers. Pinch scales around the current view.
window.lifeGestures=function(canvas,controls){
 const pointers=new Map();let tap=null,base=null,held=false;
 const center=()=>{let [a,b]=[...pointers.values()];return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}:{...a,d:0}};
 canvas.style.touchAction='none';
 function reset(){base=pointers.size?center():null}
 canvas.addEventListener('pointerdown',e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===1){tap={x:e.clientX,y:e.clientY};held=false}else{tap=null;held=true}reset()});
 canvas.addEventListener('pointermove',e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});let nxt=center();if(!base){base=nxt;return}if(pointers.size>=2){if(base.d>8&&nxt.d>8)controls.scale(nxt.d/base.d);controls.drag(nxt.x-base.x,nxt.y-base.y,true);held=true}else{if(tap&&Math.hypot(nxt.x-tap.x,nxt.y-tap.y)>5)held=true;if(held)controls.drag(nxt.x-base.x,nxt.y-base.y,false)}base=nxt});
 function end(e,cancel){if(!pointers.has(e.pointerId))return;if(!cancel&&!held&&tap&&pointers.size===1)controls.tap(e.clientX,e.clientY);pointers.delete(e.pointerId);if(!pointers.size){tap=null;held=false}reset()}
 canvas.addEventListener('pointerup',e=>end(e,false));canvas.addEventListener('pointercancel',e=>end(e,true));canvas.addEventListener('wheel',e=>{e.preventDefault();controls.scale(Math.exp(-e.deltaY*.0018))},{passive:false});
};
// Projected, screen-space vector lettering. Preserve actual glyph proportions
// instead of stretching a pre-rendered bitmap along steep perspective.
window.lifeTileLettering=function(c,pts,event,index,summary,W,H){
 if(pts.length!==4||pts.some(p=>p[2]<.35)||pts.every(p=>p[0]<0)||pts.every(p=>p[0]>W)||pts.every(p=>p[1]<0)||pts.every(p=>p[1]>H))return;
 const [a,b,d,e]=pts,xc=pts.reduce((s,p)=>s+p[0]/4,0),yc=pts.reduce((s,p)=>s+p[1]/4,0);
 let ax=b[0]-a[0]+d[0]-e[0],ay=b[1]-a[1]+d[1]-e[1],bx=e[0]-a[0]+d[0]-b[0],by=e[1]-a[1]+d[1]-b[1];
 if(Math.abs(ax)/Math.max(1,Math.hypot(ax,ay))<Math.abs(bx)/Math.max(1,Math.hypot(bx,by))*.86){ax=bx;ay=by}
 let angle=Math.atan2(ay,ax);if(angle>Math.PI/2)angle-=Math.PI;if(angle<-Math.PI/2)angle+=Math.PI;
 const cs=Math.cos(angle),sn=Math.sin(angle),local=pts.map(p=>[(p[0]-xc)*cs+(p[1]-yc)*sn,-(p[0]-xc)*sn+(p[1]-yc)*cs]);
 // A conservative inscribed text rectangle in the projected tile.
 let w=(Math.max(...local.map(p=>p[0]))-Math.min(...local.map(p=>p[0])))*.80, h=(Math.max(...local.map(p=>p[1]))-Math.min(...local.map(p=>p[1])))*.69;
 if(w<10||h<7)return;
 c.save();c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.clip();c.translate(xc,yc);c.rotate(angle);c.textBaseline='middle';c.textAlign='center';c.fillStyle='#244739';c.lineJoin='round';
 const num=String(index+1).padStart(2,'0'),amount=summary(event);
 if(w<34||h<22){c.font='700 '+Math.min(11,Math.max(7,Math.min(w*.47,h*.72)))+'px sans-serif';c.fillText(num,0,0);c.restore();return}
 if(w<56||h<35){c.font='700 '+Math.min(12,Math.max(8,Math.min(w*.16,h*.4)))+'px sans-serif';c.fillText(num,0,-h*.22);c.fillText(amount,0,h*.22,w);c.restore();return}
 let size=Math.max(9,Math.min(20,h*.24,w*.14)),per=Math.max(4,Math.floor(w/size)),chars=Array.from(event[0]),lines=[];
 for(let j=0;j<chars.length;j+=per)lines.push(chars.slice(j,j+per).join(''));
 if(lines.length>3){size=Math.max(8,Math.min(size,w/Math.ceil(chars.length/3)));per=Math.max(4,Math.floor(w/size));lines=[];for(let j=0;j<chars.length;j+=per)lines.push(chars.slice(j,j+per).join(''))}
 let count=Math.min(3,lines.length);size=Math.min(size,h/(count+2));let total=(count+2)*size*1.06,y=-total/2+size*.55;
 c.font='700 '+Math.max(8,size*.76)+'px sans-serif';c.fillStyle='#355845';c.fillText(num,0,y);
 c.font='700 '+Math.max(8,size)+'px sans-serif';c.fillStyle='#1e4634';for(let k=0;k<count;k++)c.fillText(lines[k]+(k===2&&lines.length>3?'…':''),0,y+(k+1)*size*1.06,w);
 c.font='800 '+Math.max(8,size*.92)+'px sans-serif';c.fillStyle=event[1]==='cost'?'#94362b':'#14583a';c.fillText(amount,0,y+(count+1)*size*1.06,w);c.restore();
};

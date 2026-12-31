/* Original, game-inspired cover illustration drawn with Canvas. No external assets. */
(() => {
'use strict';
const c=document.getElementById('cover'),x=c.getContext('2d');if(!x)return;
const C={cyan:'#77f8fa',pink:'#ff548f',orange:'#ffae62',violet:'#b59aff'};
function circle(cx,cy,r,stroke,alpha=1,w=2){x.globalAlpha=alpha;x.strokeStyle=stroke;x.lineWidth=w;x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.stroke();x.globalAlpha=1}
function glow(cx,cy,r,col,alpha=1){let g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,col+'aa');g.addColorStop(.3,col+'55');g.addColorStop(1,col+'00');x.globalAlpha=alpha;x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);x.globalAlpha=1}
function polygon(cx,cy,r,n,ang,col){glow(cx,cy,r*3,col,.75);x.beginPath();for(let i=0;i<n;i++){let a=ang+Math.PI*2*i/n,px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath();x.fillStyle=col+'25';x.fill();x.lineWidth=2.2;x.strokeStyle=col;x.stroke();x.fillStyle=col;x.fillRect(cx-2,cy-2,4,4)}
function draw(){let w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;let d=Math.min(devicePixelRatio||1,2);c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);let g=x.createRadialGradient(w*.53,h*.5,0,w*.53,h*.5,w*.8);g.addColorStop(0,'#1e3049');g.addColorStop(.56,'#101b2d');g.addColorStop(1,'#090e19');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#31425b62';x.lineWidth=.8;for(let i=0;i<w;i+=29){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<h;i+=29){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}x.strokeStyle='#65e4f44d';x.strokeRect(11,11,w-22,h-22);
const unit=Math.min(w/540,h/280),px=w*.63,py=h*.45,ex=w*.46,ey=h*.57;
[[.11,.26,12,4,C.pink],[.22,.73,16,6,C.violet],[.36,.28,9,3,C.orange],[.78,.77,11,4,C.pink],[.86,.32,15,6,C.violet],[.92,.60,10,3,C.orange],[.57,.82,10,4,C.pink]].forEach(([a,b,r,n,col],i)=>polygon(w*a,h*b,r*unit,n,i*.9,col));
for(let i=0;i<4;i++){circle(ex,ey,(i*14+26)*unit,i%2?C.orange:C.pink,.6-i*.1,2);glow(ex,ey,(65+i*4)*unit,C.pink,.25)}
let seed=921;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
for(let i=0;i<72;i++){let a=rand()*Math.PI*2,r=(rand()**.7)*77*unit,cx=ex+Math.cos(a)*r,cy=ey+Math.sin(a)*r,co=[C.pink,C.orange,'#fff',C.cyan][i%4];x.strokeStyle=co;x.globalAlpha=.45+rand()*.5;x.lineWidth=(1+rand()*2)*unit;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*rand()*12*unit,cy+Math.sin(a)*rand()*12*unit);x.stroke()}x.globalAlpha=1;
x.save();x.globalCompositeOperation='lighter';glow(ex,ey,72*unit,C.pink,.9);glow(ex,ey,24*unit,'#ffffff',.65);x.restore();let ang=Math.atan2(py-ey,px-ex);x.save();x.translate(px,py);x.rotate(ang);let trail=x.createLinearGradient(0,0,-115*unit,0);trail.addColorStop(0,'#b4ffffcc');trail.addColorStop(.3,'#35e8ff70');trail.addColorStop(1,'#35e8ff00');x.fillStyle=trail;x.beginPath();x.moveTo(8*unit,0);x.lineTo(-20*unit,-13*unit);x.lineTo(-115*unit,0);x.lineTo(-20*unit,13*unit);x.closePath();x.fill();glow(0,0,46*unit,C.cyan,.85);x.beginPath();x.moveTo(20*unit,0);x.lineTo(-10*unit,-12*unit);x.lineTo(-5*unit,0);x.lineTo(-10*unit,12*unit);x.closePath();x.fillStyle='#e8ffff';x.fill();x.strokeStyle=C.cyan;x.lineWidth=2.5;x.stroke();x.restore();circle(px,py,27*unit,C.cyan,.45,1.4)
}
new ResizeObserver(draw).observe(c);draw();
})();

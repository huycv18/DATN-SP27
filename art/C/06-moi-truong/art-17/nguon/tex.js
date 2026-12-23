// Texture lặp: mọi hình vẽ lại ở các ô kề nên mép nối liền.
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
function wrap(g,w,h,vert,f){for(const dx of[-w,0,w])for(const dy of vert?[-h,0,h]:[0]){g.save();g.translate(dx,dy);f(g);g.restore()}}
const P=(g,p,c)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()};
const RC=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
// tấm vỏ: khe tối, mặt tấm, góc vát chéo cho dáng cắt mảng
function plate(g,x,y,w,h,c,o={}){const k=o.k||0,s=3;x+=s;y+=s;w-=2*s;h-=2*s;
 P(g,[[x+k,y],[x+w,y],[x+w,y+h-k],[x+w-k,y+h],[x,y+h],[x,y+k]],c)}
function bolts(g,pts,c,r=4){g.fillStyle=c;for(const[x,y]of pts){g.beginPath();g.moveTo(x-r,y);g.lineTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.fill()}}
function scratch(g,x,y,dx,dy,t,c){const l=Math.hypot(dx,dy),nx=-dy/l*t,ny=dx/l*t;P(g,[[x,y],[x+dx*.4+nx,y+dy*.4+ny],[x+dx,y+dy],[x+dx*.5-nx,y+dy*.5-ny]],c)}

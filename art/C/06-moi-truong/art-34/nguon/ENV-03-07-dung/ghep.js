// Ghép cảnh thử 1920 x 1080 đúng góc isometric (45, 45, 0), 108 px mỗi u màn hình
const L=s=>new Promise((r,x)=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const K=76.37,Q=54;
function nho(im,h){let w=im.width,H=im.height,s=im;while(H/2>h){const c=document.createElement('canvas');c.width=w=Math.round(w/2);c.height=H=Math.round(H/2);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,0,0,w,H);s=c}return s}
async function ghep(cv,o={}){const [T,S,A,NI,NE,VI]=await Promise.all(['ENV-03_top_a.png','ENV-03_side_a.png','ENV-07_a.png','niamh.png','ENV-01.png','viet.png'].map(L));
const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#14172B';g.fillRect(0,0,1920,1080);
if(NE&&o.nen!==0)g.drawImage(NE,o.nx||0,o.ny||0,1920,1080,0,0,1920,1080);
const sc=(x,z,h=0)=>[960+(x-z)*K,540-(x+z)*Q-h*K];
const lat=(im,sang,w,h)=>{const c=document.createElement('canvas');c.width=w*216;c.height=h*216;const q=c.getContext('2d');for(let y=0;y<c.height;y+=im.height)for(let x=0;x<c.width;x+=im.width)q.drawImage(im,x,y);if(sang<1){q.globalCompositeOperation='multiply';const v=Math.round(sang*255);q.fillStyle=`rgb(${v},${v},${v})`;q.fillRect(0,0,c.width,c.height)}return c};
const mat=(im,sang,p,ex,ey,w,h)=>{g.save();g.setTransform(ex[0]/216,ex[1]/216,ey[0]/216,ey[1]/216,p[0],p[1]);g.drawImage(lat(im,sang,w,h),0,0);g.restore()};
const hop=(x,z,w,d,h)=>{mat(T,1,sc(x,z+d,h),[K,-Q],[K,Q],w,d);mat(S,.82,sc(x,z+d,h),[K,Q],[0,K],d,h);mat(S,.56,sc(x,z,h),[K,-Q],[0,K],w,h);
 g.strokeStyle='#0A0D22';g.lineWidth=2;g.lineJoin='round';g.beginPath();[[x,z+d,h],[x+w,z+d,h],[x+w,z,h],[x+w,z,0],[x,z,0],[x,z+d,0]].forEach((p,i)=>{const s=sc(...p);i?g.lineTo(...s):g.moveTo(...s)});g.closePath();g.stroke();
 g.lineWidth=1;g.beginPath();g.moveTo(...sc(x,z,h));g.lineTo(...sc(x,z,0));g.stroke()};
const da=(x,z,r)=>{const m=r/4,p=sc(x,z),s=nho(A,A.height*m);g.drawImage(s,p[0]-A.width*m/2,p[1]-(A.height-332)*m,A.width*m,A.height*m)};
const nguoi=(im,x,y,h,t,b)=>{const H=im.height*h/(b-t),W=im.width*H/im.height,s=nho(im,H);g.drawImage(s,x-W/2,y-H*b/im.height,W,H)};
o.canh({hop,da,nguoi,sc,NI,VI,g});window.XONG=1}

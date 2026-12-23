const IM={};async function load(ks){await Promise.all(ks.map(k=>new Promise((r,j)=>{const i=new Image();i.onload=()=>{IM[k]=i;r()};i.onerror=j;i.src='sprite-'+({v30:'viet-slot30',n30:'niamh-slot30',v3:'viet-slot3',n3:'niamh-slot3',vL:'viet-co-net',nL:'niamh-co-net'})[k]+'.png'})))}
// thu nho tung nac 2 lan. h = px moi 1u
function spr(k,u){let c=IM[k],w=2400,h=2260;const s=u/1728;while(w*.5>2400*s){const d=document.createElement('canvas');d.width=w=Math.round(w/2);d.height=h=Math.round(h/2);const x=d.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,w,h);c=d}
 const d=document.createElement('canvas');d.width=Math.round(2400*s);d.height=Math.round(2260*s);const x=d.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,d.width,d.height);return d}
const putS=(x,k,u,cx,cy)=>{const s=spr(k,u);x.drawImage(s,Math.round(cx-s.width/2),Math.round(cy-s.height/2));return s};
const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,Y=(r,g,b)=>.2126*lin(r)+.7152*lin(g)+.0722*lin(b);
function gray(d){for(let i=0;i<d.length;i+=4){const y=Y(d[i],d[i+1],d[i+2]),v=255*(y<=.0031308?12.92*y:1.055*y**(1/2.4)-.055);d[i]=d[i+1]=d[i+2]=v}}

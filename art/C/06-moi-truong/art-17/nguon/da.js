// Dựng khối đá vát mặt phẳng: hợp nhiều bao lồi, chiếu isometric, tô phẳng theo mặt, z-buffer.
const U=216, KX=U*Math.SQRT1_2, KY=U/2, KH=U*Math.SQRT1_2; // px mỗi u trong file
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],
cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nor=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
// điểm = [x, h, z]
function hull(P){const F=[],n=P.length;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++){
  let N=cross(sub(P[j],P[i]),sub(P[k],P[i]));if(Math.hypot(...N)<1e-6)continue;N=nor(N);
  let p=0,m=0;for(let q=0;q<n;q++){const d=dot(N,sub(P[q],P[i]));if(d>1e-5)p++;else if(d<-1e-5)m++;if(p&&m)break}
  if(p&&m)continue;if(p)N=N.map(v=>-v);F.push({t:[P[i],P[j],P[k]],n:N})}
 return F}
const proj=p=>[(p[0]-p[2])*KX,-(p[0]+p[2])*KY-p[1]*KH],depth=p=>-.5*p[0]-.5*p[2]+Math.SQRT1_2*p[1];
const LIGHT=nor([-.55,1.05,.30]);
// vòng điểm: tâm, bán kính, cao, số đỉnh, lệch góc, độ xô lệch
function ring(R,cx,cz,r,h,n,a0,jr,jh,tiltX=0,tiltZ=0){const o=[];for(let i=0;i<n;i++){const a=a0+(i+(R()-.5)*.45)/n*Math.PI*2,q=r*(1+(R()-.5)*jr);
 const x=Math.cos(a)*q,z=Math.sin(a)*q;o.push([cx+x,h+(R()-.5)*jh+x*tiltX+z*tiltZ,cz+z])}return o}
function hex(c){return[1,3,5].map(i=>parseInt(c.substr(i,2),16))}
function render(parts,ramp,o){const S=3,W=o.w*S,H=o.h*S,z=new Float32Array(W*H).fill(-1e9),id=new Int32Array(W*H),cols=[null];
 let bb=[1e9,1e9,-1e9,-1e9];const R=rng(o.seed||1);
 for(const P of parts){const F=hull(P.pts),pl=[];
  for(const f of F){if(-.5*f.n[0]-.5*f.n[2]+Math.SQRT1_2*f.n[1]<=1e-4)continue;
   let g=pl.find(q=>dot(q.n,f.n)>.9998);if(!g){const l=Math.max(0,dot(f.n,LIGHT));
     let k=Math.min(ramp.length-1,Math.max(0,l*ramp.length-.02))|0;const c=hex(ramp[k]),j=1+(R()-.5)*.09+(P.b||0);cols.push(c.map(v=>v*j));g={n:f.n,id:cols.length-1};pl.push(g)}
   const T=f.t.map(p=>{const q=proj(p);bb=[Math.min(bb[0],q[0]),Math.min(bb[1],q[1]),Math.max(bb[2],q[0]),Math.max(bb[3],q[1])];return[(q[0]+o.w/2)*S,(q[1]+o.h-o.anchor)*S,depth(p)]});
   const[A,B,C]=T,den=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);if(Math.abs(den)<1e-6)continue;
   const x0=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),x1=Math.min(W-1,Math.ceil(Math.max(A[0],B[0],C[0]))),y0=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),y1=Math.min(H-1,Math.ceil(Math.max(A[1],B[1],C[1])));
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const a=((B[1]-C[1])*(x-C[0])+(C[0]-B[0])*(y-C[1]))/den,b=((C[1]-A[1])*(x-C[0])+(A[0]-C[0])*(y-C[1]))/den,c=1-a-b;
     if(a<-1e-4||b<-1e-4||c<-1e-4)continue;const d=a*A[2]+b*B[2]+c*C[2],i=y*W+x;if(d>z[i]){z[i]=d;id[i]=g.id}}}}
 gopVun(id,W,H,(o.min||0)*S*S);
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),e=(o.edge??2)*S|0;
 const lum=cols.map(c=>c?c[0]*.3+c[1]*.59+c[2]*.11:0);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,k=id[i];if(!k)continue;let c=cols[k],m=1;
  // cạnh vát: mặt sáng hơn có mép sáng mảnh ở phía dưới, phải
  for(const j of[i+e*W,i+e,i+e*W+e]){const q=id[j];if(q&&q!==k&&lum[k]>lum[q]+6&&z[i]>z[j]-1.2){m=o.edgeGain??1.13;break}}
  im.data[i*4]=c[0]*m;im.data[i*4+1]=c[1]*m;im.data[i*4+2]=c[2]*m;im.data[i*4+3]=255}
 cx.putImageData(im,0,0);
 const out=document.createElement('canvas');out.width=o.w;out.height=o.h;const g=out.getContext('2d');g.imageSmoothingQuality='high';
 const half=document.createElement('canvas');half.width=o.w;half.height=o.h;g.drawImage(cv,0,0,o.w,o.h);
 return{out,bb}}
// Gộp mảnh vụn: vùng cùng mặt nhỏ hơn `min` px (ở cỡ 3x) nhận mặt kề nhiều nhất.
function gopVun(id,W,H,min){const seen=new Uint8Array(W*H),st=[];for(let s=0;s<W*H;s++){if(!id[s]||seen[s])continue;const k=id[s],reg=[s],nb={};seen[s]=1;st.push(s);
 while(st.length){const i=st.pop();for(const j of[i-1,i+1,i-W,i+W]){const q=id[j];if(q===k){if(!seen[j]){seen[j]=1;reg.push(j);st.push(j)}}else if(q)nb[q]=(nb[q]||0)+1}}
 if(reg.length<min){const b=Object.entries(nb).sort((a,b)=>b[1]-a[1])[0];if(b)for(const i of reg)id[i]=+b[0]}}}

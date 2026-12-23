// Vỏ tàu vỡ lặp được: chia tấm lệch cỡ trên lưới vòng, góc tấm xô lệch, chỗ hỏng khoét thật để lộ khung.
const U0=108;
function prng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Chia lưới nc x nr thành chữ nhật, không đường nào thẳng quá maxRun ô. vert: có lặp theo chiều dọc không.
function chia(nc,nr,vert,seed,sizes,maxRun){
 for(let s=seed;s<seed+8000;s++){const R=prng(s),o=Array.from({length:nr},()=>Array(nc).fill(-1)),L=[];let ok=true;
  for(let y=0;y<nr&&ok;y++)for(let x=0;x<nc&&ok;x++){if(o[y][x]>=0)continue;let done=false;const S=[...sizes].sort(()=>R()-.5);
   for(const[w,h]of S){if(!vert&&y+h>nr)continue;const ox=x===0?-(R()*w|0):0,oy=vert&&y===0?-(R()*h|0):0;let free=true;
    for(let j=0;j<h&&free;j++)for(let i=0;i<w;i++){if(o[(y+oy+j+nr)%nr][(x+ox+i+nc)%nc]>=0){free=false;break}}
    if(!free)continue;for(let j=0;j<h;j++)for(let i=0;i<w;i++)o[(y+oy+j+nr)%nr][(x+ox+i+nc)%nc]=L.length;L.push({x:x+ox,y:y+oy,w,h});done=true;break}
   if(!done)ok=false}
  if(!ok)continue;
  let bad=false;for(let y=vert?0:1;y<nr&&!bad;y++){let c=0;for(let x=0;x<nc;x++)if(o[y][x]!==o[(y-1+nr)%nr][x])c++;if(c>maxRun[0])bad=true}
  for(let x=0;x<nc&&!bad;x++){let c=0;for(let y=0;y<nr;y++)if(o[y][x]!==o[y][(x-1+nc)%nc])c++;if(c>maxRun[1])bad=true}
  if(!bad)return{L,s}}
 return null}
// Đa giác từng tấm: góc của mọi tấm nằm trên cạnh đều thành đỉnh chung nên các tấm khớp nhau
function tam(L,nc,nr,vert,seed,jit,topFlat){const R=prng(seed),V={};const key=(x,y)=>((x%nc)+nc)%nc+','+(vert?((y%nr)+nr)%nr:y);
 for(const p of L)for(const[a,b]of[[0,0],[p.w,0],[0,p.h],[p.w,p.h]]){const k=key(p.x+a,p.y+b);if(!V[k])V[k]=[(R()-.5)*2*jit,(!vert&&p.y+b===0)?0:(R()-.5)*2*jit]}
 const pt=(x,y)=>{const v=V[key(x,y)];return v?[x*U0+v[0],y*U0+v[1]]:null};
 return L.map(p=>{const q=[];for(let i=0;i<p.w;i++)q.push(pt(p.x+i,p.y));for(let j=0;j<p.h;j++)q.push(pt(p.x+p.w,p.y+j));for(let i=p.w;i>0;i--)q.push(pt(p.x+i,p.y+p.h));for(let j=p.h;j>0;j--)q.push(pt(p.x,p.y+j));return q.filter(Boolean)})}
const tamCuc=p=>p.reduce((a,q)=>[a[0]+q[0]/p.length,a[1]+q[1]/p.length],[0,0]);
// co đa giác vào trong s px theo pháp tuyến cạnh
function co(p,s){const n=p.length;return p.map((q,i)=>{const a=p[(i+n-1)%n],b=p[(i+1)%n];const n1=nn(a,q),n2=nn(q,b);const k=s/Math.max(.35,1+n1[0]*n2[0]+n1[1]*n2[1]);return[q[0]+(n1[0]+n2[0])*k,q[1]+(n1[1]+n2[1])*k]})}
const nn=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l,(b[0]-a[0])/l]};
const path=(g,p)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()};
const doi=(p,dx,dy)=>p.map(q=>[q[0]+dx,q[1]+dy]);
// Chỗ hỏng: [x, y, dài, rộng, góc độ, loại] loại: 'rach' vết rách thon, 'lo' lỗ mép gãy, 'mang' mất một mảng gần vuông
function hong([x,y,a,b,deg,loai],R){const n=loai==='mang'?0:loai==='rach'?12:10,c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180);let q=[];
 if(loai==='mang'){q=[[-.5,-.42],[-.12,-.5],[-.06,-.38],[.46,-.5],[.5,.08],[.38,.16],[.44,.46],[.02,.5],[-.06,.4],[-.44,.48],[-.5,.1],[-.4,.02]].map(v=>[v[0]*a+(R()-.5)*a*.08,v[1]*b+(R()-.5)*b*.08])}
 else for(let i=0;i<n;i++){const t=(i+(R()-.5)*.5)/n*Math.PI*2,k=loai==='rach'?(i%2?1:.62):(.78+R()*.34);const cx=Math.cos(t),sy=Math.sin(t);
  q.push(loai==='rach'?[cx*a/2,sy*b/2*k+(Math.sin(t*3+x)*b*.12)]:[Math.sign(cx)*Math.abs(cx)**.8*a/2*k,Math.sign(sy)*Math.abs(sy)**.8*b/2*k])}
 return q.map(v=>[x+v[0]*c-v[1]*s,y+v[0]*s+v[1]*c])}
// Chọn chỗ hỏng ở góc tấm, nơi vỏ dễ bong nhất, cách nhau từ minD px, trên lưới vòng.
function choHong(T,W,H,vert,seed,n,minD,yMin,yMax){const R=prng(seed);let best=[],diem=-1;
 for(let t=0;t<300;t++){const c=T.flat().map(q=>[((q[0]%W)+W)%W,vert?((q[1]%H)+H)%H:q[1]]).filter(q=>q[1]>=yMin&&q[1]<=yMax).sort(()=>R()-.5),o=[];
  for(const q of c){if(o.length<n&&o.every(p=>{let dx=Math.abs(p[0]-q[0]),dy=Math.abs(p[1]-q[1]);dx=Math.min(dx,W-dx);if(vert)dy=Math.min(dy,H-dy);return Math.hypot(dx,dy)>=minD}))o.push(q)}
  const vat=o.filter(q=>q[0]<45||q[0]>W-45).length,vd=vert?o.filter(q=>q[1]<40||q[1]>H-40).length:1,s=o.length+Math.min(1,vat)*1.5+Math.min(1,vd)*1.5;if(s>diem){diem=s;best=o}}
 return best}
const MAU=[
 [[-.5,-.42],[-.12,-.5],[-.06,-.38],[.46,-.5],[.5,.08],[.36,.16],[.44,.46],[.02,.5],[-.06,.36],[-.44,.48],[-.5,.1],[-.38,.02]],
 [[-.5,-.4],[-.05,-.5],[.5,-.38],[.44,-.02],[.2,.04],[.16,.3],[-.02,.36],[-.08,.5],[-.42,.44],[-.36,.1],[-.5,.02]],
 [[-.46,-.3],[-.2,-.44],[.1,-.36],[.14,-.5],[.5,-.42],[.46,.1],[.3,.2],[.32,.5],[-.04,.42],[-.1,.2],[-.5,.26]],
 [[-.5,-.2],[-.18,-.34],[.2,-.3],[.5,-.46],[.44,-.06],[.16,.08],[.1,.3],[-.22,.24],[-.3,.42],[-.46,.36]]];
function manh([x,y],k,a,b,deg,R){const c=Math.cos(deg*Math.PI/180),s=Math.sin(deg*Math.PI/180),f=k%2?-1:1;
 return MAU[k%4].map(v=>{const u=(v[0]*f+(R()-.5)*.08)*a,w=(v[1]+(R()-.5)*.08)*b;return[x+u*c-w*s,y+u*s+w*c]})}
// Kéo lùi vài đỉnh của tấm về tâm để khe chỗ khít chỗ toác
function toac(p,R,ti,xa){const m=tamCuc(p);return p.map(q=>{if(R()>ti)return q;const dx=m[0]-q[0],dy=m[1]-q[1],l=Math.hypot(dx,dy),k=(.45+R()*.55)*xa;return[q[0]+dx/l*k,q[1]+dy/l*k]})}
// Vết nứt thon gãy khúc, chạy từ chỗ hỏng ra
function nut(x,y,deg,len,w,R){const q=[[x,y]];let a=deg*Math.PI/180;const n=4;for(let i=0;i<n;i++){a+=(i%2?-1:1)*(.35+R()*.4);const l=len/n*(.8+R()*.4);q.push([q[i][0]+Math.cos(a)*l,q[i][1]+Math.sin(a)*l])}
 const L=[],Rr=[];q.forEach((p,i)=>{const b=q[Math.min(n,i+1)],c=q[Math.max(0,i-1)],d=nn(c,b),t=w*(1-i/n);L.push([p[0]+d[0]*t,p[1]+d[1]*t]);Rr.unshift([p[0]-d[0]*t,p[1]-d[1]*t])});return[...L,...Rr]}
// Hàng đinh tán chạy dọc vài cạnh tấm, thưa và nhạt
function dinh(c,p,R,ti,mau){const q=co(p,17),n=q.length;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<90||R()>ti)continue;const k=Math.round(l/46);
 for(let j=0;j<=k;j++){const x=a[0]+(b[0]-a[0])*j/k,y=a[1]+(b[1]-a[1])*j/k;P(c,[[x-4,y-2],[x-2,y-4],[x+2,y-4],[x+4,y-2],[x+4,y+2],[x+2,y+4],[x-2,y+4],[x-4,y+2]],mau)}}}

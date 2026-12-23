// Ba biến thể xác tàu a, b, c cùng một mép. Tấm chạm mép ô bị khóa giống hệt nhau, phần giữa chia lại theo từng bản.
const W=864;
const rnd=(...k)=>{let h=2166136261;for(const c of k.join('|'))h=Math.imul(h^c.charCodeAt(0),16777619);return prng(h)()};
const CO=[[3,2],[2,3],[2,2],[3,1],[1,3],[2,1],[1,2],[4,2],[2,4],[3,3]];
// tấm chạm mép ô: khóa
const cham=(p,nc,nr,vert)=>p.x<=0||p.x+p.w>=nc||(vert&&(p.y<=0||p.y+p.h>=nr));
// lấp phần còn trống bằng cách chia khác, có thể ép trước vài tấm
function lap(khoa,nc,nr,vert,seed,ep=[],maxRun=[5,5]){
 for(let s=seed;s<seed+20000;s++){const R=prng(s),o=Array.from({length:nr},()=>Array(nc).fill(-1)),L=[];let ok=true;
  const dat=p=>{for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const y=(p.y+j+nr)%nr,x=(p.x+i+nc)%nc;if(o[y][x]>=0)ok=false;o[y][x]=L.length}L.push(p)};
  khoa.forEach(dat);ep.forEach(dat);if(!ok)return null;
  for(let y=0;y<nr&&ok;y++)for(let x=0;x<nc&&ok;x++){if(o[y][x]>=0)continue;let done=false;
   for(const[w,h]of[...CO].sort(()=>R()-.5)){if(x+w>nc||y+h>nr)continue;let f=true;for(let j=0;j<h&&f;j++)for(let i=0;i<w;i++)if(o[y+j][x+i]>=0){f=false;break}
    if(f){dat({x,y,w,h});done=true;break}}
   if(!done)ok=R()<.25?(dat({x,y,w:1,h:1}),true):false}
  if(!ok)continue;let bad=false;
  for(let y=vert?0:1;y<nr;y++){let c=0,m=0;for(let x=0;x<2*nc;x++){c=o[y][x%nc]!==o[(y-1+nr)%nr][x%nc]?c+1:0;m=Math.max(m,c)}if(m>maxRun[0])bad=true}
  for(let x=0;x<nc;x++){let c=0,m=0;for(let y=0;y<(vert?2:1)*nr;y++){c=o[y%nr][x]!==o[y%nr][(x-1+nc)%nc]?c+1:0;m=Math.max(m,c)}if(m>maxRun[1])bad=true}
  if(!bad)return{L,s}}
 return null}
// tìm cách chia gốc: tấm khóa không lấn vào 4 x 4 ô giữa (432 px), không khe nào nằm đúng mép ô quá dài
function goc(nc,nr,vert,seed,mepMax,trongMin){for(let s=seed;s<seed+3000;s+=1){const r=chia(nc,nr,vert,s*7919,[[3,2],[2,3],[2,2],[4,2],[2,4],[3,1],[1,3],[1,2],[2,1]],vert?[6,6]:[7,3]);if(!r)continue;
  const K=r.L.filter(p=>cham(p,nc,nr,vert));let ok=true,ph=0,mx=0,my=0;
  for(const p of K){ph+=p.w*p.h;if(p.x===0||p.x+p.w===nc)mx+=p.h;if(vert&&(p.y===0||p.y+p.h===nr))my+=p.w;
   for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const x=(p.x+i+nc)%nc,y=(p.y+j+nr)%nr;if(x>=2&&x<=5&&(!vert||(y>=2&&y<=5)))ok=false}}
  if(ok&&mx<=mepMax*2&&my<=mepMax*2&&nc*nr-ph>=trongMin)return{K,s,ph,mx,my}}return null}
// đỉnh xô lệch theo vị trí chứ không theo thứ tự, nên mép ba bản trùng nhau
function dinhTam(L,nc,nr,vert,seed,jit){const C=new Set,m=(a,n)=>((a%n)+n)%n,key=(x,y)=>m(x,nc)+','+(vert?m(y,nr):y);
 for(const p of L)for(const[a,b]of[[0,0],[p.w,0],[0,p.h],[p.w,p.h]])C.add(key(p.x+a,p.y+b));
 const pt=(x,y)=>{const k=key(x,y);return C.has(k)?[x*U0+(rnd(k,seed)-.5)*2*jit,y*U0+(!vert&&y===0?0:(rnd(k,seed,'y')-.5)*2*jit)]:null};
 return L.map(p=>{const q=[];for(let i=0;i<p.w;i++)q.push(pt(p.x+i,p.y));for(let j=0;j<p.h;j++)q.push(pt(p.x+p.w,p.y+j));for(let i=p.w;i>0;i--)q.push(pt(p.x+i,p.y+p.h));for(let j=p.h;j>0;j--)q.push(pt(p.x,p.y+j));
  return{...p,q:q.filter(Boolean),goc:[pt(p.x,p.y),pt(p.x+p.w,p.y),pt(p.x+p.w,p.y+p.h),pt(p.x,p.y+p.h)],id:m(p.x,nc)+'_'+m(p.y,nr)+'_'+p.w+'_'+p.h}})}
const xoay=(p,a,dx=0,dy=0,m=tamCuc(p))=>p.map(v=>{const x=v[0]-m[0],y=v[1]-m[1];return[m[0]+x*Math.cos(a)-y*Math.sin(a)+dx,m[1]+x*Math.sin(a)+y*Math.cos(a)+dy]});
const KT=[{x:-2,y:-1,w:4,h:2},{x:2,y:-2,w:2,h:4},{x:4,y:-1,w:2,h:3},{x:-2,y:1,w:3,h:2},{x:-1,y:3,w:2,h:3},{x:-1,y:6,w:3,h:1}]; // goc(8,8) s=97
const KS=[{x:-1,y:0,w:3,h:1},{x:-1,y:1,w:2,h:2},{x:-2,y:3,w:3,h:1}]; // goc(8,4) s=17
// Vết rách dài: đường gãy khúc có răng, bề rộng đổi dọc theo đường
function rach(pts,rong,R){const A=[],B=[];for(let i=0;i<pts.length;i++){const d=nn(pts[Math.max(0,i-1)],pts[Math.min(pts.length-1,i+1)]),r=rong[i]/2;
  A.push([pts[i][0]+d[0]*r*(.75+R()*.5),pts[i][1]+d[1]*r*(.75+R()*.5)]);B.unshift([pts[i][0]-d[0]*r*(.75+R()*.5),pts[i][1]-d[1]*r*(.75+R()*.5)]);
  if(i<pts.length-1&&rong[i]+rong[i+1]>50){const n=pts[i+1],t=.45+R()*.2,m=[pts[i][0]+(n[0]-pts[i][0])*t,pts[i][1]+(n[1]-pts[i][1])*t],k=(rong[i]+rong[i+1])/4;
   A.push([m[0]+d[0]*k*.45,m[1]+d[1]*k*.45]);B.unshift([m[0]-d[0]*k*1.35,m[1]-d[1]*k*1.35])}}
 return[...A,...B]}
// Lỗ mất cả tấm: theo hình tấm, chừa vài mẩu tôn còn dính ở góc và cạnh
function matTam(p,R,lui,mau=30){const q=co(p,lui),o=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=nn(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];
  const f=(s,v)=>o.push([a[0]+u[0]*s+t[0]*v,a[1]+u[1]*s+t[1]*v]);
  if(R()<.55){f(0,mau*.9);f(mau*.9,mau*.35)}else f(0,0);
  if(l>120){const s=l*(.35+R()*.3),v=mau*(.5+R()*.5);f(s-mau*.8,0);f(s-mau*.45,v);f(s+mau*.3,v*.7);f(s+mau*.55,0)}});return o}
const kc=(q,pts)=>Math.min(...pts.slice(1).map((b,i)=>{const a=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((q[0]-a[0])*dx+(q[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(a[0]+dx*t-q[0],a[1]+dy*t-q[1])}));
// chọn góc tấm trong vùng giữa ô để đặt lỗ, cách nhau và cách vết rách
function gocTam(T,x0,x1,y0,y1,n,minD,tranh,seed){const R=prng(seed);let best=[];const C=T.flatMap(p=>p.goc).filter(q=>q[0]>=x0&&q[0]<=x1&&q[1]>=y0&&q[1]<=y1&&(!tranh||kc(q,tranh)>=minD*.72));
 for(let t=0;t<200;t++){const o=[];for(const q of[...C].sort(()=>R()-.5))if(o.length<n&&o.every(p=>Math.hypot(p[0]-q[0],p[1]-q[1])>=minD))o.push(q);if(o.length>best.length)best=o}return best}
function ve(V,mat){const top=mat==='top',H=top?W:540,nr=top?8:4,[cv,g]=mk(W,H),[lv,l]=mk(W,H),[hv,h]=mk(W,H),w=(c,f)=>wrap(c,W,H,top,f);
 const M=top?{T:['#6482AF','#6381AD','#6684B1','#617FAC'],SEAM:'#48618F',WALL:'#4A6494',DEEP:'#25335F',RIB:'#3A4F80',RIB2:'#2C3D69',LT:'#7F9CC6',DUOI:'#33477A',DINH:'#50699A',VANH:'#6D8AB6',XUOC:'#7391BD',MON:'#5E7BA7'}
  :{T:['#6484BA','#6181B6','#6787BE','#5E7DB3'],SEAM:'#40578C',WALL:'#54709F',DEEP:'#1C2852',RIB:'#3A5089',RIB2:'#2A3B6C',LT:'#7C9CD0',DUOI:'#2C3F70',DINH:'#4A65A0',VANH:'#6C8CC0',XUOC:'#7898CE',MON:'#5876AB'};
 const R=prng({a:5,b:12,c:29}[V]+(top?0:40)),K=top?KT:KS;
 const EP=V!=='c'?[]:top?[{x:2,y:3,w:3,h:2,mat:1},{x:5,y:2,w:1,h:2,mat:1}]:[{x:3,y:0,w:2,h:2,mat:1},{x:5,y:1,w:1,h:1,mat:1}];
 const ly=lap(K,8,nr,top,{a:3,b:400,c:900}[V],EP,V==='c'&&top?[8,8]:top?[6,6]:[5,5]),T=dinhTam(ly.L,8,nr,top,top?5:9,top?15:16);
 T.forEach((p,i)=>{p.khoa=i<K.length;p.mat=!!p.mat;p.tone=M.T[rnd(p.id,'t')*4|0]});
 // 1 lòng tàu
 RC(g,0,0,W,H,M.DEEP);
 if(top){for(let i=0;i<12;i++)RC(g,i*72+10,0,14,W,M.RIB2);for(let i=0;i<9;i++){RC(g,0,i*96+30,W,20,M.RIB);RC(g,0,i*96+44,W,6,M.RIB2)}for(let i=0;i<4;i++)RC(g,i*216+60,0,22,W,M.RIB)}
 else w(g,c=>{for(const[x,b]of[[30,26],[132,16],[238,28],[330,16],[424,24],[540,18],[640,28],[748,16]])RC(c,x,0,b,H,x%4?M.RIB:M.RIB2);
  for(const p of[[[60,470],[230,370],[236,386],[66,488]],[[450,372],[630,500],[624,514],[444,388]],[[670,480],[860,392],[866,406],[676,496]]])P(c,p,M.RIB2);
  for(const[x,y,a]of[[250,126,170],[440,70,190],[500,262,180]])RC(c,x,y,a,16,M.RIB2)});
 // 2 vỏ. Chỉ tấm bên trong mới có khe toác
 RC(l,0,0,W,H,M.SEAM);const ho={a:.15,b:.32,c:.25}[V];
 w(l,c=>T.forEach(p=>{P(c,co(p.q,3),M.DUOI);const R2=prng(rnd(p.id,V)*1e9|0);P(c,p.khoa?co(p.q,3):toac(co(p.q,3),R2,ho,V==='a'?10:16),p.tone)}));
 // tấm bong lệch, chỉ ở b và c
 const nho=T.filter(p=>!p.khoa&&!p.mat&&p.w*p.h<=4&&p.w*p.h>1&&p.x>=1&&p.x+p.w<=7),bong=V==='a'?[]:nho.sort((a,b)=>rnd(a.id,'b',V)-rnd(b.id,'b',V)).slice(0,2);
 bong.forEach((p,k)=>{const q=xoay(co(p.q,5),[.05,-.055][k],top?4:0,top?-4:5);P(l,co(p.q,2),M.RIB2);P(l,doi(q,top?-5:0,6),M.SEAM);P(l,q,M.LT);P(l,doi(co(q,2),top?-1.5:0,1.5),p.tone)});
 w(l,c=>T.forEach(p=>{if(!bong.includes(p))dinh(c,p.goc,prng(rnd(p.id,'d')*1e9|0),.5,M.DINH)}));
 // mòn nhẹ: mảng sơn bong ở góc tấm bên trong, xước mảnh
 const mon=T.filter(p=>!p.khoa&&!p.mat&&!bong.includes(p)).slice(0,V==='a'?5:3);
 mon.forEach((p,k)=>{const q=co(p.q,5),i=k*2%q.length,a=q[i],b=q[(i+1)%q.length],z=q[(i+q.length-1)%q.length],t=(u,v,s)=>{const d=Math.hypot(v[0]-u[0],v[1]-u[1]);return[u[0]+(v[0]-u[0])/d*s,u[1]+(v[1]-u[1])/d*s]};
  const e=t(a,b,52+k*7),f=t(a,z,40+k*6),m=[(e[0]+f[0])/2,(e[1]+f[1])/2];P(l,[a,e,t(m,e,14),t(m,a,12),f],M.MON)});
 for(let k=0;k<(V==='a'?5:3);k++){const x=150+R()*470,y=(top?150:40)+R()*(top?540:220),s=R()<.5?1:-1;scratch(l,x,y,50+R()*45,s*(14+R()*20),1.8,M.XUOC)}
 // 3 chỗ hỏng, gọn trong 216 đến 648
 let L=[],MOI=[];
 if(V==='b'){const d=top?[[232,560],[300,520],[352,455],[430,436],[486,372],[560,340],[630,262]]:[[230,196],[300,186],[362,142],[440,150],[512,104],[580,98],[634,62]],r=top?[4,40,62,46,66,38,4]:[4,34,54,40,56,32,4];
  L.push(rach(d,r,R));
  gocTam(T,top?282:275,top?582:590,top?282:56,top?582:212,top?3:2,top?140:95,d,7).forEach((q,k)=>L.push(manh(q,k,top?[118,104,110][k]:[104,96][k],top?[84,78,88][k]:[70,66][k],[8,-14,96][k],R)))}
 if(V==='c')T.filter(p=>p.mat).forEach(p=>{let q=co(p.q,0);if(!top&&p.y===0)q=q.map(v=>[v[0],Math.max(v[1],24)]);L.push(matTam(q,R,7,p.w*p.h>3?34:20))});
 L.forEach(p=>P(l,co(p,-3),M.VANH));
 // mép dưới mặt bên: a gãy ít, b và c lởm chởm. Hai đầu giống nhau
 const D=V==='a'?[[0,430],[70,438],[96,424],[236,430],[262,446],[430,440],[452,420],[600,426],[626,444],[770,436],[800,428],[864,430]]
  :[[0,430],[70,438],[96,408],[150,420],[170,392],[262,398],[286,440],[352,430],[380,372],[470,384],[492,426],[560,418],[596,446],[668,436],[690,388],[770,396],[800,428],[864,430]];
 l.globalCompositeOperation='destination-out';L.forEach(p=>P(l,p,'#000'));if(!top)P(l,[...D,[W,H],[0,H]],'#000');
 // 4 bề dày vỏ
 L.forEach(p=>P(h,p,M.WALL));h.globalCompositeOperation='destination-out';L.forEach(p=>P(h,doi(p,top?-9:0,top?9:-9),'#000'));
 // 5 bản c: sườn lớn trong lỗ, vẽ trên lòng tàu
 if(V==='c'){const s=(x,y,a,b)=>{RC(g,x,y,a,b,M.RIB);if(a>b){RC(g,x,y,a,5,M.WALL);RC(g,x,y+b-6,a,6,M.RIB2)}else{RC(g,x,y,5,b,M.WALL);RC(g,x+a-6,y,6,b,M.RIB2)}};
  if(top){RC(g,205,210,455,345,M.DEEP);for(const x of[250,330,410,490,600])RC(g,x,210,12,345,M.RIB2);P(g,[[216,548],[232,560],[420,330],[404,320]],M.RIB2);s(210,392,330,30);s(372,300,30,260);s(210,486,330,18);s(530,300,130,26)}
  else{RC(g,316,0,340,232,M.DEEP);for(const x of[350,470,610])RC(g,x,0,12,232,M.RIB2);P(g,[[330,214],[344,224],[470,60],[456,50]],M.RIB2);s(316,112,340,24);s(414,0,28,232);s(566,60,20,172)}}
 g.drawImage(hv,0,0);g.drawImage(lv,0,0);return{cv,T,K,D}}

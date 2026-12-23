// Dung khoi vat mat, camera Unity Rotation (45,45,0) orthographic, z-buffer + bong cung
const U=108, S2=Math.SQRT1_2, SS=2;
const R=[S2,0,-S2], UP=[.5,S2,.5], F=[.5,-S2,.5];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]], mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return mul(a,1/l)};
const cam=(r,u,f)=>add(add(mul(R,r),mul(UP,u)),mul(F,f)); // huong theo man hinh -> the gioi
const LIGHT=norm(cam(-.55,.75,-.42));
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// ---- luoi: mang mat {p:[...], m:chat lieu, n}
function poly(planes,m,big=20){ // giao nua khong gian
  const out=[];
  planes.forEach((P,i)=>{const n=P.n;let a=Math.abs(n[1])<.9?[0,1,0]:[1,0,0];const u=norm(cross(a,n)),v=cross(n,u),c=mul(n,P.d);
    let q=[add(c,add(mul(u,-big),mul(v,-big))),add(c,add(mul(u,big),mul(v,-big))),add(c,add(mul(u,big),mul(v,big))),add(c,add(mul(u,-big),mul(v,big)))];
    for(let j=0;j<planes.length&&q.length;j++){if(j==i)continue;const Q=planes[j],r=[];
      for(let k=0;k<q.length;k++){const A=q[k],B=q[(k+1)%q.length],da=dot(A,Q.n)-Q.d,db=dot(B,Q.n)-Q.d;
        if(da<=1e-9)r.push(A);if((da<-1e-9&&db>1e-9)||(da>1e-9&&db<-1e-9))r.push(add(A,mul(sub(B,A),da/(da-db))))}
      q=r}
    if(q.length>2)out.push({p:q,m:P.m||m})});
  return out}
function rock(seed,s,np,jit=.22,m='rock'){const g=rng(seed),pl=[];
  for(let i=0;i<np;i++){const y=1-2*(i+.5)/np,r=Math.sqrt(1-y*y),t=i*2.39996+g()*.9;let n=norm([r*Math.cos(t)+(g()-.5)*.35,y+(g()-.5)*.35,r*Math.sin(t)+(g()-.5)*.35]);
    // dung cho ellipsoid
    const d=Math.hypot(n[0]*s[0],n[1]*s[1],n[2]*s[2])*(1-g()*jit);pl.push({n,d})}
  return poly(pl,m)}
function box(sx,sy,sz,m='hull'){const x=sx/2,y=sy/2,z=sz/2,v=[[-x,-y,-z],[x,-y,-z],[x,y,-z],[-x,y,-z],[-x,-y,z],[x,-y,z],[x,y,z],[-x,y,z]];
  return [[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[0,4,7,3],[1,2,6,5]].map(f=>({p:f.map(i=>v[i]),m}))}
const tf=(mesh,fn)=>mesh.map(f=>({p:f.p.map(fn),m:f.m}));
const mv=(mesh,t)=>tf(mesh,p=>add(p,t));
function rotM(mesh,X,Y,Z){return tf(mesh,p=>add(add(mul(X,p[0]),mul(Y,p[1])),mul(Z,p[2])))}
function euler(mesh,ax,ay,az){const c=Math.cos,s=Math.sin;return tf(mesh,([x,y,z])=>{[y,z]=[y*c(ax)-z*s(ax),y*s(ax)+z*c(ax)];[x,z]=[x*c(ay)+z*s(ay),-x*s(ay)+z*c(ay)];[x,y]=[x*c(az)-y*s(az),x*s(az)+y*c(az)];return[x,y,z]})}
function beam(a,b,w,h=w,m='beam',up=[0,1,0]){const d=sub(b,a),L=Math.hypot(...d),X=norm(d);if(Math.abs(dot(X,up))>.95)up=[1,0,0];const Z=norm(cross(X,up)),Y=cross(Z,X);
  return mv(rotM(box(L,h,w,m),X,Y,Z),mul(add(a,b),.5))}
// bang tan t1..t2 cua ong ban kinh r0..r1, x tu x0 toi x1 (co the lech moi goc)
function panel(r0,r1,t1,t2,x0a,x1a,x0b,x1b,m,mi){const P=(r,t,x)=>[x,r*Math.sin(t),r*Math.cos(t)];
  const o=[P(r1,t1,x0a),P(r1,t1,x1a),P(r1,t2,x1b),P(r1,t2,x0b)],i=[P(r0,t1,x0a),P(r0,t1,x1a),P(r0,t2,x1b),P(r0,t2,x0b)];
  return [{p:o,m},{p:i.slice().reverse(),m:mi||m},...[0,1,2,3].map(k=>{const j=(k+1)%4;return{p:[o[k],i[k],i[j],o[j]],m:'edge'}})]}
function ring(r0,r1,x,w,t1,t2,n,m){let o=[];for(let i=0;i<n;i++){const a=t1+(t2-t1)*i/n,b=t1+(t2-t1)*(i+1)/n;o=o.concat(panel(r0,r1,a,b,x-w/2,x+w/2,x-w/2,x+w/2,m,m))}return o}
// ---- render
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const ramp=(cs,t)=>{t=Math.max(0,Math.min(.9999,t))*(cs.length-1);const i=t|0,f=t-i,a=cs[i],b=cs[i+1];return[0,1,2].map(k=>a[k]+(b[k]-a[k])*f)};
function raster(tris,W,H,zb,cb){ // tris: {a,b,c (x,y,z), id}
  for(const T of tris){const[a,b,c]=T.v;const minx=Math.max(0,Math.floor(Math.min(a[0],b[0],c[0]))),maxx=Math.min(W-1,Math.ceil(Math.max(a[0],b[0],c[0]))),miny=Math.max(0,Math.floor(Math.min(a[1],b[1],c[1]))),maxy=Math.min(H-1,Math.ceil(Math.max(a[1],b[1],c[1])));
    const D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(Math.abs(D)<1e-6)continue;
    for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){const px=x+.5,py=y+.5;
      const w1=((px-a[0])*(c[1]-a[1])-(c[0]-a[0])*(py-a[1]))/D,w2=((b[0]-a[0])*(py-a[1])-(px-a[0])*(b[1]-a[1]))/D;
      if(w1<-1e-5||w2<-1e-5||w1+w2>1.00001)continue;const z=a[2]+w1*(b[2]-a[2])+w2*(c[2]-a[2]),i=y*W+x;
      if(z<zb[i]){zb[i]=z;if(cb)cb[i]=T.id}}}}
const tri=(q,id)=>{const o=[];for(let i=1;i<q.length-1;i++)o.push({v:[q[0],q[i],q[i+1]],id});return o};
// mats: ten -> {c:[mau toi..sang], amb, jit}
function render(mesh,mats,o={}){
  const ss=o.ss||SS,k=U*ss;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  const prj=mesh.map(f=>f.p.map(p=>{const q=[dot(p,R)*k,-dot(p,UP)*k,dot(p,F)];x0=Math.min(x0,q[0]);y0=Math.min(y0,q[1]);x1=Math.max(x1,q[0]);y1=Math.max(y1,q[1]);return q}));
  const pad=3*ss;x0=Math.floor(x0)-pad;y0=Math.floor(y0)-pad;const W=Math.ceil(x1-x0)+pad,H=Math.ceil(y1-y0)+pad;
  let T=[];prj.forEach((q,i)=>T=T.concat(0)||T);T=[];prj.forEach((q,i)=>{for(const t of tri(q.map(p=>[p[0]-x0,p[1]-y0,p[2]]),i+1))T.push(t)});
  const zb=new Float32Array(W*H).fill(1e9),cb=new Int32Array(W*H);raster(T,W,H,zb,cb);
  // ban do bong
  const L=LIGHT,lu=norm(cross([0,0,1],L)),lv=cross(L,lu);let a0=1e9,b0=1e9,a1=-1e9,b1=-1e9;
  const lp=mesh.map(f=>f.p.map(p=>{const q=[dot(p,lu),dot(p,lv),-dot(p,L)];a0=Math.min(a0,q[0]);b0=Math.min(b0,q[1]);a1=Math.max(a1,q[0]);b1=Math.max(b1,q[1]);return q}));
  const SM=o.sm||2200,sk=SM/Math.max(a1-a0,b1-b0),sw=Math.ceil((a1-a0)*sk)+4,sh=Math.ceil((b1-b0)*sk)+4;const st=[];
  lp.forEach((q,i)=>{for(const t of tri(q.map(p=>[(p[0]-a0)*sk+2,(p[1]-b0)*sk+2,p[2]]),1))st.push(t)});
  const sz=new Float32Array(sw*sh).fill(1e9);raster(st,sw,sh,sz,null);
  const g=rng(o.seed||7),info=mesh.map(f=>{let n=[0,0,0];for(let i=1;i<f.p.length-1;i++)n=add(n,cross(sub(f.p[i],f.p[0]),sub(f.p[i+1],f.p[0])));n=norm(n);if(dot(n,F)>0)n=mul(n,-1);
    const M=mats[f.m]||mats.hull,nd=dot(n,L),j=(g()-.5)*(M.jit||0);const amb=M.amb??.12,lit=nd>0?amb+(1-amb)*Math.pow(nd,M.pw||1):amb*(1+nd*.7),sd=amb*(.75+.35*n[1]+.25*dot(n,mul(R,-1)));
    return{n,nd,lit:M.flat?null:ramp(M.c,lit+j),sh:M.flat?null:ramp(M.c,Math.max(0,Math.min(sd,lit))+j*.5),flat:M.flat}});
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const cx=cv.getContext('2d'),im=cx.createImageData(W,H),D=im.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,id=cb[i];if(!id)continue;const f=info[id-1];let c;
    if(f.flat)c=f.flat;else{c=f.lit;if(f.nd<=0.02)c=f.sh;else{const sx=(x+x0+.5)/k,sy=-(y+y0+.5)/k,p=add(add(mul(R,sx),mul(UP,sy)),mul(F,zb[i]));
      const q=(dot(p,lu)-a0)*sk+2|0,r=(dot(p,lv)-b0)*sk+2|0,z=-dot(p,L);if(sz[r*sw+q]<z-(.02+.03*(1-f.nd)))c=f.sh}}
    D[i*4]=c[0];D[i*4+1]=c[1];D[i*4+2]=c[2];D[i*4+3]=255}
  cx.putImageData(im,0,0);
  const o2=document.createElement('canvas');o2.width=Math.ceil(W/ss);o2.height=Math.ceil(H/ss);const c2=o2.getContext('2d');c2.imageSmoothingQuality='high';c2.drawImage(cv,0,0,W/ss,H/ss);
  return{cv:o2,x:x0/ss,y:y0/ss,W:o2.width,H:o2.height}}
const scr=p=>[dot(p,R)*U,-dot(p,UP)*U];
function put(ctx,r,x,y){ctx.drawImage(r.cv,Math.round(x+r.x),Math.round(y+r.y))}
// ---- mo hinh
function ice(seed,list){let o=[];const g=rng(seed); // [x,z,cao,rong,nghiengX,nghiengZ,canh]
  for(const[x,z,h,w,lx,lz,n]of list){const pl=[],N=n||5,a0=g()*6;for(let i=0;i<N;i++){const a=a0+i/N*6.283+(g()-.5)*.5;pl.push({n:norm([Math.cos(a),.05+g()*.1,Math.sin(a)]),d:w*(.8+g()*.35)})}
    const a=Math.atan2(-1,-1)+(g()-.5)*1.2;pl.push({n:norm([Math.cos(a)*.75,1,Math.sin(a)*.75]),d:h*.86},{n:norm([Math.cos(a+2.1)*.8,1,Math.sin(a+2.1)*.8]),d:h*.88},{n:norm([Math.cos(a-2)*1.5,1,Math.sin(a-2)*1.5]),d:h*.72},{n:norm([.5,-1,.4]),d:w*.55},{n:norm([-.8,-1,-.3]),d:w*.5},{n:norm([.1,-1,-.9]),d:w*.55});
    o=o.concat(mv(euler(poly(pl,'ice'),lz,0,-lx),[x,0,z]))}return o}
function wreck(o={}){ // truc X. phan kin x<0, phan ho x>0
  const g=rng(o.seed||3),R1=o.r||1.35,N=18,da=6.2832/N,L0=o.a||-2.6,L1=o.b||2.6,cut=o.cut??0;let m=[];
  // goc mo: tam huong ve nguoi xem
  const gap=i=>{const t=(i+.5)*da;const d=Math.atan2(Math.sin(t-(o.open??2.0)),Math.cos(t-(o.open??2.0)));return Math.abs(d)<(o.half??1.15)};
  const xs=[L0,-1.75,-.9,cut,.85,1.7,L1];
  const endR=Array.from({length:N+1},()=>L1-g()*.75), openE=Array.from({length:N+1},()=>cut+.05+g()*.5);endR[N]=endR[0];openE[N]=openE[0];
  for(let i=0;i<N;i++){const t1=i*da+.006,t2=(i+1)*da-.006;for(let s=0;s<xs.length-1;s++){let a=xs[s]+.012,b=xs[s+1]-.012,a1=a,b1=b;if(s>=3&&gap(i)){if(s==3){b=openE[i];b1=openE[i+1]}else continue}
      if(s==xs.length-2){b=endR[i];b1=endR[i+1];if(b<a+.05||b1<a1+.05)continue}
      const dark=(i*7+s*5)%11==0;m=m.concat(panel(R1-.07,R1,t1,t2,a,b,a1,b1,dark?'hull2':'hull','inner'))}}
  m=m.concat(ring(R1-.1,R1-.03,(L0+L1)/2-.3,L1-L0-.7,0,6.2832,1,'inner').slice(0,0));
  // dai vong co dinh
  for(const x of [L0+.09,-1.75,-.9,cut])m=m.concat(ring(R1-.02,R1+.07,x,.17,0,6.2832,N,'band'));
  for(const x of [L0+.09,-1.75,-.9])for(let i=0;i<N;i++){const t=(i+.5)*da;m=m.concat(mv(rotM(box(.045,.04,.045,'rivet'),[1,0,0],[0,Math.sin(t),Math.cos(t)],[0,Math.cos(t),-Math.sin(t)]),[x,(R1+.085)*Math.sin(t),(R1+.085)*Math.cos(t)]))}
  // suon trong
  for(const x of [.45,.85,1.27,1.7,2.1])m=m.concat(ring(R1-.2,R1-.07,x,.1,(o.open??2)+(o.half??1.15)-.1-(x>1.5?0:.35),(o.open??2)+6.2832-(o.half??1.15)+(x<1?.45:.1),14,'rib'));
  // san khoang
  m=m.concat(mv(box(2.3,.07,2.05,'deck'),[1.15,-.55,0]));for(const z of[-.7,-.25,.25,.7])m=m.concat(mv(box(2.36,.04,.06,'rib'),[1.15,-.5,z]));
  // vach ngan cuoi phan kin
  m=m.concat(ring(.0,R1-.07,cut+.02,.05,0,6.2832,N,'bulk'));m=m.concat(ring(.42,.55,cut+.08,.08,0,6.2832,8,'rib'));m=m.concat(ring(0,.42,cut+.06,.05,0,6.2832,8,'door'));
  // dam doc
  for(const a of[.2,4.0,5.2,-.9])m=m.concat(beam([.1,(R1-.16)*Math.sin(a),(R1-.16)*Math.cos(a)],[L1+.2+g()*.4,(R1-.16)*Math.sin(a),(R1-.16)*Math.cos(a)],.09,.09,'rib'));
  // thung hang
  m=m.concat(mv(euler(box(.5,.45,.45,'crate'),0,.4,0),[1.45,-.28,.35]),mv(euler(box(.34,.3,.34,'crate'),0,-.3,0),[.75,-.36,.5]));
  // o cua
  for(const[x,t]of[[-1.32,2.27],[-2.1,2.27],[-1.32,1.05]]){const Y=[0,Math.sin(t),Math.cos(t)],Z=[0,Math.cos(t),-Math.sin(t)];m=m.concat(mv(rotM(box(.44,.08,.3,'band'),[1,0,0],Y,Z),mul(Y,R1).map((v,i)=>i?v:x)),mv(rotM(box(.32,.1,.18,'glass'),[1,0,0],Y,Z),mul(Y,R1).map((v,i)=>i?v:x)))}
  // ong ngoai
  for(const t of[1.55,1.7]){const r=R1+.12;m=m.concat(beam([L0+.3,r*Math.sin(t),r*Math.cos(t)],[cut-.15,r*Math.sin(t),r*Math.cos(t)],.08,.08,'pipe'))}
  return m}
function orient(mesh,deg,tilt=0,roll=0){const a=deg*Math.PI/180,G=[S2,0,S2];let X=add(mul(R,Math.cos(a)),mul(G,Math.sin(a)));X=norm(add(X,[0,tilt,0]));let Z=norm(cross(X,[0,1,0])),Y=cross(Z,X);
  return rotM(tf(mesh,([x,y,z])=>[x,y*Math.cos(roll)-z*Math.sin(roll),y*Math.sin(roll)+z*Math.cos(roll)]),X,Y,Z)}
function debris(seed,n,spread,m='hull'){let o=[];const g=rng(seed);for(let i=0;i<n;i++){const w=.25+g()*.9,d=.2+g()*.6;let b=g()<.6?box(w,.06,d,m):rock(seed+i*9,[w*.45,.25*w+.05,d*.5],12,.25,m);b=euler(b,(g()-.5)*.5,g()*6,(g()-.5)*.5);o=o.concat(mv(b,add(mul(R,(g()-.5)*spread[0]),add(mul([S2,0,S2],(g()-.5)*spread[1]),[0,(g()-.5)*.3,0]))))}return o}
function plate(seed){ // tam san vo mep, luoi o
  const g=rng(seed);let o=[];for(let i=0;i<6;i++)for(let j=0;j<4;j++){const e=(i==0||i==5||j==0||j==3);if(e&&g()<.5)continue;o=o.concat(mv(box(.56,.08,.56,(i*3+j*5)%7==0?'hull2':'hull'),[i*.58-1.45,(g()-.5)*.02,j*.58-.87]))}
  for(const z of[-.6,.6])o=o.concat(beam([-2,-.12,z],[2.1,-.12,z],.12,.12,'rib'));return o}
function ribs(n,r,m='hull'){let o=[];for(let i=0;i<n;i++)o=o.concat(ring(r*(1-i*.04)-.16,r*(1-i*.04),i*.8,.16,.3-(i%2)*.25,3.4+(i%3)*.35,12,m));o=o.concat(beam([-.5,-.3,r*.9],[n*.8,-.3,r*.9],.3,.2,m),beam([-.4,r*.2,-r*.95],[n*.8-.6,r*.2,-r*.95],.2,.2,m));return o}
function truss(a,b,w,m='beam'){const d=norm(sub(b,a)),L=Math.hypot(...sub(b,a)),s=norm(cross(d,[0,1,0])),n=Math.round(L/w/1.1);let o=beam(add(a,mul(s,w/2)),add(b,mul(s,w/2)),.13,.13,m).concat(beam(add(a,mul(s,-w/2)),add(b,mul(s,-w/2)),.13,.13,m));
  for(let i=0;i<n;i++){const p=add(a,mul(d,L*i/n)),q=add(a,mul(d,L*(i+1)/n));o=o.concat(beam(add(p,mul(s,(i%2?1:-1)*w/2)),add(q,mul(s,(i%2?-1:1)*w/2)),.08,.08,m))}return o}

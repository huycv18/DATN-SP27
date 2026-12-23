// Thư viện vẽ mảng xám ART-02 Scrapmaw. Canvas 2D, bóng cứng, một nguồn sáng trên trái.
const G=v=>{v=Math.max(0,Math.min(255,Math.round(v)));return `rgb(${v},${v},${v})`};
const LX=-.5,LY=-.68,LZ=.54;
const V={than:88,giap:142,nga:196,mieng:24};           // độ sáng nền của từng chất
const NHAN=['#EEF4FF','#C6D9FF','#9CBDFF','#739DF2','#3558AE','#5B85DC']; // màu nhấn duy nhất: lõi trong thân
let _r=7; const rnd=()=>{_r=(_r*16807)%2147483647;return _r/2147483647}; const seed=n=>{_r=n*7919+13};
function poly(c,p,f,st,lw){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw||2;c.lineJoin='round';c.stroke()}}
function line(c,p,st,lw){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.strokeStyle=st;c.lineWidth=lw;c.lineCap='round';c.lineJoin='round';c.stroke()}
function ell(c,x,y,a,b,f,st,lw,rot){c.beginPath();c.ellipse(x,y,a,b,rot||0,0,7);if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
// Đường cong qua các điểm [x,y,r]
function spl(P,o={}){const S=[],n=o.n||18;for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],d=P[i+1],e=P[Math.min(P.length-1,i+2)];
  for(let k=0;k<n+(i==P.length-2?1:0);k++){const t=k/n,f=j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t);S.push({x:f(0),y:f(1),r:Math.max(1,f(2))})}}
 let L=0;S.forEach((q,i)=>{const a=S[Math.max(0,i-1)],b=S[Math.min(S.length-1,i+1)],m=Math.hypot(b.x-a.x,b.y-a.y)||1;q.tx=(b.x-a.x)/m;q.ty=(b.y-a.y)/m;q.nx=-q.ty;q.ny=q.tx;if(i)L+=Math.hypot(q.x-S[i-1].x,q.y-S[i-1].y);q.s=L});S.L=L;S.b=o.b==null?.35:o.b;return S}
function at(S,s){s*=S.L;let i=1;while(i<S.length-1&&S[i].s<s)i++;const a=S[i-1],b=S[i],t=Math.max(0,Math.min(1,(s-a.s)/((b.s-a.s)||1))),o={};for(const k of['x','y','r','tx','ty','nx','ny'])o[k]=a[k]+(b[k]-a[k])*t;return o}
function pt(S,s,u){const q=at(S,s),b=S.b*Math.sqrt(Math.max(0,1-u*u))*q.r;return[q.x+q.nx*u*q.r+q.tx*b,q.y+q.ny*u*q.r+q.ty*b]}
function cut(q,thr){const a=q.nx*LX+q.ny*LY,A=Math.hypot(a,LZ),p=Math.atan2(a,LZ),d=Math.acos(Math.min(1,thr/A)),h=Math.PI/2;return[Math.sin(Math.max(-h,p-d)),Math.sin(Math.min(h,p+d))]}
function band(c,S,f,i0,i1,fill){const A=[],B=[];for(let i=i0;i<=i1;i++){const q=S[i],[u,v]=f(q);A.push([q.x+q.nx*u*q.R,q.y+q.ny*u*q.R]);B.unshift([q.x+q.nx*v*q.R,q.y+q.ny*v*q.R])}poly(c,A.concat(B),fill)}
// Ống thân: 3 tông cứng, đốt phồng
function tube(c,S,o={}){const v=o.v||V.than,rg=o.rg||24,lw=o.lw||2,n=S.length-1;
 S.forEach(q=>q.R=q.r*(1+(o.sc==null?.07:o.sc)*Math.abs(Math.sin(Math.PI*q.s/rg))));
 const A=S.map(q=>[q.x+q.nx*q.R,q.y+q.ny*q.R]),B=S.map(q=>[q.x-q.nx*q.R,q.y-q.ny*q.R]);
 line(c,A,G(v*.32),lw*2);line(c,B,G(v*.32),lw*2);
 band(c,S,()=>[-1,1],0,n,G(v*.6));band(c,S,q=>cut(q,.42),0,n,G(v));
 for(let s=rg*.5;s<S.L;s+=rg){const p=[];for(let u=-1;u<=1.01;u+=.2)p.push(pt(S,s/S.L,Math.min(1,u)));line(c,p,G(v*.42),lw*.8)}
 for(let s=0;s<S.L;s+=rg){let a=S.findIndex(q=>q.s>=s+rg*.68),b=S.findIndex(q=>q.s>=s+rg*1.32);if(a>0&&b>a)band(c,S,q=>{const[x,y]=cut(q,.86);const m=(x+y)/2;return y-x<.05?[m,m]:[x+(y-x)*.25,x+(y-x)*.6]},a,b,G(v*1.38))}
 return S}
// Tấm giáp phế liệu bám trên ống
function plate(c,S,s0,s1,u0,u1,o={}){const v=o.v||V.giap,j=o.j==null?.1:o.j,k=o.k||1,C=[];const ed=(a,b,d,e,n)=>{for(let i=0;i<n;i++)C.push([a+(d-a)*i/n,b+(e-b)*i/n])};
 const w=s1-s0,h=u1-u0,r=()=>(rnd()-.5)*2*j;const K=[[s0+w*r(),u0+h*r()*.5],[s0+w*(.6+r()),u0],[s1+w*r(),u0+h*(.12+r()*.5)],[s1,u1+h*r()*.5],[s0+w*(.35+r()),u1],[s0+w*r(),u1-h*(.15+r()*.5)]];
 K.forEach((p,i)=>{const q=K[(i+1)%K.length];ed(p[0],p[1],q[0],q[1],5)});const M=p=>pt(S,Math.max(0,Math.min(1,p[0])),Math.max(-1.06,Math.min(1.06,p[1])));
 const P=C.map(M);poly(c,P.map(p=>[p[0]+2*k,p[1]+4*k]),G(v*.32),G(v*.3),1.5*k);poly(c,P,G(v),G(v*.4),1.6*k);
 c.save();poly(c,P);c.clip();const q=at(S,(s0+s1)/2),a=q.nx*LX+q.ny*LY,us=a>0?[u0-.2,u0+h*.34]:[u1-h*.34,u1+.2];const D=[];for(let i=0;i<=6;i++)D.push(M([s0-.02+(w+.04)*i/6,us[0]]));for(let i=6;i>=0;i--)D.push(M([s0-.02+(w+.04)*i/6,us[1]]));poly(c,D,G(v*.7));c.restore();
 if(o.rv!==0)[[.16,.2],[.84,.24],[.82,.8],[.18,.78]].forEach(t=>{const p=M([s0+w*t[0],u0+h*t[1]]);ell(c,p[0],p[1]+1*k,2.6*k,2.4*k,G(v*.35));ell(c,p[0]-.4*k,p[1]-.4*k,1.7*k,1.6*k,G(v*1.25))});
 if(o.sl)for(let i=0;i<3;i++)line(c,[M([s0+w*(.36+i*.13),u0+h*.4]),M([s0+w*(.36+i*.13),u0+h*.62])],G(v*.4),2.4*k)}
function dai(c,S,s,w,o={}){plate(c,S,s,s+w,-1.05,1.05,{j:0,rv:0,...o})}
// Sừng, móng, răng: một mảng sáng, một mảng bóng
function horn(c,x,y,dx,dy,len,w,cv,o={}){const v=o.v||V.nga,m=Math.hypot(dx,dy);dx/=m;dy/=m;const nx=-dy,ny=dx,A=[],B=[],C=[];
 for(let i=0;i<=10;i++){const t=i/10,X=x+dx*len*t+nx*cv*len*t*t,Y=y+dy*len*t+ny*cv*len*t*t,h=w*(1-t)*(1+.35*t);A.push([X+nx*h,Y+ny*h]);B.unshift([X-nx*h,Y-ny*h]);C.push([X+nx*h*.1,Y+ny*h*.1])}
 const lit=nx*LX+ny*LY>0;poly(c,A.concat(B),G(v),G(v*.3),o.lw||2);poly(c,lit?C.concat(B):A.concat(C.slice().reverse()),G(v*.66))}
function dom(c,S,s,u,r,v){const p=pt(S,s,u);ell(c,p[0],p[1],r*1.45,r*1.45,G(34));ell(c,p[0],p[1],r,r,G(v||112));ell(c,p[0]-r*.3,p[1]-r*.3,r*.35,r*.35,G((v||112)*1.35))}
// Xúc tu có đai và móng
function xuctu(c,P,o={}){const S=spl(P,{b:o.b||.3}),k=o.k||1;tube(c,S,{rg:o.rg||13*k,v:o.v||V.than*.9,lw:1.6*k});
 (o.dai||[.2,.52,.8]).forEach(s=>dai(c,S,s,11*k/S.L,{k:k*.7,v:V.giap*.92}));(o.dom||[.36,.66]).forEach(s=>dom(c,S,s,0,Math.max(1.6,at(S,s).r*.3)));
 if(o.mong!==0){const e=S[S.length-1];horn(c,e.x-e.tx*2,e.y-e.ty*2,e.tx,e.ty,(o.mong||30)*k,e.r*1.15,o.cv==null?.45:o.cv,{lw:1.8*k})}return S}
// Miệng tròn nhiều vòng răng kim
function mieng(c,x,y,R,sq,rot,o={}){const rs=o.rang||1;c.save();c.translate(x,y);c.rotate(rot);c.scale(1,sq);const n=22;
 const P=[];for(let i=0;i<n*6;i++){const a=i/(n*6)*Math.PI*2,r=R*(1.02+.045*Math.abs(Math.sin(a*n/2)));P.push([Math.cos(a)*r,Math.sin(a)*r])}
 poly(c,P,G(V.than*.72),G(V.than*.3),R*.04);c.save();poly(c,P);c.clip();ell(c,-R*.1,-R*.14,R*1.02,R*1.02,G(V.than*1.12));c.restore();
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2;line(c,[[Math.cos(a)*R*.86,Math.sin(a)*R*.86],[Math.cos(a)*R*1.0,Math.sin(a)*R*1.0]],G(V.than*.4),R*.022)}
 ell(c,0,0,R*.85,R*.85,G(V.mieng),G(20),R*.03);ell(c,R*.03,R*.05,R*.66,R*.64,G(V.mieng+22));ell(c,R*.05,R*.08,R*.5,R*.48,G(V.mieng+2));ell(c,R*.07,R*.11,R*.34,R*.32,G(V.mieng+16));ell(c,R*.08,R*.13,R*.2,R*.18,G(8));
 [[.31,11,.1,.035,.3,.09,.13],[.48,13,.17,.05,.44,.06,.09],[.67,15,.23,.066,.62,.03,.05],[.92,15,.42,.125,1,0,0]].forEach(([r0,m,l,w,b,ox,oy],q)=>{for(let i=0;i<m;i++){const a=(i+(q%2)*.5+(q==3?Math.sin(i*5.1)*.16:0))/m*Math.PI*2,big=q==3?[1.18,.7,.95,.62,1.05][i%5]:[1,.8,1.1][i%3],cx=Math.cos(a),cy=Math.sin(a);horn(c,ox*R+cx*R*r0,oy*R+cy*R*r0,-cx,-cy,R*l*big,R*w*(.7+big*.35),q==3?.09:.07,{v:V.nga*b*1.04*rs,lw:R*.018})}});
 c.restore()}
// Lõi trong thân: hạch đa diện nhọn hai đầu, không trụ, không vạch thẳng
const LOI=[[4,-80],[42,-36],[50,12],[12,82],[-40,34],[-48,-22]],LT=[-6,-10],LM=[1,2,3,5,2,0];
function loi(c,k=1){const m=NHAN;poly(c,LOI.map(p=>[p[0]*k,p[1]*k]),m[2],m[4],5);LOI.forEach((p,i)=>{const q=LOI[(i+1)%6];poly(c,[p,q,LT].map(z=>[z[0]*k,z[1]*k]),m[LM[i]],m[LM[i]],.6)});poly(c,[[-20,-34],[4,-50],[14,-16],[-6,0],[-24,-12]].map(z=>[z[0]*k,z[1]*k]),'#F6FCFF')}
function loivo(c){const D=[[-52,-74,-.4,1.1],[70,-82,.5,1.15],[104,20,.9,1],[40,96,.3,1.2],[-72,62,-.7,1.1],[-112,-20,-1.1,.8]];ell(c,0,6,30,38,G(9));
 LOI.forEach((p,i)=>{const q=LOI[(i+1)%6],d=D[i],mx=(p[0]+q[0]+LT[0])/3,my=(p[1]+q[1]+LT[1])/3;c.save();c.translate(d[0],d[1]);c.rotate(d[2]);c.scale(d[3]*.86,d[3]*.86);poly(c,[p,q,LT].map(z=>[z[0]-mx,z[1]-my]),NHAN[[2,3,3,4,3,2][i]],G(12),5);c.restore()});
 [[-6,-112],[128,-40],[96,78],[-20,120],[-128,40]].forEach((p,i)=>poly(c,[[p[0]-7,p[1]+4],[p[0]+2,p[1]-8],[p[0]+8,p[1]+5]],NHAN[3]))}
// Tấm vỏ quay quanh bản lề (H0-H1), th=góc mở
function manh(c,H0,H1,Q,th,o={}){const ex=H1[0]-H0[0],ey=H1[1]-H0[1],m=Math.hypot(ex,ey),e=[ex/m,ey/m];let w=[-e[1],e[0]];if((0-H0[0])*w[0]+(0-H0[1])*w[1]<0)w=[-w[0],-w[1]];
 const co=Math.cos(th),si=Math.sin(th),pr=(p,t)=>{const a=(p[0]-H0[0])*e[0]+(p[1]-H0[1])*e[1],d=(p[0]-H0[0])*w[0]+(p[1]-H0[1])*w[1];let X=H0[0]+e[0]*a+w[0]*(d*co+t*si),Y=H0[1]+e[1]*a+w[1]*(d*co+t*si),Z=d*si-t*co;const k=1+Z*.0011;return[X*k,(Y+Z*.22)*k]};
 const v=o.v||168,out=co>0,T=13,lay=t=>Q.map(p=>pr(p,t));for(let i=0;i<=5;i++){const t=out?T-i*T/5:i*T/5;poly(c,lay(t),G(v*.42),G(v*.28),3)}
 const F=lay(out?0:T),tt=out?0:T,b=(o.b||1)*(out?1:.7);poly(c,F,G(v*b),G(v*.3),3.4);if(!out)poly(c,F,null,G(v*1.15),3);c.save();poly(c,F);c.clip();if(o.bong&&(out||1))poly(c,o.bong.map(p=>pr(p,tt)),G(v*b*.72));if(out&&o.sang)poly(c,o.sang.map(p=>pr(p,tt)),G(v*1.22));
 (out?o.ranh||[]:o.gan||o.ranh||[]).forEach(l=>line(c,l.map(p=>pr(p,tt)),G(v*b*.45),out?4:7));if(out)(o.dinh||[]).forEach(p=>{const q=pr(p,0);ell(c,q[0],q[1]+1,6,5.6,G(v*.35));ell(c,q[0]-1,q[1]-1,4,3.8,G(v*1.3))});c.restore();}
const deg=Math.PI/180;
// Cách A: hai cánh, đường ghép răng cưa dọc giữa
function voA(c,th,th2){const Z=[[4,146],[-13,104],[13,62],[-13,20],[13,-22],[-13,-64],[10,-104],[0,-138]];
 const R=[[0,-138],[62,-128],[102,-76],[108,26],[76,106],...Z],Lf=[[0,-138],[-62,-128],[-102,-76],[-108,26],[-76,106],...Z];
 if(th!=null)manh(c,[-104,-60],[-104,40],Lf,th*deg,{b:1.04,sang:[[-62,-128],[0,-138],[2,-118],[-58,-108],[-90,-66],[-102,-76]],ranh:[[[-110,-34],[-14,-50]],[[-110,40],[-12,28]]],bong:[[-120,40],[10,28],[10,160],[-120,160]],dinh:[[-84,-60],[-40,-96],[-90,10],[-70,80]]});
 if(th2!=null)manh(c,[104,-60],[104,40],R,th2*deg,{b:.9,ranh:[[[110,-34],[14,-20]],[[110,40],[12,58]]],bong:[[60,-150],[120,-150],[120,160],[40,160]],dinh:[[84,-60],[40,-96],[90,10],[70,80]]})}
// Cách B: năm mảnh xòe, khe hình sao
function voB(c,th,bo=[]){const E=a=>[Math.cos(a)*106,Math.sin(a)*138],N=5,I=[0,1,4,2,3];I.forEach(i=>{if(bo.includes(i))return;const a=-Math.PI/2+i*2*Math.PI/N,h=Math.PI/N*.98,A=E(a-h),B=E(a),C=E(a+h),t=[Math.cos(a)*-3,Math.sin(a)*-3],mid=(p,q,f)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
 const D=th instanceof Array?th[i]:th;manh(c,A,C,[A,B,C,mid(C,t,.5),t,mid(A,t,.5)],D*deg,{b:[1.08,.92,.8,.88,1.02][i],ranh:[[mid(A,t,.42),mid(B,t,.34),mid(C,t,.42)]],gan:[[B,t]],bong:[B,C,t],dinh:[mid(B,t,.16)]})})}
// Cụm ngực đủ 4 trạng thái: dong, mo, khep, vo
function nguc(c,x,y,rot,k,kieu,tt){c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);
 const ov=(a,b,f,s,l)=>{const P=[];for(let i=0;i<14;i++){const t=i/14*Math.PI*2,j=i%2?.97:1.02;P.push([Math.cos(t)*a*j,Math.sin(t)*b*j])}poly(c,P,f,s,l)};
 ov(118,150,G(54),G(26),5);if(tt!='dong'){ov(96,126,G(14),G(30),4);
  for(const s of[-1,1])for(let i=0;i<4;i++){const yy=-72+i*46;line(c,[[s*92,yy],[s*70,yy+10],[s*50,yy+4]],G(66),9)}
  if(tt!='vo'){[[-86,-60],[84,-66],[88,56],[-84,66]].forEach(p=>line(c,[p,[p[0]*.5,p[1]*.62],[p[0]*.3,p[1]*.4]],G(104),8));loi(c,tt=='khep'?.94:1.06)}else{
   for(let i=0;i<9;i++){const a=i/9*6.283+.3,r=88+rnd()*20;line(c,[[Math.cos(a)*r,Math.sin(a)*r*1.25],[Math.cos(a+.14)*(r+22),Math.sin(a+.14)*(r+22)*1.2],[Math.cos(a-.04)*(r+46),Math.sin(a-.04)*(r+46)*1.15]],G(16),5)}}}
 if(kieu=='A'){if(tt=='dong')voA(c,0,0);if(tt=='mo')voA(c,152,148);if(tt=='khep')voA(c,52,52);if(tt=='vo'){voA(c,138,null);}}
 else{if(tt=='dong')voB(c,0);if(tt=='mo')voB(c,152);if(tt=='khep')voB(c,48);if(tt=='vo')voB(c,[150,160,150,140,146],[0,2])}
 if(tt=='vo'){loivo(c);const f=(x,y,r,s,P)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);poly(c,P.map(p=>[p[0]+4,p[1]+8]),G(60));poly(c,P,G(150),G(50),4);poly(c,[P[1],P[2],P[3]],G(108));c.restore()};
  const M=[[-34,-40],[26,-46],[44,8],[10,48],[-30,26]];if(kieu=='A'){f(176,-70,.5,1.05,M);f(196,44,-.7,.7,M);f(150,120,1.9,.5,M)}else{f(-150,-150,.3,.9,M);f(170,110,1.2,.8,M);f(186,-30,2.4,.5,M)}}
 c.restore()}
// Trụ lõi năng lượng của phòng: trụ thẳng đứng, nắp, đai ngang, song dọc
function truloi(c,x,y,k,ph){c.save();c.translate(x,y);c.scale(k,k);const W=62,H=300,e=.6;
 const cyl=(w,y0,y1,v)=>{c.beginPath();c.ellipse(0,y1,w,w*e*.62,0,0,Math.PI);c.lineTo(-w,y0);c.ellipse(0,y0,w,w*e*.62,0,Math.PI,0,true);c.closePath();c.fillStyle=G(v*.62);c.fill();c.strokeStyle=G(v*.3);c.lineWidth=2.5;c.stroke();c.save();c.clip();c.fillStyle=G(v);c.fillRect(-w*.92,y0-40,w*1.15,y1-y0+90);c.fillStyle=G(v*1.25);c.fillRect(-w*.7,y0-40,w*.28,y1-y0+90);c.restore()};
 const cap=(w,y0,v)=>ell(c,0,y0,w,w*e*.62,G(v),G(v*.4),2.5);
 const kinh=(y0,y1)=>{cyl(W-8,y0,y1,112);for(const X of[-44,-16,16,44]){c.fillStyle=G(38);const d=Math.sqrt(1-(X/56)**2)*19;c.fillRect(X-4,y0+d-2,8,y1-y0)}};
 cyl(W+16,-26,0,60);cap(W+16,-26,80);kinh(-108,-30);cyl(W+5,-126,-102,62);cap(W+5,-126,84);kinh(-196,-130);cyl(W+5,-214,-190,62);cap(W+5,-214,84);kinh(-270,-218);cyl(W+14,-H,-H+36,62);cap(W+14,-H,84);cap(W-14,-H,54);cyl(W-32,-H-18,-H-2,70);cap(W-32,-H-18,94);
 for(let i=-2;i<=2;i++){const X=i*24;c.fillStyle=G(150);c.fillRect(X-7,-H+Math.sqrt(1-(X/76)**2)*28+10,14,6)}c.restore()}
// Việt cỡ 108 px, tư thế bay, đồ EVA trắng, mảng slot xám vừa
function viet(c,x,y,h=108,fl=1,ga=0){const k=h/108;c.save();c.translate(x,y);c.scale(k*fl,k);c.rotate(.06);const w=226,b=164,s=122,o=G(52);
 const lim=(p,l,v)=>{line(c,p,o,l+3);line(c,p,G(v),l)};
 poly(c,[[-27,-30],[-8,-36],[-4,8],[-22,12],[-29,4]],G(s),o,1.8);poly(c,[[-27,-30],[-20,-32],[-16,11],[-22,12],[-29,4]],G(s*.66));
 lim([[-6,14],[-15,30],[-29,40]],11,b);lim([[-29,40],[-35,45]],11,86);lim([[5,14],[7,32],[-5,47]],12.5,w);lim([[-5,47],[-9,53]],12.5,96);line(c,[[4,27],[9,29]],G(s),6);
 poly(c,[[-13,-22],[12,-23],[16,-6],[12,17],[-9,18],[-15,0]],G(w),o,1.8);poly(c,[[-13,-22],[-6,-23],[-4,18],[-9,18],[-15,0]],G(b));poly(c,[[-13,6],[14,4],[12,17],[-9,18]],G(s));poly(c,[[0,-13],[11,-13],[11,-1],[1,-1]],G(90),o,1);ell(c,6,-7,3,3,G(210));
 c.save();c.translate(9,-15);c.rotate(ga);lim([[0,0],[12,7],[24,4]],9,w);line(c,[[1,1],[6,4]],G(s),9);poly(c,[[20,-3],[40,-3],[46,0],[46,5],[40,7],[24,8],[20,12]],G(74),o,1.5);poly(c,[[24,-3],[40,-3],[42,0],[24,1]],G(128));c.restore();
 ell(c,0,-37,17,17.5,G(w),o,2);c.save();c.beginPath();c.ellipse(0,-37,17,17.5,0,0,7);c.clip();c.fillStyle=G(b);c.fillRect(-20,-60,11,50);c.restore();ell(c,5,-36,11.5,11.5,G(44),G(90),1.6);poly(c,[[0,-38],[13,-39],[13,-32],[8,-27],[2,-29]],G(172));poly(c,[[-3,-43],[4,-46],[14,-44],[13,-39],[0,-37]],G(24));
 c.restore()}
function chu(c,t,x,y,sz,v,al,wt){c.font=`${wt||600} ${sz}px "Segoe UI"`;c.fillStyle=G(v);c.textAlign=al||'left';c.textBaseline='alphabetic';c.fillText(t,x,y)}
// Neo: gốc xúc tu cắm vào ổ tròn. Gốc tọa độ là tâm ổ, xúc tu chạy theo +x
function neo(c,x,y,rot,k,tt,o={}){c.save();c.translate(x,y);c.rotate(rot);if(o.lat)c.scale(1,-1);c.scale(k,k);seed(5);
 const v=tt=='dut'?120:226;for(let i=0;i<6;i++){const a=(i+.5)/6*6.283;if(tt=='dut'&&(i==0||i==5))continue;horn(c,Math.cos(a)*78,Math.sin(a)*78,Math.cos(a),Math.sin(a),46,17,.5*(Math.sin(a)>0?1:-1),{v:tt=='dut'?96:150,lw:3})}
 ell(c,0,0,92,92,G(52),G(20),5);ell(c,0,0,78,78,G(tt=='dut'?40:84));
 for(let i=0;i<12;i++){if(tt=='ran'&&[1,3,4,5,8,9].includes(i))continue;if(tt=='dut')continue;const a=(i+.5)/12*6.283,d=.17;poly(c,[[Math.cos(a-d)*74,Math.sin(a-d)*74],[Math.cos(a+d)*74,Math.sin(a+d)*74],[Math.cos(a+d*.8)*50,Math.sin(a+d*.8)*50],[Math.cos(a-d*.8)*50,Math.sin(a-d*.8)*50]],G(v))}
 ell(c,0,0,45,45,G(26),G(16),3);
 if(tt!='dut'){const L=o.L||250,S=spl(o.P||[[0,0,40],[60,0,37],[130,0,33],[L,0,31]],{b:.3});tube(c,S,{rg:26,v:V.than*1.05,lw:3});ell(c,0,0,41,41,G(V.than*.62),G(26),4);ell(c,-5,-3,30,31,G(V.than*1.1));dai(c,S,84/S.L,30/S.L,{k:1.3});
  if(tt=='ran'){poly(c,[[-96,20],[-46,16],[-38,34],[-52,48],[-50,82],[-84,60]],G(12));const cr=(p,w)=>{line(c,p,G(12),w)};cr([[-86,-30],[-52,-20],[-36,-34],[-8,-16],[14,-26],[40,-8],[62,-20]],8);cr([[-36,-34],[-28,-66],[-40,-90]],7);cr([[14,-26],[26,-58],[18,-84]],7);cr([[-8,-16],[-14,22],[-40,46],[-44,82]],8);cr([[-14,22],[16,40],[24,76]],6);cr([[62,-20],[86,6],[112,-10],[150,14],[170,-4]],7);cr([[86,6],[92,34]],6);
   poly(c,[[128,-36],[176,-36],[164,-14],[146,-20]],G(14));poly(c,[[150,36],[190,34],[176,16]],G(14));for(const[a,b]of[[136,-30],[152,-30],[166,-31]])line(c,[[a-8,b-6],[a+4,b+6],[a+14,b-2]],G(150),4);
   [[-112,-60,.4],[-70,104,1],[50,-108,2],[96,-66,.8]].forEach(q=>{c.save();c.translate(q[0],q[1]);c.rotate(q[2]);poly(c,[[-13,-8],[10,-12],[15,6],[-6,12]],G(132),G(36),3);c.restore()})}}
 else{for(let i=0;i<9;i++){const a=i/9*6.283+.2;horn(c,Math.cos(a)*40,Math.sin(a)*40,Math.cos(a+.5),Math.sin(a+.5),18+rnd()*20,8,.4,{v:70,lw:2.5})}ell(c,0,0,30,30,G(8));
  [[[-88,20],[-50,8],[-34,16]],[[70,58],[46,34],[30,30]],[[-30,-86],[-22,-52],[-28,-34]]].forEach(p=>line(c,p,G(10),8));poly(c,[[60,-70],[104,-52],[98,30],[70,20],[82,-14],[58,-34]],G(16));
  if(o.vang!==0){const S=spl(o.PV||[[168,-26,34],[222,-58,35],[290,-52,33],[352,-4,31]],{b:.3});for(let i=-3;i<=3;i++){const p=pt(S,0,i/3.4);horn(c,p[0]+4,p[1],-1+rnd()*.3,.35+i*.14,24+rnd()*30,8,.3*(i%2?1:-1),{v:112,lw:2.5})}tube(c,S,{rg:26,v:V.than*1.05,lw:3});const e=S[0];ell(c,e.x,e.y,17,32,G(150),G(30),4,Math.atan2(e.ty,e.tx));ell(c,e.x-1,e.y+2,9,19,G(44),null,0,Math.atan2(e.ty,e.tx));dai(c,S,.42,.14,{k:1.3});
   [[120,-70,.4],[132,30,1],[150,74,2],[96,96,.8]].forEach(q=>{c.save();c.translate(q[0],q[1]);c.rotate(q[2]);poly(c,[[-15,-9],[12,-14],[18,7],[-7,14]],G(132),G(36),3);c.restore()})}}
 c.restore()}

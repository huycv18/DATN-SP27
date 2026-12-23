// Khối đơn giản chiếu song song đúng camera Rotation (45,45,0), chỉ để kiểm bóng dáng, không phải asset.
// Trục dụng cụ: x hướng bắn, y lên, z sang phải người cầm. 1000 đơn vị = Việt cao 1,0 u.
const C45=Math.SQRT1_2;
class Khoi{constructor(phi){this.c=Math.cos(phi);this.s=Math.sin(phi);this.q=[];}
 // phi: góc hướng nhìn trên mặt đất theo màn hình, 0 = sang phải, dương = xoay về phía người xem
 pr(p){const gx=p[0]*this.c-p[2]*this.s, near=p[0]*this.s+p[2]*this.c;return [gx,-(p[1]*C45-near*C45),p[1]*C45+near*C45];}
 poly(ps,t){const q=ps.map(p=>this.pr(p));this.q.push({k:0,q,d:q.reduce((a,b)=>a+b[2],0)/q.length,t});}
 ball(p,r,t,t2){const q=this.pr(p);this.q.push({k:1,q,r,d:q[2]+r*.3,t,t2});}
 cap(a,b,r,t,t2,r2=r){const L=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),n=Math.max(2,Math.ceil(L/3));for(let i=0;i<=n;i++){const k=i/n;this.ball(a.map((v,j)=>v+(b[j]-v)*k),r+(r2-r)*k,t,t2);}}
 // lăng trụ: hình nghiêng [x,y] dày từ z0 đến z1
 prism(pts,z0,z1,t,top,M){const n=Math.ceil((z1-z0)/4),f=M||(p=>p);for(let i=0;i<=n;i++){const z=z0+(z1-z0)*i/n;this.poly(pts.map(p=>f([p[0],p[1],z])),(i==n&&this.c>0||i==0&&this.c<0)?t:top);}}
 // tròn xoay quanh trục song song x
 rev(pro,cy,t,top,M){const f=M||(p=>p);for(let j=0;j<pro.length-1;j++){const[a,ra]=pro[j],[b,rb]=pro[j+1],n=Math.max(1,Math.ceil(Math.abs(b-a)/4));for(let i=0;i<=n;i++){const k=i/n,x=a+(b-a)*k,r=ra+(rb-ra)*k,u=[],v=[];for(let g=0;g<=16;g++){const A=Math.PI*g/16;u.push(f([x,cy+r*Math.sin(A),r*Math.cos(A)]));v.push(f([x,cy-r*Math.sin(A),r*Math.cos(A)]));}this.poly(u,top);this.poly(v,t);}}}
 bbox(){let b=[1e9,1e9,-1e9,-1e9];for(const o of this.q)for(const p of(o.k?[[o.q[0]-o.r,o.q[1]-o.r],[o.q[0]+o.r,o.q[1]+o.r]]:o.q)){b[0]=Math.min(b[0],p[0]);b[1]=Math.min(b[1],p[1]);b[2]=Math.max(b[2],p[0]);b[3]=Math.max(b[3],p[1]);}return b;}
 draw(g,x,y,s,den){this.q.sort((a,b)=>a.d-b.d);g.save();g.translate(x,y);g.scale(s,s);
  for(const o of this.q){g.fillStyle=den||o.t;if(o.k){g.beginPath();g.arc(o.q[0],o.q[1],o.r,0,7);g.fill();if(!den&&o.t2){g.save();g.clip();g.fillStyle=o.t2;g.beginPath();g.arc(o.q[0]-o.r*.35,o.q[1]-o.r*.45,o.r*.95,0,7);g.fill();g.restore();}}
   else{g.beginPath();o.q.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();g.strokeStyle=g.fillStyle;g.lineWidth=4;g.lineJoin="round";g.stroke();}}g.restore();}}
const c1='#dcdcdc',c2='#b4b4b4',c3='#858585',c4='#565656',c5='#333',cw='#fff',cs='#959595',csd='#6e6e6e';
const R=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
// scale quanh gốc cho Tether
const TS=.88;
const DC={
 tetherA(k,M){const m=p=>M([p[0]*TS,p[1]*TS,p[2]*TS]);k.prism([[-98,30],[-98,92],[-80,108],[70,108],[70,12],[-80,12]],-40,40,c2,c1,m);k.rev([[-122,30],[-96,38]],62,c4,c3,m);k.ball(m([122,62,0]),101*TS,c2,c1);k.ball(m([128,66,14]),60*TS,c4,c3);k.rev([[206,40],[226,40],[226,42],[284,86],[284,94],[302,94],[302,68],[314,44],[313,0]],62,c3,c2,m);k.prism([[-26,8],[26,8],[0,-118],[-56,-118]],-22,22,c4,c3,m);},
 tetherB(k,M){k.prism(R(-120,6,102,78),-36,36,c2,c1,M);k.cap(M([-154,104,0]),M([-154,-44,0]),42,c2,c1);for(let a=0;a<48;a++){const A=a*Math.PI/24;k.ball(M([220+90*Math.cos(A),42+90*Math.sin(A),0]),22,c2,c1);}k.prism([[-26,8],[26,8],[0,-118],[-56,-118]],-22,22,c4,c3,M);},
 tetherC(k,M){k.rev([[-220,58],[-190,80],[30,58],[56,42]],0,c2,c1,M);k.prism([[-190,70],[-180,150],[-140,164],[-60,154],[-30,130],[-20,60]],-42,42,c2,c1,M);k.prism([[34,50],[58,152],[84,160],[112,120],[104,60]],-60,60,c3,c1,M);k.ball(M([95,0,0]),52,c4,c3);},
 stasis(k,M){k.prism(R(-136,6,190,104),-42,42,c2,c1,M);for(let i=0;i<6;i++){const x=-96+i*50;k.cap(M([x,100,0]),M([x,154,0]),16,c2,c1);}
  k.rev([[190,38],[226,36],[226,66],[250,126],[250,134],[322,134],[342,116],[343,0]],54,c2,c1,M);k.prism([[-26,8],[26,8],[0,-118],[-56,-118]],-22,22,c4,c3,M);},
 rifle(k,M0){const M=p=>M0([p[0]*.9,p[1]*.9,p[2]*.9]);k.prism([[-128,22],[-128,78],[-102,100],[110,100],[164,84],[164,18],[134,2],[-106,2]],-36,36,c2,c1,M);k.rev([[140,20],[160,20],[160,40],[300,40],[300,25],[504,25],[520,38],[562,38],[574,14]],52,c2,c1,M);k.rev([[362,36],[392,36]],52,c4,c3,M);
  
  const P=[[-116,66],[-262,66],[-296,50],[-302,-10],[-290,-42],[-262,-50],[-150,22]];for(let i=0;i<P.length-1;i++)k.cap(M([...P[i],0]),M([...P[i+1],0]),11,c3,c2);k.prism(R(64,-102,168,2),-32,32,c4,c3,M);k.prism([[-24,100],[-24,126],[6,138],[34,126],[34,100]],-10,10,c4,c4,M);k.prism([[-26,8],[26,8],[0,-118],[-56,-118]],-22,22,c4,c3,M);
  const H=[[150,-34],[230,-54],[310,-36],[372,22]];for(let i=0;i<3;i++)k.cap(M([...H[i],0]),M([...H[i+1],0]),9,c4,c4);},
 than(k,M){k.prism([[-146,30],[-146,112],[-122,136],[132,136],[172,112],[172,24],[140,4],[-120,4]],-56,56,c2,c1,M);const q=[[-52,128],[-30,192],[84,192],[102,128]];for(let i=0;i<3;i++)k.cap(M([...q[i],0]),M([...q[i+1],0]),14,c4,c3);
  k.prism([[-26,8],[26,8],[-2,-128],[-58,-128]],-22,22,c4,c3,M);k.prism(R(-112,-206,64,-122),-42,42,c4,c3,M);k.prism([[56,10],[76,10],[44,-128],[24,-128]],-10,10,c4,c4,M);k.cap(M([150,0,0]),M([150,-134,0]),21,c4,c3);k.rev([[172,56],[204,66]],66,c4,c3,M);},
 drill(k,M){DC.than(k,M);k.rev([[204,82],[262,64]],66,c2,c1,M);k.rev([[256,68],[316,50]],66,c2,c1,M);k.rev([[308,54],[366,34]],66,c2,c1,M);k.rev([[358,38],[404,20],[452,1]],66,c2,c1,M);},
 thermal(k,M){DC.than(k,M);k.rev([[204,40],[214,40],[214,86],[230,86],[230,40],[238,40],[238,74],[254,74],[254,40],[266,40]],66,c3,c2,M);const q=[[262,102],[304,150],[424,150],[442,130],[442,2],[424,-18],[304,-18],[262,30]].map(p=>[p[0]<300?p[0]+12:p[0],p[1]]);for(let i=0;i<8;i++)k.cap(M([...q[i],0]),M([...q[(i+1)%8],0]),19,cw,cw);},
 salvage(k,M){DC.than(k,M);k.rev([[204,52],[246,52]],66,c4,c3,M);
  // hàm tách thành mảnh lồi để giữ khe hở
  const t=[[226,74],[252,150],[330,198],[420,184],[474,118],[430,128],[396,134],[358,136],[336,112],[262,56]],d=[[226,58],[252,-18],[326,-60],[400,-46],[446,6],[404,0],[370,-4],[334,18],[300,60],[262,76]];k.prism(t,-26,26,c2,c1,M);k.prism(d,-26,26,c3,c2,M);k.rev([[232,30],[292,30]],66,c4,c4,M);}
};
const HAI={rifle:[150,-4],drill:[150,-60],thermal:[150,-60],salvage:[150,-60],stasis:[90,-6]};   // chỗ tay trước nắm
function vietIso(phi,mon,o={}){const k=new Khoi(phi),tilt=o.tilt??.22;
 const B=p=>{const y=p[1]-480;return[p[0]+Math.sin(tilt)*y,480+Math.cos(tilt)*y-Math.sin(tilt)*p[0]*.6,p[2]];};
 const two=mon!=='tetherA'&&mon!=='tetherB'&&mon!=='tetherC'&&mon!=='stasis';
 // dụng cụ ở tay, đưa ra trước và lệch phải
 const O=o.O||(mon==="rifle"?[225,665,128]:two?[205,545,88]:[290,640,120]),pit=o.pit??0,cp=Math.cos(pit),sp=Math.sin(pit);
 const M=p=>[O[0]+p[0]*cp+p[1]*sp,O[1]+p[1]*cp-p[0]*sp,O[2]+p[2]];
 const ik=(a,b,L,pole)=>{const d=b.map((v,i)=>v-a[i]),D=Math.min(Math.hypot(...d),2*L-1),h=Math.sqrt(L*L-D*D/4),n=Math.hypot(...pole);return a.map((v,i)=>v+d[i]/2+pole[i]/n*h);};
 if(!o.chiTay)
 {// đầu và mũ to theo tỉ lệ sprite
 k.ball(B([40,850,0]),132,c2,c1);k.ball(B([92,850,0]),92,c5,c4);k.cap(B([10,880,120]),B([10,880,160]),9,c4);k.cap(B([10,880,160]),B([10,1010,160]),9,c4);k.ball(B([10,1012,160]),15,cs);
 k.cap(B([10,690,-50]),B([10,690,50]),105,csd,cs);k.cap(B([0,590,-32]),B([0,590,32]),98,c2,c1);k.cap(B([0,500,-34]),B([0,500,34]),94,c2,c1);
 const q=[[-95,745],[-205,730],[-205,540],[-95,520]];for(let z=-140;z<=140;z+=5)k.poly(q.map(p=>B([p[0],p[1],z])),z>=140&&k.c>0?c4:(Math.abs(z)<60?c3:c2));
 // chân co, trôi phía sau
 const legs=o.legs||[[[-10,470,70],[-20,255,92],[-200,150,104]],[[10,470,-70],[120,320,-84],[50,130,-92]]];
 for(const[a,b,c]of legs){k.cap(B(a),b,70,c2,c1,60);k.cap(b,c,58,c2,c1,54);k.cap([c[0]+6,c[1]+10,c[2]],[c[0]+4,c[1]-6,c[2]],58,cs);k.cap([c[0],c[1]-24,c[2]],[c[0]+62,c[1]-62,c[2]],50,c4,c3);}
 }
 const sR=B([-35,725,146]),sL=B([75,725,-132]);
 const hR=M(mon==='tetherC'?[60,0,0]:[-14,-52,0]);const eR=ik(sR,hR,175,[-.4,-1,.7]);
 if(!o.chiTay){k.ball(sR,74,csd,cs);k.cap(sR,eR,56,c2,c1,50);k.cap(eR,hR,48,c2,c1,42);}k.ball(hR,45,c4,c3);
 const hh=HAI[mon];const hL=hh?M([hh[0],hh[1]-20,-6]):(o.tayTrai||[80,440,-190]);const eL=ik(sL,hL,mon==="rifle"?205:190,hh?[-.1,-1,-.35]:[-.5,-.6,-.6]);
 if(!o.chiTay){k.ball(sL,74,csd,cs);k.cap(sL,eL,56,c2,c1,50);k.cap(eL,hL,48,c2,c1,42);}k.ball(hL,45,c4,c3);
 const n0=k.q.length;let body=k.bbox();
 if(mon)DC[mon](k,M);
 return k;}
// chiều cao thân (không ăng-ten, không dụng cụ) để quy về đúng 108 px
function caoThan(phi){const k=vietIso(phi,null,{O:[290,640,120]});k.q=k.q.filter(o=>!(o.k&&(o.r<16)));return k.bbox();}

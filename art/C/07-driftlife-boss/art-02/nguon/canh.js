// Cảnh hai pha. Camera isometric (45,45,0): trục sàn nghiêng 0,707 trên màn.
const K=.707;
function phong(c,X0,W,H,gx,gy,o={}){ // gx,gy: góc phòng, chân tường
 const w=(x)=>gy+Math.abs(x-gx)*K,h=300,L=-40,R=W+40;c.fillStyle=G(16);c.fillRect(0,0,W,H);
 poly(c,[[gx,gy],[R,w(R)],[R,H+600],[L,H+600],[L,w(L)]],G(46));
 for(let i=-9;i<16;i++){const d=i*112;line(c,[[gx+d,gy+d*K],[gx+d-1200,gy+d*K+1200*K]],G(38),3);line(c,[[gx-d,gy+d*K],[gx-d+1200,gy+d*K+1200*K]],G(38),3)}
 // vài ô sàn lệch tông
 for(const[a,b]of[[1,3],[4,1],[2,5],[5,4],[3,2],[6,2],[1,6]]){const p=(u,v)=>[gx+(u-v)*112,gy+(u+v)*112*K];poly(c,[p(a+.04,b+.04),p(a+.96,b+.04),p(a+.96,b+.96),p(a+.04,b+.96)],G((a+b)%2?52:41));}
 poly(c,[[L,-900],[R,-900],[R,w(R)-h],[gx,gy-h],[L,w(L)-h]],G(14));
 poly(c,[[gx,gy],[L,w(L)],[L,w(L)-h],[gx,gy-h]],G(33));poly(c,[[gx,gy],[R,w(R)],[R,w(R)-h],[gx,gy-h]],G(25));
 for(const s of[-1,1]){const m=s<0?33:25;for(let i=0;i<9;i++){const x=gx+s*i*112;const q=(d,y)=>[gx+s*(i*112+d),gy+(i*112+d)*K-y];
   poly(c,[q(8,30),q(104,30),q(104,190),q(8,190)],G(m+(i%3==1?6:3)),G(m-10),2);poly(c,[q(8,204),q(104,204),q(104,286),q(8,286)],G(m-5),G(m-10),2);if(i%2)poly(c,[q(0,0),q(14,0),q(14,h),q(0,h)],G(m+13),G(m-8),2)}
  line(c,[[gx,gy-h],[gx+s*1000,gy-h+1000*K]],G(m+18),9);line(c,[[gx,gy],[gx+s*1000,gy+1000*K]],G(20),5)}
}
function bongsan(c,x,y,a,b){ell(c,x,y,a,b,G(27))}
function vach2(c,x,y,s,san){c.save();c.translate(x,y);const f=san?((u,v)=>[(u-v)*52,(u+v)*52*K]):((u,v)=>[u*50,v*62+s*u*50*K]);const P=[[-1,-.85],[-.8,-1],[1,-1],[1,.8],[.75,1],[-1,1]].map(p=>f(...p));poly(c,P.map(p=>[p[0]+3,p[1]+6]),G(16));poly(c,P,G(66),G(26),2);for(const a of[-.82,.82])for(const b of[-.82,.82]){const p=f(a,b);ell(c,...p,3,3,G(100))}c.restore()}
// Pha 1: cuộn quanh trụ lõi, căng ba xúc tu tới ba neo
function pha1(c,x,y,NE,kk=.72){seed(11);c.save();c.translate(x,y);c.scale(kk,kk);NE=NE.map(n=>({...n,x:(n.x-x)/kk,y:(n.y-y)/kk}));x=0;y=0;bongsan(c,14,34,196,116);
 const R=116,rr=42,pi=Math.PI,hel=(f0,f1,y0,y1)=>{const P=[];for(let i=0;i<=16;i++){const t=i/16,f=f0+(f1-f0)*t;P.push([Math.cos(f)*R,y0+(y1-y0)*t+Math.sin(f)*R*.42,rr])}return spl(P,{n:5,b:.3})};
 // thân quấn: trước 1, sau, trước 2, rồi cổ vắt lên đỉnh trụ
 const T1=hel(-.62,pi+.25,30,-16),R1=T1.forEach(q=>{q.r=Math.min(q.r,6+q.s*.42)}),S1=hel(pi-.1,2*pi-.2,-14,-108),T2=hel(-.4,pi+.2,-108,-148);
 for(const[dx,dy,r]of[[-132,-230,36],[140,-190,38],[-40,-330,30]]){const P=[];for(let i=0;i<=10;i++){const a=i/10*4.6+Math.atan2(dy+130,dx)-2.3;P.push([dx+Math.cos(a)*r,dy+Math.sin(a)*r,8])}tube(c,spl(P,{n:6}),{rg:10,v:66,lw:1.8})}
 [S1].forEach(S=>tube(c,S,{rg:20,v:V.than*.8}));
 truloi(c,0,6,1);
 const gai=(S,s,l)=>{const q=at(S,s);horn(c,q.x-q.nx*q.r*.8,q.y-q.ny*q.r*.8,-q.nx,-q.ny,l,11,.25,{v:V.nga*.85})};
 const vuon=n=>{if(n.tr){ell(c,n.ax,n.ay,41,38,G(V.than*.6),G(V.than*.32),4);ell(c,n.ax-5,n.ay-6,33,29,G(V.than))}const S=spl([[n.ax,n.ay,n.tr?36:30],[n.ax+(n.x-n.ax)*.4,n.ay+(n.y-n.ay)*.4-8,23],[n.x+(n.ax-n.x)*.2,n.y+(n.ay-n.y)*.2-3,19],[n.x,n.y,17]],{b:-.3});tube(c,S,{rg:17,v:V.than*.98,lw:2.2});dai(c,S,.44,.08,{k:.8});dai(c,S,.7,.06,{k:.8})};NE.filter(n=>!n.tr).forEach(vuon);
 [T1,T2].forEach((S,i)=>{tube(c,S,{rg:20});plate(c,S,[.14,.42][i],[.4,.72][i],-.62,.5,{sl:i==1,k:1.15});plate(c,S,[.56,.14][i],[.8,.32][i],-.35,.78,{k:1.1});plate(c,S,[.84,.82][i],[.97,.96][i],-.6,.4,{k:1,v:112});dom(c,S,[.48,.37][i],.1,7)});NE.filter(n=>n.tr).forEach(vuon);
 const S=spl([[-116,-140,43],[-122,-200,47],[-84,-268,52],[-14,-300,56],[44,-282,58],[66,-256,58]],{b:.34});for(const s of[.24,.38,.52,.66,.78])gai(S,s,52-Math.abs(s-.5)*40);tube(c,S,{rg:20});plate(c,S,.1,.32,-.6,.5,{k:1.15});plate(c,S,.42,.64,-.85,.1,{k:1.15});plate(c,S,.5,.68,.25,.95,{k:1,v:112});dom(c,S,.37,.35,7);mieng(c,76,-232,68,.86,.35,{rang:.82});c.restore();
}
// Pha 2: rời tổ, bay tự do, ngực mở
function pha2(c,x,y,kieu){seed(23);bongsan(c,x+168,y+228,236,46);
 // thân: đuôi trên phải, võng xuống, dựng cổ bên trái. Gai nằm phía lưng
 const S=spl([[x+438,y+40,2.5],[x+420,y-40,17],[x+356,y-84,31],[x+280,y-62,41],[x+214,y+18,49],[x+140,y+92,56],[x+50,y+96,60],[x+4,y+28,61],[x-2,y-50,56]],{b:.3,n:16});
 const XT=[[[x-30,y+6,14],[x-96,y-34,12],[x-138,y+10,9],[x-146,y+52,7]],[[x-26,y+60,14],[x-84,y+58,12],[x-122,y+104,9],[x-112,y+146,7]],[[x+40,y+90,15],[x+24,y+148,12],[x+54,y+186,9],[x+92,y+184,7]]];
 const XS=[[[x+52,y+0,14],[x+112,y-52,12],[x+168,y-40,9],[x+192,y-8,7]],[[x+120,y+110,14],[x+150,y+164,11],[x+200,y+176,8],[x+232,y+152,7]]];
 XS.slice(0,1).forEach(p=>xuctu(c,p,{mong:36,cv:.5}));
 for(let i=0;i<13;i++){const s=.1+i*.058,q=at(S,s);if(s>.7)break;const l=34+44*Math.sin(Math.min(1,s*1.45)*Math.PI*.85);horn(c,q.x+q.nx*q.r*.72,q.y+q.ny*q.r*.72,q.nx-q.tx*.45,q.ny-q.ty*.45,l,6+q.r*.2,-.22,{lw:2})}
 xuctu(c,XS[1],{mong:34,cv:-.5});
 tube(c,S,{rg:20});[[.16,.24],[.3,.4],[.46,.55],[.6,.69]].forEach(([a,b],i)=>plate(c,S,a,b,i%2?-.5:-.2,i%2?.4:.85,{k:.9}));dai(c,S,.42,.025,{k:.8});for(const s of[.13,.27,.435,.58,.71])dom(c,S,s,-.45,4.6);
 // ba gốc xúc tu đã đứt khỏi neo ở pha 1
 for(const [s,l]of[[.15,20],[.36,46],[.52,44]]){const q=at(S,s),a=[q.x-q.nx*q.r*.45,q.y-q.ny*q.r*.45],d=[-q.nx-q.tx*.35,-q.ny-q.ty*.35],w=Math.min(19,q.r*.5),e=[a[0]+d[0]*(l+q.r*.4),a[1]+d[1]*(l+q.r*.4)+6];ell(c,a[0],a[1],w*1.25,w*1.15,G(V.than*.95),G(V.than*.32),2.5);const g=Math.atan2(e[1]-a[1],e[0]-a[0]);for(let i=-2;i<=2;i++)horn(c,e[0]-Math.sin(g)*i*w*.4,e[1]+Math.cos(g)*i*w*.4,Math.cos(g+i*.2),Math.sin(g+i*.2),14+rnd()*12,4.5,.2,{v:120,lw:1.6});const Z=spl([[a[0],a[1],w],[(a[0]+e[0])/2,(a[1]+e[1])/2-2,w*.95],[e[0],e[1],w*.9]],{b:.3});tube(c,Z,{rg:13,v:V.than*1.05,lw:2});ell(c,e[0],e[1],w*.4,w*.86,G(160),G(28),2,g);ell(c,e[0]+1,e[1],w*.2,w*.5,G(40),null,0,g)}
 XT.forEach((p,i)=>xuctu(c,p,{mong:38,cv:i==2?-.5:-.5}));
 mieng(c,x-6,y-84,60,.8,-.12);nguc(c,x+0,y+30,.02,.46,kieu,'mo')}
function haiPha(c,kieu='A'){
 c.save();c.beginPath();c.rect(0,0,957,1080);c.clip();phong(c,0,957,1080,470,250);
 const N1=[{x:150,y:352,r:.25,ax:-90,ay:-170,s:1},{x:812,y:366,r:Math.PI-.25,ax:100,ay:-92,tr:1,s:-1,lat:1},{x:170,y:812,r:-.55,ax:-92,ay:20,tr:1,san:1}];
 N1.forEach(n=>vach2(c,n.x,n.y,n.san?0:n.s<0?1:-1,n.san));
 pha1(c,486,742,N1);N1.forEach(n=>neo(c,n.x,n.y,n.r,.46,'nguyen',{lat:n.lat,L:130,P:[[0,0,38],[50,0,34],[90,0,32],[130,0,31]]}));
 bongsan(c,640,1010,34,17);viet(c,650,900,108,-1,.35);c.restore();
 c.save();c.translate(963,0);c.beginPath();c.rect(0,0,957,1080);c.clip();phong(c,0,957,1080,410,80);
 const N2=[{x:90,y:182,r:.25,s:1},{x:752,y:196,r:Math.PI-.25,s:-1,lat:1},{x:110,y:642,r:-.55,san:1}];N2.forEach(n=>{vach2(c,n.x,n.y,n.san?0:n.s<0?1:-1,n.san);neo(c,n.x,n.y,n.r,.46,'dut',{lat:n.lat,vang:0})});
 bongsan(c,434,580,82,48);truloi(c,426,572,.72);
 pha2(c,465,800,kieu);
 bongsan(c,146,1020,34,17);viet(c,140,900,108,1,-.05);c.restore();
 c.fillStyle=G(210);c.fillRect(957,0,6,1080);chu(c,'PHA 1',32,58,38,236,'left',700);chu(c,'PHA 2',995,58,38,236,'left',700);
 for(const[x,y]of[[718,900],[963+212,900]]){line(c,[[x,y-56],[x,y+52]],G(200),2);line(c,[[x-7,y-56],[x+7,y-56]],G(200),2);line(c,[[x-7,y+52],[x+7,y+52]],G(200),2);chu(c,'108 px',x+12,y+6,22,214)}
}

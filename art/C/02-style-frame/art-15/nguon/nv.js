// Viet va Niamh, sprite EVA. Don vi ve ~540/u. opt: {slot:'30'|'3', mask, line}
let CID=0, OPT={}, BODY=[];
const P=a=>'M'+a.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z', ALL='M-400-400H1000V1000H-400Z';
function limb(pts,o={}){const n=pts.length,N=48,C=[];const cr=(a,b,c,d,t)=>.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t*t*t);
  for(let i=0;i<=N;i++){const u=i/N*(n-1),k=Math.min(n-2,u|0),t=u-k,g=j=>pts[Math.max(0,Math.min(n-1,j))];C.push([0,1,2].map(q=>cr(g(k-1)[q],g(k)[q],g(k+1)[q],g(k+2)[q],t)))}
  const nrm=C.map((p,i)=>{const a=C[Math.max(0,i-1)],b=C[Math.min(N,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]}),tan=nrm.map(v=>[v[1],-v[0]]);
  const off=(i,s,r=1,dx=0,dy=0)=>[C[i][0]+nrm[i][0]*C[i][2]*s*r+dx,C[i][1]+nrm[i][1]*C[i][2]*s*r+dy];
  const cap=(i,q,r,dx,dy)=>Array.from({length:13},(_,k)=>{const a=k/12*Math.PI;return[0,1].map(z=>C[i][z]+q*C[i][2]*r*(Math.cos(a)*nrm[i][z]+Math.sin(a)*tan[i][z])+(z?dy:dx))});
  const full=(r=1,dx=0,dy=0)=>{const a=[],b=[];for(let i=0;i<=N;i++){a.push(off(i,1,r,dx,dy));b.push(off(i,-1,r,dx,dy))}return P([...a,...cap(N,1,r,dx,dy),...b.reverse(),...cap(0,-1,r,dx,dy)])};
  const at=(t,s,m=1.3)=>{t=Math.max(-.4,Math.min(1.4,t));const i=Math.max(0,Math.min(N,t*N)),j=i|0,e=(t-i/N)*N;const p=off(j,s,m);if(!e)return p;if(j>=N||i==0&&t<0){const L=e/N*Math.hypot(C[N][0]-C[0][0],C[N][1]-C[0][1])*1.2;return[p[0]+tan[j][0]*L,p[1]+tan[j][1]*L]}const q=off(j+1,s,m);return[p[0]+(q[0]-p[0])*e,p[1]+(q[1]-p[1])*e]};
  const band=(t1,t2,sk=0,bow=.03)=>{const a=[],b=[];for(let k=0;k<=10;k++){const s=1-k/5;a.push(at(t1+sk*s+bow*(1-s*s),s));b.push(at(t2+sk*s+bow*(1-s*s),s))}return P([...a,...b.reverse()])};
  const strip=(s,r0,r1)=>{const a=[],b=[];for(let i=0;i<=N;i++){a.push(off(i,s,r0));b.push(off(i,s,r1))}const e=[0,1].map(q=>C[N][q]+tan[N][q]*C[N][2]*1.3+nrm[N][q]*s*C[N][2]*r0);return P([...a,e,...b.reverse()])};
  // nep vai: luoi liem tu mep vao trong
  const fold=(t,s,len=.9,w=.05)=>{const A=at(t,s,1.05),B=at(t+.1,s,1.05),E=at(t+.15,s*(1-len),1),m1=at(t+.02,s*(1-len*.62),1),m2=at(t+.12,s*(1-len*.5),1);return`M${A}Q${m1} ${E}Q${m2} ${B}Z`};
  return{d:full(),lit:full(o.lr||.86,o.lx??-9,o.ly??-9),band,strip,fold,at,full}}
const f=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`;
const PAL=(c,cd,cl,ch)=>({lt:{s:'#E8EEF5',c,g:'#6F7B96',k:'#39426A',w:'#F7FAFF',f:'#B4C0D4',h:ch},dk:{s:'#B4C0D4',c:cd,g:'#4A5474',k:'#272E52',w:'#C6D0E2',f:'#8492AE',h:c},ln:{s:'#5E6A8C',c:cl,g:'#2A3152',k:'#171C38',w:'#5E6A8C',f:'#5E6A8C',h:cl}});
const one=c=>({s:c,c:c=='#f00'?'#0f0':c,g:c,k:c,w:c,f:c,h:c=='#f00'?'#0f0':c});
const MK={lt:one('#f00'),dk:one('#f00'),ln:one('#f00')};
// cast: bong do cung len phan da ve truoc do
function part(d,lit,body,K,o={}){const a='c'+(CID++),b='c'+(CID++),m='c'+(CID++);let s='';
  if(o.cast&&!OPT.mask&&BODY.length){s+=`<clipPath id="${m}b">${BODY.map(q=>`<path d="${q}"/>`).join('')}</clipPath><g clip-path="url(#${m}b)" style="mix-blend-mode:multiply"><path d="${d}" transform="translate(${o.cast[0]} ${o.cast[1]})" fill="#B4A6BE"/></g>`}
  s+=`<clipPath id="${a}"><path d="${d}"/></clipPath><clipPath id="${b}" clip-path="url(#${a})"><path d="${lit}"/></clipPath>`;
  if(OPT.line)s+=`<mask id="${m}" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1400" height="1400"><path d="${d}" fill="#fff" stroke="#fff" stroke-width="${OPT.line*2}" stroke-linejoin="round"/></mask><g mask="url(#${m})">${body(K.ln)}</g>`;
  s+=`<g clip-path="url(#${a})">${body(K.dk)}</g><g clip-path="url(#${b})">${body(K.lt)}</g>`;if(!o.no)BODY.push(d);return s}
// ung nhin ngang, mui huong phai; flip cho nguoi quay trai. slim: mui nhon
function boot(x,y,rot,flip,K,slim){const lo=OPT.slot=='3',a=rot*Math.PI/180,c=Math.cos(a),n=Math.sin(a),z=slim?.84:1;
  const T=d=>d.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,u,v)=>{u=+u*z*(flip?-1:1);v=+v*z;return(x+u*c-v*n).toFixed(1)+' '+(y+u*n+v*c).toFixed(1)});
  const d=slim?T('M-28 -20L22 -20L28 2Q56 8 84 30Q92 44 78 46L-26 46Q-36 46 -34 34Z'):T('M-30 -20L26 -20L32 0Q70 -2 78 22Q82 46 70 48L-32 48Q-42 48 -40 36Z');
  const lit=flip?T('M10 -60L100 -60L120 28L12 28Z'):T('M-60 -60L14 -60L20 0L62 12L66 30L-60 30Z');
  return part(d,lit,k=>f(ALL,lo?k.g:k.c)+f(slim?T('M-60 -60L60 -60L60 -14L-60 8Z'):T('M-60 -60L60 -60L60 -4L-60 -4Z'),k.g)+(lo?f(T('M-60 -2L60 -7L60 -2L-60 3Z'),k.c):'')+f(T('M-80 36L120 36L120 70L-80 70Z'),k.k),K)}
const ringO=(x,y,r,w,lo,K)=>OPT.nosym?"":`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${OPT.mask?(lo?'#0f0':'#f00'):lo?K.lt.c:'#F7FAFF'}" stroke-width="${w}"/>`;
const dia=(x,y,r,w,lo,K,q=1)=>OPT.nosym?"":`<path d="M${x} ${y-r*1.15}L${x+r*q} ${y}L${x} ${y+r*1.15}L${x-r*q} ${y}Z" fill="none" stroke-linejoin="miter" stroke="${OPT.mask?(lo?'#0f0':'#f00'):lo?K.lt.c:'#F7FAFF'}" stroke-width="${w}"/>`;
// hop nguc: 1 dong ho, 2 num
function chest(x,y,w,h,sk,K){const q=(u,v)=>[x+u*w,y+v*h+u*sk],pt=(u,v)=>q(u,v).map(z=>z.toFixed(1)).join(' ');
  let s=part(`M${pt(0,0)}L${pt(1,0)}L${pt(1,1)}L${pt(0,1)}Z`,`M${pt(-.1,-.1)}L${pt(1.1,-.1)}L${pt(1.1,.16)}L${pt(.9,.16)}L${pt(.9,.84)}L${pt(-.1,.84)}Z`,k=>f(ALL,k.w),K,{cast:[6,9]});
  if(OPT.mask)return s;const[a,b]=q(.32,.48),r=h*.27;s+=`<circle cx="${a}" cy="${b}" r="${r}" fill="#39426A"/><circle cx="${a}" cy="${b}" r="${r*.72}" fill="#DDE8F6"/><path d="M${a} ${b}l${r*.45} ${-r*.45}" stroke="#39426A" stroke-width="3"/>`;
  for(const u of[.62,.8]){const[c,e]=q(u,.5);s+=`<path d="M${c-5} ${e-9}h10v18h-10z" fill="#6F7B96"/><path d="M${c-5} ${e-9}h10v8h-10z" fill="#B4C0D4"/>`}return s}
function tool(x,y,r){const c=OPT.mask?Array(7).fill('#00f'):['#5D688C','#3E476E','#A9B5D3','#BFE6FF','#262C50','#7F8BB0','#EAF7FF'];
  return `<g transform="translate(${x} ${y}) rotate(${r})">${OPT.line?`<path d="M-42-18H48L62-10V12L48 22H-42ZM-32-46H24V-18H-32ZM56-14L98-34L114-20L78-3ZM56 14L98 34L114 20L78 3Z" fill="${c[4]}" stroke="${c[4]}" stroke-width="${OPT.line*2}" stroke-linejoin="round"/>`:''}
  <path d="M-42-18H48L62-10V12L48 22H-42Z" fill="${c[0]}"/><path d="M-42-18H48L55-14L48-8H-42Z" fill="${c[5]}"/><path d="M-42 6H62V12L48 22H-42Z" fill="${c[1]}"/><path d="M-32-18V-46H24V-18Z" fill="${c[4]}"/><path d="M-26-22V-40H18V-22Z" fill="${c[3]}"/><path d="M-26-34V-40H18V-34Z" fill="${c[6]}"/><path d="M-13-40h5v18h-5zM2-40h5v18h-5z" fill="${c[4]}"/><path d="M56-14L98-34L114-20L78-3Z" fill="${c[2]}"/><path d="M56 14L98 34L114 20L78 3Z" fill="${c[0]}"/><circle cx="84" cy="0" r="9" fill="${c[6]}"/></g>`}
function visorGlass(d,inner,K,hl){if(OPT.mask)return f(d,'#00f');const a='c'+(CID++);return `<clipPath id="${a}"><path d="${d}"/></clipPath><path d="${d}" fill="#4A5474" stroke="#4A5474" stroke-width="12" stroke-linejoin="round"/>${f(d,'#1E2447')}<g clip-path="url(#${a})">${inner}</g>${f(hl,'#F4FAFF','opacity=".9"')}`}
function faceV(){return `
 <path d="M-46 20Q-56-48 2-57Q50-54 48-6L40 60H-40Z" fill="#3A2B33"/><path d="M-58 24Q-60 8-44 8Q-32 14-34 30Q-42 42-54 36Z" fill="#3A2B33"/>
 <path d="M-26 30L30 40L34 70H-30Z" fill="#BE8A68"/>
 <path d="M-30-16L36-24Q43-6 42 10L37 32Q30 47 12 50Q-8 48-22 30L-30 10Z" fill="#BE8A68"/><path d="M-30-16L30-26L32-2L34 8L30 28Q22 40 8 42Q-10 40-22 26L-30 10Z" fill="#EBC4A0"/>
 <path d="M-37 2Q-39-8-30-8L-26 16Q-35 16-37 2Z" fill="#BE8A68"/>
 <path d="M-40 22Q-46-38-4-52Q38-56 47-14L42-4Q38-22 24-27Q8-14-14-14Q-24-10-26 4L-30 16Z" fill="#3A2B33"/><path d="M-32-14Q-24-42 8-46Q30-46 38-34Q10-38-6-28Q-24-20-28-6Z" fill="#7D6470"/><path d="M-8-22Q8-34 26-32L22-28Q6-26-4-18Z" fill="#7D6470"/>
 <path d="M-15-9L9-8L11-1L-13-3ZM20-8L39-12L38-5L21-2Z" fill="#2A1D22"/>
 <path d="M-10 6Q0 1 9 6L8 13Q-1 16-9 12ZM22 6Q30 2 37 7L35 13Q28 15 23 12Z" fill="#FFF7EE"/><path d="M-2 4H7V13Q2 16-2 13ZM26 4H34V13Q30 15 26 13Z" fill="#33211F"/><path d="M-12 7Q0-1 11 6L10 8Q0 4-11 9ZM21 7Q30 0 39 7L37 9Q30 4 22 9Z" fill="#2A1D22"/>
 <path d="M15 6L24 23L11 24L14 20Z" fill="#BE8A68"/><path d="M2 32Q14 37 29 27L30 30Q18 42 4 36Z" fill="#8A3F31"/>`}
function faceN(){return `
 <path d="M-46 0Q-44-56 6-60Q54-56 52 6L50 70H-34Z" fill="#7A2A17"/><path d="M-20 30L24 26L30 74H-22Z" fill="#DDA08F"/>
 <path d="M-37-22L28-30L33 6L22 30L-8 54L-27 32L-37 6Z" fill="#DDA08F"/><path d="M-37-22L20-32L22-4L16 24L-10 48L-27 32L-37 6Z" fill="#FEDDD1"/>
 <path d="M-36 8L-20 10L-20 24L-28 26ZM2 9L22 6L19 24L6 24Z" fill="#F3AFAB"/>
 <path d="M-34-7L-16-9L-15-1L-34 2ZM-2-10L20-12L22-2L0 0Z" fill="#C9777A"/>
 <path d="M-34 2L-15 1L-18 9L-32 9ZM0 2L21-1L17 8L3 9Z" fill="#FFF6F2"/><path d="M-28 1H-19L-20 9H-27ZM5 1H14L13 8L6 9Z" fill="#3A1518"/><path d="M-39 1L-14-2L-14 2L-34 5ZM-3 2L20-4L28-9L23 2L2 5Z" fill="#33121A"/>
 <path d="M-36-13L-17-16L-16-12L-35-9ZM-3-17L20-19L22-14L-2-13Z" fill="#6A2416"/>
 <path d="M-12 0L-8 20L-18 19Z" fill="#DDA08F"/><path d="M-21 31L-13 28L-9 30L-5 28L5 31L-8 40Z" fill="#C8324F"/><path d="M-19 32L4 32L-8 34Z" fill="#8E1C38"/><circle cx="21" cy="13" r="2" fill="#33121A"/>
 <path d="M-4-56Q-40-50-46 4Q-48 34-30 42Q-24 36-26 28Q-36 20-34-2Q-28-26-8-40Z" fill="#B8431D"/><path d="M-6-58Q48-60 52 2Q56 40 34 46Q20 44 18 32Q30 30 32 10Q30-20 4-38Z" fill="#B8431D"/>
 <path d="M-10-50Q-34-38-40 0Q-36-26-10-42ZM4-54Q38-50 45-4Q36-34 6-46Z" fill="#E07038"/><path d="M-8-44L-14-26L-8-32ZM2-46L10-24L10-38Z" fill="#7A2A17"/>`}
function flame(x,y,r,s=1){if(OPT.mask||OPT.noflame)return'';return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-17 0L-24 40L-12 32L-8 74L8 38L18 48L17 0Z" fill="#5C97D2"/><path d="M-9 0L-12 30L-3 24L2 48L10 0Z" fill="#DDF1FF"/></g>`}
function begin(o){OPT=Object.assign({slot:'30'},o);BODY=[];return OPT.slot=='3'}
function viet(o={}){const lo=begin(o),K=OPT.mask?MK:PAL('#F26B1D','#B3470F','#6E2A0E','#FF9A55'),Q=(k,c,a)=>lo?k[a||'s']:k[c];let s='',l;
  // ba lo + binh vuong ngang rong
  s+=flame(112,362,8,1.1)+flame(158,360,4,.9);
  s+=part('M84 214Q84 196 100 194L376 176Q394 176 395 192L402 334Q402 352 386 354L110 370Q92 370 91 354Z','M60 190L330 170L338 214L214 230L204 344L60 354Z',k=>f(ALL,Q(k,'c'))+f('M60 160L410 150V192L70 218Z',k.s)+f('M70 218L410 192V201L70 227Z',k.g)+(lo?f('M70 316L410 300V305L70 321Z',k.c):'')+f('M80 344L410 326V380H80Z',k.g),K);
  s+=ringO(130,284,24,11,lo,K);
  // chan xa
  l=limb([[226,372,43],[206,456,42],[160,500,35],[118,524,30]]);
  s+=boot(104,533,80,false,K);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.1,.36),Q(k,'c'))+(lo?f(l.band(.25,.275),k.c):'')+f(l.fold(.42,-1,1.1),k.f)+f(l.band(.66,.74),k.g)+f(l.fold(.8,1,.9),k.f),K);
  // tay xa cam Plasma Tether
  l=limb([[336,244,33],[384,296,31],[424,304,28],[462,288,25]],{ly:-10,lx:-3});
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(-.4,.1),Q(k,'c'))+f(l.band(.12,.2),k.g)+f(l.band(.44,.86),Q(k,'c'))+(lo?f(l.band(.62,.655),k.c):'')+f(l.fold(.3,1,.9),k.f)+f(l.band(.86,1.4),k.g),K);
  // chan gan
  l=limb([[288,370,46],[312,458,44],[276,516,36],[236,546,30]]);
  s+=boot(223,557,68,false,K);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.1,.38),Q(k,'c'))+(lo?f(l.band(.27,.295),k.c):'')+f(l.fold(.44,1,1.1),k.f)+f(l.band(.68,.76),k.g)+f(l.fold(.84,-1,.9),k.f),K,{cast:[-12,12]});
  // than
  s+=part('M184 236Q196 208 256 202Q328 200 348 230Q360 268 340 318L334 380Q290 412 206 398Q180 392 184 368L190 310Z','M150 180H330Q336 240 316 300L296 330L294 390L250 420H150Z',k=>f(ALL,k.s)+f('M150 170H390V288Q270 306 150 288Z',Q(k,'c'))+f('M150 288Q270 306 390 288V294Q270 313 150 295Z',lo?k.s:k.f)+(lo?f('M150 288Q270 306 390 288V291Q270 309 150 291Z',k.c):'')+f('M190 304Q214 326 236 328Q210 334 186 322ZM348 306Q330 322 326 324Q338 330 348 320Z',k.f)+f('M170 346Q262 370 352 340V366Q262 396 170 372Z',k.k)+f('M196 390Q230 384 262 402L250 420H190Z',k.f),K,{cast:[10,12]});
  if(!OPT.mask)for(const[x,y]of[[196,356],[230,362],[266,362],[302,356]])s+=`<path d="M${x} ${y-3}h26v27h-26z" fill="#4A5474"/><path d="M${x} ${y-3}h22v22h-22z" fill="#6F7B96"/><path d="M${x} ${y-3}h22v7h-22z" fill="#A5B1C9"/>`;
  s+=chest(240,272,84,56,-4,K)+ringO(300,248,14,8,lo,K);
  // tay gan
  l=limb([[196,246,37],[146,314,35],[146,366,31],[176,404,26]]);
  const near=l;
  // mu tron, ang ten chu L
  s+=part('M206 208Q210 192 268 190Q330 188 338 202Q338 226 272 228Q210 228 206 208Z','M190 180H350V204Q270 214 190 206Z',k=>f(ALL,k.g),K,{cast:[2,12]});
  const ac=OPT.mask?['#f00','#f00','#0f0']:['#4A5474','#B4C0D4','#F26B1D'];
  s+=`<path d="M350 92L388 80L384 26" fill="none" stroke="${ac[0]}" stroke-width="15" stroke-linejoin="round"/><path d="M350 90L386 78L382 28" fill="none" stroke="${ac[1]}" stroke-width="7" stroke-linejoin="round"/><circle cx="383" cy="22" r="11" fill="${ac[2]}"/>`;
  const hx=282,hy=126,r=80;
  s+=part(`M${hx-r} ${hy}a${r} ${r} 0 1 1 ${2*r} 0a${r} ${r} 0 1 1 ${-2*r} 0Z`,`M190 30H330Q262 62 236 120Q226 170 246 220H190Z`,k=>f(ALL,k.s)+f(`M${hx-r-10} ${hy-16}h26v52h-26z`,k.g),K,{cast:[8,14]});
  s+=visorGlass('M222 142Q222 88 292 84Q352 86 356 136Q352 190 294 196Q230 194 222 142Z',`<g transform="translate(286 147) rotate(3) scale(.9)">${faceV()}</g>`,K,'M232 128Q236 100 262 94L274 98Q250 106 244 134Z');
  s+=part(near.d,near.lit,k=>f(ALL,k.s)+f(near.band(-.4,.14),Q(k,'c'))+f(near.band(.15,.23),k.g)+f(near.fold(.3,-1,1),k.f)+f(near.band(.46,.88),Q(k,'c'))+(lo?f(near.band(.62,.655),k.c):'')+f(near.band(.88,1.4),k.g),K,{cast:[12,10]});
  s+=part('M160 398Q184 386 200 402Q212 414 208 430Q200 446 184 446Q164 442 158 424Z','M140 380H206L190 424H140Z',k=>f(ALL,k.g)+f('M150 384L206 396L202 406L152 396Z',k.f),K,{cast:[8,8]});
  s+=tool(478,274,-22);
  s+=part('M440 276Q456 260 476 266Q490 276 486 294Q474 314 454 312Q438 300 440 276Z','M430 250H474L462 296L430 304Z',k=>f(ALL,k.g),K,{no:1});
  return s}
function niamh(o={}){const lo=begin(o),K=OPT.mask?MK:PAL('#D6309B','#9C2078','#5E1150','#F070C0'),Q=(k,c,a)=>lo?k[a||'s']:k[c];let s='',l;
  // binh Oxy nghieng tren vai
  s+=flame(236,352,24,.8);
  s+=part('M378 100L390 70L418 82L406 112Z','M370 60H402L390 112H370Z',k=>f(ALL,k.g),K);
  l=limb([[240,342,39],[306,234,42],[374,122,40]],{lr:.7,lx:-15,ly:-7});
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.2,.82),Q(k,'c'))+f(l.band(.1,.17),k.g)+f(l.band(.84,.9),k.g)+(lo?f(l.band(.765,.785),k.c):''),K);
  s+=`<g transform="rotate(30 342 176)">${dia(342,176,19,9,lo,K,.95)}</g>`;
  // chan xa duoi thang
  l=limb([[258,378,46],[312,456,37],[352,520,28],[372,550,25]]);
  s+=boot(380,563,-66,true,K,1);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.02,.4,-.2),Q(k,'c'))+(lo?f(l.band(.3,.318,-.16),k.c):'')+f(l.fold(.52,1,1),k.f)+f(l.band(.68,.75),k.g)+f(l.fold(.84,1,.9),k.f),K);
  // tay xa vuon len
  l=limb([[178,240,26],[128,276,25],[92,238,22],[76,196,20]]);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.08,.15),k.g)+f(l.fold(.26,1,.9),k.f)+f(l.band(.5,.88,-.12),Q(k,'c'))+(lo?f(l.band(.68,.705,-.1),k.c):'')+f(l.band(.88,1.4),k.g),K);
  s+=part('M56 194Q50 168 54 152Q58 144 65 150L68 166L72 142Q78 134 86 142L86 166L92 150Q100 146 102 156L98 176L108 170Q116 172 110 184L94 208Q70 216 56 194Z','M40 130H84L78 210H40Z',k=>f(ALL,k.g),K);
  // chan gan co goi
  l=limb([[198,380,49],[184,470,41],[222,540,31],[248,570,26]]);
  s+=boot(258,582,-72,true,K,1);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.04,.4,.2),Q(k,'c'))+(lo?f(l.band(.31,.328,.16),k.c):'')+f(l.fold(.5,-1,1.1),k.f)+f(l.band(.7,.77),k.g)+f(l.fold(.86,-1,.8),k.f),K,{cast:[12,10]});
  // than: vai hep, eo, hong rong. Dai cheo tu vai trai nguoi mac (phai man) xuong hong phai
  s+=part('M164 236Q176 212 222 208Q268 208 282 236Q286 262 268 306Q276 340 298 372Q298 408 224 412Q150 410 146 376L170 310Q160 268 164 236Z','M130 190H262L250 260L236 312L256 356L240 420H130Z',k=>f(ALL,k.s)+f('M236 180L330 230L300 270L150 408L120 350Z',Q(k,'c'))+(lo?f('M268 204L275 210L144 360L140 352Z',k.c):'')+f('M172 296Q200 316 214 314Q190 326 168 318ZM274 292Q250 312 236 312Q260 322 272 312Z',k.f)+f('M150 338Q222 362 300 334L304 358Q222 388 146 362Z',k.k),K,{cast:[10,12]});
  if(!OPT.mask)for(const[x,y]of[[160,350],[190,357],[220,358],[250,354]])s+=`<path d="M${x} ${y-3}h23v25h-23z" fill="#4A5474"/><path d="M${x} ${y-3}h19v20h-19z" fill="#6F7B96"/><path d="M${x} ${y-3}h19v6h-19z" fill="#A5B1C9"/>`;
  s+=chest(168,277,64,44,6,K)+dia(192,254,14,7,true,K);
  // mu day phang, kinh vat goc
  s+=part('M146 198H292V222H146Z','M130 190H300V206H130Z',k=>f(ALL,k.g),K,{cast:[4,12]});
  s+=part('M142 200V112L166 70L212 46L264 52L296 90L300 200Z','M120 30H250L226 66L214 200H120Z',k=>f(ALL,k.s)+f('M284 100L310 92V176L288 172Z',k.g)+f('M212 46L264 52L252 62L214 58Z',k.w),K,{cast:[6,10]});
  s+=visorGlass('M150 188V120L172 86L216 70L256 80L272 112V188Z',`<g transform="translate(212 137) rotate(-3) scale(.88)">${faceN()}</g>`,K,'M156 132L176 94L190 88L166 138Z');
  // tay gan chong hong
  l=limb([[276,242,29],[332,304,26],[326,350,23],[304,382,21]]);
  s+=part(l.d,l.lit,k=>f(ALL,k.s)+f(l.band(.06,.14),k.g)+f(l.fold(.26,1,1),k.f)+f(l.band(.5,.88,.12),Q(k,'c'))+(lo?f(l.band(.68,.705,.1),k.c):'')+f(l.band(.88,1.4),k.g),K,{cast:[8,10]});
  s+=part('M276 378L326 368L338 424Q312 436 286 432Z','M260 360H318L312 412L280 426Z',k=>f(ALL,k.g)+f('M270 372L332 360L336 386L276 398Z',k.k),K,{cast:[8,8]});
  s+=part('M286 378Q304 368 316 380Q322 396 310 406Q292 410 282 398Z','M270 360H310L296 398H270Z',k=>f(ALL,k.g),K,{no:1});
  return s}

// dat nhan vat: cao H px tinh tu dinh mu toi day ung (khong tinh ang ten, binh Oxy), tam o (cx,cy)
const MEM={};
function place(who,opt,cx,cy,H,rot){const fn=who=='v'?viet:niamh;rot=rot??(who=='v'?12:-11);const key=who+rot;if(!MEM[key]){fn({});const a=rot*Math.PI/180,c=Math.cos(a),n=Math.sin(a);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  BODY.slice(who=='v'?1:2).forEach(d=>{p.setAttribute('d',d);const L=p.getTotalLength();for(let i=0;i<=80;i++){const q=p.getPointAtLength(L*i/80),x=q.x*c-q.y*n,y=q.x*n+q.y*c;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}});MEM[key]={x0,y0,x1,y1}}
  const b=MEM[key],s=H/(b.y1-b.y0);return{s,rot,tx:cx-s*(b.x0+b.x1)/2,ty:cy-s*(b.y0+b.y1)/2,g:`<g transform="translate(${cx-s*(b.x0+b.x1)/2} ${cy-s*(b.y0+b.y1)/2}) scale(${s}) rotate(${rot})" style="isolation:isolate">${fn(opt)}</g>`}}
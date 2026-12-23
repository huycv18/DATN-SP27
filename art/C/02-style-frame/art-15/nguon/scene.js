let ICE=4;
const rp=(...h)=>h.map(hex);
const M={hull:{c:rp('#232c5c','#3a4678','#6472a8','#a3b1de'),amb:.2,jit:.03},hull2:{c:rp('#1f2856','#33406f','#57659c','#8c9bcb'),amb:.2},band:{c:rp('#28325f','#475489','#7e8dbd','#c0ccf0'),amb:.24},rivet:{c:rp('#333e70','#5f6ea6','#cbd6f5'),amb:.25},edge:{c:rp('#1a2148','#323d70','#7785ba'),amb:.25},inner:{c:rp('#0c0f2c','#141a40','#262f5e'),amb:.2},rib:{c:rp('#1a2150','#354072','#6e7db4'),amb:.3},deck:{c:rp('#141a40','#2a3463','#525f97'),amb:.25},bulk:{c:rp('#12173a','#1f2852','#3d497e'),amb:.3},door:{c:rp('#0a0d26','#131940','#222c58'),amb:.3},crate:{c:rp('#202959','#42507f','#7f8ec0'),amb:.25},glass:{flat:hex('#b9c9e8')},pipe:{c:rp('#232c5c','#4d5b91','#aab8e4'),amb:.25},
rock:{c:rp('#20264e','#333c69','#4f5a8a','#7986b4'),amb:.16,jit:.1},ice:{c:rp('#22589c','#3f84c8','#79b6e4','#cbe6f7'),amb:.14,jit:.1}};
const sc=(m,s)=>tf(m,p=>mul(p,s));
const layer=()=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;return c};
const STAT={};
function stat(k,L){const d=L.getContext('2d').getImageData(0,0,1920,1080).data,a=[];let n=0;for(let i=0;i<d.length;i+=16)if(d[i+3]>200){n++;const l=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;a.push(.2126*l(d[i])+.7152*l(d[i+1])+.0722*l(d[i+2]))}a.sort((p,q)=>p-q);const Ls=y=>y>.008856?116*Math.cbrt(y)-16:903.3*y;STAT[k]={phu:(100*n/(1920*1080/4)).toFixed(1)+'%',p50:Ls(a[a.length>>1]||0).toFixed(1),p99:Ls(a[a.length*.99|0]||0).toFixed(1),max:Ls(a[a.length-1]||0).toFixed(1)}}
function flat(ctx,L,{fog,fogC,dark,darkC,blur,k}){const x=L.getContext('2d');x.globalCompositeOperation='source-atop';for(const[a,c]of[[fog,fogC],[dark,darkC||'#0d1034']])if(a){x.globalAlpha=a;x.fillStyle=c;x.fillRect(0,0,1920,1080)}x.globalAlpha=1;x.globalCompositeOperation='source-over';
  const B=layer(),b=B.getContext('2d');b.filter=`blur(${blur}px)`;b.drawImage(L,0,0);if(k)stat(k,B);ctx.drawImage(B,0,0)}
function jag(g,pts,amp,n){const o=[];for(let i=0;i<pts.length-1;i++){const[a,b]=[pts[i],pts[i+1]];for(let k=0;k<n;k++){const t=(k+(k?g()*.5-.25:0))/n;const d=(k%2?1:-1)*amp*(.4+g()*.6);const nx=-(b[1]-a[1]),ny=b[0]-a[0],l=Math.hypot(nx,ny);o.push([a[0]+(b[0]-a[0])*t+nx/l*d*(k?1:0),a[1]+(b[1]-a[1])*t+ny/l*d*(k?1:0)])}}o.push(pts[pts.length-1]);return o}
function polyC(c,p,f){c.fillStyle=f;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()}
function sky(c,S){c.fillStyle='#10122f';c.fillRect(0,0,1920,1080);const g=rng(S.seed||4);
  polyC(c,[...jag(g,S.band[0],26,7),...jag(g,S.band[1],26,7)],'#121838');polyC(c,[...jag(g,S.band[0].map(p=>[p[0],p[1]+70]),20,7),...jag(g,S.band[1].map(p=>[p[0],p[1]-80]),20,7)],'#13204a');
  for(const[q,col]of S.nebP||[])polyC(c,q,col);for(const n of S.neb){[[1,'#2a1764'],[.72,'#3d1c93'],[.42,'#5327c4']].forEach(([k,col])=>{const pts=n.slice(1).map(p=>[n[0][0]+(p[0]-n[0][0])*k,n[0][1]+(p[1]-n[0][1])*k]);polyC(c,[n[0],...jag(g,pts,34*k+6,5)],col)})}
  // dai bui
  for(let i=0;i<900;i++){const t=g(),k=(g()+g()+g()-1.5)*.9;const b0=S.band[0],b1=S.band[1];const x=t*1920,y=b0[0][1]*.5+b1[1][1]*.5+(b0[1][1]*.5+b1[0][1]*.5-b0[0][1]*.5-b1[1][1]*.5)*t+k*110+Math.sin(t*5)*30;c.fillStyle=g()<.12?'#4a68c8':'#263a86';const r=g()<.08?3:1.6;c.fillRect(x,y,r,r)}
  for(let i=0;i<95;i++){const x=g()*1920,y=g()*1080,r=g()<.25?5:2.6;c.fillStyle=g()<.3?'#8f9fd6':'#5d6cae';if(x>770&&x<1200&&y>500&&y<690)continue;c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,q=k%2?r*.32:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}}
function scene(S){
  const base=layer(),c=base.getContext('2d');sky(c,S);
  const fogC='#1b2656';
  let L=layer();for(const o of S.L4)put(L.getContext('2d'),render(o.m,M,{ss:1}),o.x,o.y);flat(c,L,{fog:.75,fogC:'#1a2357',dark:.58,blur:6,k:'L4'});
  L=layer();for(const o of S.L3)put(L.getContext('2d'),render(o.m,M,{ss:1}),o.x,o.y);flat(c,L,{fog:.45,fogC:'#222c66',dark:.5,blur:3,k:'L3'});
  L=layer();let x=L.getContext('2d');for(const o of S.L2)put(x,render(o.m,M,{ss:1}),o.x,o.y);
  x.globalCompositeOperation='source-atop';for(const s of S.shadows){x.fillStyle=`rgba(8,9,30,${s.a||.62})`;x.filter='blur(3px)';x.beginPath();x.ellipse(s.x,s.y,s.rx,s.ry,s.r||0,0,7);x.fill()}x.filter='none';x.globalCompositeOperation='source-over';
  flat(c,L,{fog:.15,fogC:'#222c66',dark:.58,blur:1.5,k:'L2'});
  for(const o of S.L1){const r=render(o.m,M,{seed:o.seed||7});put(c,r,o.x,o.y);
    if(o.deco)o.deco(c,o.x,o.y);const Z=layer();put(Z.getContext('2d'),r,o.x,o.y);stat('L1 '+o.k,Z)}
  document.body.appendChild(base);
  const a='v'+CFG.mode,b='n'+CFG.mode,T=S.v,N=S.n,tx=T.x+59,ty=T.y-6;let s='';
  if(S.beam){const b=S.moths[0],dx=b.x-tx,dy=b.y-ty,l=Math.hypot(dx,dy),a=Math.atan2(dy,dx)*180/Math.PI,up=[],dn=[],n=9;for(let i=0;i<=n;i++){const t=i/n,h=1.6+7*Math.pow(t,1.3)+(i%2?2.4:-.6);up.push([t*(l-6),-h]);dn.push([t*(l-6),h*(i%2?.75:1.1)])}
    s+=`<g transform="translate(${tx} ${ty}) rotate(${a})"><path d="${P([...up,...dn.reverse()])}" fill="#5C97D2"/><path d="${P([[0,-1.4],[l*.5,-3],[l-8,-5],[l-8,5],[l*.5,2.4],[0,1.4]])}" fill="#DDF1FF"/><path d="${[.3,.55,.8].map(t=>P([[l*t-4,0],[l*t,-9-6*t],[l*t+4,0],[l*t,9+6*t]])).join('')}" fill="#A9D6F7"/></g><g transform="translate(${b.x} ${b.y})" fill="none" stroke="#BFE4FB" stroke-width="2.6">${[0,1,2,3].map(i=>`<path transform="rotate(${i*90+20})" d="M37-15A40 40 0 0 1 37 15"/>`).join('')}</g>`}
  for(const m of S.moths)s+=`<g transform="translate(${m.x} ${m.y}) scale(${(m.s||1)*.136})">${moth(m)}</g>`;
  const d=document.createElement('div');d.innerHTML=`<svg width="1920" height="1080" style="position:absolute;left:0;top:0">${s}</svg>`;document.body.appendChild(d);
  const ch=layer();putS(ch.getContext('2d'),b,108,N.x,N.y);putS(ch.getContext('2d'),a,108,T.x,T.y);ch.style.cssText='position:absolute;left:0;top:0';document.body.appendChild(ch);
  const f0=layer();L=layer();for(const o of S.L0)put(L.getContext('2d'),render(o.m,M,{ss:1}),o.x,o.y);flat(f0.getContext('2d'),L,{fog:.86,fogC:'#080a22',dark:0,blur:3,k:'L0'});f0.style.cssText='position:absolute;left:0;top:0';
  document.body.appendChild(f0)}
const G=[S2,0,S2],at=(r,g,y=0)=>add(add(mul(R,r),mul(G,g)),[0,y,0]);
const crack=(pts,w)=>(c,x,y)=>{const u=[],d=[];pts.forEach((p,i)=>{const h=(i==0||i==pts.length-1)?0:w*(.6+.4*(i%2));u.push([x+p[0],y+p[1]-h*.5]);d.push([x+p[0]+2,y+p[1]+h])});polyC(c,[...u,...d.reverse()],'#8fd0f2');};
const asteroid=(s=1)=>sc(rock(11,[1.75,.7,1.35],40,.2).concat(mv(rock(5,[.75,.6,.7],26),at(-1.05,.35,.4)),mv(rock(8,[.5,.42,.45],20),at(.95,.35,.45)),mv(rock(21,[.55,.35,.5],20),at(.5,-.85,.05)),mv(rock(31,[.9,.45,.8],26),at(-.6,-.75,-.15)),mv(rock(17,[.22,.18,.2],12),at(1.75,-.6,0)),mv(rock(19,[.15,.12,.13],10),at(2.05,-.35,0))),s);
const iceb=(s=1)=>sc(ice(4,[[-.1,.2,1.75,.68,.35,.35],[.8,-.35,1.0,.5,-.35,.2],[-.75,-.35,1.15,.48,.4,.3],[.1,-1.0,.55,.42,.2,.3],[-1.1,.55,.7,.36,.3,-.2]]),s);
const mother=(s,deg)=>orient(sc(wreck({seed:9,open:1.9,half:.9}),s),deg,0);
function inStat(){document.body.style.background='#fff';document.body.innerHTML='<pre style="font:20px Consolas;color:#000">L* (0-100)\n'+Object.entries(STAT).map(([k,v])=>k.padEnd(10)+' phu '+v.phu.padStart(6)+'  p50 '+v.p50.padStart(5)+'  p99 '+v.p99.padStart(5)+'  max '+v.max.padStart(5)).join('\n')+'</pre>'}

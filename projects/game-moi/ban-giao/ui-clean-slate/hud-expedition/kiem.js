/* Dán vào console của index.html hoặc nạp bằng fetch+eval. Đo tương phản, chữ tràn tấm, HUD đè nhau, khoảng trống giữa màn. */
(async()=>{
const svg=document.getElementById('stage');
const lum=c=>{const m=c.match(/\d+/g).slice(0,3).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*m[0]+.7152*m[1]+.0722*m[2]};
const rgb=h=>{const d=document.createElement('i');d.style.color=h;document.body.append(d);const c=getComputedStyle(d).color;d.remove();return c};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const states=[...document.querySelectorAll('[data-s]')].map(b=>b.dataset.s);
const wait=()=>new Promise(r=>setTimeout(r,60));
document.body.classList.add('still','bare');
const out={states:states.length,text:{},overflow:[],textOverlap:[],hudOverlap:[],center:[],missingPlate:[],minFont:99};
for(const bright of ['dark','bright']){
  const bb=document.querySelector('[data-t=bright]');
  if((bb.getAttribute('aria-pressed')==='true')!==(bright==='bright'))bb.click();
  for(const s of states){
    location.hash=s;await wait();
    const M=svg.getScreenCTM(),P=(x,y)=>[M.a*x+M.e,M.d*y+M.f];
    const fills=[...svg.querySelectorAll('rect,path,circle')].filter(e=>{const f=getComputedStyle(e).fill;return f!=='none'&&!f.startsWith('url')&&+(e.getAttribute('fill-opacity')??1)===1&&!e.closest('defs')});
    const texts=[...svg.querySelectorAll('text')];
    const boxes=texts.map(t=>{const r=t.getBoundingClientRect();return{t,r}});
    for(const {t,r} of boxes){
      const fg=getComputedStyle(t).fill,str=t.textContent;
      out.minFont=Math.min(out.minFont,+t.getAttribute('font-size'));
      let bg,host;
      if(t.dataset.halo){bg=getComputedStyle(t).stroke;}
      else{
        const cx=r.left+r.width/2,cy=r.top+r.height/2,p=new DOMPoint(cx,cy);
        for(const e of fills){if(!(e.compareDocumentPosition(t)&4))continue;const q=p.matrixTransform(e.getScreenCTM().inverse());if(e.isPointInFill(q))host=e;}
        if(!host){out.missingPlate.push(s+': '+str);continue;}
        bg=getComputedStyle(host).fill;
        const h=host.getBoundingClientRect();
        if(host.closest('#scene'))out.missingPlate.push(s+': '+str);
        else if(r.left<h.left-1||r.right>h.right+1)out.overflow.push(s+' '+bright+': '+str+' '+Math.round(r.left-h.left)+'/'+Math.round(h.right-r.right));
      }
      const k=fg+' trên '+bg,v=+cr(fg,bg).toFixed(2);(out.text[k]??={ratio:v,vd:str});
    }
    for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i].r,b=boxes[j].r;
      if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>2&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>a.height*.3)out.textOverlap.push(s+': '+boxes[i].t.textContent+' | '+boxes[j].t.textContent);}
    /* so từng mảnh, bỏ cặp lồng nhau (ví dụ thẻ mẫu nằm trong bộ bắt) */
    const huds=[...svg.querySelectorAll('[data-hud]')].map(e=>({e,n:e.dataset.hud,p:[...e.querySelectorAll('path,rect,circle,text')].filter(x=>!x.closest('defs')).map(x=>x.getBoundingClientRect())}));
    const hit=(x,y)=>Math.min(x.right,y.right)-Math.max(x.left,y.left)>2&&Math.min(x.bottom,y.bottom)-Math.max(x.top,y.top)>2;
    const panels=['oxy','cargo','belt','map','team','toast'];
    for(let i=0;i<huds.length;i++)for(let j=i+1;j<huds.length;j++){const A=huds[i],B=huds[j];
      if(A.e.contains(B.e)||B.e.contains(A.e))continue;
      /* giữa các tấm cố định và phần tử trong cảnh */
      if(A.p.some(x=>B.p.some(y=>hit(x,y))))out.hudOverlap.push(s+': '+A.n+' x '+B.n);}
    const [l,t]=P(576,324),[rr,bb2]=P(1344,756),mid={left:l,top:t,right:rr,bottom:bb2};
    for(const h of huds)if(panels.includes(h.n)&&h.p.some(x=>hit(x,mid)))out.center.push(s+': '+h.n);
  }
}
document.querySelector('[data-t=bright]').click();
/* viền và icon có nghĩa: so với lót đen hoặc tấm, và nền thử */
const C_={text:'#EEF1E8',oxy:'#3FE3F0',warn:'#FFD23F',crit:'#FF6A5C',s1:'#F26B1D',s2:'#D6309B',line:'#66727E',sub:'#AEB8C0'};
out.graphic=Object.fromEntries(Object.entries(C_).map(([n,c])=>[n,{tam:+cr(rgb(c),rgb('#0D1116')).toFixed(2),lot:+cr(rgb(c),rgb('#05070A')).toFixed(2),nenToiNhat:+cr(rgb(c),rgb('#39414A')).toFixed(2),nenSangNhat:+cr(rgb(c),rgb('#F4F5F6')).toFixed(2)}]));
out.casingVsBg={nenToi:+cr(rgb('#05070A'),rgb('#161A1F')).toFixed(2),nenSangNhat:+cr(rgb('#05070A'),rgb('#F4F5F6')).toFixed(2),nenSangChinh:+cr(rgb('#05070A'),rgb('#C9CED2')).toFixed(2)};
out.textMin=Math.min(...Object.values(out.text).map(v=>v.ratio));
for(const k of ['overflow','textOverlap','hudOverlap','center','missingPlate'])out[k]=[...new Set(out[k])];
return out;
})()

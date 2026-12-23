// Đo màu cùng cảnh của dàn nhân vật MVP: HSV (ngưỡng 25 độ Hue / 25 điểm S / 25 điểm V) và delta E (CIE76, CIEDE2000),
// mắt thường, mù màu Machado 2009 mức 1,0 và ảnh xám. Đổi màu thì sửa P. Kết quả ghi ở ho-so-nhan-vat.md mục 2a.
// Chạy: node projects/game-moi/qa/do-mau-nhan-vat.mjs
const M = {
  thuong: [[1,0,0],[0,1,0],[0,0,1]],
  protan: [[0.152286,1.052583,-0.204868],[0.114503,0.786281,0.099216],[-0.003882,-0.048116,1.051998]],
  deutan: [[0.367322,0.860646,-0.227968],[0.280085,0.672501,0.047413],[-0.011820,0.042940,0.968881]],
  tritan: [[1.255528,-0.076749,-0.178779],[-0.078411,0.930809,0.147602],[0.004733,0.691367,0.303900]],
};
const lin = c => c <= 0.04045 ? c/12.92 : ((c+0.055)/1.055)**2.4;
const gam = c => c <= 0.0031308 ? 12.92*c : 1.055*c**(1/2.4)-0.055;
const clamp = x => Math.min(1, Math.max(0, x));
const sim = (hex, k) => { const v = [1,3,5].map(i => lin(parseInt(hex.substr(i,2),16)/255)); return M[k].map(r => clamp(gam(clamp(r[0]*v[0]+r[1]*v[1]+r[2]*v[2])))); };
const gray = hex => { const v=[1,3,5].map(i=>lin(parseInt(hex.substr(i,2),16)/255)); const g=gam(0.2126*v[0]+0.7152*v[1]+0.0722*v[2]); return [g,g,g]; };
const hsv = ([r,g,b]) => { const mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn; let h=0; if(d){h = mx===r?((g-b)/d)%6 : mx===g?(b-r)/d+2 : (r-g)/d+4; h=(h*60+360)%360;} return [h, mx?d/mx*100:0, mx*100]; };
const lab = rgb => { const [r,g,b]=rgb.map(lin); const f=t=>t>0.008856?Math.cbrt(t):7.787*t+16/116; const x=f((0.4124*r+0.3576*g+0.1805*b)/0.95047), y=f(0.2126*r+0.7152*g+0.0722*b), z=f((0.0193*r+0.1192*g+0.9505*b)/1.08883); return [116*y-16, 500*(x-y), 200*(y-z)]; };
const de76 = (p,q) => Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
const de00 = ([L1,a1,b1],[L2,a2,b2]) => { const R=Math.PI/180; const Cm=(Math.hypot(a1,b1)+Math.hypot(a2,b2))/2; const G=0.5*(1-Math.sqrt(Cm**7/(Cm**7+25**7))); const x1=a1*(1+G), x2=a2*(1+G); const C1=Math.hypot(x1,b1), C2=Math.hypot(x2,b2); const h1=(Math.atan2(b1,x1)/R+360)%360, h2=(Math.atan2(b2,x2)/R+360)%360; const dL=L2-L1, dC=C2-C1; let dh=h2-h1; if(C1*C2===0) dh=0; else if(dh>180) dh-=360; else if(dh<-180) dh+=360; const dH=2*Math.sqrt(C1*C2)*Math.sin(dh*R/2); const Lm=(L1+L2)/2, Cpm=(C1+C2)/2; let hm=h1+h2; if(C1*C2!==0){ if(Math.abs(h1-h2)<=180) hm/=2; else hm=(hm<360?hm+360:hm-360)/2; } const T=1-0.17*Math.cos((hm-30)*R)+0.24*Math.cos(2*hm*R)+0.32*Math.cos((3*hm+6)*R)-0.2*Math.cos((4*hm-63)*R); const SL=1+0.015*(Lm-50)**2/Math.sqrt(20+(Lm-50)**2), SC=1+0.045*Cpm, SH=1+0.015*Cpm*T; const RT=-2*Math.sqrt(Cpm**7/(Cpm**7+25**7))*Math.sin(60*R*Math.exp(-(((hm-275)/25)**2))); return Math.sqrt((dL/SL)**2+(dC/SC)**2+(dH/SH)**2+RT*(dC/SC)*(dH/SH)); };
const P = {Viet:'#F26B1D', Niamh:'#D6309B', Ingrid:'#6A8DB8', Linh:'#8A7FC9', Tikko:'#C2A77E'};
console.log('HSV goc:'); for (const [n,h] of Object.entries(P)) console.log(n, h, hsv(sim(h,'thuong')).map(Math.round).join(' / '));
const names = Object.keys(P);
for (const k of ['thuong','protan','deutan','tritan','xam']) {
  console.log('\n== '+k);
  console.log('cap | dH | dS | dV | HSV | dE76 | dE00');
  for (let i=0;i<5;i++) for (let j=i+1;j<5;j++) {
    const f = n => k==='xam' ? gray(P[n]) : sim(P[n],k);
    const a=f(names[i]), b=f(names[j]); const x=hsv(a), y=hsv(b);
    let dh=Math.abs(x[0]-y[0]); if(dh>180) dh=360-dh; const ds=Math.abs(x[1]-y[1]), dv=Math.abs(x[2]-y[2]);
    console.log(`${names[i]}-${names[j]} | ${dh.toFixed(0)} | ${ds.toFixed(0)} | ${dv.toFixed(0)} | ${(dh>=25||ds>=25||dv>=25)?'DAT':'TRUOT'} | ${de76(lab(a),lab(b)).toFixed(1)} | ${de00(lab(a),lab(b)).toFixed(1)}`);
  }
}
console.log('\nEVA trang gia dinh #E8EEF5 so voi trang xuong Wardens #EDEBE0:');
for (const k of ['thuong','protan','deutan','tritan']) console.log(k, 'dE00', de00(lab(sim('#E8EEF5',k)), lab(sim('#EDEBE0',k))).toFixed(1), '| EVA vs cam', de00(lab(sim('#E8EEF5',k)), lab(sim(P.Viet,k))).toFixed(1), '| EVA vs hong', de00(lab(sim('#E8EEF5',k)), lab(sim(P.Niamh,k))).toFixed(1));

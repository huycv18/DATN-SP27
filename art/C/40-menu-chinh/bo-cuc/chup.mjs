// GD-202: chụp menu trong game thật với từng phương án chữ. CSS chỉ chèn vào trang lúc chụp, không sửa game.
//   node art/C/40-menu-chinh/bo-cuc/chup.mjs <thư mục ra> [phương án, ví dụ a,a2]     chạy từ gốc repo
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { GB, moTrang } from '../../../../projects/game-moi/tools/chup-man/trang.mjs';
const RA = process.argv[2]; mkdirSync(RA, { recursive: true });
const css = (p) => { const f = new URL(`./${p}.css`, import.meta.url); return existsSync(f) ? readFileSync(f, 'utf8') : ''; };
const { e, doi, goc, dong } = await moTrang({ hanGio: 110 });
try {
  for (const [w, h, dt] of [[1920, 1080, 0], [3440, 1440, 0], [844, 390, 1], [750, 260, 1]]) {
    await e.lenh('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: dt ? 2 : 1, mobile: !!dt });
    await e.lenh('Emulation.setTouchEmulationEnabled', { enabled: !!dt, maxTouchPoints: 5 });
    for (const luu of w === 3440 ? [1] : [1, 0]) {
      await e.toi(`${goc}anh/bang-anh.json`);
      await e.chay("localStorage.clear();localStorage.setItem('novent.caidat',JSON.stringify({chatLuong:'dep',chatTay:true,giamChuyenDong:false,amTong:0}))");
      if (luu) await e.chay(`(async()=>{const G=await import('${GB}/game/index.mjs');localStorage.setItem(G.KHOA_LUU,JSON.stringify({...G.trangThaiMoi(1),day:12,phase:'afternoon'}))})()`);
      await e.toi(`${goc}?cham=${dt}`);
      await doi("window.greybox&&!document.getElementById('tai')&&document.querySelector('.cot-menu')&&[...document.images].every((i)=>i.complete)", 'menu', 40); await e.ngu(900);
      for (const p of (process.argv[3] ?? 'nay,a,b').split(',')) {
        await e.chay(`(()=>{let s=document.getElementById('bc')??document.head.appendChild(Object.assign(document.createElement('style'),{id:'bc'}));s.textContent=${JSON.stringify(css(p))};return 1})()`); await e.ngu(250);
        writeFileSync(`${RA}/${p}-${w}-${luu ? 'co' : 'chua'}.png`, await e.chup());
        const o = await e.chay("JSON.stringify([...document.querySelectorAll('.menu-logo,.nut-menu,.nut-menu b,.nut-menu small')].map((n)=>{const r=n.getBoundingClientRect();return [n.tagName+' '+(n.dataset.khoa??n.textContent.slice(0,14)),r.x,r.y,r.width,r.height,parseFloat(getComputedStyle(n).fontSize)].map((v)=>typeof v==='number'?Math.round(v*10)/10:v)}))");
        writeFileSync(`${RA}/${p}-${w}-${luu ? 'co' : 'chua'}.json`, o);
      }
    }
  }
} finally { await dong(); }

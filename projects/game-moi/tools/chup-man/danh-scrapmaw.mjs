// GD-148: đánh Scrapmaw như người chơi: xuất phát ở Cửa khí của trạm, bay tới Cinder, vào Khoang máy. Chỉ Plasma Tether cấp 1, bộ đồ gốc, không bình, không nhặt đồ.
//   node projects/game-moi/tools/chup-man/danh-scrapmaw.mjs <thư mục ra> [số lượt]     mỗi lần một trận, dưới 5 phút, mở một Edge
// Máy đọc vệt báo trong trang để chọn chỗ né, nhưng chỉ bấm WASD, Space, Shift, E và chuột. Phản xạ của máy không trễ, người thật sẽ tốn Oxy hơn.
// Ghi vào thư mục ra: ket-qua.txt (Oxy theo giờ, Oxy mất theo từng đòn), ba ảnh, tran.webm. Dòng cuối là KẾT QUẢ.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GIUA, TRANG, moTrang } from './trang.mjs';
import { BAT_LOI, CO_EDGE, dieuKhien } from './lai.mjs';

if (!process.argv[2]) { console.log('Thiếu thư mục ra'); process.exit(1); }
const RA = resolve(process.argv[2]); mkdirSync(RA, { recursive: true });
const LUOT = Number(process.argv[3]) || 0; // lệch phía né ban đầu để các lượt không đi y hệt nhau

const t = await moTrang({ hanGio: 295, them: CO_EDGE });
const { e, h, doi, duHinh, goc } = t;
const { go, phim, oxy, gan, bayToi, danhTran } = dieuKhien(t, RA);
let ma = 0;
try {
  await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: BAT_LOI });
  await e.lenh('Page.navigate', { url: `${goc}?choi=1` }); await doi('window.greybox?.ctx?.c1', 'trang'); await h.js(TRANG); await h.cho(1.5);
  const luu = { ...GIUA, equipment: { 'TOL-601': 1 }, loadout: ['TOL-601', null, null, null], suit: { oxygen: 0, cargo: 0, thruster: 0, suit: 0 }, bottles: 0, blueprints: [] };
  await h.js(`T.bay(${JSON.stringify(luu)})`); await h.cho(1.5); await duHinh();
  await h.js("(()=>{const cv=[...document.querySelectorAll('canvas')].sort((a,b)=>b.width*b.height-a.width*a.height)[0];window.K=[];window.R=new MediaRecorder(cv.captureStream(24),{mimeType:'video/webm;codecs=vp8',videoBitsPerSecond:2200000});R.ondataavailable=(v)=>K.push(v.data);R.start(1000);return 1})()");
  await gan();

  // Đường đi: Cửa khí, cửa vào Cinder, Khoang máy.
  const batDau = Date.now(); const oxyXuatPhat = await oxy(); await go('Digit1');
  const cong = await h.js("(()=>{const c=greybox.ctx.map.portals.find((q)=>q.to==='cinder');return {x:(c.minX+c.maxX)/2,z:(c.minZ+c.maxZ)/2}})()");
  await bayToi(cong.x, cong.z, 0.6, 90);
  await phim('Space', true); await h.cho(0.6); await phim('Space', false);
  await phim('KeyE', true); await doi("greybox.ctx.map.scene==='cinder'", 'vào Cinder'); await phim('KeyE', false); await h.cho(1); await duHinh();
  await bayToi(42, 6, 1, 60);
  const oxyVao = await oxy(); const giayBay = Math.round((Date.now() - batDau) / 1000);


  const tran = await danhTran(LUOT);
  const soCu = Object.values(tran.trung).reduce((a, o) => a + o.lan, 0);
  const nk = [`bay ${giayBay} s, Oxy xuất phát ${oxyXuatPhat}, vào Khoang máy ${oxyVao}`, ...tran.nk, `trúng ${JSON.stringify(tran.trung)}`,
    `lỗi console: ${await h.js("sessionStorage.getItem('loi')") ?? 'không'}`,
    `KẾT QUẢ: ${tran.thang ? 'THẮNG' : 'THUA'} | Oxy vào phòng ${oxyVao} | trận ${tran.giay} s | trúng ${soCu} cú | Oxy còn ${await oxy()} | bay ${giayBay} s`];
  console.log(nk.join('\n')); writeFileSync(join(RA, 'ket-qua.txt'), `${nk.join('\n')}\n`);
  await h.cho(2.5);
  const b64 = await h.js("(async()=>{await new Promise((k)=>{R.onstop=k;R.stop()});const b=await new Blob(K).arrayBuffer();let s='';const u=new Uint8Array(b);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)})()");
  writeFileSync(join(RA, 'tran.webm'), Buffer.from(b64, 'base64'));
} catch (l) { console.log('LỖI', l.message); ma = 1; } finally { await t.dong(); }
process.exit(ma);

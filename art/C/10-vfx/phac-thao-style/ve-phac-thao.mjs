// Sinh 6 khung phác thảo VFX theo art-style-chung.md (2026-11-27), cỡ 960x540 (Noor cao 54 px = nửa cỡ 1080p).
// Chạy: node art/C/10-vfx/phac-thao-style/ve-phac-thao.mjs  (từ gốc repo)
// Ra: 6 file khung-*.svg, xem.html (bảng xem cho artist), kiem.html (đo % màu rực, mở bằng Chrome headless).
import { writeFileSync, readFileSync } from 'node:fs';

const OUT = new URL('./', import.meta.url);
const W = 960, H = 540, U = 54;
// Camera Rotation (45, 45, 0) orthographic: trục X sàn -> (0,707, 0,5), trục Z -> (-0,707, 0,5). Đĩa trên sàn là ellipse 0,71.
const iso = (x, z, ox = 480, oy = 300) => [ox + (x - z) * U * 0.707, oy + (x + z) * U * 0.5];
const P = (pts) => pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');

// Màu: bảng màu lớp 1 và art-style-chung.md mục 5
const C = {
  nen: '#1E1C3D', muc: '#0C0A1E', san: '#2A2850', sanSang: '#36335F', canh: '#16142E', ri: '#3A3048', kem: '#8C8296',
  do: '#FF3B30', vang: '#FFB020', choang: '#3D7BFF', nhat: '#FFF4D6', drift: '#80C5C8', noor: '#F26B1D', cam: '#FF9A4A', trang: '#FFFFFF', tim: '#C9C4FF',
};

const defs = `<defs>
<filter id="bloom" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="bloomTo" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="16"/></filter>
<filter id="vung" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
</defs>`;

// Nền: tím chàm, sao mờ, vệt sáng chéo từ góc trên trái (ref AI của Lead)
function nen(trongTram = false) {
  let s = `<rect width="${W}" height="${H}" fill="${trongTram ? '#1A1830' : C.nen}"/>`;
  if (!trongTram) {
    let seed = 7;
    const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    for (let i = 0; i < 46; i++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H).toFixed(0)}" r="${(r() * 1.2 + 0.4).toFixed(1)}" fill="${C.tim}" opacity="${(r() * 0.35 + 0.1).toFixed(2)}"/>`;
    s += `<polygon points="0,0 260,0 560,${H} 300,${H}" fill="${C.tim}" opacity="0.035"/>`;
  }
  return s;
}

// Tấm sàn xác tàu (mặt trên và 2 mặt bên), nét môi trường 1 px ở cỡ 540p
function tam(x0, z0, x1, z1, mau = C.san, day = 10, o = {}) {
  const a = iso(x0, z0, o.ox, o.oy), b = iso(x1, z0, o.ox, o.oy), c = iso(x1, z1, o.ox, o.oy), d = iso(x0, z1, o.ox, o.oy);
  const dn = (p) => [p[0], p[1] + day];
  return `<polygon points="${P([d, c, dn(c), dn(d)])}" fill="${C.canh}" stroke="${C.muc}" stroke-width="1"/>`
    + `<polygon points="${P([b, c, dn(c), dn(b)])}" fill="#100E24" stroke="${C.muc}" stroke-width="1"/>`
    + `<polygon points="${P([a, b, c, d])}" fill="${mau}" stroke="${C.muc}" stroke-width="1.2"/>`
    + `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${C.kem}" stroke-width="1" opacity="0.35"/>`;
}

const ellipse = (x, z, r, attr, o = {}) => { const [cx, cy] = iso(x, z, o.ox, o.oy); return `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="${(r * U).toFixed(1)}" ry="${(r * U * 0.707).toFixed(1)}" ${attr}/>`; };
const vungSang = (x, z, r, mau, op = 0.35, o) => ellipse(x, z, r, `fill="${mau}" opacity="${op}" filter="url(#vung)"`, o);
const bong = (sx, sy, rx = 15) => `<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${(rx * 0.4).toFixed(1)}" fill="${C.muc}" opacity="0.55"/>`;

// Noor: chân ở (sx, sy), lơ lửng cao "bay" px, nhìn chéo xuống. Nét 2 px, 3 tông, sáng từ trên trái.
function noor(sx, sy, bay = 12, mau = { s: C.noor, g: '#C4521A', t: '#7A3014' }) {
  const y = sy - bay;
  return bong(sx, sy) + `<g stroke="${C.muc}" stroke-width="2" stroke-linejoin="round">
<rect x="${sx + 4}" y="${y - 40}" width="12" height="20" rx="2" fill="#3A3760"/>
<polygon points="${sx - 10},${y - 34} ${sx + 9},${y - 34} ${sx + 11},${y - 14} ${sx - 11},${y - 14}" fill="${mau.s}"/>
<polygon points="${sx + 2},${y - 34} ${sx + 9},${y - 34} ${sx + 11},${y - 14} ${sx + 3},${y - 14}" fill="${mau.g}" stroke="none"/>
<polygon points="${sx - 9},${y - 14} ${sx - 1},${y - 14} ${sx - 2},${y} ${sx - 9},${y}" fill="${mau.s}"/>
<polygon points="${sx + 1},${y - 14} ${sx + 9},${y - 14} ${sx + 9},${y} ${sx + 2},${y}" fill="${mau.t}"/>
<polygon points="${sx - 15},${y - 32} ${sx - 10},${y - 33} ${sx - 9},${y - 18} ${sx - 15},${y - 19}" fill="${mau.s}"/>
<circle cx="${sx}" cy="${y - 44}" r="12" fill="${mau.s}"/>
<path d="M${sx - 8} ${y - 46} h15 v6 q-7 5 -15 0z" fill="#1B2A44"/>
</g><line x1="${sx - 5}" y1="${y - 44}" x2="${sx}" y2="${y - 44}" stroke="${C.trang}" stroke-width="1.5" opacity="0.8"/>
<line x1="${sx - 10}" y1="${y - 26}" x2="${sx + 10}" y2="${y - 26}" stroke="${mau.t}" stroke-width="2"/>`;
}

// Đĩa báo trước đòn ĐỎ: đĩa đặc, viền liền dày, răng cưa chĩa vào trong, vòng co từ mép vào tâm (đọc thời gian còn lại)
function diaDo(x, z, r, tienDo = 0.55, o = {}) {
  const [cx, cy] = iso(x, z, o.ox, o.oy), rx = r * U, ry = r * U * 0.707;
  let rang = '';
  const n = 30;
  for (let i = 0; i < n; i++) {
    const t0 = (i / n) * 2 * Math.PI, t1 = ((i + 0.5) / n) * 2 * Math.PI, t2 = ((i + 1) / n) * 2 * Math.PI;
    const p = (t, k) => [cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k];
    rang += `<polygon points="${P([p(t0, 1), p(t1, 0.88), p(t2, 1)])}" fill="${C.do}"/>`;
  }
  const k = 1 - tienDo;
  return vungSang(x, z, r * 1.05, C.do, 0.38, o)
    + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.do}" opacity="0.22"/>`
    + rang
    + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.do}" stroke-width="5"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${C.do}" stroke-width="14" opacity="0.6" filter="url(#bloom)"/><ellipse cx="${cx}" cy="${cy}" rx="${(rx - 1).toFixed(1)}" ry="${(ry - 1).toFixed(1)}" fill="none" stroke="#FFE3E0" stroke-width="1.5"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" fill="none" stroke="#FFD1CC" stroke-width="3"/>`
    + `<ellipse cx="${cx}" cy="${cy}" rx="${(rx * k).toFixed(1)}" ry="${(ry * k).toFixed(1)}" fill="none" stroke="${C.do}" stroke-width="8" opacity="0.5" filter="url(#bloom)"/>`;
}

// Vệt báo trước VÀNG: dải trơn không tô đặc, viền nét đứt, mũi chevron chỉ hướng
function vetVang(x0, z0, x1, z1, rong = 0.8, o = {}) {
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), nx = -dz / L * rong / 2, nz = dx / L * rong / 2;
  const q = [iso(x0 + nx, z0 + nz, o.ox, o.oy), iso(x1 + nx, z1 + nz, o.ox, o.oy), iso(x1 - nx, z1 - nz, o.ox, o.oy), iso(x0 - nx, z0 - nz, o.ox, o.oy)];
  let s = `<polygon points="${P(q)}" fill="${C.vang}" opacity="0.10"/><polygon points="${P(q)}" fill="none" stroke="${C.vang}" stroke-width="3" stroke-dasharray="12 7"/>`;
  const so = Math.max(2, Math.floor(L / 0.9));
  for (let i = 1; i <= so; i++) {
    const t = i / (so + 1), cx = x0 + dx * t, cz = z0 + dz * t, ux = dx / L * 0.25, uz = dz / L * 0.25;
    const ch = [iso(cx - ux + nx * 0.7, cz - uz + nz * 0.7, o.ox, o.oy), iso(cx + ux, cz + uz, o.ox, o.oy), iso(cx - ux - nx * 0.7, cz - uz - nz * 0.7, o.ox, o.oy)];
    s += `<polyline points="${P(ch)}" fill="none" stroke="${C.vang}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  return s;
}

// Tia điện: lõi trắng trên quầng màu có bloom
function tiaDien(pts, mau, w = 2.5) {
  const d = P(pts);
  return `<polyline points="${d}" fill="none" stroke="${mau}" stroke-width="${w * 4}" opacity="0.8" filter="url(#bloom)"/><polyline points="${d}" fill="none" stroke="${C.trang}" stroke-width="${w}" stroke-linejoin="round"/>`;
}
const chamSang = (x, y, r, mau, lo = 1) => `<circle cx="${x}" cy="${y}" r="${r * 2.4}" fill="${mau}" opacity="0.7" filter="url(#bloom)"/><circle cx="${x}" cy="${y}" r="${r * lo}" fill="${C.trang}"/>`;
const sao4 = (x, y, r, mau) => `<path d="M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28}z" fill="${mau}" stroke="${C.muc}" stroke-width="1"/>`;

// Arc Eel: thân xanh ngọc nét mực, lúc báo trước thân có lõi trắng và quầng đỏ
function arcEel(sx, sy, baoTruoc = true) {
  const d = `M${sx - 50} ${sy - 30} q20 -26 42 -4 t44 -4 q12 -8 20 -2`;
  return bong(sx, sy, 48)
    + (baoTruoc ? `<path d="${d}" fill="none" stroke="${C.do}" stroke-width="30" opacity="0.6" filter="url(#bloom)"/>` : '')
    + `<path d="${d}" fill="none" stroke="${C.muc}" stroke-width="19" stroke-linecap="round"/>`
    + `<path d="${d}" fill="none" stroke="#3E8C94" stroke-width="14" stroke-linecap="round"/>`
    + `<path d="${d}" fill="none" stroke="${C.drift}" stroke-width="7" stroke-linecap="round" transform="translate(-1 -3)"/>`
    + (baoTruoc ? `<path d="${d}" fill="none" stroke="${C.trang}" stroke-width="2.5" stroke-linecap="round" transform="translate(0 -1)"/>` : '')
    + `<circle cx="${sx + 54}" cy="${sy - 36}" r="3" fill="${C.trang}"/><circle cx="${sx + 54}" cy="${sy - 36}" r="7" fill="${baoTruoc ? C.do : C.drift}" opacity="0.7" filter="url(#bloom)"/>`;
}

// Driftmoth: thân tròn, cánh trong, phát quang xanh ngọc có bloom
function driftmoth(sx, sy, bay = 34) {
  const y = sy - bay;
  return bong(sx, sy, 14) + vungSangMan(sx, sy, 50, C.drift, 0.22)
    + `<ellipse cx="${sx}" cy="${y}" rx="26" ry="18" fill="${C.drift}" opacity="0.45" filter="url(#bloom)"/>`
    + `<path d="M${sx - 4} ${y} q-22 -22 -26 -4 q4 12 26 4z M${sx + 4} ${y} q22 -22 26 -4 q-4 12 -26 4z" fill="${C.drift}" fill-opacity="0.35" stroke="${C.muc}" stroke-width="1.5"/>`
    + `<ellipse cx="${sx}" cy="${y}" rx="6" ry="10" fill="${C.drift}" stroke="${C.muc}" stroke-width="2"/><ellipse cx="${sx - 1}" cy="${y - 2}" rx="2.5" ry="5" fill="${C.trang}"/>`;
}
const vungSangMan = (sx, sy, rx, mau, op) => `<ellipse cx="${sx}" cy="${sy}" rx="${rx}" ry="${(rx * 0.707).toFixed(1)}" fill="${mau}" opacity="${op}" filter="url(#vung)"/>`;

// Mảnh salvage: khối góc cạnh, viền trắng ấm 3 px, cột sáng mờ
function salvage(sx, sy, k = 1, cot = true) {
  const p = (a) => a.map(([x, y]) => [sx + x * k, sy + y * k]);
  return bong(sx, sy + 4 * k, 24 * k) + (cot ? `<rect x="${sx - 10 * k}" y="${sy - 120 * k}" width="${20 * k}" height="${112 * k}" fill="${C.nhat}" opacity="0.10" filter="url(#bloom)"/>` : '')
    + vungSangMan(sx, sy, 40 * k, C.nhat, 0.16)
    + `<polygon points="${P(p([[-22, -8], [-14, -30], [8, -36], [24, -20], [18, 0], [-8, 4]]))}" fill="none" stroke="${C.nhat}" stroke-width="${9 * k}" opacity="0.55" filter="url(#bloom)"/>`
    + `<polygon points="${P(p([[-22, -8], [-14, -30], [8, -36], [24, -20], [18, 0], [-8, 4]]))}" fill="#4A4766" stroke="${C.nhat}" stroke-width="3"/>`
    + `<polygon points="${P(p([[8, -36], [24, -20], [18, 0], [4, -14]]))}" fill="#33304F"/>`
    + `<line x1="${sx - 12 * k}" y1="${sy - 18 * k}" x2="${sx + 4 * k}" y2="${sy - 14 * k}" stroke="${C.muc}" stroke-width="1"/>`;
}

const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${defs}${body}</svg>`;
const san = (ds, o) => ds.map(([x0, z0, x1, z1, m]) => tam(x0, z0, x1, z1, m, 10, o)).join('');

// ---------- 6 khung ----------
const khung = {};

khung['1-combat'] = {
  ten: '1. Combat',
  y: 'Arc Eel báo trước Phóng điện vòng: đĩa đỏ đặc có răng cưa, vòng trắng hồng co dần vào tâm. Noor lướt ra khỏi đĩa. Driftmoth phía trên đang choáng: vòng xanh dương và sao 4 cánh.',
  svg: svg(nen() + san([[-4, -3, 0, 1], [0.2, -3, 4, 1, C.sanSang], [-4, 1.2, 1, 4], [1.2, 1.2, 4, 4, C.ri], [-6, -5, -2, -3.2]])
    + diaDo(0.3, 0.3, 2.5, 0.55)
    + arcEel(510, 320)
    + tiaDien([[455, 280], [440, 262], [458, 250], [442, 230], [452, 216]], C.do, 3) + tiaDien([[560, 270], [578, 256], [568, 244], [588, 228]], C.do, 3) + tiaDien([[505, 300], [512, 322], [498, 336], [508, 354]], C.do, 2)
    + `<g opacity="0.35">${noor(300, 370, 12, { s: C.tim, g: C.tim, t: C.tim })}</g>`
    + `<line x1="312" y1="330" x2="262" y2="358" stroke="${C.tim}" stroke-width="3" opacity="0.5"/><line x1="312" y1="340" x2="256" y2="372" stroke="${C.tim}" stroke-width="2" opacity="0.4"/>`
    + noor(250, 400)
    + driftmoth(760, 190)
    + ellipse(0, 0, 0.45, `fill="none" stroke="${C.choang}" stroke-width="3.5"`, { ox: 760, oy: 138 })
    + ellipse(0, 0, 0.45, `fill="none" stroke="${C.choang}" stroke-width="9" opacity="0.5" filter="url(#bloom)"`, { ox: 760, oy: 138 })
    + sao4(738, 132, 8, C.choang) + sao4(782, 134, 8, C.choang) + sao4(760, 146, 6, C.choang)),
};

khung['2-di-chuyen'] = {
  ten: '2. Di chuyển',
  y: 'Noor bay chéo khỏi cửa khí. Bộ đẩy có lõi trắng ngắn, khói tím xám nhạt dần. Lướt để lại 2 bóng mờ và vệt tốc độ. Cửa khí cam ấm là điểm ấm duy nhất, hắt vũng sáng xuống sàn.',
  svg: svg(nen() + san([[-5, -4, -1, 0], [-1, -4, 3, 0, C.sanSang], [-5, 0.2, -1, 4], [-0.8, 0.2, 3.5, 3.5]])
    + vungSang(-3.5, -2.2, 2.2, C.cam, 0.45)
    + `<polygon points="185,95 300,40 300,170 185,225" fill="#3B2E3E" stroke="${C.muc}" stroke-width="2"/><polygon points="300,40 330,52 330,182 300,170" fill="#241D2C" stroke="${C.muc}" stroke-width="2"/>`
    + `<polygon points="212,120 278,90 278,168 212,198" fill="${C.cam}" stroke="${C.muc}" stroke-width="2"/><polygon points="222,128 268,107 268,160 222,182" fill="#FFD9B0"/>`
    + `<polygon points="212,120 278,90 278,168 212,198" fill="${C.cam}" opacity="0.6" filter="url(#bloomTo)"/>`
    + [[380, 250, 0.16], [430, 282, 0.22]].map(([x, y, o]) => `<g opacity="${o}">${noor(x, y, 18, { s: C.tim, g: C.tim, t: C.tim })}</g>`).join('')
    + [0, 1, 2, 3].map((i) => `<line x1="${400 + i * 22}" y1="${228 + i * 14 + (i % 2) * 6}" x2="${470 + i * 22}" y2="${270 + i * 14 + (i % 2) * 6}" stroke="${C.tim}" stroke-width="${2 + (i % 2)}" opacity="0.45"/>`).join('')
    + [[455, 238, 7, 0.25], [440, 228, 9, 0.18], [420, 214, 12, 0.12], [396, 200, 15, 0.08]].map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.tim}" opacity="${o}"/>`).join('')
    + `<polygon points="522,280 462,236 474,228 528,262" fill="${C.tim}" opacity="0.9" filter="url(#bloom)"/><polygon points="520,276 476,242 482,238 524,266" fill="${C.trang}"/>`
    + noor(520, 320, 20)
    + `<circle cx="566" cy="232" r="11" fill="none" stroke="#3A3760" stroke-width="4"/><path d="M566 221 A11 11 0 1 1 555 232" fill="none" stroke="${C.trang}" stroke-width="4"/>`),
};

khung['3-nhat-khai-thac'] = {
  ten: '3. Nhặt và khai thác',
  y: 'Bên trái là mảnh nhặt được: viền trắng ấm 3 px, cột sáng mờ, vũng sáng nhạt dưới chân. Bên phải Noor cắt điểm khai thác: tia cắt lõi trắng, tia lửa trắng bay thẳng vì không trọng lực, mảnh vật liệu có viền trắng ấm bay về túi.',
  svg: svg(nen() + san([[-5, -3, -1, 1], [-0.8, -3, 3, 1, C.sanSang], [-5, 1.2, 0, 4, C.ri], [0.2, 1.2, 4, 4]])
    + salvage(260, 330, 1.1)
    + `<polygon points="560,330 586,262 650,248 690,292 668,344 600,356" fill="#3A3760" stroke="${C.muc}" stroke-width="2"/><polygon points="650,248 690,292 668,344 640,300" fill="#2A2850"/>`
    + `<polygon points="608,300 626,280 646,290 632,314" fill="${C.drift}" opacity="0.5" stroke="${C.muc}" stroke-width="1.5"/>`
    + noor(770, 380, 12)
    + `<line x1="632" y1="300" x2="756" y2="336" stroke="${C.trang}" stroke-width="10" opacity="0.6" filter="url(#bloom)"/><line x1="632" y1="300" x2="756" y2="336" stroke="${C.trang}" stroke-width="2.5"/>`
    + chamSang(632, 300, 5, C.tim)
    + [[590, 266], [600, 318], [612, 252], [580, 300], [622, 330]].map(([x, y]) => `<line x1="632" y1="300" x2="${x}" y2="${y}" stroke="${C.trang}" stroke-width="2" stroke-linecap="round"/>`).join('')
    + [[690, 290, 0.8], [724, 300, 0.7]].map(([x, y, k]) => `<polygon points="${x - 6 * k},${y} ${x},${y - 7 * k} ${x + 7 * k},${y - 2 * k} ${x + 3 * k},${y + 6 * k}" fill="#4A4766" stroke="${C.nhat}" stroke-width="2"/>`).join('')
    + `<path d="M676 296 q30 -14 56 6" fill="none" stroke="${C.nhat}" stroke-width="1.5" stroke-dasharray="3 5" opacity="0.6"/>`),
};

khung['4-hazard'] = {
  ten: '4. Môi trường và hazard',
  y: 'Báo trước vàng là dải trơn nét đứt, có mũi chevron, không tô đặc và không răng cưa nên khác hẳn đĩa đỏ. Bên trái là Cáp chập: dải vàng dưới đoạn cáp sắp phóng. Giữa là Mảnh trôi: dải vàng chỉ đường bay, bóng giả dưới mảnh. Bên phải là Recall Beacon: cột sáng trắng, vòng giữ trên sàn đầy theo chiều kim đồng hồ.',
  svg: svg(nen() + san([[-5, -4, -1, 0], [-0.8, -4, 3, 0, C.sanSang], [-5, 0.2, -0.5, 4], [-0.3, 0.2, 4, 4, C.ri]])
    + vetVang(-4.2, -0.6, -1.6, 2.2, 0.9)
    + `<path d="M150 40 Q300 60 340 160 L336 320 Q330 390 240 430" fill="none" stroke="${C.muc}" stroke-width="9"/><path d="M150 40 Q300 60 340 160 L336 320 Q330 390 240 430" fill="none" stroke="#4A4766" stroke-width="5"/>`
    + tiaDien([[338, 200], [354, 210], [344, 220], [360, 232]], C.vang, 2) + tiaDien([[336, 262], [320, 272], [330, 282], [316, 294]], C.vang, 2)
    + vetVang(0.4, -2.6, 0.2, 1.4, 1.0)
    + bong(472, 345, 30) + `<line x1="472" y1="230" x2="472" y2="340" stroke="${C.kem}" stroke-width="1" stroke-dasharray="2 4" opacity="0.5"/>`
    + `<polygon points="442,226 462,196 500,192 516,220 496,244 456,246" fill="#4A4766" stroke="${C.muc}" stroke-width="2"/><polygon points="500,192 516,220 496,244 488,214" fill="#2E2B4A"/>`
    + vungSang(4.6, -2.2, 1.4, C.tim, 0.35)
    + `<rect x="716" y="30" width="58" height="220" fill="${C.tim}" opacity="0.35" filter="url(#bloomTo)"/><rect x="740" y="60" width="10" height="190" fill="${C.trang}" opacity="0.5"/>`
    + `<polygon points="732,250 745,200 758,250" fill="#4A4766" stroke="${C.muc}" stroke-width="2"/><circle cx="745" cy="198" r="5" fill="${C.trang}"/>`
    + ellipse(0, 0, 1.0, `fill="none" stroke="#3A3760" stroke-width="6"`, { ox: 745, oy: 252 })
    + `<path d="M745 213.8 A54 38.2 0 1 1 691 252" fill="none" stroke="${C.trang}" stroke-width="6"/>`
    + `<path d="M745 213.8 A54 38.2 0 1 1 691 252" fill="none" stroke="${C.tim}" stroke-width="12" opacity="0.5" filter="url(#bloom)"/>`
    + noor(680, 330, 12)),
};

khung['5-tram-cang'] = {
  ten: '5. Trạm và cảng',
  y: 'Trong trạm, đèn Ember cam ấm hắt vũng sáng xuống sàn. Khoang vừa sửa xong bật đèn kèm một tia lóe. Thùng hàng ra quầy có viền trắng ấm. Tàu thương nhân cập cửa neo, sóng sáng trắng lan trên sàn. Tally là hạt trắng bay lên.',
  svg: svg(nen(true) + san([[-5, -4, 5, 4, '#2B2640']], { ox: 480, oy: 270 })
    + [[-3, -2, 2], [1.5, 1, 2]].map(([x, z, r]) => vungSang(x, z, r, C.cam, 0.4, { ox: 480, oy: 270 })).join('')
    + `<polygon points="0,${270 - 3.5 * U} 480,${270 - 9 * U * 0.5 - 60} 480,${270 - 9 * U * 0.5 + 60} 0,${270 + 0.5 * U}" fill="#241F35" stroke="${C.muc}" stroke-width="2"/>`
    + `<rect x="150" y="96" width="22" height="12" fill="${C.cam}" stroke="${C.muc}" stroke-width="1.5"/><rect x="140" y="90" width="42" height="24" fill="${C.cam}" opacity="0.7" filter="url(#bloom)"/>`
    + `<rect x="300" y="44" width="22" height="12" fill="${C.cam}" stroke="${C.muc}" stroke-width="1.5"/><rect x="290" y="38" width="42" height="24" fill="${C.cam}" opacity="0.7" filter="url(#bloom)"/>`
    + sao4(160, 136, 14, C.trang) + `<circle cx="160" cy="136" r="18" fill="${C.cam}" opacity="0.5" filter="url(#bloom)"/>`
    + tam(-1.5, 0.5, 0.2, 2.2, '#3B3350', 22, { ox: 480, oy: 270 })
    + `<g transform="translate(-6 -30)">${salvage(426, 362, 0.8, false)}</g>`
    + [[408, 300, 4], [430, 282, 3], [444, 296, 3.5]].map(([x, y, r]) => sao4(x, y, r * 2, C.trang)).join('')
    + noor(330, 420, 0)
    + ellipse(3.2, -2.2, 1.2, `fill="none" stroke="${C.trang}" stroke-width="3"`, { ox: 480, oy: 270 })
    + ellipse(3.2, -2.2, 1.9, `fill="none" stroke="${C.trang}" stroke-width="1.5" opacity="0.45"`, { ox: 480, oy: 270 })
    + vungSang(3.2, -2.2, 1.4, C.tim, 0.35, { ox: 480, oy: 270 })
    + `<polygon points="700,110 820,60 900,90 880,150 760,190" fill="#5A3A44" stroke="${C.muc}" stroke-width="2"/><polygon points="820,60 900,90 880,150 850,112" fill="#3D2632"/>`
    + `<rect x="760" y="120" width="40" height="8" fill="${C.drift}" stroke="${C.muc}" stroke-width="1"/>`
    + [[620, 230, 5], [640, 200, 4], [606, 186, 3.5], [652, 168, 3]].map(([x, y, r]) => `<polygon points="${x},${y - r * 1.6} ${x + r},${y} ${x},${y + r * 1.6} ${x - r},${y}" fill="${C.trang}" stroke="${C.muc}" stroke-width="1"/>`).join('')),
};

khung['6-ui-hud'] = {
  ten: '6. UI và HUD',
  y: 'Thanh Oxy góc trên trái: vạch trắng là mốc đủ Oxy để về, phần dưới 10% đỏ có răng cưa, viền màn đỏ mờ khi Oxy chạm 10%. Thanh choáng xanh dương trên đầu Driftmoth. Vòng giữ trắng quanh điểm tương tác. Tally hiện thành hạt trắng bay vào ô đếm.',
  svg: svg(nen() + san([[-4, -3, 0, 1], [0.2, -3, 4, 1, C.sanSang], [-4, 1.2, 4, 4]])
    + `<rect x="0" y="0" width="${W}" height="${H}" fill="none" stroke="${C.do}" stroke-width="40" opacity="0.22" filter="url(#bloomTo)"/>`
    + `<rect x="28" y="26" width="300" height="34" rx="4" fill="${C.muc}" stroke="#3A3760" stroke-width="2"/>`
    + `<rect x="36" y="34" width="150" height="18" fill="${C.kem}"/><rect x="36" y="34" width="28" height="18" fill="${C.do}"/>`
    + [0, 1, 2].map((i) => `<polygon points="${36 + i * 9},52 ${40 + i * 9},44 ${45 + i * 9},52" fill="${C.muc}"/>`).join('')
    + `<rect x="186" y="34" width="134" height="18" fill="#2A2850"/><line x1="130" y1="28" x2="130" y2="58" stroke="${C.trang}" stroke-width="3"/>`
    + driftmoth(380, 330)
    + `<rect x="350" y="262" width="60" height="9" rx="2" fill="${C.muc}"/><rect x="352" y="264" width="40" height="5" fill="${C.choang}"/><rect x="350" y="262" width="60" height="9" rx="2" fill="none" stroke="${C.choang}" stroke-width="3" opacity="0.5" filter="url(#bloom)"/>`
    + salvage(640, 330, 0.9, false)
    + `<circle cx="640" cy="230" r="22" fill="${C.muc}" opacity="0.7"/><circle cx="640" cy="230" r="22" fill="none" stroke="#3A3760" stroke-width="6"/><path d="M640 208 A22 22 0 1 1 618 230" fill="none" stroke="${C.trang}" stroke-width="6"/>`
    + noor(560, 410, 12)
    + `<rect x="800" y="26" width="130" height="34" rx="4" fill="${C.muc}" stroke="#3A3760" stroke-width="2"/><polygon points="818,43 826,33 834,43 826,53" fill="${C.trang}"/>`
    + [[770, 90, 5], [740, 130, 4], [706, 170, 3.5]].map(([x, y, r]) => `<polygon points="${x},${y - r * 1.6} ${x + r},${y} ${x},${y + r * 1.6} ${x - r},${y}" fill="${C.trang}"/>`).join('')),
};

for (const [ma, k] of Object.entries(khung)) writeFileSync(new URL(`khung-${ma}.svg`, OUT), k.svg);

// Mô phỏng mù màu đỏ lục (deuteranopia, ma trận Machado 2009 mức 1.0) và đen trắng, dùng cho hàng kiểm
const loc = `<svg width="0" height="0" style="position:absolute"><filter id="deu"><feColorMatrix type="matrix" values="0.367 0.861 -0.228 0 0  0.280 0.673 0.047 0 0  -0.012 0.043 0.969 0 0  0 0 0 1 0"/></filter><filter id="xam"><feColorMatrix type="saturate" values="0"/></filter></svg>`;
const the = (ma, k, f) => `<figure><img src="khung-${ma}.svg" ${f ? `style="filter:url(#${f})"` : ''} alt="${k.ten}"><figcaption><b>${k.ten}${f ? (f === 'deu' ? ', mô phỏng mù màu đỏ lục' : ', đen trắng') : ''}</b>${f ? '' : `<br>${k.y}`}</figcaption></figure>`;
const ds = Object.entries(khung);
writeFileSync(new URL('xem.html', OUT), `<!doctype html><meta charset="utf-8"><title>Phác thảo VFX theo art style</title>
<style>body{background:#111;color:#ddd;font:14px/1.5 sans-serif;margin:24px}h2{font-weight:500}.luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(460px,1fr));gap:20px}figure{margin:0}img{width:100%;display:block;border-radius:6px}figcaption{margin-top:6px}</style>
${loc}<h2>6 khung VFX, camera isometric (45, 45, 0), Noor cao 54 px</h2><div class="luoi">${ds.map(([m, k]) => the(m, k)).join('')}</div>
<h2>Kiểm đỏ và vàng khi mù màu</h2><div class="luoi">${['1-combat', '4-hazard'].map((m) => the(m, khung[m], 'deu') + the(m, khung[m], 'xam')).join('')}</div>`);

// Trang đo: vẽ từng SVG lên canvas, đếm % điểm ảnh rực (HSV S >= 0,5 và V >= 0,6)
const data = ds.map(([m, k]) => [m, 'data:image/svg+xml;base64,' + Buffer.from(k.svg).toString('base64')]);
writeFileSync(new URL('kiem.html', OUT), `<!doctype html><meta charset="utf-8"><body><pre id="kq">dang do</pre><script>
const ds=${JSON.stringify(data)};
(async()=>{const out=[];for(const [m,src] of ds){const im=new Image();im.src=src;await im.decode();const c=document.createElement('canvas');c.width=${W};c.height=${H};const g=c.getContext('2d');g.drawImage(im,0,0);const d=g.getImageData(0,0,${W},${H}).data;let n=0;for(let i=0;i<d.length;i+=4){const r=d[i]/255,gg=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(mx>=0.6&&(mx-mn)/mx>=0.5)n++}out.push(m+' '+(n/(${W * H})*100).toFixed(1))}document.getElementById('kq').textContent=out.join('\\n')})();
</script>`);
console.log('Đã ghi', ds.length, 'khung, xem.html, kiem.html');

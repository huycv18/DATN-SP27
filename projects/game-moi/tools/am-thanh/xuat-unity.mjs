#!/usr/bin/env node
// Xuất 05_AmThanh của gói bàn giao Unity (GD-141): WAV của SFX, âm nền, giọng, nhạc từng lớp, bang-am.csv, README.md.
//   import { xuatAmThanh } from './am-thanh/xuat-unity.mjs'  rồi  xuatAmThanh('<gói>/05_AmThanh')
//   ELECTRON_RUN_AS_NODE=1 <Code.exe> tools/am-thanh/xuat-unity.mjs [thư mục ra] [--giu-nhac]     bỏ trống thì ra goi-unity/_them/05_AmThanh ở gốc repo, và chép bảng vào ban-giao/unity
// Cần python (numpy, scipy) và am-thanh/goc (không lên git: dựng lại bằng tao.py, doc_vieneu.py).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AM, TOI_DA, HA_KHI_NOI, LECH_CAO, BU_TONG, MUC_MAC_DINH } from '../../greybox-web/src/am-thanh/bang.mjs';
import { QUA_DAY } from '../../greybox-web/src/am-thanh/may.mjs';
import { NHOM, CACH_NHOM } from '../../greybox-web/src/am-thanh/giong.mjs';
import { SO, CAU } from '../../greybox-web/src/am-thanh/nhac.mjs';
import NOT from '../../greybox-web/src/am-thanh/nhac-a.mjs';
import { CANH } from '../../greybox-web/src/data/thoai.mjs';

const GOC = fileURLToPath(new URL('../../', import.meta.url));
const doc = (p) => readFileSync(join(GOC, p), 'utf8');

// Lúc nào code phát từng âm (greybox-web/src/am-thanh/index.mjs). Âm nào trong bang.mjs thiếu dòng ở đây thì script dừng.
const KHI = {
  SFX_Thrust_Loop: 'đang bay và tốc độ tự bay (đã trừ lực ngoài) > 0,3 u/s. Mức nhân 0,25 + 0,75 x min(1, v/vmax), cao độ 0,92 + 0,12 x min(1,5, v/vmax)',
  SFX_Brake: 'vừa chuyển sang phanh khi đang nhanh hơn 1 u/s. Mức nhân min(1, 0,5 + v/vmax/2)',
  SFX_Dash: 'sự kiện player:dash',
  SFX_Oxy_Beep: 'oxygen:warning mức thấp: 1 tiếng. Dưới mức gấp: lặp mỗi GreyboxRules.OxyCriticalBeepSeconds. Dưới mức nguy: mỗi GreyboxRules.OxyEmergencyBeepSeconds',
  SFX_Step: 'bàn chân chạm sàn (trạm, cảng), không tạm dừng. Chạy thì mức nhân 1,3',
  SFX_Player_Hit: 'creature:hit hoặc hazard:hit có oxyLoss > 0 và không miễn hại. Mất từ 15 Oxy: mức 1, ít hơn: 0,7',
  SFX_Mine_Drill: 'lặp từ nhịp node:damage đầu của TOL-604 tới khi thôi khoan. Cú "kịch" nằm đầu mỗi 0,5 giây, khớp tia đá',
  SFX_Mine_Drill_Start: 'TOL-604 bắt đầu khoan một node (trước nhịp node:damage đầu)',
  SFX_Mine_Drill_Stop: 'thôi khoan: nhả nút, đổi dụng cụ hay node vỡ',
  SFX_Mine_Thermal: 'node:damage khi đang cầm TOL-605',
  SFX_Mine_Salvage: 'node:damage khi đang cầm TOL-606',
  SFX_Mine_Break: 'node:done với node quặng (kind Node)',
  SFX_Pickup: 'khối lượng Cargo tăng (trừ lần tăng do vừa bắt được con vật)',
  SFX_Tether_Fire: 'gear:shot, id Plasma Tether',
  SFX_Tether_Hold_Loop: 'tia Tether đang giữ (đang tuột thì tắt, thay bằng SFX_Tether_Slip). Cao độ 1 + 0,35 x tiến độ bắt',
  SFX_Capture_Success: 'creature:captured, bản 1-2-3 theo số sao',
  SFX_Stasis_Fire: 'gear:shot, id Stasis Gun',
  SFX_Rifle_Fire: 'gear:shot, id Plasma Rifle',
  SFX_Ship_Dock: 'tàu chuyển sang docking (mỗi tàu một lần). Bản 1: TA01 (Tikko), bản 2: tàu khác',
  SFX_UI_Click: 'bấm nút (bản 1-3 ngẫu nhiên), rê chuột lên nút (bản 4, mức nhân 0,4), nút chính (bản 5), nút quay lại (bản 6)',
  AMB_Station_Hum: 'đang chơi và ở trạm hoặc cảng. Đang ngủ đông: mức 0,3. Chuyển trong 0,6 s',
  AMB_Helmet_Breath: 'đang bay. Bản theo Oxy: thường / dưới mức thấp / dưới mức gấp / dưới mức nguy (OxyWarningProfile), chuyển chéo',
  AMB_Void_Outer: 'đang bay ở Vành đai ngoài (scene wake). Chuyển trong 0,8 s',
  SFX_Airlock_Cycle: 'game:launch',
  SFX_Airlock_Breath: 'game:sleep lúc mở nắp: mức 0,7. Về trạm mà không có trip:end (bỏ chuyến)',
  SFX_Door_Unlock: 'door:open do nguồn điện (by socket)',
  SFX_Session_Start: 'trade:start',
  SFX_Fabricator_Loop: 'ở cảng đang mở bán, Fabricator đang có việc và chưa quá nhiệt',
  SFX_Product_Ready: 'Fabricator vừa xong một món',
  SFX_Heat_Warning: 'nhiệt từ Cooling.HeatWarningThreshold, chưa quá nhiệt',
  SFX_Machine_Stop: 'vừa quá nhiệt hoặc khay chất thải vừa đầy',
  SFX_Cooling_Vent: 'đang giữ làm mát. Tắt trong 0,06 s',
  SFX_Repair_Confirm: 'một khoang (hay Động cơ) đổi từ chưa sửa sang đã sửa. Kêu cùng SFX_Room_Online',
  SFX_Room_Online: 'như SFX_Repair_Confirm',
  SFX_Enemy_Alert: 'một con (trừ Scrapmaw) rời trạng thái drift sang alert, flee, attack. Mỗi loài cách nhau 0,8 s. Scrapmaw: trận từ idle sang p1. Bản theo loài: G01, G02, G04, G05, BS-1',
  SFX_Enemy_Telegraph: 'đòn vào pha telegraph. Bản theo đòn: krill_charge, eel_bite, eel_electric, scrapmaw_sweep, scrapmaw_charge',
  SFX_Enemy_Hit: 'máu giảm và con đó vừa nhận creature:damage (không tính điểm neo) và còn trên 0. Đòn kết liễu dùng SFX_Enemy_Defeated. Bản theo loài',
  SFX_Anchor_Crack: 'điểm neo mất máu, còn trên 0',
  SFX_Anchor_Break: 'số điểm neo đã vỡ tăng',
  SFX_Boss_Armor_Clank: 'gear:shot trúng BS-1 khi lõi chưa hở',
  SFX_Boss_Phase: 'trận Scrapmaw chuyển sang transition',
  SFX_Core_Expose_Loop: 'đang bay và lõi Scrapmaw đang hở',
  SFX_Core_Discharge: 'đòn phóng điện của lõi vào pha telegraph',
  SFX_Core_Break: 'sự kiện boss:down',
  SFX_Delivery_Accepted: 'số đơn đã giao tăng',
  SFX_Ship_Left: 'tàu đang chờ mà rời đi (waiting sang undocking)',
  UI_Panel_Open: 'ui:man sang một bảng (cargo, bando, kho, xuong, shop, caidat, sotay, tamdung, khoang, cuakhi, menu). Thay tiếng bấm nút',
  UI_Panel_Close: 'ui:man từ một bảng về không có gì hay về trạm. Không kêu nếu bảng đóng vì ra cửa, đi ngủ hoặc mở bán. Thay tiếng bấm nút',
  UI_Dialog_Advance: 'ui:thoai, mỗi lần bấm sang câu. Thay tiếng bấm nút',
  UI_Tutorial_Pop: 'ui:goiy, gợi ý hiện lần đầu',
  UI_Purchase_Done: 'game:mua. Thay tiếng bấm nút',
  UI_Not_Enough_Tally: 'nhấn xuống một nút đang khóa mà lý do khóa nhắc Tally',
  SFX_Enemy_Defeated: 'creature:died (Scrapmaw không dùng, đã có SFX_Core_Break)',
  SFX_Tether_Weak_Hit: 'gear:tether-miss: trúng mà chưa đủ yếu hoặc loài không bắt được',
  SFX_Tether_Slip: 'tia Tether trượt liền từ 0,15 s (chập chờn thì giữ Hold Loop). Lặp, thay SFX_Tether_Hold_Loop',
  SFX_Tether_Break: 'gear:tether-break: con đang giữ thoát khi còn sống',
  SFX_Stun: 'creature:stasis',
  SFX_Zone_Cross: 'zone:enter ở ngoài, khác dải đã báo gần nhất và cách tiếng trước từ 20 s. Dải lúc vừa ra cửa không báo',
  SFX_Bag_Full: 'gear:note "đầy kg". Cách tiếng trước từ 5 s',
  SFX_Expedition_Fail: 'trip:end, state failed. Nhạc không nhấn thêm câu',
  SFX_Return_Station: 'trip:end, state extracted. Thay tiếng cửa khí và câu nhấn về trạm',
  SFX_Pod_Lock: 'tow:delivered',
  SFX_Craft_Done: 'game:che. Thay tiếng bấm nút',
  SFX_Tally_Coin: 'trade:service (xong một dịch vụ). Giao hàng đã có SFX_Delivery_Accepted',
  SFX_Ship_Served: 'trade:leave của tàu đã giao đủ khi còn từ 2/3 kiên nhẫn. Cao độ 1 + 0,06 x (số tàu liền nhau - 1), tối đa thêm 0,3',
  SFX_Day_End: 'game:sleep lúc đóng nắp',
};

const KHI_LOP = {
  phim: 'trạm, luôn có', phimDu: 'trạm, khi đã lắp Động cơ (ENG1)', bass: 'trạm, khi đã sửa Khoang neo (KH04)',
  moc: 'trạm, khi đã sửa Xưởng (KH05). Đứng trong Xưởng: x1,35', sao: 'trạm, khi đã sửa Khoang liên lạc (KH06). Đứng trong đó: x1,5', xat: 'trạm, khi đã sửa Cảng (KH07)',
  nen: 'ngoài, trừ đoạn lặng hẳn', chude: 'ngoài, khi đang pha chủ đề và Oxy trên 50%', giua: 'ngoài, khu Giữa và khu Xa', xa: 'ngoài, khu Xa',
  nha: `ngoài, cách cửa Ember dưới ${SO.GAN_NHA} u, rõ hết từ ${SO.NHA_RO} u. Mức = ((${SO.GAN_NHA} - d) / ${SO.GAN_NHA - SO.NHA_RO}) mũ 1,5`,
  nguyhiem: `ngoài, có Driftlife alert hoặc attack trong ${SO.NGUY} u. Giữ ít nhất ${SO.GIU_NGUY} s, vào 1 s, ra 6 s`,
};
const KHI_CAU = {
  sao3: ['bắt được mẫu 3 sao', 1], banVe: ['nhặt được bản vẽ (BPR-)', 2], 'sua:KH04': ['sửa xong Khoang neo', 3], 'sua:KH05': ['sửa xong Xưởng', 3],
  'sua:KH06': ['sửa xong Khoang liên lạc', 3], 'sua:KH07': ['sửa xong Cảng', 3], 'sua:ENG1': ['lắp xong Động cơ', 3],
  ve: ['không phát nữa: SFX_Return_Station thay', 0], hong: ['không phát nữa: SFX_Expedition_Fail thay', 0], ngayMoi: ['sang ngày mới', 0],
};

const so = (v) => String(Math.round(v * 1000) / 1000).replace('.', ',');
const db = (v) => (v > 0 ? so(Math.round(200 * Math.log10(v)) / 10) : '');
const giayWav = (f) => {
  const b = readFileSync(f);
  let i = 12, byteMoiGiay = 0;
  while (i + 8 <= b.length) {
    const ten = b.toString('ascii', i, i + 4), dai = b.readUInt32LE(i + 4);
    if (ten === 'fmt ') byteMoiGiay = b.readUInt32LE(i + 16);
    if (ten === 'data') return dai / byteMoiGiay;
    i += 8 + dai + (dai % 2);
  }
  throw new Error(`WAV hỏng: ${f}`);
};

/** Câu thoại: mã -> { nguoi, loi, khi }, đọc từ bảng trong kịch bản lồng tiếng. */
export function cauThoai() {
  const ra = new Map();
  for (const d of doc('ban-giao/long-tieng/kich-ban-thu.md').split(/\r?\n/)) {
    const o = d.split('|').map((x) => x.trim());
    const i = o.findIndex((x) => /^VO_\w+$/.test(x));
    if (i >= 0 && !ra.has(o[i])) ra.set(o[i], { nguoi: o[i + 1], loi: o[i + 2], khi: o[i + 3] });
  }
  return ra;
}

/** Dòng nhạc đọc lại từ bang-am.csv của lần xuất trước, cùng dạng với bảng xuat_nhac_unity.py in ra. */
export function nhacCu(ra) {
  const dong = readFileSync(join(ra, 'bang-am.csv'), 'utf8').split('\r\n').filter((d) => d.startsWith('Nhac/'));
  if (!dong.length) throw new Error(`${ra} chưa có nhạc, chạy không kèm --giu-nhac`);
  return dong.map((d) => {
    const [, thuMuc, ten] = d.match(/^([^,]+)\/([^,/]+)\.wav,/);
    const giay = Number(d.match(/(?:"(\d+,\d+)"|,(\d+))$/).slice(1).find(Boolean).replace(',', '.'));
    if (thuMuc === 'Nhac/Lop') return { thuMuc, ten, giay, lop: ten.split('_').at(-1), bai: ten.includes('Station') ? 'tram' : 'ngoai' };
    if (thuMuc === 'Nhac/Cau-nhan') return { thuMuc, ten, giay, cau: d.split(',')[1].slice(4) };
    return { thuMuc, ten, giay };
  });
}

/** giuNhac: chỉ làm lại tiếng và giọng, giữ nguyên WAV nhạc (dựng nhạc tốn hơn 1 GB RAM). */
export function xuatAmThanh(ra, { giuNhac = false } = {}) {
  const truoc = giuNhac ? nhacCu(ra) : null;
  for (const t of ['SFX', 'Am-nen', 'Giong', ...(giuNhac ? [] : ['Nhac'])]) rmSync(join(ra, t), { recursive: true, force: true });
  const hang = []; // một dòng bang-am.csv cho mỗi file
  const chep = (nguon, thuMuc, ten) => {
    const tu = join(GOC, 'am-thanh', 'goc', nguon, `${ten}.wav`);
    if (!existsSync(tu)) throw new Error(`Thiếu ${tu}. Dựng lại: python tools/am-thanh/tao.py (giọng: doc_vieneu.py)`);
    mkdirSync(join(ra, thuMuc), { recursive: true });
    copyFileSync(tu, join(ra, thuMuc, `${ten}.wav`));
    return giayWav(tu);
  };
  const gioiHan = (lap) => (lap ? '1 bản, không bị cắt' : `cách 30 ms. Chồng tối đa 4, từ tiếng thứ 3 chia căn số tiếng. Quá ${QUA_DAY} lần/giây thì còn 2 lần/giây, nhỏ một nửa`);

  for (const a of JSON.parse(doc('am-thanh/danh-sach.json'))) {
    const am = AM[a.ten];
    if (!am || !KHI[a.ten]) throw new Error(`Âm ${a.ten} thiếu trong bang.mjs hoặc bảng KHI`);
    const thuMuc = a.ten.startsWith('AMB_') ? 'Am-nen' : 'SFX';
    for (const f of a.file) {
      hang.push({ file: `${thuMuc}/${f.ten}.wav`, am: a.ten, nghia: a.viet + (f.ghiChu ? ` (${f.ghiChu})` : ''), luc: a.luc, dieuKien: KHI[a.ten], lap: a.lap,
        muc: am.muc, nhom: am.nhom, uuTien: am.uu, gioiHan: gioiHan(a.lap), cao: am.giuCao || a.lap ? 'không' : `+-${LECH_CAO * 100}%`, giay: chep('', thuMuc, f.ten) });
    }
  }
  const thieu = Object.keys(AM).filter((t) => !hang.some((h) => h.am === t));
  if (thieu.length) throw new Error(`Chưa xuất: ${thieu}`);

  const thoai = cauThoai();
  const canh = new Map(Object.entries(CANH).flatMap(([k, ds]) => ds.map((c) => [c.ma, k])));
  for (const f of readdirSync(join(GOC, 'am-thanh/goc/giong')).filter((f) => f.startsWith('VO_') && f.endsWith('.wav')).sort()) { // câu kể phim intro.* chưa vào bản Unity
    const ma = f.slice(0, -4), c = thoai.get(ma);
    if (!c) throw new Error(`Câu ${ma} không có trong kịch bản`);
    const nhom = Object.keys(NHOM).find((n) => NHOM[n].includes(ma));
    const dieuKien = nhom ? `câu ngắn theo tình huống, nhóm ${nhom} (chọn ngẫu nhiên, không lặp câu vừa nói)`
      : canh.has(ma) ? `màn thoại ${canh.get(ma)}, đọc khi dòng chữ hiện` : 'bong bóng Tikko ở cảng sau đơn đầu';
    hang.push({ file: `Giong/${f}`, am: ma, nghia: `${c.nguoi}: ${c.loi}`, luc: c.khi, dieuKien, lap: false, muc: 1, nhom: 'giong', uuTien: 11,
      gioiHan: nhom ? `1 giọng một lúc. Cùng nhóm cách ${CACH_NHOM} s` : '1 giọng một lúc, câu mới cắt câu cũ', cao: 'không', giay: chep('giong', 'Giong', ma) });
  }

  // Nhạc: python dựng lại từ nốt với tiếng vang gốc.
  const bang = truoc ?? JSON.parse(execFileSync('python', ['-X', 'utf8', join(GOC, 'tools/am-thanh/xuat_nhac_unity.py'), ra], { input: JSON.stringify(CAU), maxBuffer: 1 << 24 }));
  for (const b of bang) {
    const file = `${b.thuMuc}/${b.ten}.wav`;
    if (b.lop) {
      hang.push({ file, am: b.ten, nghia: `lớp ${b.lop} của bài ${b.bai === 'tram' ? 'trạm' : 'ngoài không gian'}`, luc: KHI_LOP[b.lop], dieuKien: KHI_LOP[b.lop], lap: true,
        muc: SO.MUC[b.bai], nhom: 'nhac', uuTien: '', gioiHan: 'mọi lớp một bài chạy cùng đồng hồ', cao: 'không', giay: b.giay });
    } else if (b.cau) {
      const [khi, uu] = KHI_CAU[b.cau];
      hang.push({ file, am: `CAU_${b.cau}`, nghia: 'câu nhấn', luc: khi, dieuKien: `${khi}. Rơi vào phách gần nhất, trễ không quá 0,4 s. Ba bản, không lặp bản vừa chơi`, lap: false,
        muc: 1, nhom: 'nhac', uuTien: uu, gioiHan: 'cách 1 s, cùng lúc nhiều câu thì lấy ưu tiên cao', cao: 'không', giay: b.giay });
    } else {
      hang.push({ file, am: b.ten, nghia: 'nốt mẫu (chơi từ Nhac/Not/nhac-a.json)', luc: '', dieuKien: '', lap: false, muc: 1, nhom: 'nhac', uuTien: '', gioiHan: '', cao: 'không', giay: b.giay });
    }
  }
  mkdirSync(join(ra, 'Nhac/Not'), { recursive: true });
  writeFileSync(join(ra, 'Nhac/Not/nhac-a.json'), JSON.stringify(NOT));

  const COT = [['file', 'file'], ['am', 'ten_am'], ['nghia', 'nghia'], ['luc', 'luc_nao'], ['dieuKien', 'su_kien_hay_dieu_kien'], ['lap', 'lap'], ['muc', 'muc'],
    ['db', 'muc_dB'], ['nhom', 'nhom_am_luong'], ['uuTien', 'uu_tien'], ['gioiHan', 'gioi_han_lap'], ['cao', 'doi_cao_do'], ['giay', 'giay']];
  const o = (v) => (/[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
  const dong = hang.map((h) => COT.map(([k]) => o(String(k === 'lap' ? (h.lap ? 'có' : 'không') : k === 'muc' ? so(h.muc) : k === 'db' ? db(h.muc) : k === 'giay' ? so(h.giay) : h[k]))).join(','));
  writeFileSync(join(ra, 'bang-am.csv'), '﻿' + [COT.map(([, t]) => t).join(','), ...dong].join('\r\n') + '\r\n');

  // Âm có trong tab AUDIO ASSETS LIST mà chưa có file (nhạc và giọng tính riêng).
  const sheet = doc('gdd/sheet/AUDIO ASSETS LIST.tsv').split(/\r?\n/).slice(1).map((d) => d.split('\t'));
  const conThieu = sheet.filter((c) => /^(SFX|AMB|UI)_/.test(c[1] ?? '') && !AM[c[1]]);
  writeFileSync(join(ra, 'am-con-thieu.csv'), '\uFEFF' + ['ten_am,mo_ta,su_kien_phat,lap,nhan', ...conThieu.map((c) => [c[1], c[3], c[4], c[5], c[6]].map((v) => o(v ?? '')).join(','))].join('\r\n') + '\r\n');

  const nhomMuc = (k) => ((MUC_MAC_DINH[k] / 100) ** 2 * (MUC_MAC_DINH.tong / 100) ** 2 * BU_TONG);
  writeFileSync(join(ra, 'README.md'), doc('tools/am-thanh/unity-am-thanh.md')
    .replace('{{DEM}}', `${hang.filter((h) => h.file.startsWith('SFX/') || h.file.startsWith('Am-nen/')).length} file SFX và âm nền, ${hang.filter((h) => h.nhom === 'giong').length} câu giọng, ${bang.filter((b) => b.lop).length} lớp nhạc, ${bang.filter((b) => b.cau).length} câu nhấn, ${bang.filter((b) => !b.lop && !b.cau).length} nốt mẫu`)
    .replace('{{THIEU}}', `${conThieu.filter((c) => c[6] === 'MVP').length} âm MVP (${conThieu.length} cả sau MVP)`)
    .replace('{{THANH}}', Object.keys(MUC_MAC_DINH).filter((k) => k !== 'tong').map((k) => `| ${k} | ${MUC_MAC_DINH[k]}% | ${so(nhomMuc(k))} | ${db(nhomMuc(k))} |`).join('\n'))
    .replace('{{TOI_DA}}', TOI_DA).replace('{{HA}}', db(HA_KHI_NOI)));
  return hang.length;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const giuNhac = process.argv.includes('--giu-nhac');
  const chiDinh = process.argv.slice(2).find((a) => !a.startsWith('--'));
  const ra = chiDinh ?? join(GOC, '../../goi-unity/_them/05_AmThanh') /* gốc repo, goi-ban-giao.mjs chép từ đây vào gói */;
  console.log(`${xuatAmThanh(ra, { giuNhac })} file âm, bảng và README ở ${ra}`);
  if (!chiDinh) copyFileSync(join(ra, 'bang-am.csv'), join(GOC, 'ban-giao/unity/bang-am.csv')); // bản bảng trong git
}

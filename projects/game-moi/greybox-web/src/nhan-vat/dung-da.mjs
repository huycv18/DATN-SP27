// Ráp một người có xương và da bám (GD-150) từ cùng số đo, hình phủ với bản khối rời ở dung.mjs.
import { soCua, HINH, coModelCua, gomManh, longCua, voiCua, CHO_LUNG, TOC } from './dung.mjs';
import { taoXuong } from './xuong.mjs';
import { chatDa, vienDa, noiOng, theoDoc, gapMotPhia, ganDa, em } from './da.mjs';
import { VIEN } from './mau.mjs';

const mauVien = [1, 3, 5].map((i) => parseInt(VIEN.slice(i, i + 2), 16) / 255);
const lay = (so, ten, b = '') => so.boPhan.find((p) => new RegExp(`^${ten}-?${b}$`).test(p.ten));

/** Người đã có bản da bám, và đồ đi kèm riêng: xương thêm (đồ treo, có quán tính), màu ngón cái dựng thêm khi tranh không có. */
export const RIENG_DA = {
  viet: {
    tram: { ngonCai: 'daViet', treo: { vatP: ['hong', 'ong-aoP'], vatT: ['hong', 'ong-aoT'], denNguc: ['song3', 'den'] } },
    ngoai: { treo: { tuiHong: ['hong', 'tui'] } },
  },
  niamh: {
    tram: { ngonCai: 'daNiamh', treo: { hopHong: ['duiT', 'hop-hong'] }, toc: true },
    ngoai: { treo: { tuiHong: ['hong', 'tui'] } },
  },
  // khop: chỗ khớp dời khỏi số đo. Ống quần Jonas ngắn nên gối phải cao hơn, không thì gập là xé ống ở cổ chân (GDM).
  // tayRoi: tay áo và cẳng tay là hai lớp, mép áo bám cả vào cánh tay, không uốn theo khuỷu.
  jonas: {
    tram: { khop: { goi: [-0.111, 0.236, -0.028] }, tayRoi: true, bung: [0, 0.47, 0.1] },
    ngoai: { khop: { goi: [-0.114, 0.262, -0.016] }, bung: [0, 0.5, 0.1] },
  },
  ingrid: { tram: { tayRoi: true, bung: [0, 0.45, 0.11] } }, // NPC (GD-182)
  linh: { tram: { vay: 0.66, vayDai: 0.28, vayTran: 0.7 } }, // áo khoác xòe tới gối, theo chân tăng đều từ đai tới gấu
  mei: { // vay: bốn xương váy trước, sau, hai bên. duoiToc: đuôi tóc nảy
    tram: { vay: 0.6, duoiToc: [0, 0.93, -0.01] },
    ngoai: { vay: 0.59 },
  },
};
const VAY = { vayTruoc: [0, 1], vaySau: [0, -1], vayP: [-1, 0], vayT: [1, 0] }; // hướng của từng xương váy: ngang, trước
// Bốn đốt tóc nối từ sau đầu xuống, cùng chỗ khớp với tocDai ở dung.mjs.
const dotToc = Object.fromEntries(TOC.slice(1).map((lon, i) => [`toc${i + 1}`, [i ? `toc${i}` : 'dau', [0, lon[0][0][0] - 0.015, lon[0][0][3]]]]));
export const coDa = (id, bo) => !!RIENG_DA[id]?.[bo];

const trongTay = (so, cho, b) => theoDoc(`baVai${b}`, [[cho[`canhTay${b}`][1] + 0.025, 0.03, `canhTay${b}`], [cho[`cangTay${b}`][1], gapMotPhia(cho[`cangTay${b}`][2], lay(so, 'tay-duoi', b).hang[1][4], 1), `cangTay${b}`, `khuyuPhu${b}`]]);
const trongChan = (so, cho, b) => theoDoc('hong', [[cho[`dui${b}`][1] + 0.012, 0.026, `dui${b}`], [cho[`ongChan${b}`][1], gapMotPhia(cho[`ongChan${b}`][2], lay(so, 'ong', b).hang[1][4], -1), `ongChan${b}`, `goiPhu${b}`], [cho[`banChan${b}`][1], 0.014, `banChan${b}`]]);
const trongGiay = (cho, b) => (x, y, z) => { const t = em((z - cho[`muiChan${b}`][2] + 0.014) / 0.028); return [[`banChan${b}`, 1 - t], [`muiChan${b}`, t]]; };
// Thân: cong theo ba đốt sống, vai áo theo bả vai, gấu áo theo hai đùi.
function trongThan(cho, bung) {
  const doc = theoDoc('co', [[cho.co[1] + 0.02, 0.02, 'song3'], [cho.song3[1], 0.045, 'song2'], [cho.song2[1], 0.04, 'song1'], [cho.song1[1], 0.032, 'hong']]);
  const [xv, yv] = [Math.abs(cho.canhTayP[0]), cho.canhTayP[1]];
  return (x, y, z) => {
    const vai = 0.75 * em((Math.abs(x) - xv * 0.3) / (xv * 0.45)) * em((y - yv + 0.13) / 0.11);
    const gau = 0.65 * em((cho.duiP[1] + 0.02 - y) / 0.06);
    const trai = em(0.5 + x / 0.09);
    const b = bung ? 0.8 * em((z - 0.02) / 0.1) * em(1.6 - Math.abs(y - bung[1]) / 0.1) : 0; // bụng nảy riêng
    const con = (1 - vai - gau) * (1 - b);
    return [...doc(x, y, z).map(([t, v]) => [t, v * con]), ...(b ? [['bung', (1 - vai - gau) * b]] : []), ...(vai ? [[x > 0 ? 'baVaiT' : 'baVaiP', vai]] : []), ...(gau ? [['duiT', gau * trai], ['duiP', gau * (1 - trai)]] : [])];
  };
}

/** Mảnh và trọng số của một tay. */
export function manhTay(k, so, cho, b, mauCai = null, roi = false) {
  const [tren, duoi, tay] = ['tay-tren', 'tay-duoi', 'ban-tay'].map((t) => lay(so, t, b));
  const w = trongTay(so, cho, b);
  const ds = [...(roi ? [[k.ongDo(tren), theoDoc(`baVai${b}`, [[cho[`canhTay${b}`][1] + 0.025, 0.03, `canhTay${b}`]])], [k.ongDo(duoi), w]] : noiOng(k, tren, duoi).map((m) => [m, w])), [k.ongDo(tay), theoDoc(`banTay${b}`, [[cho[`ngon${b}`][1], 0.014, `ngon${b}`]])]];
  if (mauCai) { // ngón cái ép dọc mặt trước nắm tay, tranh chỉ có nét
    const [x, y, z] = cho[`ngonCai${b}`];
    const r = tay.hang[2][2];
    ds.push([k.ongDo({ hang: [[y, x, r * 0.3, z, r * 0.34], [y - 0.016, x, r * 0.36, z + 0.005, r * 0.4], [y - 0.034, x * 0.985, r * 0.32, z + 0.002, r * 0.34]], mu: 2.1, uv: {}, mau: mauCai, bo: 0.8 }), () => [[`ngonCai${b}`, 1]]]);
  }
  return ds;
}
/** Mảnh và trọng số của một chân. */
export function manhChan(k, so, cho, b) {
  const w = trongChan(so, cho, b);
  return [...noiOng(k, lay(so, 'dui', b), lay(so, 'ong', b)).map((m) => [m, w]), [k.ongDo(lay(so, 'giay', b)), trongGiay(cho, b)]];
}

// Khối đã nối liền ở trên thì bỏ bản rời. Khối còn lại chọn xương theo tên.
const LIEN = /^(than|hong|(tay-tren|tay-duoi|ban-tay|dui|ong|giay)-?[PT])$/;
const CUNG = /^(bang|khoa|den|nut-that|co-mu)$/; // món cứng trên thân: đi theo thân ở đúng chỗ nó nằm, không uốn
function manhNguoi(k, id, bo, so, cho, xuong, rieng) {
  const treo = Object.fromEntries(Object.entries(rieng.treo ?? {}).map(([x, [cha, ten]]) => [ten, theoDoc(cha, [[cho[x][1] - 0.012, 0.012, x]])]));
  const than = trongThan(cho, rieng.bung);
  // Váy: càng xuống gấu càng theo bốn xương váy, chia theo hướng quanh người.
  const vay = rieng.vay && ((x, y, z) => {
    const t = rieng.vayDai ? Math.max(0, Math.min(1, (rieng.vay - y) / rieng.vayDai)) : em((rieng.vay - y) / 0.09);
    const L = Math.hypot(x, z * 1.2) || 1;
    const w = Object.entries(VAY).map(([ten, [ux, uz]]) => [ten, Math.max(0, (x * ux + z * 1.2 * uz) / L) ** 2]);
    return [['hong', 1 - t], ...w.filter((q) => q[1] > 0).map(([ten, q]) => [ten, q * t])];
  });
  const mot = (x) => () => [[x, 1]];
  const toc = rieng.toc && theoDoc('dau', ['toc1', 'toc2', 'toc3', 'toc4'].map((x) => [cho[x][1], 0.03, x])); // tóc liền qua các đốt
  const trongCua = (khop, ten, m) => {
    if (treo[ten]) return treo[ten];
    if (toc && !ten && (khop === 'dau' || /^toc/.test(khop))) return toc;
    if (vay && /^(vay|gau-vay)$/.test(ten)) return vay;
    if (rieng.duoiToc && /^duoi-toc/.test(ten)) return mot('duoiToc');
    const b = /[PT]$/.exec(ten)?.[0];
    if (b) {
      if (/^vong-khuyu/.test(ten)) return mot(`khuyuPhu${b}`);
      if (/^(vong-goi|goi)/.test(ten)) return mot(`goiPhu${b}`);
      if (/^(soc-tay|dem-vai|cau-vai)/.test(ten)) return trongTay(so, cho, b);
      if (/^(soc-dui|co-bot|co-quan)/.test(ten)) return trongChan(so, cho, b);
      if (/^(co-gang|co-tay|vong-tay)/.test(ten)) return mot(`cangTay${b}`);
      if (/^ngon-cai/.test(ten)) return mot(`ngonCai${b}`);
      if (/^(vien-)?de-?[PT]$/.test(ten)) return trongGiay(cho, b);
    }
    if (/^khuyu[PT]$/.test(khop)) return mot(`cangTay${khop.at(-1)}`); // đồ cầm trên một tay (máy bảng của Linh)
    if (ten === 'co') return theoDoc('dau', [[cho.co[1] + 0.03, 0.02, 'co']]);
    if (khop !== 'than') return mot(khop); // dau, lung
    if (!CUNG.test(ten)) return than;
    m.g.computeBoundingBox();
    const w = than(...m.g.boundingBox.getCenter(new k.T.Vector3()).toArray());
    return () => w.map((q) => [...q]);
  };
  const ds = ['P', 'T'].flatMap((b) => [...manhTay(k, so, cho, b, rieng.ngonCai, rieng.tayRoi), ...manhChan(k, so, cho, b)]);
  const hong = lay(so, 'hong');
  ds.push(...(hong ? noiOng(k, lay(so, 'than'), hong) : [k.ongDo(lay(so, 'than'))]).map((m) => [m, than]));
  gomManh(k, id, bo, so, xuong, cho, (khop, m, ten = '') => { if (!LIEN.test(ten)) ds.push([m, trongCua(khop, ten, m)]); });
  return ds;
}

export function dungNguoiDa(k, id, bo, chat, manhCua = null) {
  const { T } = k;
  const rieng = RIENG_DA[id]?.[bo] ?? {};
  const goc0 = soCua(id, bo);
  const so = rieng.khop ? { ...goc0, khop: { ...goc0.khop, ...rieng.khop } } : goc0;
  const treo = Object.fromEntries(Object.entries(rieng.treo ?? {}).map(([x, [cha, ten]]) => { const h = lay(so, ten).hang[0]; return [x, [cha, [h[1], h[0], h[3]]]]; }));
  const x = taoXuong(T, so, { lung: ['song3', CHO_LUNG], ...treo, ...(rieng.toc && dotToc),
    ...(rieng.bung && { bung: ['song1', rieng.bung] }), ...(rieng.duoiToc && { duoiToc: ['dau', rieng.duoiToc] }),
    ...(rieng.vay && Object.fromEntries(Object.entries(VAY).map(([ten, [ux, uz]]) => [ten, ['hong', [ux * 0.045, rieng.vay, 0.01 + uz * 0.035]]]))) });
  const { xuong, cho } = x;
  const goc = new T.Group();
  goc.add(xuong.goc);
  goc.updateMatrixWorld(true);
  const manhDu = () => manhNguoi(k, id, bo, so, cho, xuong, rieng);
  const luoi = ganDa(T, goc, manhCua ? manhCua(k, so, cho, manhDu) : manhDu(), x, { chat: chatDa(T, chat(HINH(id, bo))), vien: vienDa(T, k.vien), mauVien });
  goc.updateMatrixWorld(true);
  const khung = new T.Skeleton(x.ds);
  for (const l of luoi) l.bind(khung, l.matrixWorld);
  goc.scale.setScalar(coModelCua(id));
  // khop: đúng tên mà index.mjs và vu-khi.mjs đọc ở bản khối rời. nga là khung giữ súng, đi theo ngực (dong-tac-bay.mjs).
  const khop = { goc, xoay: new T.Group(), nga: k.nhom(goc, [0, 0.5, 0], 'nga'), than: xuong.song3, dau: xuong.dau, lung: xuong.lung };
  for (const b of ['P', 'T']) Object.assign(khop, { [`vai${b}`]: xuong[`canhTay${b}`], [`khuyu${b}`]: xuong[`cangTay${b}`], [`hong${b}`]: xuong[`dui${b}`] });
  const long = longCua(T, so, (b) => cho[`cangTay${b}`]);
  if (rieng.vayTran) xuong.vayTruoc.userData.tran = rieng.vayTran; // rad, ngồi thì gấu trước nằm trên đùi, không vểnh theo trọn góc gập
  return { T, da: true, goc, xuong, cho, luoi, khung, cao: coModelCua(id), khop, long, tay: long.P, voi: voiCua(so, cho.lung) };
}

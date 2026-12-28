// Ráp một người có xương và da bám (GD-150) từ cùng số đo, hình phủ với bản khối rời ở dung.mjs.
import { soCua, HINH, coModelCua } from './dung.mjs';
import { taoXuong } from './xuong.mjs';
import { chatDa, vienDa, noiOng, theoDoc, gapMotPhia, ganDa, em } from './da.mjs';
import { VIEN } from './mau.mjs';

const mauVien = [1, 3, 5].map((i) => parseInt(VIEN.slice(i, i + 2), 16) / 255);
const lay = (so, ten, b = '') => so.boPhan.find((p) => new RegExp(`^${ten}-?${b}$`).test(p.ten));

/** Người đã có bản da bám, và đồ đi kèm riêng: xương thêm (đồ treo, có quán tính), màu da tay. */
export const RIENG_DA = {
  viet: {
    tram: { ngonCai: 'daViet', treo: { vatP: ['hong', 'ong-aoP'], vatT: ['hong', 'ong-aoT'], denNguc: ['song3', 'den'] } },
  },
};
export const coDa = (id, bo) => !!RIENG_DA[id]?.[bo];

/** Mảnh và trọng số của một tay. */
export function manhTay(k, so, cho, b, mauCai = null) {
  const [tren, duoi, tay] = ['tay-tren', 'tay-duoi', 'ban-tay'].map((t) => lay(so, t, b));
  const w = theoDoc(`baVai${b}`, [[cho[`canhTay${b}`][1] + 0.025, 0.03, `canhTay${b}`], [cho[`cangTay${b}`][1], gapMotPhia(cho[`cangTay${b}`][2], duoi.hang[1][4], 1), `cangTay${b}`, `khuyuPhu${b}`]]);
  const ds = [...noiOng(k, tren, duoi).map((m) => [m, w]), [k.ongDo(tay), theoDoc(`banTay${b}`, [[cho[`ngon${b}`][1], 0.014, `ngon${b}`]])]];
  if (mauCai) { // ngón cái ép dọc mặt trước nắm tay, tranh chỉ có nét
    const [x, y, z] = cho[`ngonCai${b}`];
    const r = tay.hang[2][2];
    ds.push([k.ongDo({ hang: [[y, x, r * 0.3, z, r * 0.34], [y - 0.016, x, r * 0.36, z + 0.005, r * 0.4], [y - 0.034, x * 0.985, r * 0.32, z + 0.002, r * 0.34]], mu: 2.1, uv: {}, mau: mauCai, bo: 0.8 }), () => [[`ngonCai${b}`, 1]]]);
  }
  return ds;
}
/** Mảnh và trọng số của một chân. */
export function manhChan(k, so, cho, b) {
  const [tren, duoi, giay] = ['dui', 'ong', 'giay'].map((t) => lay(so, t, b));
  const w = theoDoc('hong', [[cho[`dui${b}`][1] + 0.012, 0.026, `dui${b}`], [cho[`ongChan${b}`][1], gapMotPhia(cho[`ongChan${b}`][2], duoi.hang[1][4], -1), `ongChan${b}`, `goiPhu${b}`], [cho[`banChan${b}`][1], 0.014, `banChan${b}`]]);
  const zMui = cho[`muiChan${b}`][2];
  return [...noiOng(k, tren, duoi).map((m) => [m, w]), [k.ongDo(giay), (x, y, z) => { const t = em((z - zMui + 0.014) / 0.028); return [[`banChan${b}`, 1 - t], [`muiChan${b}`, t]]; }]];
}
/** Thân liền từ cổ áo tới gấu áo: cong theo ba đốt sống, vai áo theo bả vai, gấu áo theo hai đùi. */
export function manhThan(k, so, cho) {
  const doc = theoDoc('co', [[cho.co[1] + 0.02, 0.02, 'song3'], [cho.song3[1], 0.045, 'song2'], [cho.song2[1], 0.04, 'song1'], [cho.song1[1], 0.032, 'hong']]);
  const [xv, yv] = [Math.abs(cho.canhTayP[0]), cho.canhTayP[1]];
  const w = (x, y, z) => {
    const vai = 0.75 * em((Math.abs(x) - xv * 0.3) / (xv * 0.45)) * em((y - yv + 0.13) / 0.11);
    const gau = 0.65 * em((cho.duiP[1] + 0.02 - y) / 0.06);
    const trai = em(0.5 + x / 0.09);
    const con = 1 - vai - gau;
    return [...doc(x, y, z).map(([t, v]) => [t, v * con]), ...(vai ? [[x > 0 ? 'baVaiT' : 'baVaiP', vai]] : []), ...(gau ? [['duiT', gau * trai], ['duiP', gau * (1 - trai)]] : [])];
  };
  return noiOng(k, lay(so, 'than'), lay(so, 'hong')).map((m) => [m, w]);
}
function manhNguoi(k, so, cho, rieng) {
  const xong = /^(than|hong|(tay-tren|tay-duoi|ban-tay|dui|ong|giay)-?[PT])$/;
  const treo = Object.fromEntries(Object.entries(rieng.treo).map(([x, [cha, ten]]) => [ten, theoDoc(cha, [[cho[x][1] - 0.012, 0.012, x]])]));
  const conLai = so.boPhan.filter((b) => !xong.test(b.ten)).map((b) => { const nen = { than: 'hong' }[b.khop] ?? b.khop; return [k.ongDo(b), treo[b.ten] ?? (() => [[nen, 1]])]; });
  return [...manhThan(k, so, cho), ...['P', 'T'].flatMap((b) => [...manhTay(k, so, cho, b, rieng.ngonCai), ...manhChan(k, so, cho, b)]), ...conLai];
}

export function dungNguoiDa(k, id, bo, chat, manhCua = null) {
  const { T } = k;
  const so = soCua(id, bo);
  const rieng = RIENG_DA[id]?.[bo];
  const treo = Object.fromEntries(Object.entries(rieng?.treo ?? {}).map(([x, [cha, ten]]) => { const h = lay(so, ten).hang[0]; return [x, [cha, [h[1], h[0], h[3]]]]; }));
  const x = taoXuong(T, so, treo);
  const goc = new T.Group();
  goc.add(x.xuong.goc);
  goc.updateMatrixWorld(true);
  const luoi = ganDa(T, goc, manhCua ? manhCua(k, so, x.cho) : manhNguoi(k, so, x.cho, rieng), x, { chat: chatDa(T, chat(HINH(id, bo))), vien: vienDa(T, k.vien), mauVien });
  const khung = new T.Skeleton(x.ds);
  for (const l of luoi) l.bind(khung, l.matrixWorld);
  goc.scale.setScalar(coModelCua(id));
  const tay = new T.Vector3(...x.cho.ngonP.map((v, i) => v - x.cho.cangTayP[i])); // lòng bàn tay trong hệ của cẳng tay
  // khop, tay, voi: đúng tên mà index.mjs đọc ở bản khối rời.
  return { da: true, goc, xuong: x.xuong, cho: x.cho, luoi, khung, cao: coModelCua(id), khop: { goc, khuyuP: x.xuong.cangTayP }, tay, voi: [] };
}

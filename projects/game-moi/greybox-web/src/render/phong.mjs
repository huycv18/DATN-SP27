// Phòng trong Station Cinder bằng hình của Art (khai-bao-D.json): ảnh nền nằm dưới, vách và trụ là lớp che xếp cùng vật đứng.
// Hình chụp ở góc camera mặc định 45, 45. Vách chung của hai phòng có hai bản, hiện bản nào tùy người đang ở phòng nào.
import { chiaLop, khungHinh } from './canh.mjs';
import { truotCua } from '../map/index.mjs';

const SAU_CUA = { D1: ['C5'], D2: ['C6', 'C7'], D3: ['C7'] }; // cửa còn đóng thì chưa thấy các phòng này

/** Các phòng chưa thấy được vì cửa còn đóng. */
export const phongAn = (dong) => new Set(dong.flatMap((d) => SAU_CUA[d] ?? []));

// "C1|sang|004|Đèn và màn ngang-cua" và "C1|L1|032|PH-C1_ngang-cua" cùng ra "C1|ngang-cua".
const tenMon = ({ name = '', room }) => `${room.id}|${name.split('|').pop().replace(/^Đèn (và màn )?/, '').replace(/^ph-[^_]+_/i, '').toLowerCase()}`;

/** Các lớp đang hiện, đèn gắn trên một món thì ẩn cùng món đó. lop: mọi ảnh phòng, o: phòng người đang đứng, dong: id các cửa còn đóng. */
export function lopHien(lop, o, dong) {
  const an = phongAn(dong);
  const hien = lop.filter(({ room: r }) => !an.has(r.id) && (!r.door || dong.includes(r.door))
    && (!r.show || (r.show === 'own' ? r.id === o || an.has(r.shared) : r.shared !== o)));
  const con = new Set(hien.filter((e) => e.room.foot).map(tenMon));
  const mat = new Set(lop.filter((e) => e.room.foot).map(tenMon).filter((t) => !con.has(t)));
  return hien.filter((e) => e.room.lop !== 'sang' || !mat.has(tenMon(e)));
}

export function createPhong() {
  let nho = null; // { map, version, khoa, nen, che }
  let o = null;
  return {
    /** Trả { nen, che, khac, truot } mỗi phần tử { entry, box }, truot là cánh cửa đang trượt { entry, box, cua, phan }, an(x, z) là chỗ chưa thấy được, hoặc null khi chưa có hình phòng. */
    hien(images, map, pl, P, soCua = null) {
      const lop = map.zones.flatMap((z) => images?.all?.(`room:${z.id}`) ?? []);
      if (!lop.length) return null;
      const dangTruot = map.doors.map((cua) => ({ cua, phan: truotCua(cua, soCua) })).filter((d) => d.phan > 0 && d.phan < 1);
      const dong = map.doors.filter((d) => !d.open && !dangTruot.some((t) => t.cua === d)).map((d) => d.id); // cánh vừa hé là đã thấy phòng sau
      if (pl) o = map.zones.find((z) => pl.x >= z.minX && pl.x < z.maxX && pl.z >= z.minZ && pl.z < z.maxZ)?.id ?? o ?? map.zones[0].id;
      const khoa = `${images.version}|${o}|${dong}|${P.yawDeg}|${P.pitchDeg}`;
      if (nho?.map !== map || nho.khoa !== khoa) {
        const ds = lopHien(lop, o, dong).map((entry) => ({ entry, box: khungHinh(entry, P) }));
        const xa = ({ entry: { room: r } }) => r.at[0] + r.at[1];
        const kin = map.zones.filter((z) => phongAn(dong).has(z.id));
        nho = { map, khoa, an: (x, z) => kin.some((v) => x > v.minX && x < v.maxX && z > v.minZ && z < v.maxZ), ...chiaLop(ds.sort((a, b) => xa(b) - xa(a))) };
      }
      nho.truot = dangTruot.flatMap(({ cua, phan }) => lopHien(lop, o, [...dong, cua.id]).filter((e) => e.room.door === cua.id).map((entry) => ({ entry, box: khungHinh(entry, P), cua, phan })));
      return nho;
    },
  };
}

/** Hình của thân Scrapmaw theo pha: khóa state trong khai-bao-D-scrapmaw.json. */
export function dangBoss(boss, cr, P) {
  const a = cr?.attack;
  if (boss.state === 'dead') return 'dead';
  if (boss.state === 'transition') return 'transition';
  if (boss.state !== 'p2') return a && a.phase !== 'recover' ? 'p1_attack' : 'p1';
  if (boss.staggered) return 'p2_stagger';
  if (boss.exposed) return 'p2_open';
  if (!a) return 'p2';
  const goc = (a.dirDeg * Math.PI) / 180;
  return P.side(Math.cos(goc), Math.sin(goc)) < 0 ? 'p2_attack_trai' : 'p2_attack';
}

export const nutNeo = (hp, max) => (hp <= 0 ? 'broken' : hp <= max / 2 ? 'cracked' : null);

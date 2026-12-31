// Ảnh thử thay khối (KIEN-TRUC, mục "Gắn ảnh thử"). Ảnh chỉ đổi hình: mô phỏng không đọc file này.
// Phần này không vẽ: đọc bảng anh/bang-anh.json, chọn hình cho từng vật, tính khung và ma trận.
import { DEFAULT_PROJECTION, SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { createRng, hashSeed } from '../core/rng.mjs';
import { nong } from './nong.mjs';

export const PX_PER_U = 108;
// Thứ tự F9. 'anh' là mặc định (VisualDepth.csv: L1 có viền 2 px).
export const IMAGE_MODES = ['khoi', 'anh', 'tron', 'vien'];
export const MODE_NAMES = { khoi: 'khối', anh: 'ảnh có viền', tron: 'ảnh không viền', vien: 'ảnh kèm viền va chạm' };
const TYPES = ['sprite', 'block', 'floor', 'trim', 'room'];
const EDGES = ['left', 'right', 'corner'];

export const safeFile = (f) => typeof f === 'string' && /^[^\\:?#]+$/.test(f) && !f.split('/').some((p) => !p || p === '..');

/** Hình bối cảnh (room) nặng nhất cả bộ, nên img chỉ là bản giải nén khi chỗ đó đang được vẽ: chưa xong thì là hình rỗng (GD-129). tho là hình gốc, rong và cao là cỡ thật.
 *  Bảng có ghi cỡ (px) thì tho chỉ là { width, height, tai }: chưa tải gì cho tới lúc vẽ. Giữ sẵn thẻ img của cả nghìn hình đã tốn gần 0,7 GB. */
const TRUOC_CUA = 'tram:KH02'; // đang đứng ở khoang Cửa khí thì chuẩn bị luôn hình của bến, chỗ ra ngoài đầu tiên
const BEN = 'BEN-EMBER';
// Hình có nhiều chỗ trống thì chỉ giữ phần có nét. Trừ: lớp sâu bị làm mờ cả tấm, hình quay vẽ nghiêng nên lộ mép cắt, và vách ngoài trời vì bản đêm của nó thêm mép sáng theo chiều cao cả hình.
const catDuoc = ({ id, lop, quay }) => !quay && !/^(HUB|KH)/.test(id) && (['san', 'ngoai', 'L0'].includes(lop) || (lop === 'L1' && /^C\d/.test(id)));
const muon = (entry) => {
  if (entry.type === 'room' && (entry.room.lop === 'sang' || catDuoc(entry.room))) entry.img.tach = true; // lớp đèn phủ cả phòng mà chỉ có nét ở vài chỗ
  else if (entry.type === 'room' && ['san', 'L1'].includes(entry.room.lop) && !/^(HUB|KH)/.test(entry.room.id)) entry.img.goi = true; // ngoài trời ban đêm: có bản pha màu rồi thì thả được bản gốc (dan.mjs)
  if (entry.type === 'room' && entry.room.lop === 'san') entry.img.san = true; // giải nén trước các hình khác (nong.mjs)
  return muonHinh(entry);
};
const muonHinh = (entry) => (entry.type === 'room' ? Object.defineProperty({ ...entry, tho: entry.img, rong: entry.img.width, cao: entry.img.height }, 'img', { get() { return nong.lay(this.tho); }, enumerable: true }) : entry);

export function readImage(raw) {
  if (!raw || !TYPES.includes(raw.type)) return null;
  const khop = raw.khop?.anh ? raw.khop : null; // bộ phận có khớp (khop.mjs), main.mjs đã thay đường dẫn bằng bảng
  const files = raw.type === 'block' ? { top: raw.top, side: raw.side } : { file: raw.file, ...(khop && { khopAnh: khop.anh }), ...(khop?.vien && { khopVien: khop.vien }) };
  if (!Object.values(files).every(safeFile)) return null;
  // Biến thể theo ô của khối: mỗi dòng { top, side, weight }, mặt thiếu thì dùng hình gốc.
  const cells = [];
  for (const c of (raw.type === 'block' && Array.isArray(raw.cells) ? raw.cells : [])) {
    if (!(c?.weight > 0) || ![c.top, c.side].some(Boolean) || ![c.top, c.side].every((f) => f === undefined || safeFile(f))) return null;
    cells.push({ top: c.top, side: c.side, weight: c.weight });
  }
  const positive = (v) => (Number.isFinite(v) && v > 0 ? v : null);
  const base = raw.base ?? {};
  const row = {
    type: raw.type,
    files,
    pxPerU: positive(raw.pxPerU) ?? 216,
    anchorUp: Number.isFinite(raw.anchorUp) ? raw.anchorUp : 0,
    base: { r: positive(base.r), w: positive(base.w), d: positive(base.d), len: positive(base.len) },
    edge: raw.edge ?? null,
    state: raw.state ?? null,
    asIs: raw.asIs === true, // lớp sâu không lọc màu thêm
    dai: Array.isArray(raw.dai) ? raw.dai : null, // dải khung trên một ảnh: [số cột, số khung]
    ...(khop && { khop }),
  };
  const diem = (p) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
  if (row.type === 'room') {
    if (!diem(raw.at) || !diem(raw.anchor) || !raw.room || (raw.foot && !raw.foot.every(diem))) return null;
    row.room = { id: raw.room, at: raw.at, anchor: raw.anchor, foot: raw.foot ?? null, h: positive(raw.h) ?? 1, shared: raw.shared ?? null, show: raw.show ?? null, door: raw.door ?? null, lop: raw.lop ?? null, tam: diem(raw.tam) ? raw.tam : null, chop: positive(raw.chop), thay: Array.isArray(raw.thay) ? raw.thay : null, mon: raw.mon ?? null, nhip: Array.isArray(raw.nhip) && raw.nhip.length === 3 && raw.nhip[2] > 0 ? raw.nhip : null, quay: Array.isArray(raw.quay) && raw.quay[0] > 0 ? raw.quay : null, rongHon: positive(raw.rongHon), sau: raw.sau ?? null };
  }
  if (row.type === 'room' && diem(raw.px) && raw.px.every((v) => v > 0)) row.px = raw.px;
  if (cells.length) row.cells = cells;
  if (row.type === 'trim' && (!EDGES.includes(row.edge) || (row.edge !== 'corner' && !row.base.len))) return null;
  return row;
}

// load(file) trả Promise ra thứ vẽ được bằng drawImage, có width và height.
// noi(file): địa chỉ của file, để lấy thẳng file nén mà không qua thẻ img. Không có thì tạo tạm một thẻ img rồi bỏ.
export function createImageStore({ load: taiFile, noi = null, warn = (text) => console.warn(text) }) {
  let images = new Map();
  let use = {};
  let spacing = 3;
  let formula = null;
  let version = 0;
  const listOf = (key) => (use[key] ?? []).map((name) => images.get(name)).filter(Boolean);
  // GD-155: mảnh nối cho khung rộng khai ở khóa `<khóa>:rong`, chỉ trả khi khung rộng hơn rongHon nên 16:9 không nạp.
  // Chỗ vẽ: ngay sau lớp ghi ở `sau`. Không ghi thì mảnh sàn lót dưới tranh cũ, mảnh ngoài vách đè lên viền tranh cũ.
  const kemRong = (key) => {
    const ds = listOf(key);
    for (const e of listOf(`${key}:rong`)) {
      if (!(SCREEN_W / SCREEN_H > e.room.rongHon)) { nong.tha([e.tho], Infinity); continue; } // khung hẹp lại thì thả ngay, không đợi kho dọn
      const i = e.room.sau ? ds.findIndex((d) => d.name === e.room.sau) + 1 : e.room.lop === 'san' ? ds.findIndex((d) => d.room?.id === e.room.id) : ds.length;
      ds.splice(i < 0 ? ds.length : i, 0, e);
    }
    return ds;
  };
  // Có hình đúng trạng thái thì lấy, không thì lấy hình thường.
  const byState = (list, state) => {
    const exact = state ? list.filter((e) => e.state === state) : [];
    return exact.length ? exact : list.filter((e) => !e.state);
  };
  let luot = 0; // lần nạp mới nhất, để lượt nạp cũ về muộn không đè lên
  let dangVe = new Set(); // tên hình có khai mà chưa về
  return {
    /** Thứ này có hình nhưng còn đang tải. Hình tải hỏng thì không tính. */
    dangTai: (keys) => dangVe.size > 0 && keys.some((k) => use[k]?.some((ten) => dangVe.has(ten))),
    /** Nạp bảng hình. Hình bối cảnh (type room) không cần cho Home và lúc ra bến thì nạp sau, cho trang mở nhanh:
     *  lời hứa trả về xong khi có phần cần ngay, `sau` xong khi có đủ. canNgay(tên, dòng): hình room nào cần ngay.
     *  shortcut: phần nạp sau là nạp hết ở nền, tổng hình quá 40 MB thì chia theo vùng đang ở gần. */
    async load(table, { canNgay = () => true } = {}) {
      const nay = ++luot;
      const bad = [];
      const next = new Map();
      const kho = new Map(); // nhiều chỗ đặt cùng một file thì dùng chung một hình
      const load = (file) => { if (!kho.has(file)) kho.set(file, taiFile(file)); return kho.get(file); };
      // Kho riêng: bản gói gộp hai hình giống hệt về một file, dòng không ghi cỡ mà nhận bản hoãn tải thì drawImage ném lỗi (GD-216).
      const hoan = new Map();
      const deDanh = (file, [width, height]) => { // cùng file thì cùng một hình gốc
        if (!hoan.has(file)) hoan.set(file, { width, height, tai: async () => (noi ? noi(file) : (await taiFile(file)).src) });
        return hoan.get(file);
      };
      const nap = (ds) => Promise.all(ds.map(async ([name, raw]) => {
        const row = readImage(raw);
        if (!row) { bad.push(`${name} (khai sai)`); return; }
        const parts = {};
        try {
          for (const [part, file] of Object.entries(row.files)) {
            parts[part] = row.px ? deDanh(file, row.px) : await load(file);
            if (!(parts[part]?.width > 0 && parts[part]?.height > 0)) throw new Error(file);
          }
        } catch {
          bad.push(name);
          return;
        }
        let cells;
        if (row.cells) {
          // Hỏng một biến thể thì ô đó dùng hình gốc, khối vẫn có hình.
          cells = await Promise.all(row.cells.map(async (c) => {
            const out = { weight: c.weight };
            for (const part of ['top', 'side']) {
              if (!c[part]) continue;
              try {
                const img = await load(c[part]);
                if (!(img?.width > 0 && img?.height > 0)) throw new Error(c[part]);
                out[part] = img;
              } catch {
                bad.push(`${name} (ô ${c[part]})`);
              }
            }
            return out;
          }));
        }
        const e = muon({ name, ...row, img: parts.file, ...(row.type !== 'room' && parts), cells });
        next.set(name, e);
        if (lan && nay === luot) { images.set(name, e); version++; }
      }));
      const tat = Object.entries(table?.images ?? {});
      if (!images.size) { use = table?.use ?? {}; dangVe = new Set(tat.map(([ten]) => ten)); }
      let lan = false; // mở trang: hình nào về thì dùng ngay, khỏi đợi cả bảng (GD-216)
      const dung = () => {
        images = new Map(next);
        use = table?.use ?? {};
        spacing = table?.trimSpacing > 0 ? table.trimSpacing : 3;
        formula = table?.formula ?? null;
        version++;
      };
      // Mở trang: cảnh có ghi cỡ thì khai trước cho phần vẽ biết ngay, chưa có hình cũng để nền tối chứ không hiện khối (GD-129).
      const biet = images.size ? [] : tat.filter(([, raw]) => raw?.type === 'room' && raw.px);
      if (biet.length) {
        await nap(biet);
        if (nay !== luot) return;
        dung();
        lan = true;
      }
      // Nạp lại lúc đang chơi thì chờ đủ rồi mới đổi, để cảnh không chớp.
      const con = tat.filter((d) => !biet.includes(d));
      const ngay = biet.length || !images.size ? con.filter(([name, raw]) => raw?.type !== 'room' || canNgay(name, raw)) : con;
      const de = con.filter((d) => !ngay.includes(d));
      await nap(ngay);
      if (nay !== luot) return;
      dung();
      dangVe = new Set(de.map(([ten]) => ten));
      const bao = () => { if (bad.length) warn(`anh/: không nạp được ${bad.length} hình, chỗ đó vẽ khối: ${bad.sort().join(', ')}`); };
      this.sau = de.length ? nap(de).then(() => {
        if (nay !== luot) return;
        images = next;
        dangVe.clear();
        version++;
        bao();
      }) : Promise.resolve(bao());
    },
    sau: Promise.resolve(),
    // keys theo thứ tự ưu tiên (mã riêng rồi loại). Vật hộp ưu tiên block, vật tròn chỉ nhận sprite.
    // Một khóa nhiều hình thì chọn theo băm mã vật, không đụng ctx.rng.
    find(keys, { id = keys[0], box = false, state = null, types = box ? ['block', 'sprite'] : ['sprite'] } = {}) {
      for (const key of keys) {
        if (!key) continue;
        const list = listOf(key);
        for (const type of types) {
          const fit = byState(list.filter((e) => e.type === type), state);
          if (fit.length) return fit[hashSeed(0, id) % fit.length];
        }
      }
      return null;
    },
    // Khai danh sách rỗng cho một khóa ("AN-EMBER:V1:trim": []) là khối đó không gắn mảnh nào.
    trims(keys, edge) {
      for (const key of keys) {
        if (key && use[`${key}:trim`]?.length === 0) return [];
        const list = key ? listOf(`${key}:trim`).filter((e) => e.type === 'trim' && e.edge === edge) : [];
        if (list.length) return list;
      }
      return [];
    },
    get spacing() { return spacing; },
    /** Nét và độ sáng vách của khối (anh/cong-thuc-than.json): { line, lineWidth (u), left, right }. */
    get formula() { return formula; },
    /** Hình gốc của một khóa, để thả khỏi kho. Không chạm vào hình nên không làm giải nén. */
    goc: (key) => listOf(key).map((e) => e.tho).filter(Boolean),
    /** Mọi hình khai cho một khóa, để rải chi tiết. */
    all(key) {
      if (key.startsWith(TRUOC_CUA)) for (const e of kemRong('canh:wake')) if (e.room.id === BEN) e.img; // chạm vào là bắt đầu giải nén
      return kemRong(key);
    },
    get size() { return images.size; },
    get version() { return version; },
  };
}

// Độ lệch dùng cho một chiều của mặt: khối có biến thể mà mặt hẹp hơn một ô thì canh tâm ô vào tâm mặt,
// để vết rách ở giữa ô không bị cắt nửa. length và period tính bằng u.
export const cellOffset = (offset, length, period, cells) => (cells && length < period ? (period - length) / 2 : offset);

// Biến thể của một ô (i, j) trên một mặt khối: chỉ số trong cells, hoặc -1 là hình gốc.
// weight là phần trăm số ô. Băm theo mã khối, mặt và ô, nên lần nào cũng ra như nhau.
export function cellVariant(cells, id, face, i, j) {
  let roll = createRng(hashSeed(0, `cell:${id}:${face}:${i}:${j}`))() * 100;
  return cells.findIndex((c) => (roll -= c.weight) < 0);
}

// Độ lệch texture của một khối (u, nấc 0,5 u trong một lần lặp của ảnh), để các khối không giống hệt nhau.
// Lấy từ băm mã khối: cùng khối luôn ra cùng kiểu. top, side là { u, v } cỡ một lần lặp.
export const TEXTURE_STEP = 0.5;
export function textureOffset(id, top, side) {
  const random = createRng(hashSeed(0, `tex:${id}`));
  const pick = (size) => Math.floor(random() * Math.max(1, Math.round(size / TEXTURE_STEP))) * TEXTURE_STEP;
  return { u: pick(top.u), v: pick(top.v), side: pick(side.u) };
}

// Dời ma trận texture du u theo trục ngang và dv u theo trục dọc của ảnh.
export function shiftMatrix(m, pxPerU, du, dv = 0) {
  const x = du * pxPerU;
  const y = dv * pxPerU;
  return { ...m, e: m.e - m.a * x - m.c * y, f: m.f - m.b * x - m.d * y };
}

// Điểm (x, z, h) trong tọa độ màn ở tâm nhìn (0, 0), size 5.
export const basePoint = (x, z, h = 0, proj = DEFAULT_PROJECTION) => [proj.X(x, z), proj.Y(x, z, h)];

// Tỉ lệ phóng từ chân đế của hình (r hoặc w, d) sang chân đế của vật { w, d }. Hộp lấy cạnh nhỏ hơn.
export function fitScale(base, extent) {
  const w = base.w ?? (base.r ? base.r * 2 : null);
  const d = base.d ?? (base.r ? base.r * 2 : null);
  return w && d && extent ? Math.min(extent.w / w, extent.d / d) : 1;
}

// Khung của sprite: giữa bề ngang là tâm chân đế, anchorUp px tính từ mép dưới ảnh lên.
export function spriteBox(entry, gx, gy, scale = 1) {
  const k = (PX_PER_U / entry.pxPerU) * scale;
  const w = entry.img.width * k;
  const y1 = gy + entry.anchorUp * k;
  return { x0: gx - w / 2, y0: y1 - entry.img.height * k, x1: gx + w / 2, y1 };
}

// Ma trận đưa px của texture ra màn cơ sở. origin [x, z, h] là góc trên trái của texture,
// right và down là vector 1 u [x, z, h] ứng với trục ngang và trục dọc của ảnh.
export function textureMatrix(pxPerU, origin, right, down, proj = DEFAULT_PROJECTION) {
  const dir = ([x, z, h]) => [proj.X(x, z) / pxPerU, proj.Y(x, z, h) / pxPerU];
  const [a, b] = dir(right);
  const [c, d] = dir(down);
  const [e, f] = basePoint(origin[0], origin[1], origin[2], proj);
  return { a, b, c, d, e, f };
}

// Rải mảnh chắp dọc một mép dài length u, trung bình spacing u một mảnh. reserve là đầu mép đã có mảnh góc.
// Chia mép thành các ô bằng nhau, mỗi ô một mảnh nên không chồng nhau và không thò quá đầu mép.
export function trimLayout(length, list, spacing, random, reserve = 0) {
  const room = length - reserve;
  const count = Math.floor(room / spacing + random());
  const out = [];
  for (let i = 0; i < count; i++) {
    const slot = room / count;
    const fit = list.filter((e) => e.base.len <= slot);
    if (!fit.length) continue;
    const entry = fit[Math.floor(random() * fit.length)];
    out.push({ entry, at: reserve + slot * i + entry.base.len / 2 + random() * (slot - entry.base.len) });
  }
  return out;
}

// Mảnh góc choán mỗi mép tối đa chừng này u.
export const CORNER_REACH = 0.5;

// Lớp sâu (L2, L3, L4) được lật ngang để một hình ra hai dáng. Lấy từ băm mã mảnh, không đụng ctx.rng.
export const mirrored = (id) => createRng(hashSeed(0, `flip:${id}`))() < 0.5;

// Mảnh chắp của một khối hộp thẳng lưới, tối đa một mảnh mỗi khối (ENV-04).
// Ứng viên ở mép trái (mặt -X), mép phải (mặt -Z), góc -X -Z, chọn một theo băm mã vật, không đụng ctx.rng.
// Trả [] hoặc [{ entry, x, z }] trên mép trên.
export function boxTrims(store, keys, id, poly, proj = DEFAULT_PROJECTION) {
  const xs = poly.map((p) => p[0]);
  const zs = poly.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const z0 = Math.min(...zs);
  const dx = Math.max(...xs) - x0;
  const dz = Math.max(...zs) - z0;
  const random = createRng(hashSeed(0, `trim:${id}`));
  const out = [];
  const seeLeft = proj.facing(-1, 0);
  const seeRight = proj.facing(0, -1);
  const corners = seeLeft && seeRight ? store.trims(keys, 'corner') : [];
  if (corners.length && Math.min(dx, dz) >= CORNER_REACH) out.push({ entry: corners[Math.floor(random() * corners.length)], x: x0, z: z0 });
  const left = seeLeft ? store.trims(keys, 'left') : [];
  const right = seeRight ? store.trims(keys, 'right') : [];
  if (left.length) for (const t of trimLayout(dz, left, store.spacing, random)) out.push({ entry: t.entry, x: x0, z: z0 + t.at });
  if (right.length) for (const t of trimLayout(dx, right, store.spacing, random)) out.push({ entry: t.entry, x: x0 + t.at, z: z0 });
  return out.length ? [out[Math.floor(random() * out.length)]] : out;
}

// Lớp sâu L0, L2, L3, L4: tự sinh theo seed. Chỉ là hình, mô phỏng không đọc file này.
// Mỗi lớp có vài hình mẫu nướng sẵn thành sprite, mảnh chỉ trỏ tới hình mẫu.
import { SCREEN_W, SCREEN_H, PX_U, DEFAULT_PROJECTION } from '../core/camera.mjs';
import { footprint, screenBox } from './hinh.mjs';
import { MAU, layerColor, shade } from './mau.mjs';
import { veGoc } from '../map/ria.mjs';
import { khuTai } from '../map/vien.mjs';
import { tungPhan } from '../core/tung-phan.mjs';
import { hang } from '../core/hang-cho.mjs';

// Mỗi hình mẫu: cỡ (u), dày (u). k là parallax, res là độ phân giải sprite.
const KITS = {
  L4: { res: 0.25, wreck: 2, rock: 1, w: [14, 22], d: [3, 6], rockR: [4, 7], thick: 2 },
  L3: { res: 0.5, wreck: 4, rock: 3, w: [9, 15], d: [6, 9], rockR: [3.5, 6], thick: 1.2 },
  L2: { res: 1, wreck: 8, rock: 6, w: [1, 3], d: [0.8, 2.2], rockR: [0.5, 1.5], thick: 0.45 },
  L0: { res: 0.5, wreck: 3, rock: 3, w: [2.2, 3.5], d: [0.25, 0.45], rockR: [0.25, 0.75], thick: 0.3 },
};
export const LAYERS = ['L4', 'L3', 'L2', 'L0'];

// Số của lớp lấy từ JSON, bảng chỉnh số (ctx.params, khóa LayerVisualProfile.<lớp>.<trường>) đè lên.
export function profilesOf(data, params) {
  return Object.fromEntries((data?.LayerVisualProfile ?? []).map((row) => {
    const out = { ...row };
    for (const [field, value] of Object.entries(row)) {
      const tuned = params?.[`LayerVisualProfile.${row.LayerID}.${field}`];
      if (typeof value !== 'object' && tuned !== undefined) out[field] = tuned;
    }
    return [row.LayerID, out];
  }));
}

function makeVariants(layer, rng) {
  const kit = KITS[layer];
  const out = [];
  const pick = ([a, b]) => rng.range(a, b);
  for (let i = 0; i < kit.wreck; i++) {
    const w = pick(kit.w);
    const d = pick(kit.d);
    const poly = footprint({ shape: 'box', x: 0, z: 0, w, d, rotDeg: rng.range(0, 180) });
    out.push({ wreck: true, poly, thick: kit.thick, ext: { w, d } });
  }
  for (let i = 0; i < kit.rock; i++) {
    const r = pick(kit.rockR);
    const n = 7;
    const poly = Array.from({ length: n }, (_, j) => {
      const a = (j / n) * Math.PI * 2;
      const rr = r * rng.range(0.7, 1.15);
      return [Math.cos(a) * rr, Math.sin(a) * rr];
    });
    out.push({ wreck: false, poly, thick: kit.thick * 1.3, ext: { w: r * 2, d: r * 2 } });
  }
  for (const v of out) {
    v.area = polyArea(v.poly);
    v.box = screenBox(v.poly, v.thick);
  }
  return out;
}

export function polyArea(poly) {
  let s = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, z1] = poly[i];
    const [x2, z2] = poly[(i + 1) % poly.length];
    s += x1 * z2 - x2 * z1;
  }
  return Math.abs(s) / 2;
}

// Ô lưới rải mảnh: mọi chunk của map cộng một vòng ô ảo quanh map để rìa không trống.
// area: khung phải phủ tới (rìa map mở), ô ảo lấn ra cho đủ.
function tilesOf(chunks, area) {
  if (!chunks?.length) return [];
  const { w, d } = chunks[0];
  const minX = Math.min(...chunks.map((c) => c.x));
  const minZ = Math.min(...chunks.map((c) => c.z));
  const byCell = new Map(chunks.map((c) => [`${Math.round((c.x - minX) / w)},${Math.round((c.z - minZ) / d)}`, c]));
  const cols = Math.max(...chunks.map((c) => Math.round((c.x - minX) / w))) + 1;
  const rows = Math.max(...chunks.map((c) => Math.round((c.z - minZ) / d))) + 1;
  const col0 = area ? Math.min(-1, Math.floor((area.minX - minX) / w)) : -1;
  const col1 = area ? Math.max(cols, Math.ceil((area.maxX - minX) / w) - 1) : cols;
  const row0 = area ? Math.min(-1, Math.floor((area.minZ - minZ) / d)) : -1;
  const row1 = area ? Math.max(rows, Math.ceil((area.maxZ - minZ) / d) - 1) : rows;
  const out = [];
  for (let col = col0; col <= col1; col++) {
    for (let row = row0; row <= row1; row++) {
      const c = byCell.get(`${col},${row}`);
      out.push({ key: `${col},${row}`, col, depth: c?.depth, id: c?.id ?? null, x: minX + col * w, z: minZ + row * d, w, d });
    }
  }
  return out;
}

// Ô nhỏ để độ phủ đổi theo khoảng cách ra khỏi vùng gốc của rìa.
const CELL = 6;
function cellsOf(tiles) {
  const out = [];
  for (const t of tiles) {
    const nx = Math.max(1, Math.round(t.w / CELL));
    const nz = Math.max(1, Math.round(t.d / CELL));
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        out.push({ tile: t, x: t.x + (i * t.w) / nx, z: t.z + (j * t.d) / nz, w: t.w / nx, d: t.d / nz });
      }
    }
  }
  return out;
}

// Khoảng cách từ một điểm tới vùng gốc của rìa, 0 là ở trong. Viền giống nhau ở mọi chuyến và hai lớp hỏi cùng một lưới ô, nên nhớ lại.
let nhoXa = { khoa: null, theo: null };
const outside = (rim, x, z) => {
  if (nhoXa.rim !== rim) {
    const khoa = JSON.stringify([rim.base, rim.vien]);
    nhoXa = { rim, khoa, theo: nhoXa.khoa === khoa ? nhoXa.theo : new Map() };
  }
  const o = `${x},${z}`;
  let d = nhoXa.theo.get(o);
  if (d === undefined) nhoXa.theo.set(o, d = veGoc(rim, x, z).d);
  return d;
};

// Hình mẫu L2: cạnh dài theo cỡ, cạnh ngắn theo tỷ lệ, xoay tự do. sizes: [{ Min, Max, count }].
// Xác tàu là hộp viền gãy, đá là khối nhiều cạnh.
const MIN_SIDE = 0.8;
function scatterVariants(sizes, widthRatio, rng, thick) {
  const out = [];
  for (const wreck of [true, false]) {
    sizes.forEach((size, bucket) => {
      for (let i = 0; i < size.count; i++) {
        const w = rng.range(size.Min, size.Max);
        // Đá tròn hơn xác: cạnh ngắn không dưới 0,6 cạnh dài.
        const ratio = wreck ? widthRatio : [Math.max(0.6, widthRatio[0]), Math.max(0.9, widthRatio[1])];
        const d = Math.min(w, Math.max(MIN_SIDE, w * rng.range(ratio[0], ratio[1])));
        const angle = rng.range(0, 180);
        const rad = (angle * Math.PI) / 180;
        // Đỉnh luôn nằm trong hộp w x d, nên hộp vẫn bao trọn mảnh khi xét khe.
        let poly;
        if (wreck) {
          const box = footprint({ shape: 'box', x: 0, z: 0, w, d, rotDeg: angle });
          poly = box.flatMap((a, k) => {
            const b = box[(k + 1) % box.length];
            return [a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]];
          }).map(([x, z]) => {
            const t = rng.range(0.93, 1);
            return [x * t, z * t];
          });
        } else {
          poly = Array.from({ length: 8 }, (_, k) => {
            const a = ((k + rng.range(-0.3, 0.3)) / 8) * Math.PI * 2;
            const t = rng.range(0.82, 1);
            const [u, v] = [(Math.cos(a) * w * t) / 2, (Math.sin(a) * d * t) / 2];
            return [u * Math.cos(rad) - v * Math.sin(rad), u * Math.sin(rad) + v * Math.cos(rad)];
          });
        }
        out.push({ wreck, bucket, poly, thick: wreck ? thick : thick * 1.3, ext: { w, d }, half: [w / 2, d / 2], axis: [Math.cos(rad), Math.sin(rad)] });
      }
    });
  }
  for (const v of out) {
    v.area = polyArea(v.poly);
    v.box = screenBox(v.poly, v.thick);
  }
  return out;
}

// Hai hộp xoay cách nhau ít nhất gap (xét theo 4 trục, chặt hơn khoảng cách thật).
export function apart(a, b, gap) {
  const dx = b.x - a.x;
  const dz = b.z - a.z;
  for (const [ux, uz] of [a.axis, [-a.axis[1], a.axis[0]], b.axis, [-b.axis[1], b.axis[0]]]) {
    const reach = (o) => o.half[0] * Math.abs(o.axis[0] * ux + o.axis[1] * uz) + o.half[1] * Math.abs(o.axis[0] * uz - o.axis[1] * ux);
    if (Math.abs(dx * ux + dz * uz) - reach(a) - reach(b) >= gap) return true;
  }
  return false;
}

// Lưới băm để xét khe. Mảnh to theo ô 16 u, mảnh nhỏ theo ô 4 u.
function spatial(gap) {
  const SIZE = 4;
  // Tâm xa nhau quá mức này thì một trong bốn trục của apart() chắc chắn tách được, khỏi xét. Kết quả y hệt xét hết.
  const xaHan = (a, b) => { const r = (a.r + b.r + gap) * Math.SQRT2; const [dx, dz] = [a.x - b.x, a.z - b.z]; return dx * dx + dz * dz > r * r; };
  const map = new Map();
  const TO = 16; // u, ô của mảnh to
  const wide = new Map();
  let toNhat = 0;
  return {
    add(o) {
      o.r = Math.hypot(o.half[0], o.half[1]);
      if (o.r * 2 > SIZE - gap) {
        const k = Math.floor(o.x / TO) * 4096 + Math.floor(o.z / TO);
        if (wide.has(k)) wide.get(k).push(o); else wide.set(k, [o]);
        toNhat = Math.max(toNhat, o.r);
        return;
      }
      const key = Math.floor(o.x / SIZE) * 4096 + Math.floor(o.z / SIZE);
      (map.get(key) ?? map.set(key, []).get(key)).push(o);
    },
    fits(o) {
      const i = Math.floor(o.x / SIZE);
      const j = Math.floor(o.z / SIZE);
      o.r = Math.hypot(o.half[0], o.half[1]);
      const n = Math.ceil((o.r + SIZE / 2 + gap) / SIZE);
      for (let a = i - n; a <= i + n; a++) {
        for (let b = j - n; b <= j + n; b++) {
          if (map.get(a * 4096 + b)?.some((q) => !apart(o, q, gap))) return false;
        }
      }
      const xa = (o.r + toNhat + gap) * Math.SQRT2;
      for (let a = Math.floor((o.x - xa) / TO); a <= Math.floor((o.x + xa) / TO); a++) {
        for (let b = Math.floor((o.z - xa) / TO); b <= Math.floor((o.z + xa) / TO); b++) {
          for (const q of wide.get(a * 4096 + b) ?? []) if (!xaHan(o, q) && !apart(o, q, gap)) return false;
        }
      }
      return true;
    },
  };
}

const CARRY = 6; // u2, hết chỗ thì chỉ dồn chừng này sang ô kế
const SIGHT_CLEAR = 1.5; // u, khoảng trống quanh mốc nhìn để nó không lẫn vào mảnh nền

// Trôi của L2 rải thưa: biên độ nhỏ hơn nửa khe nên không bao giờ chạm nhau.
const L2_DRIFT_AMP = 0.15;

// Người bay xa vùng gốc nhất: 20 u dải bay tự do (thanh chỉnh tối đa) và 8 u biên cứng.
export const RIM_CAM_OUT = 28;

// Lớp ở xa trôi chậm hơn camera (Parallax), nên phải rải xa hơn DecorMargin mới kín màn ở biên cứng.
// Trả quãng tính từ vùng gốc, theo góc camera mặc định và đáy sâu nhất của lớp.
export function layerReach(margin, profile, size = 5) {
  const p = DEFAULT_PROJECTION;
  const low = Math.max(...profile.HeightRange.map(Math.abs));
  const view = Math.hypot(SCREEN_W / 2 / PX_U, (SCREEN_H / 2 / PX_U + p.cb * low) / p.sb);
  return Math.max(margin, RIM_CAM_OUT + (view * size) / 5 / profile.Parallax);
}

// Lớp nền của map chuyến kế, rải dần lúc còn ở trạm: map -> { khoa, viec }.
const soan = new WeakMap();
const khoaSo = (params) => SCREEN_W + JSON.stringify(Object.entries(params ?? {}).filter(([k]) => /^Layer(VisualProfile|Coverage)\./.test(k)));

/** Rải trước một lát, trả true khi còn. */
export function soanDecor(data, map, rng, params) {
  if (!soan.has(map)) soan.set(map, { khoa: khoaSo(params), viec: tungPhan(raiLop(data, map, rng, params)) });
  return soan.get(map).viec?.tiep() ?? false;
}

export function buildDecor(data, map, rng, params) {
  const san = soan.get(map);
  if (san) soan.set(map, {}); // đã lấy, phần rải trước thôi làm tiếp
  return (san?.viec && san.khoa === khoaSo(params) ? san.viec : tungPhan(raiLop(data, map, rng, params))).het();
}

const O_MOI_LAT = 150; // ô xét mỗi lát
function* raiLop(data, map, rng, params) {
  const profiles = profilesOf(data, params);
  const coverage = Object.fromEntries((data?.LayerCoverage ?? []).map((c) => {
    const out = { ...c };
    for (const field of Object.keys(c)) {
      const tuned = params?.[`LayerCoverage.${c.Area}.${field}`];
      if (tuned !== undefined) out[field] = tuned;
    }
    return [c.Area, out];
  }));
  // Vành đai ngoài chia theo khu của cột. Ô ảo ngoài map lấy khu của cột gần nhất.
  const depthOf = data?.GeneratorSettings?.ColumnDepthTags ?? ['Near'];
  // Map có hình dáng: khu của ô đã dùng, ô trống thì theo tâm ô, rồi theo cột.
  const depthTile = (tile) => (map?.areas && (tile.depth ?? khuTai(map, tile.x + tile.w / 2, tile.z + tile.d / 2)?.id))
    || depthOf[Math.min(depthOf.length - 1, Math.max(0, tile.col))];
  const areaOf = (tile) => (tile.id === 'AN-EMBER' && coverage.ember_mooring)
    || coverage[`outer_belt_${depthTile(tile).toLowerCase()}`]
    || { Area: 'default', L2CoveragePercent: 8, L3CoveragePercent: 12, WreckRatioPercent: 60 };
  const base = rng.fork(`decor:${map?.seed ?? 0}`);
  // Rìa mở: rải ra tới DecorMargin ngoài vùng gốc, độ phủ theo khoảng cách (số ở map.rim.decor).
  const rim = map?.rim?.mode === 'open' && map.rim.base && map.rim.decor ? { base: map.rim.base, vien: map.rim.vien, ...map.rim.decor } : null;
  const grown = (by) => (rim ? {
    minX: rim.base.minX - by, maxX: rim.base.maxX + by, minZ: rim.base.minZ - by, maxZ: rim.base.maxZ + by,
  } : null);
  const far = {}; // lớp nào phải rải tới đâu
  for (const id of ['L2', 'L3', 'L4']) {
    if (rim && profiles[id]) far[id] = id === 'L2' ? rim.margin : layerReach(rim.margin, profiles[id], data?.Camera?.[0]?.Size);
  }
  const percentAt = (cell, layer) => (cell.phu ??= {})[layer] ??= tinhPhu(cell, layer); // mỗi ô hỏi ba lần
  const tinhPhu = (cell, layer) => {
    const inside = areaOf(cell.tile)[`${layer}CoveragePercent`] ?? 0;
    const d = rim ? outside(rim, cell.x + cell.w / 2, cell.z + cell.d / 2) : 0;
    if (d > 0) {
      if (d > far[layer]) return 0;
      // Ngoài dải cuối (chỉ L3 tới đó) thì giữ độ phủ của dải cuối.
      const band = rim.coverage.find((r) => d > r.from && d <= r.to) ?? rim.coverage.at(-1);
      return Math.min(inside, band?.[layer.toLowerCase()] ?? 0); // ngoài map không dày hơn khu bên cạnh
    }
    return inside;
  };
  const ember = map?.chunks?.find((c) => c.id === 'AN-EMBER');
  const marks = ember ? data?.LandmarkDecor ?? [] : [];
  const layers = {};
  for (const layer of LAYERS) {
    const profile = profiles[layer];
    if (!profile) continue;
    const tiles = tilesOf(map?.chunks, grown(far[layer] ?? rim?.margin));
    const cells = cellsOf(tiles);
    const scatter = data?.LayerScatter?.find((o) => o.LayerID === layer && o.AllowOverlap === false);
    // Bộ hình của một khu: khu có khai cỡ riêng thì dùng cỡ đó, không thì ba cỡ của LayerScatter.
    const kits = {};
    const variants = scatter ? [] : makeVariants(layer, base.fork(`mau:${layer}`));
    const kitOf = (area) => (kits[area.Area] ??= (() => {
      const size = area[`${layer}PieceSize`];
      const sizes = size ? [{ Min: size[0], Max: size[1], count: 8, WeightPercent: 100 }]
        : scatter?.PieceSizes.map((o) => ({ ...o, count: Math.max(4, Math.round(o.WeightPercent / 4)) })) ?? [];
      const own = scatter ? scatterVariants(sizes, area[`${layer}WidthRatio`] ?? scatter.WidthRatio, base.fork(`mau:${layer}:${area.Area}`), KITS[layer].thick) : variants;
      if (scatter) variants.push(...own);
      return { sizes, wreck: own.filter((v) => v.wreck), rock: own.filter((v) => !v.wreck) };
    })());
    const f = profile.Parallax;
    const [h0, h1] = profile.HeightRange;
    const drift = profile.MaxDriftSpeed ?? 0;
    const pieces = [];
    // Mảnh nằm giữa màn khi camera tới Q = (qx, qz). Trong không gian của lớp nó ở f * Q, không tùy tâm A.
    const place = (r, tile, variant, qx, qz) => {
      const ax = tile.x + tile.w / 2;
      const az = tile.z + tile.d / 2;
      const speed = r() * drift;
      const amp = speed > 0 ? (scatter ? L2_DRIFT_AMP : r.range(0.5, 2)) : 0;
      pieces.push({
        id: `${layer}:${tile.key}:${pieces.length}`, area: areaOf(tile).Area, variant, ax, az,
        x: ax + f * (qx - ax), z: az + f * (qz - az), h: r.range(h0, h1),
        amp, freq: amp ? speed / amp : 0, phase: r() * Math.PI * 2, dir: r() * Math.PI * 2,
      });
    };
    const pickIn = (r, area) => {
      const kit = kitOf(area);
      const list = r() < (area.WreckRatioPercent ?? 60) / 100 ? kit.wreck : kit.rock;
      if (kit.sizes.length < 2) return r.pick(list);
      let roll = r() * kit.sizes.reduce((sum, o) => sum + o.WeightPercent, 0);
      const bucket = Math.max(0, kit.sizes.findIndex((o) => (roll -= o.WeightPercent) < 0));
      return r.pick(list.filter((v) => v.bucket === bucket));
    };
    const r = base.fork(layer);
    if (layer === 'L2' || layer === 'L3') {
      const space = scatter && spatial(scatter.MinGap);
      const inLayer = (chunk, x, z) => ({ x: x - (1 - f) * (chunk.x + chunk.w / 2), z: z - (1 - f) * (chunk.z + chunk.d / 2) });
      // Sàn bến đặt trước và tính vào độ phủ của Ember Mooring.
      let taken = 0;
      for (const mark of space ? marks : []) {
        if (mark.LayerID !== layer) continue;
        const rad = ((mark.RotationDeg ?? 0) * Math.PI) / 180;
        space.add({ ...inLayer(ember, mark.Center[0], mark.Center[1]), half: [mark.Size[0] / 2, mark.Size[1] / 2], axis: [Math.cos(rad), Math.sin(rad)] });
        if (scatter.CountLandmarkDecorInCoverage) taken += mark.Size[0] * mark.Size[1];
      }
      // Chừa chỗ cho mốc nhìn.
      for (const s of space ? map?.sights ?? [] : []) {
        const rad = (s.rotDeg * Math.PI) / 180;
        space.add({ x: f * s.x, z: f * s.z, half: [s.w / 2 + SIGHT_CLEAR, s.d / 2 + SIGHT_CLEAR], axis: [Math.cos(rad), Math.sin(rad)] });
      }
      const want = (cell) => (percentAt(cell, layer) / 100) * f * f * cell.w * cell.d;
      const emberWant = cells.reduce((sum, c) => sum + (c.tile.id === 'AN-EMBER' ? want(c) : 0), 0);
      const emberShare = emberWant > 0 ? Math.max(0, emberWant - taken) / emberWant : 1;
      // Mỗi khu và mức phủ một sổ: diện tích còn phải rải dồn sang ô sau, đủ cho cụm kế tiếp thì đặt.
      // Cụm bốc trước rồi mới đợi đủ, để mảnh to không bị bốc hụt.
      const books = {};
      let dem = 0;
      for (const cell of cells) {
        if (++dem % O_MOI_LAT === 0) yield;
        const area = areaOf(cell.tile);
        const share = want(cell);
        if (!share) continue;
        const book = (books[`${area.Area}:${percentAt(cell, layer)}`] ??= { debt: 0, group: null });
        book.debt += cell.tile.id === 'AN-EMBER' ? share * emberShare : share;
        for (;;) {
          const [least, most] = area[`${layer}ClusterPieces`] ?? [1, 1];
          book.group ??= Array.from({ length: least + r.int(most - least + 1) }, () => pickIn(r, area));
          if (book.debt < book.group.reduce((sum, v) => sum + v.area, 0) / 2) break;
          const cx = cell.x + r() * cell.w;
          const cz = cell.z + r() * cell.d;
          let full = false;
          for (const variant of book.group) {
            // Mảnh đầu ở tâm cụm, mảnh sau tìm chỗ quanh đó, càng hụt càng ra xa.
            for (let fails = 0; ; fails++) {
              const out = variant === book.group[0] && !fails ? 0 : 2 + fails * 0.1;
              const lone = book.group.length === 1;
              const qx = lone ? cell.x + r() * cell.w : cx + r.range(-out, out);
              const qz = lone ? cell.z + r() * cell.d : cz + r.range(-out, out);
              const box = { x: f * qx, z: f * qz, half: variant.half, axis: variant.axis };
              if (space && !space.fits(box)) {
                if (fails < scatter.MaxPlacementFailures) continue;
                full = true;
                break;
              }
              space?.add(box);
              place(r, cell.tile, variant, qx, qz);
              book.debt -= variant.area;
              break;
            }
          }
          book.group = null;
          if (full) { book.debt = Math.min(book.debt, CARRY); break; }
        }
      }
    } else {
      for (const tile of tiles) {
        const tr = base.fork(`${layer}:${tile.key}`);
        const perScreen = layer === 'L4' ? 1.5 : 0.5; // PiecesPerScreen 1..2 và 0..2, L0 thưa hơn theo GDM 2026-12-24
        const expected = (perScreen * f * f * tile.w * tile.d) / 251; // 251 u2 là mặt phẳng thấy ở size 5
        const n = Math.floor(expected) + (tr() < expected % 1 ? 1 : 0);
        for (let i = 0; i < n; i++) place(tr, tile, pickIn(tr, areaOf(tile)), tile.x + tr() * tile.w, tile.z + tr() * tile.d);
      }
    }
    layers[layer] = { profile, variants, pieces, res: KITS[layer].res };
  }
  // Mảnh đặt tay: sàn bến ở L2 ngay dưới cửa khí.
  for (const mark of marks) {
    const layer = layers[mark.LayerID];
    if (!layer) continue;
    const poly = footprint({ shape: 'box', x: 0, z: 0, w: mark.Size[0], d: mark.Size[1], rotDeg: mark.RotationDeg ?? 0 });
    const variant = { wreck: true, ext: { w: mark.Size[0], d: mark.Size[1] }, poly, thick: 0.4, area: polyArea(poly), box: screenBox(poly, 0.4) };
    layer.variants.push(variant);
    layer.pieces.push({
      id: `${mark.LayerID}:${mark.LandmarkID}`, landmark: mark.LandmarkID, variant, x: mark.Center[0], z: mark.Center[1], h: mark.Height,
      ax: ember.x + ember.w / 2, az: ember.z + ember.d / 2, amp: 0, freq: 0, phase: 0, dir: 0,
    });
  }
  return layers;
}

// Mảnh trôi tầng giữa (GD-133): một lưới ô theo chỗ camera đứng để mảnh nằm giữa màn. Không đụng ctx.rng.
const bam = (a, b, c) => {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177);
  h = Math.imul(h ^ (h >>> 13), 1103515245);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
const XA_MANH = 15; // u theo chỗ camera: nửa đường chéo màn cộng một mảnh, đã chia parallax
const KHU = ['Near', 'Mid', 'Far'];

/** Các mảnh quanh camera (cx, cz). x, z đã tính parallax và trôi. still: đứng yên. nua: giữ một nửa. itXa: khu Xa giữ một phần tư. */
export function manhQuanh(prof, map, cx, cz, time, { still = false, nua = false, itXa = false } = {}) {
  const O = prof.FloatCell;
  const f = prof.Parallax;
  const seed = (map?.seed ?? 0) * 16;
  const t = still ? 0 : time;
  const out = [];
  for (let i = Math.floor((cx - XA_MANH) / O); i <= Math.floor((cx + XA_MANH) / O); i++) {
    for (let j = Math.floor((cz - XA_MANH) / O); j <= Math.floor((cz + XA_MANH) / O); j++) {
      const r = (n) => bam(i, j, seed + n);
      const qx = (i + 0.15 + 0.7 * r(1)) * O;
      const qz = (j + 0.15 + 0.7 * r(2)) * O;
      const khu = Math.max(0, KHU.indexOf(map?.areas ? khuTai(map, qx, qz)?.id : 'Near'));
      if (r(3) >= prof.FloatChance[khu] || (nua && r(4) < 0.5) || (itXa && KHU[khu] === 'Far' && r(4) < 0.75)) continue;
      const w = 0.15 + 0.15 * r(5); // rad/s. Biên độ chọn để tốc độ trôi không quá MaxDriftSpeed.
      const troi = still ? 0 : ((prof.MaxDriftSpeed * 0.8) / w) * Math.sin(t * w + 6.28 * r(6));
      const huong = 6.28 * r(7);
      const [h0, h1] = prof.HeightRange;
      out.push({
        id: `M:${i},${j}`, khu, h: h0 + (h1 - h0) * r(8), 
        rot: (r(10) - 0.5) * 0.3 + (still ? 0 : 0.14 * Math.sin(t * 0.2 + 6.28 * r(11))), art: r(12),
        x: cx + f * (qx - cx) + troi * Math.cos(huong), z: cz + f * (qz - cz) + troi * Math.sin(huong),
      });
    }
  }
  return out;
}

// Vị trí thật trên XZ của mảnh khi tâm nhìn ở (cx, cz): đã tính parallax và trôi.
export function pieceAt(piece, f, cx, cz, time) {
  const drift = piece.amp ? piece.amp * Math.sin(time * piece.freq + piece.phase) : 0;
  return [
    piece.x + (1 - f) * (cx - piece.ax) + drift * Math.cos(piece.dir),
    piece.z + (1 - f) * (cz - piece.az) + drift * Math.sin(piece.dir),
  ];
}

// Nướng một hình mẫu thành sprite. Nhòe tính ở đây, một lần, không tính trong vòng vẽ.
export function bakeVariant(variant, profile, res, makeCanvas, proj = DEFAULT_PROJECTION) {
  const pad = Math.ceil((profile.Blur ?? 0) * 2) + 4;
  const b = screenBox(variant.poly, variant.thick, proj);
  const rise = variant.thick * -proj.Y(0, 0, 1); // chiều dày của mảnh tính bằng px
  const w = b.x1 - b.x0 + pad * 2;
  const h = b.y1 - b.y0 + pad * 2;
  const [W, H] = [Math.ceil(w * res), Math.ceil(h * res)];
  const ox = -b.x0 + pad; // gốc của mảnh (tâm, mặt trên) trong sprite, đơn vị px màn
  const oy = -b.y0 + pad - rise;
  // Chỗ nào đã có tranh thì hình mẫu này không bao giờ được vẽ, nên tới lúc vẽ mới nướng.
  let canvas = null;
  let rong = null; // khung này hết giờ thì để trống, khung sau nướng
  const nuong = () => {
    canvas = makeCanvas(W, H);
    const g = canvas.getContext('2d');
    g.scale(res, res);
    if (profile.Blur) g.filter = `blur(${profile.Blur * res}px)`;
    // L2, L3, L4 họ chàm. L0 là bóng tiền cảnh, giữ màu khối.
    const deep = profile.LayerID !== 'L0';
    const top = deep ? (variant.wreck ? MAU.deepWreck : MAU.deepRock) : variant.wreck ? MAU.Wreck : MAU.Asteroid;
    const color = layerColor(top, profile);
    const dark = layerColor(deep ? shade(top, 0.65) : variant.wreck ? '#55555F' : '#5C5047', profile);
    const at = (x, z, lift) => [ox + proj.X(x, z), oy + proj.Y(x, z) + lift];
    const poly = variant.poly;
    const fill = (pts, c) => {
      g.beginPath();
      pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.closePath();
      g.fillStyle = c;
      g.fill();
    };
    for (let i = 0; i < poly.length; i++) {
      const [x1, z1] = poly[i];
      const [x2, z2] = poly[(i + 1) % poly.length];
      if (!proj.facing(z2 - z1, -(x2 - x1))) continue;
      fill([at(x1, z1, rise), at(x2, z2, rise), at(x2, z2, 0), at(x1, z1, 0)], dark);
    }
    fill(poly.map(([x, z]) => at(x, z, 0)), color);
    return canvas;
  };
  return { get canvas() { return canvas ?? hang.lam(nuong) ?? (rong ??= makeCanvas(1, 1)); }, ox, oy, w: W / res, h: H / res, box: b };
}

export function bakeShadow(blur, makeCanvas) {
  const rx = 64;
  const ry = rx * Math.SQRT1_2;
  const pad = Math.ceil(blur * 2) + 2;
  const canvas = makeCanvas((rx + pad) * 2, Math.ceil(ry + pad) * 2);
  const g = canvas.getContext('2d');
  g.filter = `blur(${blur}px)`;
  g.fillStyle = '#050507';
  g.beginPath();
  g.ellipse(canvas.width / 2, canvas.height / 2, rx, ry, 0, 0, Math.PI * 2);
  g.fill();
  return { canvas, rx };
}

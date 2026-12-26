#!/usr/bin/env node
// Số và map cho Unity (GD-141): đổi CSV, map, tranh trạm sang JSON mà JsonUtility đọc được, kèm lớp C# khớp từng file.
//   Trong gói bàn giao, đứng ở 03_DuLieu:  node cong-cu/xuat-json-unity.mjs [thư mục ra]     không ghi thư mục ra thì ghi đè json/, csharp/, README.md tại chỗ
//   Trong kho thiết kế:                    node projects/game-moi/tools/xuat-json-unity.mjs <thư mục 03_DuLieu>
// Trong gói, file này chỉ đọc 03_DuLieu và 01_ThietKe, không cần cài gì ngoài Node.
// JsonUtility không đọc mảng ở gốc, dictionary, mảng lồng mảng, null. Luật đổi nằm ở suyKieu() và doi(), nguoc() đổi lại để phép kiểm so với bản gốc.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHA = resolve(fileURLToPath(new URL('../', import.meta.url))); // 03_DuLieu của gói, hay projects/game-moi của kho
const TRONG_GOI = existsSync(join(CHA, 'csv'));
const O_KHO = { '03_DuLieu/csv': 'config/chuong-1', '01_ThietKe/strings.tsv': 'strings/strings.tsv', '01_ThietKe/config-spec/FieldRegistry.csv': 'config/FieldRegistry.csv', '03_DuLieu/goc/greybox-map.json': 'ban-giao/greybox-web/greybox-map.json', '03_DuLieu/goc/map-dang-a.json': 'ban-giao/greybox-web/map-dang-a.json', '03_DuLieu/goc/map-dang-a-ten.json': 'ban-giao/art/map-dang-a-ten.json', '03_DuLieu/goc/map-vung.json': 'greybox-web/anh/ui/tranh/map-vung.json', '03_DuLieu/goc/khoang.json': 'greybox-web/anh/ui/tranh/khoang.json', '03_DuLieu/goc/tram-che.json': 'greybox-web/anh/ui/tranh/tram-che.json' };
const cho = (p) => (TRONG_GOI ? join(CHA, '..', p) : join(CHA, O_KHO[p])); // p là đường dẫn trong gói
const doc = (p) => readFileSync(p, 'utf8').replace(/^\uFEFF/, '');

/** CSV có ô bọc ngoặc kép (FieldRegistry), docCsv của game thì không cần. */
export function docCsvDu(chu) {
  const hang = [[]];
  let [o, trong] = ['', false];
  for (let i = 0; i < chu.length; i++) {
    const c = chu[i];
    if (trong) { if (c !== '"') o += c; else if (chu[i + 1] === '"') { o += '"'; i++; } else trong = false; } else if (c === '"') trong = true;
    else if (c === ',') { hang.at(-1).push(o); o = ''; } else if (c === '\n') { hang.at(-1).push(o); o = ''; hang.push([]); } else if (c !== '\r') o += c;
  }
  if (o || hang.at(-1).length) hang.at(-1).push(o); else hang.pop();
  const [cot, ...ds] = hang;
  return ds.map((h) => Object.fromEntries(cot.map((c, i) => [c, h[i] ?? ''])));
}
/** Một bảng số: ô trống là null, ô chỉ có số là số, true và false là đúng sai. */
export function docBangSo(chu, ten) {
  const hang = docCsvDu(chu);
  const so = chu.split(/\r?\n/, 1)[0].split(',').length;
  if (so < 2) throw new Error(`${ten}: chỉ thấy một cột. File phải ngăn bằng dấu phẩy, không phải dấu chấm phẩy`);
  const dong = chu.split(/\r?\n/).filter(Boolean).slice(1);
  if (!chu.includes('"')) dong.forEach((d, i) => { const n = d.split(',').length; if (n !== so) throw new Error(`${ten} dòng ${i + 2}: có ${n} ô, cần ${so}. Số lẻ viết bằng dấu chấm`); });
  return hang.map((h) => Object.fromEntries(Object.entries(h).map(([k, v]) => [k, v === '' ? null : v === 'true' ? true : v === 'false' ? false : v.trim() !== '' && Number.isFinite(Number(v)) ? Number(v) : v])));
}
const SO = new Map(docCsvDu(doc(cho('01_ThietKe/config-spec/FieldRegistry.csv'))).map((h) => [`${h.Table}.${h.Field}`, h])); // Table.Field -> dòng registry

// Trường khóa là mã chứ không phải tên cố định: thành mảng, mỗi phần tử có thêm Key.
const TU_DIEN = new Set(['khoang', 'Furniture']);
const DANH_SACH = /^(refs|strings|enumlist)/;
const TEN_NGUYEN = /(Count|Level|Tier|Columns|Rows|Index|Seed|Salt|Version|Limit|Quantity|Backtracks|Failures|Order|Percent|Pickup|Amount)$/;
const hoa = (t) => t[0].toUpperCase() + t.slice(1);
const laSo = (v) => typeof v === 'number';

/** Kiểu chung của mọi giá trị ở một chỗ. { k: 'so'|'nguyen'|'dung'|'chu'|'v2'|'v3'|'mang'|'vat'|'goi', trong: có chỗ bỏ trống, con, truong }.
 *  goi: mảng nằm ngay trong mảng, bọc thành { points } (toàn cặp số) hay { items }. */
export function suyKieu(ds, ten, bang) {
  const co = ds.filter((v) => v !== null && v !== undefined);
  const trong = co.length < ds.length;
  const so = SO.get(`${bang}.${ten}`)?.DataType ?? '';
  if (!co.length) return DANH_SACH.test(so) ? { k: 'mang', trong, con: { k: 'chu' } } : /^(decimal|int)\b/.test(so) ? { k: so.startsWith('int') ? 'nguyen' : 'so', trong } : so === 'bool' ? { k: 'dung', trong } : { k: 'chu', trong };
  if (co.every(laSo)) return { k: co.every(Number.isInteger) && (/^int\b/.test(so) || (!so && TEN_NGUYEN.test(ten) && !/Kg$/.test(ten))) ? 'nguyen' : 'so', trong };
  if (co.every((v) => typeof v === 'boolean')) return { k: 'dung', trong };
  if (co.every((v) => typeof v === 'string')) return { k: 'chu', trong };
  if (co.every((v) => laSo(v) || (Array.isArray(v) && v.every(laSo)))) { // số, hay một dãy số
    if (co.every((v) => v.length === 2)) return { k: 'v2', trong };
    if (co.every((v) => v.length === 3)) return { k: 'v3', trong };
    return { k: 'mang', trong, con: { k: 'so' }, le: co.some(laSo) };
  }
  if (co.every(Array.isArray)) {
    const con = suyKieu(co.flat(), ten, bang);
    if (con.trong) throw new Error(`${bang}.${ten}: mảng có phần tử null`);
    return { k: 'mang', trong, con: con.k === 'mang' ? { k: 'goi', nhan: con.con.k === 'v2' ? 'points' : con.con.k === 'so' ? 'values' : 'items', con } : con };
  }
  if (co.every((v) => typeof v === 'object' && !Array.isArray(v))) {
    if (TU_DIEN.has(ten)) return { ...suyKieu(co.map(tuDien), `${ten}_`, bang), tuDien: true, trong };
    const khoa = [...new Set(co.flatMap(Object.keys))];
    const la = khoa.find((t) => !/^[A-Za-z_]\w*$/.test(t));
    if (la !== undefined) throw new Error(`${bang}.${ten}: khóa "${la}" không làm tên trường được`);
    return { k: 'vat', trong, truong: khoa.map((t) => [t, suyKieu(co.map((v) => v[t]), t, Array.isArray(ds.bang) ? t : bang)]) };
  }
  if (co.every((v) => ['string', 'number', 'boolean'].includes(typeof v))) {
    if (bang && bang !== 'ThamSoDon') throw new Error(`${bang}.csv, cột ${ten}: vừa có số vừa có chữ (${co.find((v) => typeof v === 'string') ?? co[0]}), xem lại ô vừa sửa`);
    return { k: 'lan', trong }; // ThamSoDon.Value: số lẫn chữ
  }
  throw new Error(`${bang}.${ten}: trộn kiểu không gộp được`);
}
const tuDien = (v) => Object.entries(v).map(([Key, x]) => (Array.isArray(x) ? { Key, Items: x } : { Key, ...x }));
const coCo = (kieu) => kieu.trong && !['chu', 'mang', 'lan'].includes(kieu.k); // chữ trống là "", mảng trống là [], còn lại cần cờ Has

/** Đổi một giá trị sang dạng JsonUtility đọc được. */
export function doi(v, kieu) {
  if (v === null || v === undefined) return { so: 0, nguyen: 0, dung: false, chu: '', lan: '', v2: { x: 0, y: 0 }, v3: { x: 0, y: 0, z: 0 }, mang: [] }[kieu.k] ?? doi(Object.fromEntries(kieu.truong.map(([t]) => [t, null])), kieu);
  if (kieu.tuDien) return doi(tuDien(v), { ...kieu, tuDien: false });
  if (kieu.k === 'v2') return { x: v[0], y: v[1] };
  if (kieu.k === 'v3') return { x: v[0], y: v[1], z: v[2] };
  if (kieu.k === 'mang') return (Array.isArray(v) ? v : [v]).map((x) => doi(x, kieu.con));
  if (kieu.k === 'goi') return { [kieu.nhan]: doi(v, kieu.con) };
  if (kieu.k === 'lan') return String(v);
  if (kieu.k !== 'vat') return v;
  const ra = {};
  for (const [t, k] of kieu.truong) {
    ra[t] = doi(v[t], k);
    if (coCo(k)) ra[`Has${hoa(t)}`] = v[t] !== null && v[t] !== undefined;
    if (k.k === 'lan') { ra[`${t}Number`] = laSo(v[t]) ? v[t] : 0; ra[`${t}IsNumber`] = laSo(v[t]); }
  }
  return ra;
}

/** Đổi ngược, chỉ dùng cho phép kiểm. Chỗ trống về null. */
export function nguoc(v, kieu) {
  if (kieu.tuDien) return Object.fromEntries(nguoc(v, { ...kieu, tuDien: false }).map(({ Key, Items, ...x }) => [Key, Items ?? x]));
  if (kieu.k === 'v2') return [v.x, v.y];
  if (kieu.k === 'v3') return [v.x, v.y, v.z];
  if (kieu.k === 'mang') return kieu.le && v.length === 1 ? nguoc(v[0], kieu.con) : !v.length && kieu.trong ? null : v.map((x) => nguoc(x, kieu.con));
  if (kieu.k === 'goi') return nguoc(v[kieu.nhan], kieu.con);
  if (kieu.k === 'chu') return v === '' && kieu.trong ? null : v;
  if (kieu.k !== 'vat') return v;
  return Object.fromEntries(kieu.truong.map(([t, k]) => [t, coCo(k) && !v[`Has${hoa(t)}`] ? null : k.k === 'lan' ? (v[`${t}IsNumber`] ? v[`${t}Number`] : v[t] === '' ? null : v[t] === 'true' || v[t] === 'false' ? v[t] === 'true' : v[t]) : nguoc(v[t], k)]));
}

// ---- C# ----
const TU_KHOA = new Set('abstract as base bool break byte case catch char checked class const continue decimal default delegate do double else enum event explicit extern false finally fixed float for foreach goto if implicit in int interface internal is lock long namespace new null object operator out override params private protected public readonly ref return sbyte sealed short sizeof stackalloc static string struct switch this throw true try typeof uint ulong unchecked unsafe ushort using virtual void volatile while'.split(' '));
const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\s+/g, ' ').trim();
const LA = { so: 'float', nguyen: 'int', dung: 'bool', chu: 'string', lan: 'string', v2: 'Vector2', v3: 'Vector3' };

/** Một file C#: lớp gốc tenLop, các lớp con nằm bên trong. bangCua(tên trường gốc) là tên bảng để tra đơn vị trong FieldRegistry. */
export function sinhCSharp(tenLop, kieu, { nguon, bang = null }) {
  const lop = new Map(); // tên lớp -> thân
  const daCo = new Map(); // hình dạng -> tên lớp
  const tenCua = (goiY) => { let t = goiY; for (let i = 2; lop.has(t) || t === tenLop; i++) t = `${goiY}${i}`; return t; };
  const loai = (k, ten, tenBang) => {
    if (LA[k.k]) return LA[k.k];
    if (k.k === 'mang') return `${loai(k.con, ten, tenBang)}[]`;
    const hinh = JSON.stringify([k.nhan, k.truong ?? k.con]);
    if (daCo.has(hinh)) return daCo.get(hinh);
    const t = tenCua(k.k === 'goi' ? `${hoa(ten)}Group` : ten === 'rows' ? 'Row' : `${hoa(ten)}Data`);
    daCo.set(hinh, t);
    lop.set(t, null); // giữ chỗ trước, để lớp con không trùng tên
    lop.set(t, k.k === 'goi' ? [`        public ${loai(k.con, ten, tenBang)} ${k.nhan};`] : than(k, tenBang));
    return t;
  };
  const than = (k, tenBang) => k.truong.flatMap(([t, con]) => {
    const r = SO.get(`${tenBang ?? t}.${t}`);
    const donVi = r && !['', '—'].includes(r.Unit) ? `Đơn vị: ${r.Unit}. ` : '';
    const ghi = r ? xml(`${donVi}${r.Description}`) : '';
    const ten = TU_KHOA.has(t) ? `@${t}` : t;
    return [...(ghi ? [`        /// <summary>${ghi}</summary>`] : []), `        public ${loai(con, t, tenBang ?? t)} ${ten};`,
      ...(coCo(con) ? [`        public bool Has${hoa(t)}; // false: ô bỏ trống ở bản gốc, đừng dùng số 0`] : []),
      ...(con.k === 'lan' ? [`        public float ${t}Number;`, `        public bool ${t}IsNumber;`] : [])];
  });
  const goc = than(kieu, bang).map((d) => d.slice(4));
  return `// Sinh bởi 03_DuLieu/cong-cu/xuat-json-unity.mjs từ ${nguon}. Lớp mẫu: đổi tên, đổi chỗ thoải mái, chỉ cần giữ tên trường khớp JSON.
using System;
using UnityEngine;

namespace HandoverData
{
    [Serializable]
    public class ${tenLop}
    {
${goc.map((d) => `    ${d}`).join('\n')}
${[...lop].map(([t, d]) => `\n        [Serializable]\n        public class ${t}\n        {\n${d.map((x) => `    ${x}`).join('\n')}\n        }`).join('\n')}
    }
}
`;
}

const NAP = `// Cách nạp mẫu. Gắn file json vào một trường TextAsset, hay đọc bằng Addressables.
using System.Collections.Generic;
using UnityEngine;

namespace HandoverData
{
    public static class HandoverJson
    {
        public static T Load<T>(TextAsset file)
        {
            return JsonUtility.FromJson<T>(file.text);
        }

        /// <summary>ThamSoDon là các bảng chỉ có một hàng, viết dạng dài. Khóa: "Table/RowID/Field", ví dụ "OxygenProfile/oxy_lv0/OxygenCapacity".</summary>
        public static Dictionary<string, float> Numbers(ThamSoDonTable table)
        {
            var map = new Dictionary<string, float>();
            foreach (var r in table.rows)
                if (r.ValueIsNumber) map[r.Table + "/" + r.RowID + "/" + r.Field] = r.ValueNumber;
            return map;
        }
    }
}
`;

/** Sàn đi được của trạm. Ở kho nằm trong mã web, vào gói thì thành goc/san-tram.json. */
async function sanTram() {
  if (TRONG_GOI) return JSON.parse(doc(cho('03_DuLieu/goc/san-tram.json')));
  const { O, NX, NY, CO, GOC, SAN_HONG, SAN_DA_SUA, VAT } = await import('../greybox-web/src/tram/du-lieu.mjs');
  return { CellPixels: O, GridSize: [NX, NY], PictureSize: CO, OriginPixel: GOC, FloorBroken: SAN_HONG, FloorRepaired: SAN_DA_SUA, Furniture: VAT };
}

/** Mọi file sẽ xuất: { ten, goc: giá trị để đổi, nguon, bang, csv: tên file CSV nếu có }. */
export async function nguonDuLieu() {
  const ra = [];
  for (const f of readdirSync(cho('03_DuLieu/csv')).filter((t) => t.endsWith('.csv')).sort()) {
    const ten = f.slice(0, -4);
    const hang = docBangSo(doc(join(cho('03_DuLieu/csv'), f)), f);
    if (!hang.length) throw new Error(`${f}: không có dòng nào`);
    // Ô danh sách ngăn bằng dấu gạch đứng
    for (const c of Object.keys(hang[0])) {
      if (!DANH_SACH.test(SO.get(`${ten}.${c}`)?.DataType ?? '') && c !== 'ProposedFields' && !hang.some((h) => String(h[c] ?? '').includes('|'))) continue;
      for (const h of hang) h[c] = h[c] === null ? null : String(h[c]).split('|');
      if (hang.every((h) => h[c] === null)) hang.forEach((h) => { h[c] = []; });
    }
    ra.push({ ten: `${ten}Table`, file: ten, goc: { rows: hang }, nguon: `03_DuLieu/csv/${f}`, bang: ten, csv: f });
  }
  const [cot, ...dong] = doc(cho('01_ThietKe/strings.tsv')).split(/\r?\n/).filter(Boolean).map((d) => d.split('\t'));
  ra.push({ ten: 'StringsTable', file: 'Strings', goc: { rows: dong.map((d) => Object.fromEntries(cot.map((c, i) => [c, d[i] ?? '']))) }, nguon: '01_ThietKe/strings.tsv' });
  const themMap = (ten, f, boc = (v) => v) => ra.push({ ten, file: ten, goc: boc(JSON.parse(doc(cho(`03_DuLieu/goc/${f}`)))), nguon: `03_DuLieu/goc/${f}`, map: true });
  themMap('GreyboxMap', 'greybox-map.json');
  themMap('OuterBeltShape', 'map-dang-a.json');
  themMap('OuterBeltPlaceNames', 'map-dang-a-ten.json', (rows) => ({ rows }));
  themMap('WorldMapRegions', 'map-vung.json');
  themMap('StationRoomShapes', 'khoang.json');
  themMap('StationOccluders', 'tram-che.json');
  ra.push({ ten: 'StationWalkArea', file: 'StationWalkArea', goc: await sanTram(), nguon: '03_DuLieu/goc/san-tram.json', map: true });
  return ra;
}

const README = (ds) => `# Dữ liệu cho Unity

| Thư mục | Là gì |
|---|---|
| \`csv/\` | Bộ số chương 1, bản để sửa. Nghĩa từng cột và nhãn: \`csv/README.md\` |
| \`json/\` | Cùng nội dung, \`JsonUtility\` đọc được. Sinh từ CSV, đừng sửa tay |
| \`csharp/\` | Lớp C# khớp từng file JSON, và \`HandoverJson.cs\` là cách nạp mẫu |
| \`goc/\` | JSON gốc của map và trạm, script đọc để sinh ra \`json/\` |
| \`cong-cu/\` | Script sinh \`json/\`, \`csharp/\` và file này |

Sửa số: sửa CSV, rồi đứng ở \`03_DuLieu\` chạy \`node cong-cu/xuat-json-unity.mjs\`. Các bước đủ ở \`csv/README.md\`.

## Số nằm trong mã web, chưa vào CSV

\`02_KyThuat/so-trong-ma.csv\`, trích tự động từ mã nguồn. Lọc \`CanChoUnity\` = \`Có\` trước.

| Cột | Đọc thế nào |
|---|---|
| \`CanChoUnity\` | \`Có\`: luật chơi, cảm giác, camera. \`Tham khảo\`: cách vẽ, giao diện. \`Không\`: chỉ phục vụ trình duyệt |
| \`Loai\` | \`hằng số\`: số có tên. \`trong công thức\`: số viết thẳng trong biểu thức, mỗi dòng mã một dòng bảng, biểu thức ở \`DoanMa\` |
| \`YNghia\` | Lời chú thích cạnh số. "Trong hàm:" là lời của cả hàm. \`chưa ghi\` thì đọc \`DoanMa\` và mở \`File\`, \`Dong\` trong \`06_BanWeb/ma-nguon/\` |
| \`DonVi\` | Trống là chú thích không ghi, đừng đoán |
| \`Nhan\` | \`chưa ghi\` nghĩa là chưa ai duyệt số đó: làm theo, để dễ đổi, như PROPOSED |

Tia, nổ, bụi, khí, rung màn vẽ bằng mã, không có hình: \`02_KyThuat/hieu-ung-ve-bang-ma.csv\`, mỗi hiệu ứng một dòng. Số gốc của từng lớp ở \`VfxProfile.csv\`, tên lớp nằm ở cột \`VfxProfile\`.

Không có trong bảng này: mức to nhỏ của từng tiếng (ở \`05_AmThanh/bang-am.csv\`), hình khối nhân vật và vũ khí (ở model trong \`04_Hinh/\`).

## JSON khác bản gốc ở đâu

\`JsonUtility\` không đọc mảng ở gốc, dictionary, mảng lồng mảng và null, nên:

| Ở bản gốc | Trong \`json/\` | Trong C# |
|---|---|---|
| Bảng CSV | \`{ "rows": [ ... ] }\` | \`XxxTable.rows\` |
| Ô trống ở cột số, đúng sai, hay vật con | 0, false, vật rỗng, kèm \`HasXxx: false\` | Luôn đọc \`HasXxx\` trước, số 0 ở đó không phải số thật |
| Ô trống ở cột chữ | \`""\` | \`string\` rỗng |
| Danh sách trong một ô, ngăn bằng \`\\|\` | Mảng chữ | \`string[]\` |
| Cặp hai số \`[a, b]\` | \`{ "x": a, "y": b }\` | \`Vector2\`. Với tọa độ trên map: x là X, **y là Z**. Với khoảng: x là nhỏ nhất, y là lớn nhất |
| Bộ ba số | \`{ "x", "y", "z" }\` | \`Vector3\` |
| Mảng lồng mảng | Bọc thêm một lớp: \`points\` (dãy điểm), \`values\` (dãy số), \`items\` (còn lại) | \`XxxGroup[]\` |
| Vật có khóa là mã (\`KH01\`: ...) | Mảng, mã nằm ở \`Key\` | \`XxxData[]\` |
| \`ThamSoDon.Value\` có cả số lẫn chữ | Giữ chữ ở \`Value\`, thêm \`ValueNumber\`, \`ValueIsNumber\` | \`HandoverJson.Numbers()\` gom thành bảng tra |

**Chưa thử trong Unity.** Lớp C# đã biên dịch được và nạp đúng mọi giá trị bằng bộ đọc JSON của .NET, chưa chạy với \`JsonUtility\` thật. Việc đầu tiên nên làm: nạp cả ${ds.length} file trong một dự án Unity trống, so \`rows.Length\` với cột Số hàng ở bảng dưới, và xem \`GreyboxMap\`, \`OuterBeltShape\` có đủ điểm không.

Đơn vị: độ dài tính bằng u, 1 u là 1 đơn vị Unity. Góc tính bằng độ, thời gian bằng giây.

## Từng file

| JSON | Lớp C# | Số hàng | Nguồn |
|---|---|---|---|
${ds.map((d) => `| \`${d.file}.json\` | \`${d.ten}\` | ${Array.isArray(d.goc.rows) ? d.goc.rows.length : 'không phải bảng'} | \`${d.nguon.split('/').at(-1)}\` |`).join('\n')}

\`StationWalkArea\`: mỗi dòng của \`FloorBroken\`, \`FloorRepaired\` là \`y, x đầu, x cuối, x đầu, x cuối...\` tính bằng ô, mỗi ô \`CellPixels\` px của tranh trạm. \`Furniture\` là \`x0, z0, x1, z1\` tính bằng u, chỉ có khi phòng đã sửa.

Map vành đai ngoài lúc chơi được ghép theo seed từ \`GreyboxMap\` và \`OuterBeltShape\`. Phần \`Example\` trong \`OuterBeltShape\` là một map đã ghép xong, dùng để so.
`;

export async function xuat(ra) {
  const ds = await nguonDuLieu();
  // Dựng xong hết rồi mới ghi: một bảng lỗi thì không file nào bị đổi dở. Không xóa thư mục, vì bên Unity mỗi file còn kèm .meta
  const file = ds.flatMap((d) => {
    const kieu = suyKieu([d.goc], d.ten, d.bang ?? null);
    return [[`json/${d.file}.json`, JSON.stringify(doi(d.goc, kieu), null, d.map ? 0 : 1)], [`csharp/${d.ten}.cs`, sinhCSharp(d.ten, kieu, d)]];
  });
  file.push(['csharp/HandoverJson.cs', NAP]);
  ds.doi = file.filter(([p, chu]) => !existsSync(join(ra, p)) || readFileSync(join(ra, p), 'utf8') !== chu).map(([p]) => p);
  for (const t of ['json', 'csharp', 'goc']) mkdirSync(join(ra, t), { recursive: true });
  for (const [p, chu] of file) writeFileSync(join(ra, p), chu);
  if (!TRONG_GOI) writeFileSync(join(ra, 'goc/san-tram.json'), JSON.stringify(await sanTram()));
  writeFileSync(join(ra, 'README.md'), README(ds));
  return ds;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  if (!process.argv[2] && !TRONG_GOI) throw new Error('Thiếu thư mục ra');
  try {
    const ds = await xuat(resolve(process.argv[2] ?? CHA));
    console.log(`${ds.length} file JSON, ${ds.filter((d) => d.csv).length} bảng CSV, ${ds.filter((d) => d.csv).reduce((s, d) => s + d.goc.rows.length, 0)} dòng`);
    if (TRONG_GOI) console.log(ds.doi.length ? `Đổi ${ds.doi.length} file, chép lại vào Unity:\n${ds.doi.map((p) => `  ${p}`).join('\n')}` : 'Không file nào đổi.');
  } catch (e) { console.error(`Chưa ghi file nào. ${e.message}`); process.exitCode = 1; }
}

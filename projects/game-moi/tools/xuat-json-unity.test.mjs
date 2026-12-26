// Chạy: node projects/game-moi/tools/xuat-json-unity.test.mjs
// So JSON cho Unity với bản gốc: đủ dòng, đủ trường, đổi ngược ra đúng từng giá trị, không còn thứ JsonUtility không đọc được. Máy có csc.exe thì biên dịch lớp C# và nạp thử.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { docCsv } from '../greybox-web/src/data/chuong-1.mjs';
import { docBangSo, doi, docCsvDu, nguonDuLieu, nguoc, suyKieu, xuat } from './xuat-json-unity.mjs';

// Luật đổi, trên một vật có đủ các ca khó
const goc = { a: [{ n: 1.5, v: [1, 2], vong: [[1, 2], [3, 4]], ho: [[[1, 2]], [[5, 6], [7, 8]]], lan: 'x', so: null, sau: { k: null } }, { n: null, v: null, vong: [[0, 0]], ho: [], lan: 3, so: [1, 2, 3], sau: null }], khoang: { KH01: { ten: 'x' } } };
const kieu = suyKieu([goc], 'Thu', null);
const ra = doi(goc, kieu);
assert.deepEqual(ra.a[0].ho, [{ points: [{ x: 1, y: 2 }] }, { points: [{ x: 5, y: 6 }, { x: 7, y: 8 }] }]);
assert.deepEqual([ra.a[1].n, ra.a[1].Hasn ?? ra.a[1].HasN, ra.a[1].HasV, ra.a[1].HasSau, ra.a[1].sau], [0, false, false, false, { k: '' }]);
assert.deepEqual([ra.a[1].lan, ra.a[1].lanNumber, ra.a[1].lanIsNumber, ra.a[0].lanIsNumber], ['3', 3, true, false]);
assert.deepEqual(ra.khoang, [{ Key: 'KH01', ten: 'x' }]);
assert.deepEqual(nguoc(ra, kieu), goc);
assert.throws(() => suyKieu([{ 'a-b': 1 }], 'x', null), /không làm tên trường/);
assert.deepEqual(docCsvDu('a,b\r\n"x,""y""",2\n'), [{ a: 'x,"y"', b: '2' }]);

const kieuHopLe = (v, cho) => {
  assert.ok(v !== null && v !== undefined, `${cho}: null`);
  if (Array.isArray(v)) { const loai = new Set(v.map((x) => (Array.isArray(x) ? 'mang' : typeof x))); assert.ok(!loai.has('mang') && loai.size <= 1, `${cho}: mảng lồng mảng hay trộn kiểu`); v.forEach((x, i) => kieuHopLe(x, `${cho}[${i}]`)); } else if (typeof v === 'object') for (const [k, x] of Object.entries(v)) { assert.match(k, /^[A-Za-z_]\w*$/, cho); kieuHopLe(x, `${cho}.${k}`); }
};
// null và thiếu trường là một. Danh sách rỗng ở CSV cũng là ô trống.
const gon = (v) => (Array.isArray(v) ? v.map(gon) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([, x]) => x !== null && x !== undefined && !(Array.isArray(x) && !x.length)).map(([k, x]) => [k, gon(x)])) : v === 0 ? 0 : v); // CSV có ô ghi -0
for (const f of readdirSync(new URL('../config/chuong-1/', import.meta.url)).filter((t) => t.endsWith('.csv'))) { const chu = readFileSync(new URL(`../config/chuong-1/${f}`, import.meta.url), 'utf8').replace(/^\uFEFF/, ''); assert.deepEqual(docBangSo(chu, f), docCsv(chu), `${f}: đọc khác game`); }
assert.throws(() => docBangSo('a,b\n1,2\n1,5,3\n', 'X.csv'), /X\.csv dòng 3: có 3 ô, cần 2/);
assert.throws(() => docBangSo('a;b\n1;2\n', 'X.csv'), /ngăn bằng dấu phẩy/);
assert.throws(() => suyKieu([{ HP: 5 }, { HP: 'x' }], 'rows', 'CreatureStats'), /CreatureStats\.csv, cột HP/);
const tam = mkdtempSync(join(tmpdir(), 'novent-unity-'));
try {
  await xuat(tam);
  let [bang, dong] = [0, 0];
  for (const d of await nguonDuLieu()) {
    const moi = JSON.parse(readFileSync(join(tam, 'json', `${d.file}.json`), 'utf8'));
    kieuHopLe(moi, d.file);
    assert.deepEqual(gon(nguoc(moi, suyKieu([d.goc], d.ten, d.bang ?? null))), gon(d.goc), `${d.file}: đổi ngược lệch bản gốc`);
    if (!d.csv) continue;
    // Đọc CSV bằng bộ đọc khác với bộ đã dùng lúc đổi
    const csv = docCsvDu(readFileSync(new URL(`../config/chuong-1/${d.csv}`, import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
    assert.equal(moi.rows.length, csv.length, `${d.csv}: lệch số dòng`);
    moi.rows.forEach((h, i) => {
      assert.deepEqual(Object.keys(h).filter((k) => k in csv[i]), Object.keys(csv[i]), `${d.csv} dòng ${i + 2}: lệch trường`);
      for (const [k, o] of Object.entries(csv[i])) {
        const co = h[`Has${k[0].toUpperCase()}${k.slice(1)}`];
        const nay = Array.isArray(h[k]) ? h[k].join('|') : co === false ? '' : String(h[k]);
        assert.ok(nay === o || (o !== '' && Number(nay) === Number(o)), `${d.csv} dòng ${i + 2}, ${k}: "${o}" thành "${nay}"`);
      }
    });
    bang++; dong += csv.length;
  }
  assert.equal(bang, readdirSync(new URL('../config/chuong-1/', import.meta.url)).filter((f) => f.endsWith('.csv')).length, 'sót bảng CSV');
  console.log(`xuat-json-unity: đạt, ${bang} bảng, ${dong} dòng khớp CSV`);

  // Chạy lại từ trong gói: chỉ có 01_ThietKe và 03_DuLieu, ra đúng từng byte, sửa một số thì chỉ file đó đổi
  const goi = join(tam, 'goi/03_DuLieu');
  const game = (p) => new URL(`../${p}`, import.meta.url);
  for (const [tu, den] of [['config/chuong-1', 'csv'], ['config/FieldRegistry.csv', '../01_ThietKe/config-spec/FieldRegistry.csv'], ['strings/strings.tsv', '../01_ThietKe/strings.tsv'], ['tools/xuat-json-unity.mjs', 'cong-cu/xuat-json-unity.mjs'], ...['ban-giao/greybox-web/greybox-map', 'ban-giao/greybox-web/map-dang-a', 'ban-giao/art/map-dang-a-ten', ...['map-vung', 'khoang', 'tram-che'].map((t) => `greybox-web/anh/ui/tranh/${t}`)].map((t) => [`${t}.json`, `goc/${t.split('/').at(-1)}.json`])]) cpSync(game(tu), join(goi, den), { recursive: true });
  for (const t of ['json', 'csharp', 'README.md', 'goc/san-tram.json']) cpSync(join(tam, t), join(goi, t), { recursive: true });
  const trongGoi = () => execFileSync(process.execPath, [join(goi, 'cong-cu/xuat-json-unity.mjs')], { encoding: 'utf8', windowsHide: true });
  assert.match(trongGoi(), /Không file nào đổi/);
  const csvHp = join(goi, 'csv/CreatureStats.csv');
  writeFileSync(csvHp, readFileSync(csvHp, 'utf8').replace(/^DL-G01,[\d.]+/m, 'DL-G01,777'));
  assert.match(trongGoi(), /Đổi 1 file[^]*json\/CreatureStats\.json/);
  assert.equal(JSON.parse(readFileSync(join(goi, 'json/CreatureStats.json'), 'utf8')).rows[0].MaxHP, 777);
  console.log('Chạy từ trong gói đạt');

  const csc = 'C:/Windows/Microsoft.NET/Framework64/v4.0.30319/csc.exe';
  if (!existsSync(csc)) { console.log('Bỏ qua phần biên dịch C#: không có csc.exe'); } else {
    // Giả lập đủ dùng của UnityEngine. Nạp từng JSON vào lớp của nó, ghi ra lại, so từng trường với JSON gốc.
    writeFileSync(join(tam, 'thu.cs'), `using System; using System.Collections.Generic; using System.IO; using System.Web.Script.Serialization;
namespace UnityEngine { public struct Vector2 { public float x, y; } public struct Vector3 { public float x, y, z; } public class TextAsset { public string text; } public static class JsonUtility { public static T FromJson<T>(string s) { return new JavaScriptSerializer { MaxJsonLength = int.MaxValue }.Deserialize<T>(s); } } }
static class Thu {
  static void So(object a, object b, string cho) {
    var x = a as Dictionary<string, object>; var m = a as System.Collections.ArrayList; var m2 = a as object[];
    if (x != null) { var y = (Dictionary<string, object>)b; if (x.Count != y.Count) throw new Exception(cho + ": lech so truong"); foreach (var k in x) { if (!y.ContainsKey(k.Key)) throw new Exception(cho + ": lop thieu " + k.Key); So(k.Value, y[k.Key], cho + "." + k.Key); } return; }
    if (a is System.Collections.IList) { var p = (System.Collections.IList)a; var q = (System.Collections.IList)b; if (p.Count != q.Count) throw new Exception(cho + ": lech so phan tu"); for (int i = 0; i < p.Count; i++) So(p[i], q[i], cho + "[" + i + "]"); return; }
    if (a is string || a is bool) { if (!a.Equals(b)) throw new Exception(cho + ": " + a + " khac " + b); return; }
    double u = Convert.ToDouble(a), v = Convert.ToDouble(b); if (Math.Abs(u - v) > 1e-6 * Math.Max(1, Math.Abs(u))) throw new Exception(cho + ": " + u + " khac " + v);
  }
  static int Main(string[] t) {
    var js = new JavaScriptSerializer { MaxJsonLength = int.MaxValue }; int n = 0;
    foreach (var d in File.ReadAllLines(t[0])) { var o = d.Split('|'); var s = File.ReadAllText(o[0]); var lop = Type.GetType("HandoverData." + o[1]); if (lop == null) throw new Exception("thieu lop " + o[1]); So(js.DeserializeObject(s), js.DeserializeObject(js.Serialize(js.Deserialize(s, lop))), o[1]); n++; }
    var so = HandoverData.HandoverJson.Numbers(HandoverData.HandoverJson.Load<HandoverData.ThamSoDonTable>(new UnityEngine.TextAsset { text = File.ReadAllText(t[1]) }));
    Console.WriteLine(n + " lop nap dung, Oxy " + so["OxygenProfile/oxy_lv0/OxygenCapacity"]); return 0;
  }
}`);
    writeFileSync(join(tam, 'ds.txt'), (await nguonDuLieu()).map((d) => `${join(tam, 'json', `${d.file}.json`)}|${d.ten}`).join('\n'));
    const chay = (f, ts) => { try { return execFileSync(f, ts, { encoding: 'utf8', windowsHide: true }); } catch (e) { throw new Error((e.stdout || '') + (e.stderr || '')); } };
    chay(csc, ['/nologo', '/codepage:65001', '/r:System.Web.Extensions.dll', `/out:${join(tam, 'thu.exe')}`, join(tam, 'thu.cs'), join(tam, 'csharp', '*.cs')]);
    console.log(`Biên dịch C# đạt: ${chay(join(tam, 'thu.exe'), [join(tam, 'ds.txt'), join(tam, 'json', 'ThamSoDon.json')]).trim()}`);
  }
} finally { try { rmSync(tam, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* Windows còn giữ file exe thì để hệ thống dọn thư mục tạm */ } }

// Giao diện web là bản tạm (ban-giao/ui-clean-slate/). Thay giao diện chỉ sửa ba file NGUON,
// nên file khác không được viết thẳng mã màu hay tên phông.
// Ghi cuối dòng "// vật cảnh" (màu của vật trong cảnh) hoặc "// công cụ đo" (debug, đo) thì dòng đó được bỏ qua.
import { readdirSync, readFileSync } from 'node:fs';
import { test, assert } from './khung.mjs';

const NGUON = ['src/ui/mau.mjs', 'src/ui/kieu.mjs', 'src/ui/bo.mjs'];
// Công cụ đo và bảng F8: không phải giao diện của game.
const CONG_CU = ['src/tools/bang.mjs', 'src/render/goc-nhin.mjs', 'src/metrics/'];
// File vẽ vật trong cảnh: màu không tính, chữ trên màn vẫn phải lấy phông từ nguồn.
const CANH = ['phim-ve', 'cinder', 'hazard', 'lop', 'mau', 'song', 'render', 'cang', 'dan', 'bui', 'dem', 'cua-tron'].map((t) => `src/render/${t}.mjs`);

// Nợ còn lại: số dòng viết thẳng của từng file. CHỈ ĐƯỢC GIẢM. Không thêm file, không tăng số.
// Dọn bớt thì hạ số xuống đúng bằng số còn lại, về 0 thì xóa dòng.
const NO = {
  'src/tools/index.mjs': 4,
  'src/tools/logic.mjs': 1,
  'src/tools/ve.mjs': 11,
  'index.html': 1,
};

const MAU_THANG = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![\w-])|\b(?:rgba?|hsla?)\(\s*\d|\b(?:fillStyle|strokeStyle|shadowColor|color|background)\s*[:=]\s*['"]?(?:white|black|red|green|blue|yellow|orange|gray|grey)\b/;
const PHONG_THANG = /\b(?:Segoe|Arial|Helvetica|Roboto|Verdana|system-ui|sans-serif|monospace)\b|font-family|fontFamily/;
const BO_QUA = /\/\/\s*(?:vật cảnh|công cụ đo)/;

function lietKe(thuMuc) {
  return readdirSync(new URL(`../${thuMuc}`, import.meta.url), { withFileTypes: true })
    .flatMap((m) => (m.isDirectory() ? lietKe(`${thuMuc}${m.name}/`) : [`${thuMuc}${m.name}`]));
}

/** Trả ['file:dòng  nội dung'] cho mỗi dòng viết thẳng màu hay phông. */
export function viPham(ten, chu) {
  const boMau = CANH.includes(ten);
  const ra = [];
  let trongKhoi = false;
  chu.split('\n').forEach((dong, i) => {
    if (trongKhoi) { trongKhoi = !dong.includes('*/'); return; }
    if (/^\s*\/\*/.test(dong)) { trongKhoi = !dong.includes('*/'); return; }
    if (BO_QUA.test(dong)) return;
    const ma = dong.replace(/(^|\s)\/\/.*$/, '$1'); // chú thích cuối dòng không tính
    if (PHONG_THANG.test(ma) || (!boMau && MAU_THANG.test(ma))) ra.push(`${ten}:${i + 1}  ${dong.trim().slice(0, 90)}`);
  });
  return ra;
}

const FILE = [...lietKe('src/').filter((f) => f.endsWith('.mjs')), 'index.html']
  .filter((f) => !NGUON.includes(f) && !CONG_CU.some((c) => f === c || (c.endsWith('/') && f.startsWith(c))));
const dem = new Map(FILE.map((f) => [f, viPham(f, readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'))]));

test('cổng bắt được màu và phông viết thẳng, bỏ qua chú thích và dòng đã đánh dấu', () => {
  const mau = [
    "g.fillStyle = '#FFF';", "g.strokeStyle = 'rgba(0,0,0,0.5)';", "g.fillStyle = 'white';", "g.font = `600 12px Segoe UI`;",
    "e.style.fontFamily = x;", "s = 'color:#a1B2c3';",
  ];
  assert.equal(viPham('src/x.mjs', mau.join('\n')).length, mau.length);
  const sach = [
    "// màu '#FFF' chỉ nhắc trong chú thích", "g.fillStyle = MAU.chu; // '#EAF1FF'", "g.font = phongCanvas('nhan');",
    "const x = '#tram';", "const nen = rgba(mau, 0.2);", "g.fillStyle = '#C9A78A'; // vật cảnh", "g.strokeStyle = '#ff5ac8'; // công cụ đo",
    "/*", " '#FFF'", "*/",
  ];
  assert.deepEqual(viPham('src/x.mjs', sach.join('\n')), []);
  assert.deepEqual(viPham('src/render/song.mjs', "cylinder(g, '#FF0000');"), [], 'file cảnh không xét màu');
  assert.equal(viPham('src/render/song.mjs', "g.font = '600 13px sans-serif';").length, 1, 'file cảnh vẫn xét phông');
});

test('file giao diện ngoài mau.mjs, kieu.mjs, bo.mjs không viết thẳng màu hay phông', () => {
  const sai = [];
  for (const [f, ds] of dem) {
    const choPhep = NO[f] ?? 0;
    if (ds.length > choPhep) sai.push(`${f}: ${ds.length} dòng viết thẳng, được phép ${choPhep}. Lấy từ src/ui/mau.mjs:`, ...ds);
    if (ds.length < choPhep) sai.push(`${f}: còn ${ds.length} dòng, hạ số nợ trong NO từ ${choPhep} xuống ${ds.length || 'không (xóa dòng)'}`);
  }
  for (const f of Object.keys(NO)) if (!dem.has(f)) sai.push(`${f}: không còn file này, xóa khỏi NO`);
  assert.equal(sai.length, 0, `\n${sai.join('\n')}`);
});

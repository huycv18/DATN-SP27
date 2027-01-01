#!/usr/bin/env node
// Chép số, map và chữ từ kho thiết kế sang The-Novent, hoặc chỉ so (U-006, GD-223).
//   node projects/game-moi/tools/xuat-unity.mjs --kiem [Bảng ...]     so, không ghi. Lệch thì thoát 1
//   node projects/game-moi/tools/xuat-unity.mjs [Bảng ...]            ghi. Không nêu bảng thì ghi hết
//   --gop            chỉ cho ThamSoDon: giữ thêm dòng Unity đang có mà nguồn đã bỏ, dùng khi gói luật mới chưa vào. --kiem vẫn báo lệch
//   --use <Use>      chỉ cho Ingredient: chỉ chép các dòng có Use đó (Trade), dòng khác giữ nguyên. --kiem vẫn so theo phần được chép
//   --tu <commit>    đọc nguồn ở commit đó (web 130 là fe513986)
//   --den <thư mục>  worktree của The-Novent, mặc định F:/The-Novent
// Tên bảng là tên file bỏ đuôi: UpgradeLevel, BeltAndCinder, content.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import { docCsvDu } from './xuat-json-unity.mjs';

const GOC = fileURLToPath(new URL('../', import.meta.url));
const MAP = { BeltAndCinder: 'ban-giao/greybox-web/greybox-map.json', BeltShape: 'ban-giao/greybox-web/map-dang-a.json', BeltNames: 'ban-giao/art/map-dang-a-ten.json', BeltRegions: 'greybox-web/anh/ui/tranh/map-vung.json' };
const KHONG_CHEP = new Set(['PlayerBehavior.csv']); // hồ sơ người chơi giả của sim, game không đọc
const lf = (t) => t.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const boc = (o) => (/[",\n]/.test(o) ? `"${o.replaceAll('"', '""')}"` : o);
const docStrings = (t) => Object.fromEntries(t.split('\n').slice(1).filter(Boolean).map((d) => d.split('\t').slice(0, 2)));

/** content.csv: tên vật phẩm theo ItemDefinition, câu thoại theo strings.tsv. Vật phẩm mới thì thêm dòng, khóa khác giữ nguyên. */
export function ghepChu(cu, itemCsv, strings) {
  const ten = new Map(docCsvDu(itemCsv).map((h) => [`item.${h.ItemDefinitionID}`, h.NameKey]));
  const hang = docCsvDu(cu).map(({ Key, Text }) => {
    const moi = ten.get(Key) ?? (Key.startsWith('line.') ? strings[Key.slice(5)] : undefined) ?? Text;
    ten.delete(Key);
    return [Key, moi];
  });
  const cho = hang.findLastIndex(([k]) => k.startsWith('item.')) + 1;
  hang.splice(cho, 0, ...ten);
  return ['Key,Text', ...hang.map((h) => h.map(boc).join(','))].join('\n') + '\n';
}

/** Map so theo giá trị: file Hào chép xuống dòng khác bản gốc. */
export const giong = (p, a, b) => a === b || (p.endsWith('.json') && isDeepStrictEqual(JSON.parse(a), JSON.parse(b)));

/** ThamSoDon mới cộng các dòng cũ có khóa Table,RowID,Field không còn ở bản mới. */
export function gopThamSo(cu, moi) {
  const khoa = (d) => d.split(',', 3).join();
  const co = new Set(moi.split('\n').map(khoa));
  return moi + cu.split('\n').filter((d) => d && !co.has(khoa(d))).map((d) => d + '\n').join('');
}

/** Ingredient: chỉ thay các dòng có Use đã chọn, dòng khác giữ như Unity đang có. */
export function gopTheoUse(cu, moi, use) {
  const dong = (t) => t.split('\n').filter(Boolean);
  const thuoc = (d) => d.split(',', 2)[1] === use;
  const [dau, ...than] = dong(cu);
  const thay = dong(moi).slice(1).filter(thuoc);
  const i = than.findIndex(thuoc);
  const giu = than.filter((d) => !thuoc(d));
  giu.splice(i < 0 ? giu.length : i, 0, ...thay);
  return [dau, ...giu].join('\n') + '\n';
}

/** Mọi file phải có bên Unity: [tên, đường dẫn trong Content, nội dung]. */
export function dung(den, tu) {
  const git = (...a) => execFileSync('git', ['-C', GOC, ...a], { encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'pipe'] });
  const doc = (p) => lf(tu ? git('show', `${tu}:./${p}`) : readFileSync(join(GOC, p), 'utf8'));
  const bang = (tu
    ? git('ls-tree', '--name-only', tu, './config/chuong-1/').split('\n').filter((t) => t.endsWith('.csv')).map((t) => basename(t))
    : readdirSync(join(GOC, 'config/chuong-1')).filter((t) => t.endsWith('.csv'))).filter((t) => !KHONG_CHEP.has(t));
  // Dòng chỉ bản Unity cần (hai món đặt riêng của khách đặc biệt, ở web nằm trong mã) ghép vào cuối bảng chung.
  const them = (t) => { const f = join(GOC, 'config/unity-rieng/them', t); return existsSync(f) ? lf(readFileSync(f, 'utf8')).split('\n').slice(1).join('\n') : ''; };
  const ra = bang.map((t) => [t.slice(0, -4), `Tables/${t}`, doc(`config/chuong-1/${t}`) + them(t)]);
  // Sáu bảng này sinh ra bên Unity sau web 130, nên luôn đọc bản hiện hành.
  for (const t of readdirSync(join(GOC, 'config/unity-rieng')).filter((x) => x.endsWith('.csv'))) ra.push([t.slice(0, -4), `Tables/${t}`, lf(readFileSync(join(GOC, 'config/unity-rieng', t), 'utf8'))]);
  for (const [ten, p] of Object.entries(MAP)) ra.push([ten, `Maps/${ten}.json`, doc(p)]);
  const cu = lf(readFileSync(join(den, 'Text/content.csv'), 'utf8'));
  ra.push(['content', 'Text/content.csv', ghepChu(cu, doc('config/chuong-1/ItemDefinition.csv'), docStrings(doc('strings/strings.tsv')))]);
  return ra;
}

function chay(doiSo) {
  const lay = (co) => { const i = doiSo.indexOf(co); return i < 0 ? undefined : doiSo.splice(i, 2)[1]; };
  const tu = lay('--tu');
  const use = lay('--use');
  const den = join(lay('--den') ?? 'F:/The-Novent', 'Assets/_Project/Content');
  const kiem = doiSo.includes('--kiem');
  const gop = doiSo.includes('--gop');
  const chon = doiSo.filter((x) => x !== '--kiem' && x !== '--gop');
  if (gop && chon.join() !== 'ThamSoDon') throw new Error('--gop chỉ dùng với một bảng ThamSoDon');
  if (use && chon.join() !== 'Ingredient') throw new Error('--use chỉ dùng với một bảng Ingredient');
  if (!existsSync(den)) throw new Error(`Không thấy ${den}`);
  const tatCa = dung(den, tu);
  const la = chon.filter((c) => !tatCa.some(([t]) => t === c));
  if (la.length) throw new Error(`Không có bảng: ${la.join(', ')}`);
  let lech = 0;
  for (const [ten, p, goc] of tatCa) {
    if (chon.length && !chon.includes(ten)) continue;
    const f = join(den, p);
    const cu = existsSync(f) ? readFileSync(f, 'utf8') : null;
    const moi = cu === null ? goc : gop ? gopThamSo(lf(cu), goc) : use ? gopTheoUse(lf(cu), goc, use) : goc;
    if (cu !== null && giong(p, lf(cu), moi)) continue;
    lech++;
    const [a, b] = [new Set((cu === null ? '' : lf(cu)).split('\n')), new Set(moi.split('\n'))];
    console.log(`${cu === null ? 'THIẾU' : 'LỆCH '} ${p}  +${[...b].filter((d) => !a.has(d)).length} -${[...a].filter((d) => !b.has(d)).length} dòng`);
    if (!kiem) writeFileSync(f, cu?.includes('\r\n') ? moi.replaceAll('\n', '\r\n') : moi);
  }
  if (!chon.length) for (const t of readdirSync(join(den, 'Tables')).filter((x) => x.endsWith('.csv') && !tatCa.some(([, p]) => p === `Tables/${x}`))) { lech++; console.log(`KHÔNG RÕ NGUỒN Tables/${t}`); }
  console.log(`${chon.length || tatCa.length} file, ${lech} lệch${kiem || !lech ? '' : ', đã ghi'}`);
  return kiem && lech ? 1 : 0;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = chay(process.argv.slice(2));

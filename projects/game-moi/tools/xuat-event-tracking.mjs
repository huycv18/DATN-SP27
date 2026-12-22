#!/usr/bin/env node
// Sinh gdd/sheet/Event Tracking.tsv từ bảng sự kiện của gdd/he-thong/ky-thuat.md mục 2.4 (luật 27: bỏ cột Nguồn, Dùng để thành Description).
// Chạy: node projects/game-moi/tools/xuat-event-tracking.mjs [--kiem]   (--kiem: chỉ so với file TSV đang có, thoát 1 khi lệch)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const GOC = join(dirname(fileURLToPath(import.meta.url)), '..');
const NGUON = join(GOC, 'gdd', 'he-thong', 'ky-thuat.md');
const RA = join(GOC, 'gdd', 'sheet', 'Event Tracking.tsv');
const HEADER = ['STT', 'Group', 'Event Name', 'When To Send', 'Event Params Key', 'Description', 'Value Type', 'Phiên bản'];
// Kiểu của trường chung ở luật 24 (luật chỉ liệt kê tên)
const KIEU_CHUNG = { session_id: 'string', world_id: 'string', world_seed: 'int', build: 'string', config_version: 'string', t: 'float', play_seconds_total: 'float', day: 'int', phase: 'string', chapter: 'int', n_players: 'int', slot: 'int' };

// Tách theo dấu phẩy nằm ngoài ngoặc: "result (rejoined, pulled_back)" là một tham số.
export function tachThamSo(s) {
  const out = []; let sau = 0, cur = '';
  for (const ch of s) {
    if (ch === '(') sau++; else if (ch === ')') sau--;
    if (ch === ',' && sau === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
const o = (s) => s.replace(/`/g, '').replace(/\t/g, ' ').trim();

export function sinh(md) {
  const L = md.replace(/\r\n/g, '\n').split('\n');
  const rows = [], loi = [];
  let trong = false;
  for (const l of L) {
    if (/^\| No \| Group \| Event Name /.test(l)) { trong = true; continue; }
    if (!l.startsWith('|')) { trong = false; continue; }
    if (!trong || /^\|[-| ]+\|$/.test(l)) continue;
    const c = l.split('|').slice(1, -1).map((x) => x.trim());
    const [no, nhom, ten, khi, tham, dungDe, kieu, phienBan] = c;
    const ts = tham ? tachThamSo(tham) : [], ks = kieu ? tachThamSo(kieu) : [];
    if (ts.length !== ks.length) loi.push(`Sự kiện ${no} ${ten}: ${ts.length} tham số nhưng ${ks.length} kiểu`);
    if (!dungDe) loi.push(`Sự kiện ${no} ${ten}: thiếu câu hỏi playtest ở cột Dùng để (luật 26)`);
    if (!/^(Sau )?MVP$/.test(phienBan)) loi.push(`Sự kiện ${no} ${ten}: cột Phiên bản phải là MVP hoặc Sau MVP`);
    rows.push([no, nhom, ten, o(khi), ts.join('\n'), o(dungDe), ks.join('\n'), phienBan]);
  }
  const so = rows.map((r) => r[0]);
  const trung = so.filter((x, i) => so.indexOf(x) !== i);
  if (trung.length) loi.push(`No trùng: ${trung.join(', ')}`);
  const tenSk = rows.map((r) => r[2]), tenTrung = tenSk.filter((x, i) => tenSk.indexOf(x) !== i);
  if (tenTrung.length) loi.push(`Tên sự kiện trùng: ${tenTrung.join(', ')}`);
  so.forEach((x, i) => { if (+x !== i + 1) loi.push(`No không liên tục ở hàng ${i + 1}: ${x}`); });
  const chung = Object.keys(KIEU_CHUNG);
  rows.push([String(so.length + 1), 'Mọi nhóm', '(trường chung)', 'Kèm mọi sự kiện ở trên', chung.join('\n'),
    'Ghi ra file JSON Lines cục bộ mỗi phiên, không gửi mạng. Sự kiện do host nắm thì chỉ máy host ghi, sự kiện của người chơi thì máy nào tự ghi máy đó, gộp theo session_id',
    chung.map((k) => KIEU_CHUNG[k]).join('\n'), 'MVP']);
  rows.push(['', 'Ref', '', '', '', 'Bản đủ: ky-thuat.md mục 2.4. Sự kiện của tính năng Sau MVP chỉ ghi khi tính năng có trong build', '', 'MVP']);
  return { rows, loi };
}

export const sangTsv = (rows) => [HEADER, ...rows].map((r) => r.map((x) => x.replace(/\n/g, '\\n')).join('\t')).join('\n') + '\n';

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { rows, loi } = sinh(readFileSync(NGUON, 'utf8'));
  if (loi.length) { console.error(loi.join('\n')); process.exit(1); }
  const tsv = sangTsv(rows);
  if (process.argv.includes('--kiem')) {
    const cu = existsSync(RA) ? readFileSync(RA, 'utf8') : '';
    console.log(cu.replace(/\r\n/g, "\n") === tsv ? 'Khớp ky-thuat.md.' : 'LỆCH: TSV cũ hơn ky-thuat.md, chạy lại không có --kiem.');
    process.exit(cu.replace(/\r\n/g, "\n") === tsv ? 0 : 1);
  }
  mkdirSync(dirname(RA), { recursive: true });
  writeFileSync(RA, tsv);
  console.log(`Ghi ${RA}: ${rows.length} hàng dữ liệu (${rows.length - 2} sự kiện, trường chung, Ref).`);
}

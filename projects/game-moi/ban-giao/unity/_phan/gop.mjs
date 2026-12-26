// node gop.mjs: gộp các file <người>-ban-do.md và <người>-bay.md thành hai tài liệu của gói bàn giao. Sửa ở file phần, không sửa file gộp.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const o = (f) => new URL(f, import.meta.url);
const NGUOI = [['tech-lead', 'Nền tảng'], ['dev-2', 'Người chơi và dụng cụ'], ['dev-3', 'Map, Driftlife, combat, Scrapmaw'], ['dev-4', 'Trạm, cảng, truyện, UI'], ['dev-1', 'Âm thanh và nhạc'], ['dev-5', 'Vẽ cảnh']];
// Tên vai trong nhóm làm bản web không có nghĩa với người nhận gói.
const sach = (t) => t.replace(/\b(GDM|Tech Lead) (\d{4}-\d\d-\d\d)/g, 'chốt $2').replace(/Đã chốt, chốt/g, 'Đã chốt').replace(/, (?:GDM|Tech Lead)\)/g, ')').replace(/(?<!Tech |Art )\bLead\b/g, 'Huy').replace(/Tech Lead/g, 'người giữ kỹ thuật bản web').replace(/\bGDM\b/g, 'nhóm thiết kế');
// Mục lục theo bốn cột ở thu-tu-lam.md. Khóa là tên mục cấp 2 trong file phần.
const COT = { 'Dev A: mạng và nền': ['tech-lead'], 'Dev B: người chơi': ['dev-2', 'Đi lại trong trạm', 'Ba dịch vụ tàu'], 'Dev C: map và sinh vật': ['dev-3'], 'Dev D: trạm và UI': ['dev-4'], 'Chung, làm song song từ chặng 2': ['dev-1', 'dev-5'] };
const neo = (t) => t.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const mucCua = (n) => (existsSync(o(`${n}-ban-do.md`)) ? [...readFileSync(o(`${n}-ban-do.md`), 'utf8').matchAll(/^## (.+?)\r?$/gm)].map((m) => m[1]).filter((t) => t !== 'Chưa rõ') : []);
const mucLuc = () => {
  const rieng = Object.values(COT).flat().filter((k) => !/^(dev-\d|tech-lead)$/.test(k));
  return ['## Mục lục theo người làm', '', 'Bốn cột đúng như bảng chia việc ở `thu-tu-lam.md`.', '', '| Người làm | Đọc các mục |', '|---|---|',
    ...Object.entries(COT).map(([cot, ks]) => `| ${cot} | ${ks.flatMap((k) => (rieng.includes(k) ? [k] : mucCua(k).filter((t) => !rieng.includes(t)))).map((t) => `[${sach(t)}](#${neo(sach(t))})`).join('<br>')} |`)].join('\n');
};
const DAU = {
  'ban-do': ['ban-do-chuyen-doi.md', '# Bản đồ chuyển đổi sang Unity (GD-141)\n\nMỗi hệ thống: làm gì, luật ở đâu, mã web ở đâu, phải làm gì. Thứ tự làm ở `thu-tu-lam.md`, lỗi đã trả giá ở `bay-da-gap.md`.'],
  bay: ['bay-da-gap.md', '# Lỗi đã gặp ở bản web và cách tránh ở Unity (GD-141)'],
};
for (const [loai, [ra, dau]] of Object.entries(DAU)) {
  const phan = NGUOI.map(([n, ten]) => [ten, o(`${n}-${loai}.md`)]);
  const thieu = phan.filter(([, f]) => !existsSync(f)).map(([ten]) => ten);
  // Bỏ tiêu đề cấp 1 của từng phần, hạ mọi tiêu đề còn lại một cấp.
  const than = phan.filter(([, f]) => existsSync(f)).map(([ten, f]) => `## ${ten}\n\n${sach(readFileSync(f, 'utf8')).replace(/\r\n/g, '\n').replace(/^# .*\n+/, '').replace(/^(#+ )/gm, '#$1').trim()}`);
  const muc = phan.map(([ten, f]) => `- ${ten}${existsSync(f) ? '' : ' (chưa nộp)'}`).join('\n');
  writeFileSync(o(`../${ra}`), `${dau}\n\n${loai === 'ban-do' ? mucLuc() : muc}\n\n${than.join('\n\n')}\n`);
  console.log(ra, `${than.length}/${NGUOI.length} phần`, thieu.length ? `thiếu: ${thieu.join(', ')}` : 'đủ');
}

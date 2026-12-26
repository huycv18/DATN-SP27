// node gop.mjs: gộp các file <người>-ban-do.md và <người>-bay.md thành hai tài liệu của gói bàn giao. Sửa ở file phần, không sửa file gộp.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const o = (f) => new URL(f, import.meta.url);
const NGUOI = [['tech-lead', 'Nền tảng'], ['dev-2', 'Người chơi và dụng cụ'], ['dev-3', 'Map, Driftlife, combat, Scrapmaw'], ['dev-4', 'Trạm, cảng, truyện, UI'], ['dev-1', 'Âm thanh và nhạc'], ['dev-5', 'Vẽ cảnh']];
const DAU = {
  'ban-do': ['ban-do-chuyen-doi.md', '# Bản đồ chuyển đổi sang Unity (GD-141)\n\nMỗi hệ thống: làm gì, luật ở đâu, mã web ở đâu, Unity đang có gì, phải làm gì. Lệch với code Unity hiện nay ở `lech-voi-unity.md`, thứ tự làm ở `thu-tu-lam.md`, lỗi đã trả giá ở `bay-da-gap.md`.'],
  bay: ['bay-da-gap.md', '# Lỗi đã gặp ở bản web và cách tránh ở Unity (GD-141)'],
};
for (const [loai, [ra, dau]] of Object.entries(DAU)) {
  const phan = NGUOI.map(([n, ten]) => [ten, o(`${n}-${loai}.md`)]);
  const thieu = phan.filter(([, f]) => !existsSync(f)).map(([ten]) => ten);
  // Bỏ tiêu đề cấp 1 của từng phần, hạ mọi tiêu đề còn lại một cấp.
  const than = phan.filter(([, f]) => existsSync(f)).map(([ten, f]) => `## ${ten}\n\n${readFileSync(f, 'utf8').replace(/\r\n/g, '\n').replace(/^# .*\n+/, '').replace(/^(#+ )/gm, '#$1').trim()}`);
  const muc = phan.map(([ten, f]) => `- ${ten}${existsSync(f) ? '' : ' (chưa nộp)'}`).join('\n');
  writeFileSync(o(`../${ra}`), `${dau}\n\n${muc}\n\n${than.join('\n\n')}\n`);
  console.log(ra, `${than.length}/${NGUOI.length} phần`, thieu.length ? `thiếu: ${thieu.join(', ')}` : 'đủ');
}

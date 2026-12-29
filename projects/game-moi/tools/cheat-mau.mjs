// Sinh bản lưu mẫu cho bảng cheat (GD-159): máy chơi đi hết chương, mỗi mốc giữ lại ván lúc đó.
// Chạy lại khi đổi dạng bản lưu hay bộ số chương 1: node tools/cheat-mau.mjs
import { writeFileSync } from 'node:fs';
import { choiHetChuong } from '../greybox-web/test/choi-chuong.mjs';
import { MOC_NHAY } from '../greybox-web/src/tools/cheat.mjs';

const { diem } = await choiHetChuong(12);
const dong = MOC_NHAY.map(({ mau }) => {
  if (!diem[mau]) throw new Error(`máy chơi không đi qua mốc ${mau}`);
  return `  ${JSON.stringify(mau)}: ${JSON.stringify(diem[mau].game)},`;
});
writeFileSync(new URL('../greybox-web/src/tools/cheat-mau.mjs', import.meta.url),
  `// Sinh bằng tools/cheat-mau.mjs, không sửa tay.\nexport const MAU = {\n${dong.join('\n')}\n};\n`);
console.log(`đã ghi ${dong.length} mốc`);
process.exit(0);

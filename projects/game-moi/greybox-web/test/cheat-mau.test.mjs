// Bảng cheat (GD-159): từ mỗi mốc nhảy tới, máy chơi đi tiếp được tới mốc kế.
import { test, assert } from './khung.mjs';
import { choiHetChuong, duModule } from './choi-chuong.mjs';
import { docBanLuu } from '../src/game/index.mjs';
import { MOC_NHAY } from '../src/tools/cheat.mjs';
import { MAU } from '../src/tools/cheat-mau.mjs';

const ten = 'từ mỗi mốc của bảng cheat, máy chơi đi tiếp được tới mốc kế';
if (duModule(ten)) {
  test(ten, async () => {
    for (let i = 0; i + 1 < MOC_NHAY.length; i++) {
      const [{ mau }, ke] = [MOC_NHAY[i], MOC_NHAY[i + 1]];
      const g = docBanLuu(JSON.stringify(MAU[mau]));
      const { diem } = await choiHetChuong(12, { tu: { luu: JSON.stringify(g), game: g, tick: 0, nhatKy: [], soPhienVan: 0 }, den: ke.mau });
      assert.ok(diem[ke.mau], `từ ${MOC_NHAY[i].ten} không tới được ${ke.ten}`);
    }
  });
}

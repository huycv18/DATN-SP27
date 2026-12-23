// Chơi nửa đầu chương 1 hai lượt trong cùng tiến trình. Nửa sau chơi lại ở choi.test.mjs.
import { test, assert, khoaNgauNhien } from './khung.mjs';
import { GIUA, choiHetChuong, duModule } from './choi-chuong.mjs';

const TEN = 'cùng seed ra cùng kết quả: nửa đầu, từ Chơi mới tới lúc mua van';
if (duModule(TEN)) {
  test(TEN, async () => {
    const nuaDau = () => khoaNgauNhien(() => choiHetChuong(12, { den: GIUA }));
    const dau = await nuaDau();
    assert.ok(dau.diem[GIUA], 'chưa tới lúc mua van');
    assert.deepEqual((await nuaDau()).diem, dau.diem);
  });
}

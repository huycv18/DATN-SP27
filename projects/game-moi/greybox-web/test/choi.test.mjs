// Chơi hết chương 1, đủ chín mốc, rồi chơi lại nửa sau trong cùng tiến trình. Nửa đầu chơi lại ở choi-lai.test.mjs.
import { test, assert, khoaNgauNhien } from './khung.mjs';
import { MOC, GIUA, choiHetChuong, duModule } from './choi-chuong.mjs';

const TEN = {
  toi: 'Chơi mới tới lắp xong động cơ, không kẹt ở bước nào',
  lai: 'cùng seed ra cùng kết quả: nửa sau, từ lúc mua van',
  moi: 'Chơi mới sau khi hết chương không dính gì của lượt trước',
};
if (Object.values(TEN).map(duModule).every(Boolean)) {
  let dau;
  test(TEN.toi, async () => {
    dau = await khoaNgauNhien(() => choiHetChuong(12));
    assert.deepEqual(MOC.filter((m) => !dau.ket.game.milestones[m]), []);
    if (process.env.NHAT_KY) console.log(dau.ket.nhatKy.join('\n'), '\nphiên để mua van:', dau.ket.soPhienVan, 'ngày:', dau.ket.game.day);
  });
  test(TEN.lai, async () => {
    assert.ok(dau, 'ca trước chưa xong');
    const sau = await khoaNgauNhien(() => choiHetChuong(12, { tu: dau.diem[GIUA] }));
    assert.deepEqual(sau.ket, dau.ket);
    assert.deepEqual(Object.keys(sau.diem), ['hạ Scrapmaw', 'có lõi', 'C1.9']);
    for (const nhan of Object.keys(sau.diem)) assert.deepEqual(sau.diem[nhan], dau.diem[nhan], nhan);
  });
  test(TEN.moi, async () => {
    assert.ok(dau, 'ca đầu chưa xong');
    const { diem } = await khoaNgauNhien(() => choiHetChuong(12, { den: 'C1.4' }));
    assert.deepEqual(diem['C1.4'], dau.diem['C1.4']);
  });
}

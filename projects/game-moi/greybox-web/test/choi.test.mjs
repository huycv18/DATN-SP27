// Máy chơi đi từ Chơi mới tới hết chương 1 bằng phím, chuột và thao tác ở trạm (Dev 4, GD-096).
// Không đường tắt: tiền van kiếm bằng phiên bán, Scrapmaw đánh bằng phím chuột.
// Qua mỗi mốc thì bỏ thế giới đang chạy, dựng thế giới mới và Chơi tiếp từ bản lưu (tắt trang mở lại).
import { test, cho, assert, khoaNgauNhien } from './khung.mjs';
import { existsSync } from 'node:fs';

const TEN = { toi: 'Chơi mới tới lắp xong động cơ, không kẹt ở bước nào', lai: 'cùng seed ra cùng kết quả' };
const thieu = ['game', 'gear', 'creature'].filter((n) => !existsSync(new URL(`../src/${n}/index.mjs`, import.meta.url)));
const { MODULE_ORDER, createWorld } = await import('../src/core/world.mjs');
const thieuBuoc = ['game', 'gear', 'creature'].filter((n) => !MODULE_ORDER.includes(n));

if (thieu.length || thieuBuoc.length) {
  for (const t of Object.values(TEN)) cho(t, thieu.length ? `chờ src/${thieu.join(', src/')}` : `chờ Dev 1: MODULE_ORDER thiếu ${thieuBuoc.join(', ')}`);
} else {
  const { DU_LIEU } = await import('./du-lieu/kich-ban.mjs');
  const game = await import('../src/game/index.mjs');
  const { taoBot, banHang, taoNguoiChoi } = await import('./bot.mjs');
  const { planMenu, products } = await import('../src/trade/menu.mjs');
  const MOC = ['C1.1', 'C1.2', 'C1.3', 'C1.4', 'C1.5', 'C1.6', 'C1.7', 'C1.8', 'C1.9'];

  async function choiHetChuong(seed) {
    let { w, ctx, toi, giuE, buoc } = taoBot(await createWorld(DU_LIEU, { seed: 0 }));
    const kho = game.khoBoNho();
    assert.equal(game.choiMoi(ctx, { seed, kho }).ok, true);
    let g = ctx.game;
    const nhatKy = [];
    let dangBay, thieuGi, veTram, lam, lay, vet, cuu, quaCua, danhBoss, menuTot;
    const nguoiMoi = () => ({ dangBay, thieuGi, veTram, lam, lay, vet, cuu, quaCua, danhBoss, menuTot } = taoNguoiChoi({ ctx, toi, giuE, buoc }, game, { planMenu, products }));
    nguoiMoi();
    const sach = (x) => JSON.parse(JSON.stringify(x));
    const daCo = () => MOC.filter((m) => g.milestones[m]);
    let tickCu = 0;
    // Tắt trang rồi mở lại: thế giới mới hoàn toàn, chỉ còn bản lưu.
    const moLai = async (nhan) => {
      const truoc = sach(g);
      tickCu += ctx.tick;
      ({ w, ctx, toi, giuE, buoc } = taoBot(await createWorld(DU_LIEU, { seed: 0 })));
      const r = game.choiTiep(ctx, { kho });
      assert.equal(r.ok, true, `${nhan}: ${r.lyDo}`);
      g = ctx.game;
      nguoiMoi();
      if (truoc.where === 'station') assert.deepEqual(sach(g), truoc, `${nhan}: mở lại khác bản đang chơi`);
      assert.equal(g.where, 'station', `${nhan}: mở lại không về trạm`);
      nhatKy.push(`mở lại ${nhan}: ngày ${g.day}, ${g.phase}, mốc ${daCo().join(' ')}`);
    };

    // Một chuyến theo việc đang làm. Hết pha đi được thì ngủ.
    const chuyen = (viec) => {
      if (!game.kiemXuatPhat(ctx).ok) assert.equal(game.ngu(ctx).ok || (game.boQua(ctx).ok && game.ngu(ctx).ok), true, `không xuất phát cũng không ngủ được (${g.phase}, ${game.kiemXuatPhat(ctx).lyDo})`);
      assert.equal(game.xuatPhat(ctx).ok, true);
      buoc();
      viec();
      if (dangBay()) veTram();
      if (g.pendingKeep) game.giuMot(ctx, 0);
      nhatKy.push(`chuyến ${g.tripIndex}: ${g.lastResult.outcome}, ${w.ctx.tick} bước, ${g.lastResult.stacks.map((s) => `${s.itemId}x${s.qty}`).join(' ')}`);
    };

    const toiKhiDu = (congThuc, xong) => {
      for (let n = 0; n < 14; n++) {
        if (xong().ok) return;
        chuyen(() => lay(congThuc));
      }
      assert.fail(`14 chuyến vẫn chưa đủ cho ${congThuc}: ${JSON.stringify([...thieuGi(congThuc)])}\n${nhatKy.join('\n')}`);
    };

    const denToi = () => {
      for (let n = 0; n < 6 && g.phase !== 'evening'; n++) {
        if (g.phase === 'sleep') game.ngu(ctx);
        else if (g.phase === 'morning') chuyen(vet);
        else chuyen(vet);
      }
      assert.equal(g.phase, 'evening');
    };
    const phien = (menu) => {
      denToi();
      const chon = menu ?? menuTot();
      const r = game.moPhien(ctx, chon);
      assert.equal(r.ok, true, `${r.lyDo}: ${JSON.stringify(chon)}`);
      banHang(w);
      assert.equal(g.where, 'station', 'phiên không tự đóng');
      nhatKy.push(`phiên ngày ${g.day}: ${g.lastTrade.tally} Tally, ví ${g.tally}`);
    };

    await moLai('C1.1');
    toiKhiDu('RPR-KH04', () => game.sua(ctx, 'KH04'));
    assert.ok(g.milestones['C1.2']);
    await moLai('C1.2');
    // Tắt trang giữa chuyến: bỏ chuyến, vẫn chơi tiếp được.
    if (!game.kiemXuatPhat(ctx).ok) game.ngu(ctx);
    assert.equal(game.xuatPhat(ctx).ok, true);
    buoc();
    await moLai('giữa chuyến');
    for (let n = 0; n < 3 && !g.milestones['C1.4']; n++) chuyen(() => cuu('POD-INGRID'));
    assert.ok(g.milestones['C1.4'], `chưa cứu được Ingrid\n${nhatKy.join('\n')}`);
    await moLai('C1.4');
    toiKhiDu('RPR-KH05', () => game.sua(ctx, 'KH05'));
    await moLai('C1.5');
    toiKhiDu('RCP-205', () => game.che(ctx, 'RCP-205'));
    assert.equal(g.equipment['TOL-401'], 1);
    for (let n = 0; n < 3 && !g.milestones['C1.6']; n++) chuyen(() => cuu('POD-LINH'));
    assert.ok(g.milestones['C1.6'], `chưa cứu được Linh\n${nhatKy.join('\n')}`);
    await moLai('C1.6');

    toiKhiDu('RPR-KH06', () => game.sua(ctx, 'KH06'));
    toiKhiDu('RPR-KH07', () => game.sua(ctx, 'KH07'));
    assert.ok(g.milestones['C1.7']);
    await moLai('C1.7');
    phien([{ key: 'CGO-101', qty: 1 }]);
    assert.ok(g.milestones['C1.8']);
    await moLai('C1.8');

    // Vật liệu động cơ trước, rồi mới bán lấy tiền van.
    toiKhiDu([{ itemId: 'RES-101', qty: 24 }, { itemId: 'RES-103', qty: 16 }], () => {
      if (!game.kiemChe(ctx, 'RCP-101', 8).ok || !game.kiemChe(ctx, 'RCP-103', 8).ok) return { ok: false };
      game.che(ctx, 'RCP-101', 8);
      return game.che(ctx, 'RCP-103', 8);
    });
    const gia = ctx.c1.ShopEntry.find((e) => e.ShopEntryID === 'SHP-01').PriceAmount;
    const phienDau = g.flags.soPhien ?? 0;
    for (let n = 0; n < 12 && g.tally < Number(gia); n++) phien();
    assert.ok(g.tally >= Number(gia), `12 phiên chưa đủ ${gia} Tally\n${nhatKy.join('\n')}`);
    const soPhienVan = g.flags.soPhien - phienDau;
    assert.equal(game.mua(ctx, 'SHP-01').ok, true);
    await moLai('mua van');

    for (let n = 0; n < 6 && !g.flags.bossDown; n++) chuyen(danhBoss);
    assert.ok(g.flags.bossDown, `6 chuyến chưa hạ được Scrapmaw\n${nhatKy.join('\n')}`);
    await moLai('hạ Scrapmaw');
    for (let n = 0; n < 3 && !game.coTrongKho(ctx, 'SMP-191'); n++) {
      chuyen(() => {
        assert.ok(quaCua('cinder'), 'không vào được Cinder');
        const loi = ctx.map.nodes.find((x) => x.id === 'BS-1:LOOT');
        assert.ok(loi, 'không thấy lõi Scrapmaw trên map');
        assert.ok(lam(loi), 'không nhặt được lõi');
        quaCua('wake');
      });
    }
    assert.equal(game.coTrongKho(ctx, 'SMP-191'), 1, `chưa đem được lõi về\n${nhatKy.join('\n')}`);
    await moLai('có lõi');
    const lap = game.sua(ctx, 'ENG1');
    assert.equal(lap.ok, true, lap.lyDo);
    assert.ok(g.milestones['C1.9']);
    assert.equal(game.xemHetChuong(ctx).ok, true);
    await moLai('C1.9');
    // Hết chương vẫn chơi tiếp được.
    chuyen(vet);
    assert.deepEqual(game.docBanLuu(kho.doc()), sach(g));
    return { game: sach(g), tick: tickCu + ctx.tick, soPhienVan, nhatKy };
  }

  let dau;
  test(TEN.toi, async () => {
    dau = await khoaNgauNhien(() => choiHetChuong(12));
    assert.deepEqual(MOC.filter((m) => !dau.game.milestones[m]), []);
    if (process.env.NHAT_KY) console.log(dau.nhatKy.join('\n'), '\nphiên để mua van:', dau.soPhienVan, 'ngày:', dau.game.day);
  });
  test(TEN.lai, async () => {
    assert.ok(dau, 'ca trước chưa xong');
    assert.deepEqual(await khoaNgauNhien(() => choiHetChuong(12)), dau);
  });
}

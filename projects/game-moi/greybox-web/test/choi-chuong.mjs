// Máy chơi đi từ Chơi mới tới hết chương 1 bằng phím, chuột và thao tác ở trạm (Dev 4, GD-096).
// Không đường tắt: tiền van kiếm bằng phiên bán, Scrapmaw đánh bằng phím chuột.
// Qua mỗi mốc thì bỏ thế giới đang chạy, dựng thế giới mới và Chơi tiếp từ bản lưu (tắt trang mở lại).
// Dùng chung cho choi.test.mjs và choi-lai.test.mjs, tách hai file để chạy song song.
// Mỗi lần mở lại chỉ còn bản lưu, nên so "cùng seed ra cùng kết quả" được theo từng nửa, cắt ở mốc GIUA.
import { cho, assert, docJson } from './khung.mjs';
import { existsSync } from 'node:fs';

const CAN = ['game', 'gear', 'creature'];
const thieu = CAN.filter((n) => !existsSync(new URL(`../src/${n}/index.mjs`, import.meta.url)));
const { MODULE_ORDER, createWorld } = await import('../src/core/world.mjs');
const thieuBuoc = CAN.filter((n) => !MODULE_ORDER.includes(n));

// Thiếu module thì ghi CHỜ cho phép kiểm này và trả false.
export function duModule(ten) {
  if (!thieu.length && !thieuBuoc.length) return true;
  cho(ten, thieu.length ? `chờ src/${thieu.join(', src/')}` : `chờ Dev 1: MODULE_ORDER thiếu ${thieuBuoc.join(', ')}`);
  return false;
}

const du = !thieu.length && !thieuBuoc.length;
const { DU_LIEU: DONG_BANG } = du ? await import('./du-lieu/kich-ban.mjs') : {};
// Bản đóng băng có trước trụ cắm nguồn: thêm đúng vật đó từ map đang dùng, không có thì D1 không mở được.
const DU_LIEU = du && { ...DONG_BANG, CinderScene: { ...DONG_BANG.CinderScene, Walls: [...DONG_BANG.CinderScene.Walls, docJson('../ban-giao/greybox-web/greybox-map.json').CinderScene.Walls.find((w) => w.ObstacleID === 'SOCKET-D1')] } };
const goc = du ? await import('../src/game/index.mjs') : null;
const { toiPhong } = du ? await import('../src/tram/index.mjs') : {};
// Việc ở trạm phải đi bộ tới đúng phòng rồi bấm E, như người chơi (đợt 27).
const PHONG_CHE = 'KH05';
const taoGame = (w) => {
  const { ctx } = w;
  let mo = null;
  ctx.events.on('tram:mo', ({ id }) => { mo = id; });
  const den = (id) => {
    if (ctx.game?.where !== 'station') return;
    w.step({});
    mo = null;
    assert.ok(toiPhong(ctx, id), `không có đường tới ${id}`);
    let n = 0;
    while (ctx.tram.duong.length && n++ < 400) w.step({ runHeld: true }); // bật chạy, đi bộ thì phòng xa quá 8 giây (GD-161)
    w.step({ interact: true });
    assert.equal(mo, id, `đi bộ tới ${id} mà E không mở`);
  };
  const o = (ten, phong) => (c, ...a) => { den(typeof phong === 'function' ? phong(...a) : phong); return goc[ten](c, ...a); };
  return {
    ...goc, sua: o('sua', (id) => id), xuatPhat: o('xuatPhat', 'cuakhi'), ngu: o('ngu', 'ngu'), boQua: o('boQua', 'ngu'),
    che: o('che', PHONG_CHE), mua: o('mua', 'KH06'), moPhien: o('moPhien', 'KH07'),
  };
};
const { taoBot, banHang, taoNguoiChoi } = du ? await import('./bot.mjs') : {};
const { planMenu, products } = du ? await import('../src/trade/menu.mjs') : {};
export const MOC = ['C1.1', 'C1.2', 'C1.3', 'C1.4', 'C1.5', 'C1.6', 'C1.7', 'C1.8', 'C1.9'];

export const GIUA = 'mua van';

// tu: điểm mở lại (diem[...] của một lượt trước) để chơi tiếp từ đó. den: 'C1.4' hoặc GIUA thì dừng ở điểm đó.
// Trả { ket, diem }: ket là kết quả cuối (null nếu dừng sớm), diem là trạng thái sau mỗi lần mở lại.
// duLieu: mặc định là bản đóng băng. gan(w): gọi sau mỗi lần dựng thế giới, để gắn phép soát.
const DUNG = Symbol('dừng ở điểm den');
export async function choiHetChuong(seed, chon = {}) {
  const diem = {};
  try { return await choi(seed, diem, chon); } catch (e) { if (e !== DUNG) throw e; return { ket: null, diem }; }
}
async function choi(seed, diem, { tu = null, den = null, duLieu = DU_LIEU, gan = () => {} }) {
  const dung = async () => { const w = await createWorld(duLieu, { seed: 0 }); gan(w); return taoBot(w); };
  let { w, ctx, toi, giuE, buoc } = await dung();
  let game = taoGame(w);
  const kho = game.khoBoNho(tu?.luu);
  const vao = tu ? game.choiTiep(ctx, { kho }) : game.choiMoi(ctx, { seed, kho });
  assert.equal(vao.ok, true, vao.lyDo);
  let g = ctx.game;
  const nhatKy = [...(tu?.nhatKy ?? [])];
  let soPhienVan = tu?.soPhienVan;
  let dangBay, thieuGi, veTram, lam, lay, vet, cuu, quaCua, danhBoss, menuTot;
  const nguoiMoi = () => ({ dangBay, thieuGi, veTram, lam, lay, vet, cuu, quaCua, danhBoss, menuTot } = taoNguoiChoi({ ctx, toi, giuE, buoc }, game, { planMenu, products }));
  nguoiMoi();
  const sach = (x) => JSON.parse(JSON.stringify(x));
  const daCo = () => MOC.filter((m) => g.milestones[m]);
  let tickCu = tu?.tick ?? 0;
  if (tu) assert.deepEqual(sach(g), tu.game, 'chơi tiếp khác điểm đã lưu');
  // Tắt trang rồi mở lại: thế giới mới hoàn toàn, chỉ còn bản lưu.
  const moLai = async (nhan) => {
    const truoc = sach(g);
    tickCu += ctx.tick;
    ({ w, ctx, toi, giuE, buoc } = await dung());
    game = taoGame(w);
    const r = game.choiTiep(ctx, { kho });
    assert.equal(r.ok, true, `${nhan}: ${r.lyDo}`);
    g = ctx.game;
    nguoiMoi();
    if (truoc.where === 'station') assert.deepEqual(sach(g), truoc, `${nhan}: mở lại khác bản đang chơi`);
    assert.equal(g.where, 'station', `${nhan}: mở lại không về trạm`);
    nhatKy.push(`mở lại ${nhan}: ngày ${g.day}, ${g.phase}, mốc ${daCo().join(' ')}`);
    diem[nhan] = { luu: kho.doc(), game: sach(g), tick: tickCu, soPhienVan, nhatKy: [...nhatKy] };
    if (nhan === den) throw DUNG;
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
      else chuyen(() => {
        if (g.milestones['C1.7']) lay('RCP-615');
        vet();
      });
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

  // Mỗi bước chỉ làm khi ván chưa qua bước đó, nên chơi tiếp được từ bản lưu ở bất kỳ mốc nào (bảng cheat, GD-159).
  if (!tu) await moLai('C1.1');
  if (!g.milestones['C1.2']) {
    toiKhiDu('RPR-KH04', () => game.sua(ctx, 'KH04'));
    assert.ok(g.milestones['C1.2']);
    await moLai('C1.2');
  }
  // Sửa neo là tối: đơn đầu bán ngay ở cảng tạm, trước khi đi cứu ai (GD-166).
  if (!g.milestones['C1.8']) {
    phien([{ key: 'CGO-101', qty: 1 }]);
    assert.ok(g.milestones['C1.8']);
    await moLai('C1.8');
  }
  if (!g.milestones['C1.4']) {
    // Tắt trang giữa chuyến: bỏ chuyến, vẫn chơi tiếp được.
    if (!tu) {
      if (!game.kiemXuatPhat(ctx).ok) game.ngu(ctx);
      assert.equal(game.xuatPhat(ctx).ok, true);
      buoc();
      await moLai('giữa chuyến');
    }
    for (let n = 0; n < 3 && !g.milestones['C1.4']; n++) chuyen(() => cuu('POD-INGRID'));
    assert.ok(g.milestones['C1.4'], `chưa cứu được Ingrid\n${nhatKy.join('\n')}`);
    await moLai('C1.4');
  }
  if (!g.rooms.KH05) {
    toiKhiDu('RPR-KH05', () => game.sua(ctx, 'KH05'));
    await moLai('C1.5');
  }
  if (!g.milestones['C1.6']) {
    if (!g.equipment['TOL-401']) toiKhiDu('RCP-205', () => game.che(ctx, 'RCP-205'));
    assert.equal(g.equipment['TOL-401'], 1);
    for (let n = 0; n < 3 && !g.milestones['C1.6']; n++) chuyen(() => cuu('POD-LINH'));
    assert.ok(g.milestones['C1.6'], `chưa cứu được Linh\n${nhatKy.join('\n')}`);
    await moLai('C1.6');
  }
  if (!g.milestones['C1.7']) {
    if (!g.rooms.KH06) toiKhiDu('RPR-KH06', () => game.sua(ctx, 'KH06'));
    if (!g.rooms.KH07) toiKhiDu('RPR-KH07', () => game.sua(ctx, 'KH07'));
    assert.ok(g.milestones['C1.7']);
    await moLai('C1.7');
  }

  if (!g.rooms.ENG1 && !game.coTrongKho(ctx, 'ENG-101')) {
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
    soPhienVan = g.flags.soPhien - phienDau;
    assert.equal(game.mua(ctx, 'SHP-01').ok, true);
    await moLai(GIUA);
  }

  if (!g.flags.bossDown) {
    for (let n = 0; n < 6 && !g.flags.bossDown; n++) chuyen(danhBoss);
    assert.ok(g.flags.bossDown, `6 chuyến chưa hạ được Scrapmaw\n${nhatKy.join('\n')}`);
    await moLai('hạ Scrapmaw');
  }
  if (!g.milestones['C1.9']) {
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
  }
  // Hết chương vẫn chơi tiếp được.
  chuyen(vet);
  assert.deepEqual(game.docBanLuu(kho.doc()), sach(g));
  return { ket: { game: sach(g), tick: tickCu + ctx.tick, soPhienVan, nhatKy }, diem };
}

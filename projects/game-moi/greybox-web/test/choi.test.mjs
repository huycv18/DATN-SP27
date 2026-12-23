// Máy chơi đi từ Chơi mới tới hết chương 1 bằng phím, chuột và thao tác ở trạm (Dev 4).
// Hai đường tắt, ghi ở chỗ dùng: tiền mua van (thật thì phải qua nhiều phiên) và trận Scrapmaw (test/driftlife.test.mjs chấm trận).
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
  const { taoBot, banHang } = await import('./bot.mjs');

  async function choiHetChuong(seed) {
    const bot = taoBot(await createWorld(DU_LIEU, { seed: 0 }));
    const { w, ctx, toi, giuE, buoc } = bot;
    const kho = game.khoBoNho();
    assert.equal(game.choiMoi(ctx, { seed, kho }).ok, true);
    const g = ctx.game;
    const nhatKy = [];

    const dangBay = () => ctx.trip.state === 'flying' || ctx.trip.state === 'ready';
    const can = (id) => (Array.isArray(id) ? id : game.congThuc(ctx, id).inputs);
    // Còn thiếu gì cho công thức đang nhắm, tính cả đồ đang nằm trong Cargo.
    const thieuGi = (id) => new Map(can(id)
      .map((i) => [i.itemId, i.qty - game.coTrongKho(ctx, i.itemId) - (ctx.cargo?.stacks.find((s) => s.itemId === i.itemId)?.qty ?? 0)])
      .filter(([, n]) => n > 0));

    const phaiVe = () => {
      const c = ctx.map.corridor;
      const xa = Math.hypot((c.minX + c.maxX) / 2 - ctx.player.x, (c.minZ + c.maxZ) / 2 - ctx.player.z);
      return ctx.player.oxygen < (xa / 6) * 1.6 + 60;
    };
    const veTram = () => {
      const c = ctx.map.corridor;
      // Chuyến chưa ra khỏi Corridor lần nào thì chưa có nút về: bước ra rồi quay lại.
      if (ctx.player.x <= c.maxX) toi(c.maxX + 3, (c.minZ + c.maxZ) / 2, { r: 1, han: 30 });
      toi((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2, { r: 1.2, han: 150 });
      for (let n = 0; n < 100 && dangBay(); n++) buoc({ interact: n % 10 === 5, brake: true });
    };

    const nhatDoRoi = (chiLay) => {
      for (const d of (ctx.drops ?? []).filter((x) => x.scene === (ctx.map.scene ?? 'wake') && x.stack && chiLay.has(x.stack.itemId))) {
        if (!toi(d.x, d.z, { r: 0.8, han: 20 })) continue;
        buoc({ brake: true });
        buoc({ interact: true, brake: true });
      }
    };

    // Một node: nhặt tay, giữ E mở hòm, hay khoan.
    const lam = (n) => {
      if (!toi(n.x, n.z, { r: n.kind === 'Node' ? 1.4 : 0.8, han: 60 })) return false;
      if (n.kind === 'Loose') {
        buoc({ brake: true });
        buoc({ interact: true, brake: true });
      } else if (n.kind === 'Container') {
        giuE(() => n.done, 5);
      } else {
        for (let k = 0; k < 600 && !n.done && dangBay(); k++) {
          buoc({ brake: true, slot: 2, aimX: n.x, aimZ: n.z, aimActive: true, fireHeld: true, fire: k === 0 });
        }
      }
      return n.done;
    };

    const lay = (congThuc) => {
      const boQua = new Set();
      while (dangBay() && !phaiVe()) {
        const t = thieuGi(congThuc);
        if (!t.size) break;
        const p = ctx.player;
        const ung = ctx.map.nodes
          .filter((n) => !n.done && !boQua.has(n.id) && (n.kind !== 'Node' || n.toolTag === 'Mineral') && n.loot?.some((l) => t.has(l.itemId)))
          .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
        if (!ung.length) break;
        if (!lam(ung[0])) boQua.add(ung[0].id);
        nhatDoRoi(t);
      }
    };

    // Vào Cinder, móc buồng, đưa về B1, ra ngoài.
    const cuu = (podId) => {
      const vao = ctx.map.portals.find((c) => c.to === 'cinder');
      toi((vao.minX + vao.maxX) / 2, (vao.minZ + vao.maxZ) / 2, { r: 0.6, han: 90 });
      assert.ok(giuE(() => ctx.map.scene === 'cinder'), `không vào được Cinder, còn ${ctx.player.oxygen.toFixed(0)} Oxy`);
      const pod = ctx.tow.pods.find((x) => x.id === podId);
      assert.ok(pod && !pod.delivered, `không có ${podId}`);
      assert.ok(toi(pod.x, pod.z, { r: 1.5, han: 90 }), `không tới được ${podId}`);
      assert.ok(giuE(() => ctx.tow.attachedId === podId), `không móc được ${podId}`);
      const b1 = ctx.map.beacons.find((b) => b.id === 'B1');
      toi(b1.x - 2.5, b1.z - 1.5, { r: 0.6, han: 90, xong: () => pod.delivered });
      assert.ok(pod.delivered, `${podId} chưa về tới B1`);
      const ra = ctx.map.portals.find((c) => c.to === 'wake');
      toi((ra.minX + ra.maxX) / 2, (ra.minZ + ra.maxZ) / 2, { r: 0.6, han: 60 });
      giuE(() => ctx.map.scene !== 'cinder');
    };

    // Một chuyến theo việc đang làm. Hết pha đi được thì ngủ.
    const chuyen = (viec) => {
      if (!game.kiemXuatPhat(ctx).ok) assert.equal(game.ngu(ctx).ok || (game.boQua(ctx).ok && game.ngu(ctx).ok), true, 'không xuất phát cũng không ngủ được');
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

    toiKhiDu('RPR-KH04', () => game.sua(ctx, 'KH04'));
    assert.ok(g.milestones['C1.2']);
    for (let n = 0; n < 3 && !g.milestones['C1.4']; n++) chuyen(() => cuu('POD-INGRID'));
    assert.ok(g.milestones['C1.4'], `chưa cứu được Ingrid\n${nhatKy.join('\n')}`);
    toiKhiDu('RPR-KH05', () => game.sua(ctx, 'KH05'));
    toiKhiDu('RCP-205', () => game.che(ctx, 'RCP-205'));
    assert.equal(g.equipment['TOL-401'], 1);
    for (let n = 0; n < 3 && !g.milestones['C1.6']; n++) chuyen(() => cuu('POD-LINH'));
    assert.ok(g.milestones['C1.6'], `chưa cứu được Linh\n${nhatKy.join('\n')}`);

    // Đợt B: sửa liên lạc và cảng, giao đơn hướng dẫn, một phiên thường.
    toiKhiDu('RPR-KH06', () => game.sua(ctx, 'KH06'));
    toiKhiDu('RPR-KH07', () => game.sua(ctx, 'KH07'));
    assert.ok(g.milestones['C1.7']);
    const denToi = () => {
      for (let n = 0; n < 4 && g.phase !== 'evening'; n++) {
        if (g.phase === 'sleep') game.ngu(ctx);
        else if (g.phase === 'morning') chuyen(() => {});
        else game.boQua(ctx);
      }
      assert.equal(g.phase, 'evening');
    };
    const phien = (menu) => {
      denToi();
      const r = game.moPhien(ctx, menu);
      assert.equal(r.ok, true, r.lyDo);
      banHang(w);
      assert.equal(g.where, 'station', 'phiên không tự đóng');
    };
    phien([{ key: 'CGO-101', qty: 1 }]);
    assert.ok(g.milestones['C1.8']);
    toiKhiDu([{ itemId: 'RES-101', qty: 8 }], () => game.keHoach(ctx, [{ itemId: 'RES-101', qty: 8 }]).thieu.length ? { ok: false } : { ok: true });
    const vi = g.tally;
    phien([{ key: 'CGO-101', qty: 2 }]);
    assert.equal(g.tally, vi + g.lastTrade.tally);
    assert.ok(g.lastTrade.tally > 0, 'phiên thường không bán được gì');

    // Đợt C: vật liệu, van, lõi Scrapmaw, lắp động cơ.
    toiKhiDu([{ itemId: 'RES-101', qty: 24 }, { itemId: 'RES-103', qty: 16 }], () => {
      if (!game.kiemChe(ctx, 'RCP-101', 8).ok || !game.kiemChe(ctx, 'RCP-103', 8).ok) return { ok: false };
      game.che(ctx, 'RCP-101', 8);
      return game.che(ctx, 'RCP-103', 8);
    });
    g.tally = 2000; // đường tắt: tiền van
    assert.equal(game.mua(ctx, 'SHP-01').ok, true);
    g.flags.bossDown = true; // đường tắt: boss đã hạ, lõi chưa đem về
    for (let n = 0; n < 3 && !game.coTrongKho(ctx, 'SMP-191'); n++) {
      chuyen(() => {
        const cong = (dich) => ctx.map.portals.find((c) => c.to === dich);
        const vao = cong('cinder');
        toi((vao.minX + vao.maxX) / 2, (vao.minZ + vao.maxZ) / 2, { r: 0.6, han: 90 });
        assert.ok(giuE(() => ctx.map.scene === 'cinder'), 'không vào được Cinder');
        const loi = ctx.map.nodes.find((x) => x.id === 'BS-1:LOOT');
        assert.ok(loi, 'không thấy lõi Scrapmaw trên map');
        assert.ok(lam(loi), 'không nhặt được lõi');
        const ra = cong('wake');
        toi((ra.minX + ra.maxX) / 2, (ra.minZ + ra.maxZ) / 2, { r: 0.6, han: 90 });
        giuE(() => ctx.map.scene !== 'cinder');
      });
    }
    assert.equal(game.coTrongKho(ctx, 'SMP-191'), 1, `chưa đem được lõi về\n${nhatKy.join('\n')}`);
    const lap = game.sua(ctx, 'ENG1');
    assert.equal(lap.ok, true, lap.lyDo);
    assert.ok(g.milestones['C1.9']);
    assert.equal(game.xemHetChuong(ctx).ok, true);
    assert.deepEqual(game.docBanLuu(kho.doc()), JSON.parse(JSON.stringify(g)));
    return { game: JSON.parse(JSON.stringify(g)), tick: ctx.tick, nhatKy };
  }

  let dau;
  test(TEN.toi, async () => {
    dau = await khoaNgauNhien(() => choiHetChuong(12));
    assert.deepEqual(['C1.1', 'C1.2', 'C1.3', 'C1.4', 'C1.5', 'C1.6', 'C1.7', 'C1.8', 'C1.9'].filter((m) => !dau.game.milestones[m]), []);
  });
  test(TEN.lai, async () => {
    assert.ok(dau, 'ca trước chưa xong');
    assert.deepEqual(await khoaNgauNhien(() => choiHetChuong(12)), dau);
  });
}

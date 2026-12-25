// Mốc 2: một chuyến đi trọn qua Station Cinder với mọi module thật, chỉ bay bằng phím, rồi phát lại từ file số đo.
import { test, cho, assert, gan, khoaNgauNhien, napNeuCo } from './khung.mjs';

const CAN = ['params', 'map', 'hazard', 'player', 'metrics'];
const thieu = [];
for (const ten of CAN) if (!await napNeuCo(`src/${ten}/index.mjs`)) thieu.push(ten);

const TEN = {
  di: 'Cinder: ra khỏi trạm, vào Cinder, mở cửa, kéo buồng, ra ngoài, về Corridor',
  phat: 'Cinder: phát lại file chuyến có đổi cảnh ra đúng từng trường',
  thang: 'Cinder: bắt đầu trong Cinder, mở cửa trước bước đầu, phát lại đúng',
  seed: 'map ghép theo seed: file ghi seed, phát lại đúng',
};

if (thieu.length) {
  for (const t of Object.values(TEN)) cho(t, `chờ src/${thieu.join(', src/')}`);
} else {
  const { DU_LIEU } = await import('./du-lieu/kich-ban.mjs');
  const { createWorld } = await import('../src/core/world.mjs');
  const { phatLai } = await import('../src/metrics/phat-lai.mjs');
  const { ghiHoiHuong } = await import('../src/metrics/index.mjs');
  const { taoBot } = await import('./bot.mjs');
  const nhuFile = (v) => JSON.parse(JSON.stringify(v));

  const moChuyen = async () => taoBot(await createWorld(DU_LIEU, { seed: 0 }));

  const sanSang = async () => {
    const { ctx } = await createWorld(DU_LIEU, { seed: 0 });
    if (!ctx.map.portals?.length) return 'chờ Dev 3: map.portals';
    if (!ctx.tow) return 'chờ Dev 2: ctx.tow';
    return null;
  };
  const chuaCo = await sanSang();
  if (chuaCo) {
    for (const t of Object.values(TEN)) cho(t, chuaCo);
  } else {
    let tep;

    test(TEN.di, async () => {
      const c = await khoaNgauNhien(moChuyen);
      const { ctx, toi, giuE, buoc } = c;
      const cua = DU_LIEU.CinderEntrance[0];
      const giua = [(cua.EnterTrigger.Min[0] + cua.EnterTrigger.Max[0]) / 2, cua.EnterTrigger.Min[1] + 0.5];
      assert.ok(toi(...giua), `không tới được cửa Cinder, đang ở ${ctx.player.x.toFixed(1)}, ${ctx.player.z.toFixed(1)}`);
      assert.ok(giuE(() => ctx.map.scene === 'cinder'), 'giữ E không vào được Cinder');
      gan(ctx.player.x, DU_LIEU.CinderScene.PlayerStart[0], 0.2, 'chỗ hiện trong Cinder');
      const oxyVao = ctx.player.oxygen;
      assert.ok(oxyVao < ctx.player.oxygenMax, 'vào Cinder mà Oxy đầy lại');

      ghiHoiHuong(ctx, true); // phím H, để ca phát lại kiểm luôn trường này
      ghiHoiHuong(ctx, false);
      for (const d of ctx.map.doors) ctx.events.emit('door:open', { id: d.id });
      assert.ok(ctx.map.doors.every((d) => d.open), 'cửa không mở');
      const buong = ctx.tow.pods.find((p) => p.id === 'POD-INGRID');
      assert.ok(buong, 'không thấy buồng Ingrid');
      assert.ok(toi(buong.x, buong.z, { r: 1.2 }), 'không tới được buồng');
      assert.ok(giuE(() => ctx.tow.attachedId === buong.id), 'giữ E không móc được dây');
      const b1 = ctx.map.beacons.find((b) => b.id === 'B1');
      // Dây dài 3 u, bằng bán kính tiếp nhận: phải bay quá B1 thì buồng mới lọt vào.
      assert.ok(toi(b1.x - 2.5, b1.z - 1.5, { r: 0.6, xong: () => buong.delivered }) && buong.delivered, `buồng chưa về B1, đang ở ${buong.x.toFixed(1)}, ${buong.z.toFixed(1)}`);
      assert.equal(ctx.tow.attachedId, null);
      ctx.events.emit('tester:mark', { kind: 'return' });

      const ra = DU_LIEU.CinderScene.ExitTrigger;
      assert.ok(toi(ra.Max[0] - 0.4, (ra.Min[1] + ra.Max[1]) / 2, { r: 0.3 }), 'không tới được cửa ra');
      assert.ok(giuE(() => ctx.map.scene === 'wake'), 'giữ E không ra được');
      gan(ctx.player.x, cua.ReturnPosition[0], 0.5, 'chỗ hiện ở map ngoài');
      assert.ok(ctx.player.oxygen < oxyVao);

      assert.ok(toi(-2, 36, { r: 0.8 }), `không về được Corridor, đang ở ${ctx.player.x.toFixed(1)}, ${ctx.player.z.toFixed(1)}`);
      buoc({ interact: true });
      assert.equal(ctx.trip.state, 'extracted');

      tep = nhuFile(ctx.metrics.done.at(-1));
      assert.deepEqual(tep.sceneChanges.map((s) => s.to), ['cinder', 'wake']);
      assert.deepEqual([tep.endReason, tep.seed, tep.inputs.map.layout], ['corridor', null, 'fallback']);
      gan(tep.distanceU, c.do_.quang, 0.5, 'distanceU không kể quãng nhảy');
      assert.ok(c.do_.nhay > 100, 'bài thử không thấy cú nhảy nào');
      assert.ok(tep.returnDistanceU > 100 && tep.returnShortestU === null, 'bấm B trong Cinder thì không có quãng ngắn nhất');
      assert.equal(tep.inputs.commands.filter((l) => l.name === 'door:open').length, 3);
      assert.deepEqual(tep.headingChecks.map((h) => [h.covered, h.scene]), [[true, 'cinder'], [false, 'cinder']]);
    });

    const phatDung = async (f) => {
      assert.ok(f, 'chưa có file chuyến từ ca trước');
      const w = await khoaNgauNhien(() => phatLai(DU_LIEU, f));
      const lai = w.ctx.metrics.done.at(-1) ?? (await import('../src/metrics/index.mjs')).xuatChuyen(w.ctx);
      assert.deepEqual(nhuFile(lai), f);
    };

    test(TEN.phat, async () => {
      await phatDung(tep);
      // File cũ chưa có headingChecks vẫn phát lại được, số vẫn như cũ.
      const { headingChecks: _bo, ...cu } = tep;
      const w = await khoaNgauNhien(() => phatLai(DU_LIEU, cu));
      assert.deepEqual(nhuFile(w.ctx.metrics.done.at(-1)), { ...cu, headingChecks: [] });
    });

    test(TEN.thang, async () => {
      const c = await khoaNgauNhien(moChuyen);
      const { ctx, toi } = c;
      ctx.events.emit('map:request', { layout: 'cinder', seed: null });
      assert.equal(ctx.map.scene, 'cinder');
      ctx.events.emit('door:open', { id: 'D1' });
      assert.ok(toi(34, 16, { r: 1 }), 'mở D1 rồi mà không vào được C5');
      ctx.events.emit('trip:reset', {});
      const f = nhuFile(ctx.metrics.done.at(-1));
      assert.deepEqual([f.endReason, f.inputs.map.layout, f.sceneChanges], ['quit', 'cinder', []]);
      const w = await khoaNgauNhien(() => phatLai(DU_LIEU, f));
      const { xuatChuyen } = await import('../src/metrics/index.mjs');
      const lai = xuatChuyen(w.ctx);
      // Chuyến bỏ dở bằng R: bản phát lại dừng ở bước cuối, chưa có lệnh R, nên so phần đã bay.
      assert.deepEqual(nhuFile([lai.trail, lai.distanceU, lai.oxygenLeft, lai.collisions]), [f.trail, f.distanceU, f.oxygenLeft, f.collisions]);
    });

    test('Cửa D1: kích nguồn thì 0,8 giây sau cánh mới trượt, trượt được nửa mới hết chặn, kích lần hai không làm lại', async () => {
      const { truotCua } = await import('../src/map/index.mjs');
      const { ctx, buoc } = await moChuyen();
      ctx.events.emit('map:request', { layout: 'cinder', seed: null });
      const so = { SlideDelay: 0.8, SlideDuration: 0.4 };
      ctx.c1 = { ...ctx.c1, so: { ...ctx.c1?.so, PowerSocket: { c1: so } } };
      const d = ctx.map.doors.find((o) => o.id === 'D1');
      ctx.events.emit('door:open', { id: 'D1', by: 'socket' });
      const chay = (giay) => { for (let n = 0; n < Math.round(giay * 50); n++) buoc({}); return [d.open, Math.round(truotCua(d, so) * 10) / 10]; };
      assert.deepEqual(chay(0.78), [false, 0]);
      assert.deepEqual(chay(0.12), [false, 0.3]);
      ctx.events.emit('door:open', { id: 'D1', by: 'socket' });
      assert.deepEqual(chay(0.14), [true, 0.6]);
      assert.deepEqual(chay(0.5), [true, 1]);
      ctx.events.emit('trip:reset', {});
      assert.deepEqual([d.open, d.mo], [false, undefined]);
      ctx.events.emit('door:open', { id: 'D1' });
      assert.deepEqual([d.open, truotCua(d, so)], [true, 0], 'cửa đã mở từ trước thì mở ngay, không trượt');
    });

    test(TEN.seed, async () => {
      const c = await khoaNgauNhien(moChuyen);
      const { ctx, buoc } = c;
      ctx.events.emit('map:request', { layout: 'seed', seed: 7 });
      assert.equal(ctx.map.seed, 7);
      for (let n = 0; n < 400; n++) buoc({ moveX: 1, moveZ: n % 200 < 100 ? 0.4 : -0.4, dash: n % 150 === 0 });
      ctx.events.emit('trip:reset', {});
      const f = nhuFile(ctx.metrics.done.at(-1));
      assert.deepEqual([f.seed, f.inputs.map], [7, { layout: 'seed', seed: 7 }]);
      const w = await khoaNgauNhien(() => phatLai(DU_LIEU, f));
      assert.equal(w.ctx.map.seed, 7);
      const { xuatChuyen } = await import('../src/metrics/index.mjs');
      const lai = xuatChuyen(w.ctx);
      assert.deepEqual(nhuFile([lai.trail, lai.distanceU, lai.collisions]), [f.trail, f.distanceU, f.collisions]);
    });
  }
}

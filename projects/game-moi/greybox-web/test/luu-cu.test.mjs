// Bản lưu của bản chơi trước phải mở được ở bản sau (Artifact cập nhật liên tục).
// File trong du-lieu/luu/ đã đóng băng: rớt thì sửa cách đọc bản lưu, không tạo lại file.
import { readFileSync, readdirSync } from 'node:fs';
import { test, assert, docJson } from './khung.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { banHang } from './bot.mjs';

const DATA = { ...docJson('../ban-giao/greybox-web/greybox-map.json'), MapShape: docJson('../ban-giao/greybox-web/map-dang-a.json') };
const THU_MUC = new URL('./du-lieu/luu/', import.meta.url);
const FILE = readdirSync(THU_MUC).filter((f) => f.endsWith('.json')).sort();
const doc = (f) => readFileSync(new URL(f, THU_MUC), 'utf8');

// Mọi thứ có trong bản cũ phải còn nguyên. Bản mới được thêm trường.
function conNguyen(cu, moi, cho) {
  if (Array.isArray(cu)) {
    assert.ok(Array.isArray(moi) && moi.length === cu.length, `${cho}: danh sách đổi (${JSON.stringify(moi)})`);
    cu.forEach((v, i) => conNguyen(v, moi[i], `${cho}[${i}]`));
  } else if (cu && typeof cu === 'object') {
    assert.ok(moi && typeof moi === 'object', `${cho}: mất`);
    for (const [k, v] of Object.entries(cu)) conNguyen(v, moi[k], `${cho}.${k}`);
  } else assert.equal(moi, cu, `${cho}: ${JSON.stringify(cu)} thành ${JSON.stringify(moi)}`);
}

async function mo(chu) {
  const kho = game.khoBoNho(chu);
  const w = await createWorld(DATA, { seed: 1 });
  const r = game.choiTiep(w.ctx, { kho });
  assert.equal(r.ok, true, r.lyDo);
  return { w, ctx: w.ctx, g: w.ctx.game, kho };
}
const ok = (r) => assert.equal(r.ok, true, r.lyDo);

test('đủ bốn bản lưu mẫu, khóa lưu không đổi', () => {
  assert.equal(game.KHOA_LUU, 'novent.choi', 'đổi khóa là mất bản lưu đang có trong trình duyệt');
  for (const ten of ['ngay-1-sang', 'giua-chuong', 'toi-chuan-bi-ban', 'sau-scrapmaw']) {
    assert.ok(FILE.some((f) => f.endsWith(`-${ten}.json`)), `thiếu ${ten}`);
  }
});

for (const f of FILE) {
  test(`${f}: mở được, không mất đồ, Tally, RP hay mốc`, async () => {
    const chu = doc(f);
    const cu = JSON.parse(chu);
    const tt = game.tinhTrangLuu(game.khoBoNho(chu));
    assert.deepEqual(tt, { loai: 'co', day: cu.day, phase: cu.phase }, tt.lyDo);
    const { g, kho } = await mo(chu);
    conNguyen(cu, g, 'bản lưu');
    conNguyen(cu, JSON.parse(kho.doc()), 'bản ghi lại');
  });

  test(`${f}: chơi tiếp được sang pha sau, rồi tải lại vẫn đúng`, async () => {
    const chu = doc(f);
    const cu = JSON.parse(chu);
    const { w, ctx, g, kho } = await mo(chu);
    if (f.includes('sau-scrapmaw')) {
      ok(game.sua(ctx, 'ENG1'));
      assert.ok(g.milestones['C1.9'], 'lắp động cơ phải ra C1.9');
    }
    if (cu.phase === 'evening') {
      ok(game.moPhien(ctx, [{ key: 'CGO-101', qty: 1 }]));
      banHang(w);
      assert.deepEqual([g.where, g.phase], ['station', 'sleep']);
      assert.ok(g.tally >= cu.tally, `Tally ${cu.tally} thành ${g.tally}`);
      if (game.canhDau(ctx)) ok(game.xongCanh(ctx));
      const dem = game.ngu(ctx);
      ok(dem);
      if (dem.canh) { // khách VIP gọi lúc đi ngủ: xem cảnh rồi mới ngủ (GD-195)
        ok(game.xongCanh(ctx));
        ok(game.ngu(ctx));
      }
      assert.deepEqual([g.day, g.phase], [cu.day + 1, 'morning']);
    } else {
      const truoc = { ...g.storage.items };
      ok(game.xuatPhat(ctx));
      for (let i = 0; i < 50; i++) w.step({ moveX: 1 });
      assert.ok(ctx.player.oxygen > 0);
      // Thêm một món vào Cargo đang có: bình Oxy mang theo cũng nằm trong đó.
      ctx.cargo = { ...ctx.cargo, stacks: [...(ctx.cargo?.stacks ?? []), { itemId: 'RES-101', qty: 1, unitKg: 0.5 }] };
      ctx.events.emit('trip:end', { state: 'extracted', exitKind: 'corridor' });
      assert.deepEqual([g.where, g.phase], ['station', cu.phase === 'morning' ? 'afternoon' : 'evening']);
      assert.equal(g.storage.items['RES-101'], (truoc['RES-101'] ?? 0) + 1);
      for (const [id, n] of Object.entries(truoc)) assert.ok((g.storage.items[id] ?? 0) >= n, `mất ${id}`);
    }
    for (const k of ['milestones', 'equipment', 'blueprints', 'rooms', 'suit']) {
      for (const [ten, v] of Object.entries(cu[k])) {
        if (v) assert.ok(Array.isArray(cu[k]) ? g[k].includes(v) : g[k][ten], `mất ${k}.${ten}`);
      }
    }
    const lai = await mo(kho.doc());
    conNguyen(JSON.parse(kho.doc()), lai.g, 'tải lại');
  });
}

// Trường thêm sau này thì bản lưu cũ không có: phải nhận mặc định. Giả lập bằng cách bỏ từng trường.
// Giữ lại version, day, phase, storage: thiếu mấy thứ đó là bản lưu hỏng thật.
test('bản lưu thiếu trường thì nhận mặc định, không báo hỏng', () => {
  const cu = JSON.parse(doc(FILE.find((f) => f.includes('toi-chuan-bi-ban'))));
  const hong = [];
  const thu = (ten, bo, lay, mongDoi) => {
    const g = structuredClone(cu);
    bo(g);
    try {
      const v = lay(game.docBanLuu(JSON.stringify(g)));
      if (JSON.stringify(v ?? null) !== JSON.stringify(mongDoi ?? null) || (v === undefined && mongDoi !== null)) hong.push(`${ten}: ra ${JSON.stringify(v)}`);
    } catch (err) {
      hong.push(`${ten}: ${err.message}`);
    }
  };
  const md = game.trangThaiMoi();
  for (const k of Object.keys(md)) {
    if (['version', 'day', 'phase', 'storage'].includes(k)) continue;
    thu(k, (g) => delete g[k], (g) => g[k], k === 'hangCaoNhat' ? game.hangTu(cu.rp) : md[k]);
  }
  thu('rooms.ENG1', (g) => delete g.rooms.ENG1, (g) => g.rooms.ENG1, false);
  thu('suit.suit', (g) => delete g.suit.suit, (g) => g.suit.suit, 0);
  assert.deepEqual(hong, []);
});

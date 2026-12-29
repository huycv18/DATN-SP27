// Bảng cheat (GD-159): ván thật không mất, các nút chạy được ở mọi mốc.
import { test, assert } from './khung.mjs';
import { DU_LIEU } from './du-lieu/kich-ban.mjs';
import { createWorld } from '../src/core/world.mjs';
import * as game from '../src/game/index.mjs';
import { KHOA_THAT, MOC_NHAY, cacThe, cheat, chepVanThat, dangGiu, giuVanCheat, mocKe, nhay, traVanThat } from '../src/tools/cheat.mjs';
import { MAU } from '../src/tools/cheat-mau.mjs';

const may = (hong = () => false) => {
  const m = new Map();
  return { m, getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { if (hong(k)) throw new Error('đầy bộ nhớ'); m.set(k, String(v)); }, removeItem: (k) => m.delete(k) };
};
const moVan = async (mau, luu = may()) => {
  const { ctx, step } = await createWorld(DU_LIEU, { seed: 0 });
  const kho = game.khoTrinhDuyet(luu);
  luu.m.set(game.KHOA_LUU, JSON.stringify(MAU[mau]));
  assert.equal(game.choiTiep(ctx, { kho }).ok, true);
  return { ctx, step, luu, kho, roi: () => game.veMoDau(ctx), vao: () => game.choiTiep(ctx, { kho }) };
};
const nutCua = (ctx, id, chon) => cacThe(ctx, chon).flatMap((t) => t.nut).find((n) => n.id === id);
const bam = (v, id, chon) => { const n = nutCua(v.ctx, id, chon); assert.equal(n.lyDo, null, `${id}: ${n.lyDo}`); return cheat(v.ctx, v.luu, n.sua); };
const sach = (x) => JSON.parse(JSON.stringify(x));

test('chép ván thật trước cheat đầu tiên, không chép đè, Về ván thật trả đúng từng trường', async () => {
  const v = await moVan('C1.5');
  const that = v.luu.getItem(game.KHOA_LUU);
  assert.equal(dangGiu(v.luu), false);
  for (const id of ['tally:1000', 'tho', 'tinh', 'bv', 'hang:5', 'mon:10', 'het', 'tb:TOL-602', 'do:oxygen', 'binh', 'pha', 'ngay', 'tally:0']) assert.equal(bam(v, id).ok, true, id);
  assert.equal(v.luu.getItem(KHOA_THAT), that, 'bản chép là chuỗi lúc trước cheat đầu tiên');
  assert.equal(JSON.parse(v.luu.getItem(game.KHOA_LUU)).flags.cheat, true);
  // Tải lại giữa ván cheat: còn bản chép.
  const lai = await createWorld(DU_LIEU, { seed: 0 });
  assert.equal(game.choiTiep(lai.ctx, { kho: v.kho }).ok, true);
  assert.equal(dangGiu(v.luu), true);
  v.roi();
  assert.equal(traVanThat(v.ctx, v.luu).ok, true);
  assert.equal(v.vao().ok, true);
  assert.deepEqual(sach(v.ctx.game), JSON.parse(that));
  assert.equal(dangGiu(v.luu), false);
});

test('không chép được thì không cho cheat và nói lý do', async () => {
  for (const [luu, sua] of [[may((k) => k === KHOA_THAT), () => {}], [may(), (v) => { v.ctx.game.where = 'port'; }]]) {
    const v = await moVan('C1.5', luu);
    sua(v);
    const truoc = sach(v.ctx.game);
    const r = bam(v, 'tally:100');
    assert.equal(r.ok, false);
    assert.ok(r.lyDo);
    assert.deepEqual(sach(v.ctx.game), truoc, 'ván không đổi');
    assert.equal(dangGiu(v.luu), false);
  }
  // Bộ nhớ ghi cụt: đọc lại không khớp thì bỏ bản chép.
  const v = await moVan('C1.5');
  const ghi = v.luu.setItem;
  v.luu.setItem = (k, s) => ghi(k, k === KHOA_THAT ? s.slice(0, 20) : s);
  assert.equal(chepVanThat(v.ctx, v.luu).ok, false);
  assert.equal(dangGiu(v.luu), false);
});

test('Giữ ván cheat thì bỏ bản chép, ván đang chơi giữ nguyên', async () => {
  const v = await moVan('C1.5');
  bam(v, 'tally:10000');
  const dang = v.luu.getItem(game.KHOA_LUU);
  giuVanCheat(v.luu);
  assert.equal(dangGiu(v.luu), false);
  assert.equal(v.luu.getItem(game.KHOA_LUU), dang);
});

test('cheat giữa chuyến rồi Về ván thật: ván lúc trước khi đi, không mất pha, bình về kho', async () => {
  const v = await moVan('C1.5');
  v.ctx.game.storage.items['CON-101'] = 3;
  game.datBinh(v.ctx, 2);
  const truoc = sach(v.ctx.game);
  assert.equal(game.xuatPhat(v.ctx).ok, true);
  v.step({});
  assert.equal(bam(v, 'dan').ok, true);
  assert.equal(nutCua(v.ctx, 'pha').lyDo, 'Chỉ đổi được ở trạm');
  assert.equal(bam(v, 'tally:100').ok, true);
  v.roi();
  assert.equal(traVanThat(v.ctx, v.luu).ok, true);
  assert.equal(v.vao().ok, true);
  const g = v.ctx.game;
  for (const k of ['where', 'phase', 'day', 'tripIndex', 'tally', 'bottles']) assert.equal(g[k], truoc[k], k);
  assert.deepEqual(sach(g.storage), truoc.storage);
});

test('nhảy mốc: Tỉnh dậy tới Hết chương, ván thật vẫn giữ', async () => {
  const v = await moVan('C1.4');
  const that = v.luu.getItem(game.KHOA_LUU);
  for (const m of MOC_NHAY) {
    assert.equal(nhay(v.ctx, v.luu, MAU[m.mau], v).ok, true, m.ten);
    assert.ok(JSON.parse(v.luu.getItem('novent.choi')).flags.canh.length <= 1, `${m.ten}: dồn nhiều cảnh truyện`);
    assert.equal(m.da(v.ctx.game), true, `${m.ten} chưa đạt`);
    assert.equal(v.ctx.game.flags.cheat, true);
    const ke = MOC_NHAY[MOC_NHAY.indexOf(m) + 1];
    assert.equal(mocKe(v.ctx.game)?.mau, ke?.mau, `sau ${m.ten}`);
  }
  assert.equal(v.luu.getItem(KHOA_THAT), that);
});

test('mọi nút dùng được đều chạy ở mọi mốc, ván vẫn đọc lại được', async () => {
  for (const m of MOC_NHAY) {
    const v = await moVan(m.mau);
    const ids = cacThe(v.ctx).flatMap((t) => t.nut).filter((n) => n.sua && !n.lyDo).map((n) => n.id);
    for (const id of ids) {
      const n = nutCua(v.ctx, id);
      if (!n.lyDo) assert.equal(cheat(v.ctx, v.luu, n.sua).ok, true, `${m.ten}: ${id}`);
    }
    assert.doesNotThrow(() => game.docBanLuu(v.luu.getItem(game.KHOA_LUU)));
  }
});

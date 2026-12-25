// Bảng công cụ (F8): người thử, tải số đo, chọn map, công tắc hiển thị, chỉnh số. Chỉ DOM.
import { datSo, traMacDinh, soDaDoi, ghiChuKhoa } from '../params/index.mjs';
import { laMaNguoiThu } from '../metrics/index.mjs';
import { CALM_TOI_DA } from './logic.mjs';

export function taoBang(doc, ctx, trang, viec) {
  const tao = (the, thuocTinh = {}, ...con) => {
    const e = doc.createElement(the);
    for (const [k, v] of Object.entries(thuocTinh)) {
      if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e[k] = v;
    }
    e.append(...con);
    return e;
  };
  const nut = (chu, lam) => tao('button', { textContent: chu, style: 'margin:2px 4px 2px 0', onclick: (ev) => { lam(); ev.target.blur(); } });
  const muc = (ten, ...con) => tao('section', { style: 'border-top:1px solid #456;padding:6px 0' }, tao('b', { textContent: ten }), ...con);
  const dong = (chu, o) => tao('label', { style: 'display:flex;justify-content:space-between;gap:8px;margin:2px 0' }, tao('span', { textContent: chu }), o);
  const hop = (chu, doc_, ghi) => dong(chu, tao('input', { type: 'checkbox', checked: doc_(), onchange: (ev) => { ghi(ev.target.checked); ev.target.blur(); } }));
  const chon = (luaChon, giaTri, ghi) => {
    const s = tao('select', { onchange: (ev) => { ghi(ev.target.value); ev.target.blur(); } },
      ...luaChon.map(([v, t, tat]) => tao('option', { value: v, textContent: t, disabled: Boolean(tat) })));
    s.value = giaTri;
    return s;
  };

  const bang = tao('div', { style: 'position:fixed;top:0;right:0;bottom:0;width:430px;overflow:auto;z-index:1000;background:rgba(14,20,34,0.96);color:#fff;font:13px system-ui,sans-serif;padding:8px 12px;display:none' });
  let loc = '';
  const dsSo = tao('div');

  function veSo() {
    dsSo.replaceChildren();
    const daDoi = new Set(soDaDoi(ctx).map((d) => d.key));
    for (const khoa of Object.keys(ctx.params).sort()) {
      if (loc && !khoa.toLowerCase().includes(loc)) continue;
      const v = ctx.params[khoa];
      const khoaCung = ctx.debug.paramLocked.has(khoa);
      const o = tao('input', typeof v === 'boolean'
        ? { type: 'checkbox', checked: v, disabled: khoaCung }
        : { type: 'number', step: 'any', value: v, disabled: khoaCung, style: 'width:80px' });
      o.addEventListener('change', () => {
        const moi = typeof v === 'boolean' ? o.checked : Number(o.value === '' ? NaN : o.value);
        if (!datSo(ctx, khoa, moi) && ctx.params[khoa] !== moi) viec.baoLoi(`Không nhận giá trị này cho ${khoa}`);
        veSo();
      });
      const ghiChu = ghiChuKhoa(ctx, khoa);
      const d = dong(ghiChu ? `${khoa} (${ghiChu})` : khoa, o);
      d.title = ctx.debug.paramLabels[khoa] || '';
      if (daDoi.has(khoa)) d.style.color = '#ffe65a';
      dsSo.append(d);
    }
  }

  // Lead tự kéo tìm độ rộng map. Kéo tới đâu map đổi tới đó, không vẽ lại cả bảng để không đứt tay kéo.
  function thanhRia() {
    const KHOA = 'OpenRim.CalmWidth';
    if (ctx.params[KHOA] === undefined) return '';
    const hien = tao('b', { textContent: `${ctx.params[KHOA]} u`, style: 'min-width:48px;text-align:right' });
    const keo = tao('input', {
      type: 'range', min: 0, max: CALM_TOI_DA, step: 1, value: ctx.params[KHOA], style: 'flex:1',
      oninput: (ev) => { datSo(ctx, KHOA, Number(ev.target.value)); hien.textContent = `${ctx.params[KHOA]} u`; },
      onchange: (ev) => { ev.target.blur(); veSo(); },
    });
    return tao('div', { style: 'margin:2px 0' },
      tao('div', { textContent: 'Khoảng bay tự do ngoài viền (u)' }),
      tao('div', { style: 'display:flex;gap:8px;align-items:center' }, keo, hien));
  }

  function ve() {
    const m = ctx.metrics;
    const layers = ctx.debug.layers;
    bang.replaceChildren(
      tao('div', { textContent: 'CÔNG CỤ. F8 để đóng. Người thử không mở bảng này trong lúc bay.' }),
      m ? muc('Người thử',
        dong('Mã (T01, T02...)', tao('input', {
          value: m.testerId, style: 'width:80px',
          onchange: (ev) => {
            const ma = ev.target.value.trim().toUpperCase();
            if (laMaNguoiThu(ma)) { m.testerId = ma; viec.luu(); } else viec.baoLoi('Chỉ dùng mã như T01, không ghi tên thật');
            ev.target.value = m.testerId;
            ev.target.blur();
          },
        })),
        dong('Cách chơi', chon([['careful', 'careful: cẩn thận'], ['greedy', 'greedy: ở lại lâu nhất']], m.playStyle, (v) => { m.playStyle = v; viec.luu(); })),
        dong('Bình Oxy đầu chuyến (áp từ chuyến mới, R)', chon(
          Array.from({ length: ctx.params['GreyboxRules.StartOxygenConsumableMax'] + 1 }, (_, i) => [String(i), String(i)]),
          String(ctx.params['GreyboxRules.StartOxygenConsumableCount']),
          (v) => { datSo(ctx, 'GreyboxRules.StartOxygenConsumableCount', Number(v)); veSo(); })),
        tao('div', { textContent: `Chuyến tiếp theo: số ${m.nextIndex}` }),
        nut('Đếm lại từ 1', () => { m.nextIndex = 1; viec.luu(); ve(); })) : '',
      m ? muc('Số đo (file chỉ tải về máy này)',
        tao('div', {}, nut('Tải chuyến gần nhất', viec.taiGanNhat)),
        tao('div', {}, ...m.done.map((f) => nut(`${f.testerId} chuyến ${f.tripIndex} (${f.endReason})`, () => viec.tai(f))))) : '',
      muc('Map',
        thanhRia(),
        dong('Bản đồ', chon([['fallback', 'Map ví dụ (dự phòng)'], ['cinder', 'Station Cinder'], ['seed', 'Ghép theo seed']], trang.mapNhap.layout,
          (v) => { trang.mapNhap.layout = v; })),
        dong('Seed ghép map', tao('input', {
          type: 'number', min: 0, step: 1, value: trang.mapNhap.seed, style: 'width:110px',
          onchange: (ev) => { trang.mapNhap.seed = ev.target.value === '' ? NaN : Number(ev.target.value); },
        })),
        nut('Nạp map (chuyến mới)', () => { viec.napMap(trang.mapNhap); ve(); }),
        tao('div', { textContent: 'Phím 1, 2, 3 mở cửa D1, D2, D3 khi đang ở Cinder.' })),
      muc('Hiện',
        hop('F1 Ranh chunk', () => trang.chunk, (v) => { trang.chunk = v; }),
        hop('F2 Marker', () => trang.marker, (v) => { trang.marker = v; }),
        hop('Camera lùi ở Vực Trống (size 5 tới 7)', () => !!ctx.debug.wideView, (v) => { ctx.debug.wideView = v; }),
        hop('Ánh sáng và bóng đổ', () => ctx.render.anhSang !== false, (v) => { ctx.render.anhSang = v; }),
        hop('Corridor, tường tàng hình', () => trang.corridor, (v) => { trang.corridor = v; }),
        hop('F5 Bán kính Beacon, Driftlife', () => trang.banKinh, (v) => { trang.banKinh = v; }),
        hop('F6 Thước (bấm hai điểm)', () => trang.thuoc, (v) => { trang.thuoc = v; trang.diem = []; }),
        ...['L0', 'L2', 'L3', 'L4'].map((l) => hop(`Lớp ${l} (F3 rồi ${l[1]})`, () => layers[l], (v) => { layers[l] = v; })),
        dong('F7 Hazard', chon([['map', 'theo map'], ['all', 'bật tất cả'], ['off', 'tắt']], ctx.debug.hazardMode, viec.doiHazard))),
      muc('Số thử',
        tao('div', {},
          nut('Trả hết về mặc định', () => { traMacDinh(ctx); veSo(); }),
          nut('Xuất số đã đổi', viec.xuatSo)),
        tao('input', { placeholder: 'lọc theo tên', value: loc, oninput: (ev) => { loc = ev.target.value.toLowerCase(); veSo(); } }),
        dsSo),
    );
    veSo();
  }

  doc.body.append(bang);
  return {
    ve: () => { if (bang.style.display !== 'none') ve(); },
    bat(mo) {
      trang.bang = mo ?? !trang.bang;
      bang.style.display = trang.bang ? 'block' : 'none';
      if (trang.bang) ve();
    },
  };
}

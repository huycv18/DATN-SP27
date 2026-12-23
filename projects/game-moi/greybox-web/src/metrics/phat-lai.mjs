// Phát lại một chuyến từ file xuất: cùng data, cùng số, cùng phím thì ra cùng kết quả.
import { createWorld } from '../core/world.mjs';
import { datSo } from '../params/index.mjs';
import { giaiInput, ghiHoiHuong } from './index.mjs';

export async function phatLai(data, tep, { modules } = {}) {
  const the = await createWorld({ ...data, ParamOverrides: tep.params }, { seed: tep.inputs.seed, modules });
  const { ctx } = the;
  ctx.metrics.testerId = tep.testerId;
  ctx.metrics.playStyle = tep.playStyle;
  ctx.metrics.nextIndex = tep.tripIndex;
  // Nạp đúng map của chuyến trước. map:loaded làm người và hazard về đầu chuyến.
  const chon = tep.inputs.map;
  if (chon && chon.layout !== 'fallback') ctx.events.emit('map:request', { ...chon });
  if (tep.inputs.rim) ctx.events.emit('rim:set', { mode: tep.inputs.rim }); // rìa lúc bắt đầu chuyến
  ctx.tick = tep.inputs.startTick; // pha hazard là hàm của số bước
  const doi = [...tep.paramChanges];
  const ap = (d) => {
    if (d.key !== 'debug.hazardMode') { datSo(ctx, d.key, d.to); return; }
    if (ctx.debug.hazardMode === d.to) return;
    ctx.debug.hazardMode = d.to;
    ctx.events.emit('params:changed', { key: d.key, from: d.from, to: d.to });
  };
  const lenh = [...tep.inputs.commands];
  const hoi = [...(tep.headingChecks ?? [])]; // file cũ không có trường này
  const apHoi = () => {
    while (hoi.length && hoi[0].tick <= ctx.tick) {
      const h = hoi.shift();
      if (ctx.camera) Object.assign(ctx.camera, { yawDeg: 45, pitchDeg: 45 }, h.camera);
      ghiHoiHuong(ctx, h.covered);
    }
  };
  for (const run of tep.inputs.runs) {
    const input = giaiInput(run);
    for (let n = 0; n < run[0]; n++) {
      while (doi.length && doi[0].tick <= ctx.tick) ap(doi.shift());
      while (lenh.length && lenh[0].tick <= ctx.tick) { const l = lenh.shift(); ctx.events.emit(l.name, l.data); }
      apHoi();
      the.step(input);
    }
  }
  apHoi(); // hỏi ở bước cuối của chuyến bỏ dở
  return the;
}

// Tranh trạm đứng yên, làm nền cho hộp thoại (UI-53). Cảnh đi lại được ở src/tram/.
import { el } from '../bo.mjs';
import { hinhMan, vungKhoang } from '../hinh-vat.mjs';

/** Tranh trạm phủ cả màn, khoang đã sửa thì đắp tranh sáng đèn đúng chỗ. Chưa có hình thì null. */
export function tranhTram(daSua = []) {
  const nen = hinhMan('tram:hong', 'ui-tranh-tram');
  if (!nen) return null;
  return el('div', 'ui-tranh-tram', [nen, daSua.filter((k) => vungKhoang(k)).map((k) => {
    const e = hinhMan('tram:da-sua', 'ui-tranh-tram');
    if (e) e.style.clipPath = `polygon(${vungKhoang(k).vong.map(([x, y]) => `${x}px ${y}px`).join(',')})`;
    return e;
  })]);
}

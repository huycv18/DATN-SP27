// Camera chỉnh góc (CHOI-MOT-MINH.md, đợt 0): phím C mở bảng, chuột phải kéo để xoay và nghiêng,
// con lăn để phóng, 3 ô lưu góc. Chỉ đổi cách nhìn, mô phỏng không đọc file này.
import { YAW, PITCH } from '../core/camera.mjs';

export const LIMITS = { yaw: [0, 360], pitch: [20, 90], size: [3, 20] };
export const STORE_KEY = 'novent.camera.slots';
const SLOTS = 3;

const clamp = (v, [lo, hi]) => Math.min(hi, Math.max(lo, v));
const wrap = (v) => ((v % 360) + 360) % 360;

// Phần logic, không đụng DOM. baseSize() là cỡ khung đang đặt ở tham số Camera.Size.
export function createViewControl(camera, { storage, baseSize = () => 5 } = {}) {
  const set = ({ yaw, pitch, size }) => {
    if (Number.isFinite(yaw)) camera.yawDeg = wrap(yaw);
    if (Number.isFinite(pitch)) camera.pitchDeg = clamp(pitch, LIMITS.pitch);
    if (size === null) { camera.userSize = null; camera.size = baseSize(); }
    else if (Number.isFinite(size)) camera.size = camera.userSize = clamp(size, LIMITS.size);
  };
  const read = () => {
    try {
      const list = JSON.parse(storage?.getItem(STORE_KEY) ?? '[]');
      return Array.from({ length: SLOTS }, (_, i) => {
        const s = list?.[i];
        return s && [s.yaw, s.pitch, s.size].every(Number.isFinite) ? s : null;
      });
    } catch {
      return Array(SLOTS).fill(null);
    }
  };
  let slots = read();
  return {
    set,
    get: () => ({ yaw: camera.yawDeg, pitch: camera.pitchDeg, size: camera.size }),
    isDefault: () => camera.yawDeg === YAW && camera.pitchDeg === PITCH,
    reset: () => set({ yaw: YAW, pitch: PITCH, size: null }),
    top: () => set({ pitch: 90 }),
    rotate(dx, dy) { set({ yaw: Math.round(camera.yawDeg + dx * 0.3), pitch: Math.round(camera.pitchDeg + dy * 0.25) }); },
    zoom(steps) { set({ size: Math.round(clamp(camera.size * 1.1 ** steps, LIMITS.size) * 10) / 10 }); },
    save(i) {
      slots[i] = this.get();
      try { storage?.setItem(STORE_KEY, JSON.stringify(slots)); } catch { /* trình duyệt chặn lưu thì chỉ giữ tới khi đóng trang */ }
    },
    load(i) { if (slots[i]) set(slots[i]); },
    slot: (i) => slots[i],
  };
}

const CSS = `
#goc-nhin { position: fixed; right: 12px; bottom: 12px; z-index: 40; width: 260px; padding: 10px 12px; border-radius: 6px;
  background: rgba(24, 24, 28, 0.92); color: #fff; font: 13px 'Segoe UI', Arial, sans-serif; user-select: none; }
#goc-nhin[hidden] { display: none; }
#goc-nhin label { display: grid; grid-template-columns: 62px 1fr 38px; gap: 6px; align-items: center; margin: 4px 0; }
#goc-nhin input { width: 100%; min-width: 0; }
#goc-nhin output { text-align: right; }
#goc-nhin .hang { display: flex; gap: 6px; margin-top: 6px; }
#goc-nhin button { flex: 1; padding: 3px 4px; cursor: pointer; font: inherit; }
#goc-nhin button:disabled { opacity: 0.4; cursor: default; }
#goc-nhin .nho { margin-top: 6px; color: #b8b8c4; font-size: 12px; }
#goc-nhin .nhac { margin-top: 6px; color: #ffd27f; font-size: 12px; }
`;

// Dựng bảng và nghe phím, chuột. control là createViewControl của camera này.
export function mountViewPanel(control, camera, { win, canvas, hasImages = () => false }) {
  const doc = win.document;
  const el = (tag, props = {}, kids = []) => {
    const node = Object.assign(doc.createElement(tag), props);
    node.append(...kids);
    return node;
  };
  const rows = [['yaw', 'Xoay', LIMITS.yaw, 1], ['pitch', 'Nghiêng', LIMITS.pitch, 1], ['size', 'Cỡ khung', LIMITS.size, 0.1]].map(([name, label, [min, max], step]) => {
    const input = el('input', { type: 'range', min, max, step });
    const out = el('output');
    input.addEventListener('input', () => { camera.dragging = true; control.set({ [name]: Number(input.value) }); refresh(); });
    // Thả tay thì bỏ chọn thanh kéo, để phím mũi tên vẫn là phím bay.
    for (const type of ['change', 'pointerup']) input.addEventListener(type, () => { camera.dragging = false; input.blur(); });
    return { name, input, out, node: el('label', {}, [label, input, out]) };
  });
  const button = (text, onClick) => {
    const b = el('button', { type: 'button', textContent: text });
    b.addEventListener('mousedown', (e) => e.preventDefault()); // không giành tiêu điểm, Space vẫn là phanh
    b.addEventListener('click', () => { onClick(); refresh(); });
    return b;
  };
  const uses = [];
  const slotRow = (i) => {
    const use = button(`Dùng ô ${i + 1}`, () => control.load(i));
    uses.push(use);
    return el('div', { className: 'hang' }, [button(`Lưu ô ${i + 1}`, () => control.save(i)), use]);
  };
  const warn = el('div', { className: 'nhac', textContent: 'Ảnh thử vẽ cho góc 45, 45 nên sẽ trông lệch ở góc này.' });
  const panel = el('div', { id: 'goc-nhin', hidden: true }, [
    el('strong', { textContent: 'Camera (phím C)' }),
    ...rows.map((r) => r.node),
    el('div', { className: 'hang' }, [button('Mặc định', () => control.reset()), button('Nhìn từ trên', () => control.top())]),
    ...[0, 1, 2].map(slotRow),
    el('div', { className: 'nho', textContent: 'Giữ chuột phải kéo để xoay và nghiêng. Lăn chuột để phóng.' }),
    warn,
  ]);
  doc.head.append(el('style', { textContent: CSS }));
  doc.body.append(panel);

  function refresh() {
    const now = control.get();
    for (const r of rows) {
      r.input.value = now[r.name];
      r.out.textContent = r.name === 'size' ? now.size.toFixed(1) : `${Math.round(now[r.name])}°`;
    }
    uses.forEach((b, i) => {
      const s = control.slot(i);
      b.disabled = !s;
      b.title = s ? `xoay ${s.yaw}, nghiêng ${s.pitch}, cỡ ${s.size}` : 'chưa lưu';
    });
    warn.hidden = control.isDefault() || !hasImages();
  }

  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') && !/^(range|checkbox|radio|button)$/.test(e.target?.type ?? '');
  const open = (on) => {
    panel.hidden = !on;
    camera.panelOpen = on; // khi mở, con lăn là phóng chứ không đổi trang bị
    camera.dragging = false;
    if (on) refresh();
  };
  win.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyC' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || typing(e)) return;
    open(panel.hidden);
  });
  let last = null;
  canvas.addEventListener('mousedown', (e) => {
    if (panel.hidden || e.button !== 2) return;
    e.preventDefault();
    last = { x: e.clientX, y: e.clientY };
    camera.dragging = true;
  });
  win.addEventListener('mousemove', (e) => {
    if (!last) return;
    control.rotate(e.clientX - last.x, e.clientY - last.y);
    last = { x: e.clientX, y: e.clientY };
    refresh();
  });
  const release = () => { if (last) { last = null; camera.dragging = false; } };
  win.addEventListener('mouseup', release);
  win.addEventListener('blur', release);
  canvas.addEventListener('contextmenu', (e) => { if (!panel.hidden) e.preventDefault(); });
  win.addEventListener('wheel', (e) => {
    if (panel.hidden || !e.deltaY) return;
    e.preventDefault();
    control.zoom(Math.sign(e.deltaY));
    refresh();
  }, { passive: false });

  return { open, refresh, get isOpen() { return !panel.hidden; } };
}

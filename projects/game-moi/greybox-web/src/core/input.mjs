// Input bàn phím và chuột. Chỉ chạm DOM qua target truyền vào, nên test được bằng EventTarget.
// Phím theo mô tả GD-088 mục 4. Phím công cụ và M do Dev 4 tự nghe.
const MOVE_KEYS = {
  up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
};
const HELD = { brake: ['Space'], interactHeld: ['KeyE'], recallHeld: ['KeyF'], useOxygenHeld: ['KeyG'] };
const PRESSED = { dash: ['ShiftLeft', 'ShiftRight'], interact: ['KeyE'], decline: ['KeyR'] };
const BLOCKED = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

// Phím theo màn hình rồi xoay theo góc camera sang XZ. Luôn dài 1 hoặc 0.
export function moveVector(down, yawDeg = 45) {
  const has = (dir) => MOVE_KEYS[dir].some((c) => down.has(c));
  const sx = (has('right') ? 1 : 0) - (has('left') ? 1 : 0);
  const sy = (has('up') ? 1 : 0) - (has('down') ? 1 : 0);
  if (!sx && !sy) return { x: 0, z: 0 };
  let x = sy + sx; // góc 45, giữ đúng từng số như trước
  let z = sy - sx;
  if (yawDeg !== 45) {
    const a = (yawDeg * Math.PI) / 180;
    x = sx * Math.cos(a) + sy * Math.sin(a);
    z = -sx * Math.sin(a) + sy * Math.cos(a);
    if (Math.abs(x) < 1e-12) x = 0;
    if (Math.abs(z) < 1e-12) z = 0;
  }
  const len = Math.hypot(x, z);
  return { x: x / len, z: z / len };
}

const GIU = ['interactHeld', 'recallHeld', 'useOxygenHeld', 'fireHeld'];
const CHO_VIEC = 15; // bước (0,3 giây) chờ việc bắt đầu, không có gì để làm thì tự nhả
/** Cài đặt "Giữ hay bấm": bấm một lần là giữ thay, bấm lần nữa hoặc xong việc thì nhả. dangLam: đang có việc giữ phím nào chạy.
 *  suaNay: phím nào được đổi lúc này, vì súng bắn liên tục thì vẫn phải giữ chuột. */
export function createBamGiu() {
  const st = Object.fromEntries(GIU.map((k) => [k, { bat: false, truoc: false, lam: false, dem: 0 }]));
  return (input, { dangLam, suaNay = () => true }) => {
    const out = { ...input };
    for (const k of GIU) {
      const s = st[k];
      const nhan = !!input[k] && !s.truoc;
      s.truoc = !!input[k];
      if (!suaNay(k)) { s.bat = false; continue; }
      if (nhan) Object.assign(s, { bat: !s.bat, lam: false, dem: 0 });
      else if (s.bat) {
        if (dangLam) s.lam = true;
        else if (s.lam || ++s.dem > CHO_VIEC) s.bat = false;
      }
      out[k] = s.bat;
    }
    return out;
  };
}

// toCanvas(event) đổi tọa độ chuột sang tọa độ màn 1920 x 1080.
// Có canvas thì bấm và lăn chỉ tính khi trỏ vào canvas, để bấm lên bảng hay menu không thành phát bắn.
export function createInput(target, { toCanvas, canvas } = {}) {
  const down = new Set();
  const latched = { dash: false, interact: false, decline: false, fire: false, slot: 0, slotStep: 0 };
  let fireHeld = false;
  const onGame = (e) => !canvas || e.target === canvas;
  let mouse = null;
  // Thanh kéo, nút, ô đánh dấu đang được chọn không tính là đang gõ chữ.
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') && !/^(range|checkbox|radio|button)$/.test(e.target?.type ?? '');
  target.addEventListener('keydown', (e) => {
    if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (BLOCKED.has(e.code)) e.preventDefault();
    if (!e.repeat && !down.has(e.code)) {
      for (const [name, codes] of Object.entries(PRESSED)) if (codes.includes(e.code)) latched[name] = true;
      const digit = /^(?:Digit|Numpad)([1-6])$/.exec(e.code); // 5 và 6 chỉ dùng ở bảng chẩn đoán của Cảng
      if (digit) latched.slot = Number(digit[1]);
    }
    down.add(e.code);
  });
  target.addEventListener('keyup', (e) => down.delete(e.code));
  // Rời cửa sổ thì không nhận được keyup: nhả hết.
  const clear = () => Object.assign(latched, { dash: false, interact: false, decline: false, fire: false, slot: 0, slotStep: 0 });
  target.addEventListener('blur', () => { down.clear(); fireHeld = false; clear(); });
  target.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || !onGame(e)) return;
    latched.fire = true;
    fireHeld = true;
  });
  target.addEventListener('mouseup', (e) => { if (e.button === 0) fireHeld = false; });
  target.addEventListener('wheel', (e) => { if (e.deltaY && onGame(e)) latched.slotStep = Math.sign(e.deltaY); }, { passive: true });
  target.addEventListener('mousemove', (e) => { mouse = toCanvas ? toCanvas(e) : { x: e.clientX, y: e.clientY }; });

  return {
    // Gọi đúng một lần cho mỗi bước mô phỏng: nút vừa bấm được xóa sau khi đọc.
    read(camera) {
      const move = moveVector(down, camera.yawDeg ?? 45);
      const out = { moveX: move.x, moveZ: move.z, aimX: 0, aimZ: 0, aimActive: false };
      if (mouse) {
        const w = camera.toWorld(mouse.x, mouse.y);
        out.aimX = w.x;
        out.aimZ = w.z;
        out.aimActive = true;
      }
      for (const [name, codes] of Object.entries(HELD)) out[name] = codes.some((c) => down.has(c));
      out.dash = latched.dash;
      out.interact = latched.interact;
      out.decline = latched.decline;
      out.fire = latched.fire;
      out.fireHeld = fireHeld;
      out.slot = latched.slot;
      out.slotStep = camera.panelOpen ? 0 : latched.slotStep; // bảng camera mở thì con lăn là phóng
      clear();
      return out;
    },
  };
}

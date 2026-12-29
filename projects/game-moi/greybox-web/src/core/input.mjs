// Input bàn phím, chuột, tay cầm và màn chạm, chung một cửa. Chỉ chạm DOM qua target truyền vào, nên test được bằng EventTarget.
// Phím theo mô tả GD-088 mục 4. Phím công cụ và M do Dev 4 tự nghe.
const MOVE_KEYS = {
  up: ['KeyW', 'ArrowUp'], down: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
};
const HELD = { runHeld: ['ShiftLeft', 'ShiftRight'], interactHeld: ['KeyE'], recallHeld: ['KeyF'], useOxygenHeld: ['KeyG'] };
const PRESSED = { dash: ['ShiftLeft', 'ShiftRight'], interact: ['KeyE'], decline: ['KeyR'] };
const BLOCKED = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

// Phím theo màn hình rồi xoay theo góc camera sang XZ. Luôn dài 1 hoặc 0.
import { datNhap } from '../data/nhan-phim.mjs';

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

// Hướng trên màn (x sang phải, y lên trên) sang XZ theo góc camera, giữ độ lớn (nguoi-choi.md 2.7b).
export function theoMan(sx, sy, yawDeg = 45) {
  const a = (yawDeg * Math.PI) / 180;
  return { x: sx * Math.cos(a) + sy * Math.sin(a), z: -sx * Math.sin(a) + sy * Math.cos(a) };
}

// Tay cầm lúc bay và đi trạm, bố cục Xbox (nguoi-choi.md 2.7). Start, Back, LB là phím của màn, đi qua ui/tay-cam.mjs.
const CHET = 0.2; // vùng chết cần trái
const NGAM = 0.35; // cần phải quá mức này mới là đang ngắm
const NUT_GIU = { runHeld: 5, interactHeld: 0, recallHeld: 3, useOxygenHeld: 13, fireHeld: 7 };
const NUT_BAM = { dash: 5, interact: 0, decline: 2, fire: 7 };
/** truoc: Set nút đang giữ ở bước trước, hàm tự cập nhật. */
export function docCanBay(pad, truoc) {
  const nhan = (i) => !!pad.buttons[i]?.pressed;
  const [x1 = 0, y1 = 0, x2 = 0, y2 = 0] = pad.axes;
  const dai = Math.hypot(x1, y1);
  const k = dai > CHET ? Math.min(1, (dai - CHET) / (1 - CHET)) / dai : 0;
  const moi = (i) => nhan(i) && !truoc.has(i);
  const ra = {
    di: k ? { x: x1 * k, y: -y1 * k } : null,
    ngam: Math.hypot(x2, y2) > NGAM ? { x: x2, y: -y2 } : null,
    giu: Object.fromEntries(Object.entries(NUT_GIU).map(([ten, i]) => [ten, nhan(i)])),
    bam: Object.entries(NUT_BAM).filter(([, i]) => moi(i)).map(([ten]) => ten),
    buocO: moi(15) ? 1 : moi(14) ? -1 : 0,
  };
  truoc.clear();
  pad.buttons.forEach((b, i) => { if (b?.pressed) truoc.add(i); });
  return ra;
}

const TAM_NGAM = 8; // u, điểm ngắm của cần nằm cách người chừng này. Trang bị chỉ đọc hướng, camera trượt theo điểm này như theo chuột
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
// cham: bật phần màn chạm. Tắt thì cú chạm vẫn là chuột giả của trình duyệt, như bản PC.
export function createInput(target, { toCanvas, canvas, cham = false } = {}) {
  const down = new Set();
  const latched = { dash: false, interact: false, decline: false, fire: false, slot: 0, slotStep: 0 };
  let fireHeld = false;
  const onGame = (e) => !canvas || e.target === canvas;
  let mouse = null;
  // Nguồn ảo (cần trên màn chạm, tay cầm): { di, ngam: hướng trên màn hoặc null, giu: {tên: bool}, hut: (hướng XZ) -> hướng XZ }.
  const nguonDs = [];
  const nguon = () => { const n = { di: null, ngam: null, giu: {}, hut: null }; nguonDs.push(n); return n; };
  const tayCam = nguon();
  const truocPad = new Set();
  let ngamCan = false; // cần ngắm vừa được dùng thì con trỏ chuột cũ không còn là hướng ngắm
  let dangCham = false; // chạm màn hình thì trình duyệt còn phát chuột giả, bỏ qua để chạm không thành phát bắn
  let kieu = null; // thiết bị dùng gần nhất: 'phim' | 'tay' | 'cham', null khi chưa dùng gì. Màn chạm ẩn nút khi là phím hay tay cầm
  const dung = (k) => { kieu = k; datNhap(k); };
  if (cham) {
    target.addEventListener('pointerdown', (e) => { dangCham = e.pointerType === 'touch'; if (dangCham) { dung('cham'); mouse = null; } }, true);
    target.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') dangCham = false; }, true);
  }
  // Thanh kéo, nút, ô đánh dấu đang được chọn không tính là đang gõ chữ.
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName ?? '') && !/^(range|checkbox|radio|button)$/.test(e.target?.type ?? '');
  target.addEventListener('keydown', (e) => {
    if (typing(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.isTrusted) dung('phim');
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
  /** Nhả hết: nút nào còn giữ thì đọc lại từ đầu. */
  const nha = () => { down.clear(); fireHeld = false; clear(); for (const n of nguonDs) Object.assign(n, { di: null, ngam: null, giu: {} }); };
  target.addEventListener('blur', nha);
  target.addEventListener('mousedown', (e) => {
    if (e.button !== 0 || dangCham || !onGame(e)) return;
    ngamCan = false;
    latched.fire = true;
    fireHeld = true;
  });
  target.addEventListener('mouseup', (e) => { if (e.button === 0) fireHeld = false; });
  target.addEventListener('wheel', (e) => { if (e.deltaY && onGame(e)) latched.slotStep = Math.sign(e.deltaY); }, { passive: true });
  target.addEventListener('mousemove', (e) => {
    if (dangCham) return;
    mouse = toCanvas ? toCanvas(e) : { x: e.clientX, y: e.clientY };
    ngamCan = false;
    dung('phim');
  });

  // Chỉ một tay cầm, đọc mỗi bước. khoa: đang mở màn, cần và nút thuộc về màn (ui/tay-cam.mjs).
  function docTay(khoa) {
    const pad = [...(target.navigator?.getGamepads?.() ?? [])].find(Boolean);
    const t = pad ? docCanBay(pad, truocPad) : null;
    Object.assign(tayCam, !t || khoa ? { di: null, ngam: null, giu: {} } : { di: t.di, ngam: t.ngam, giu: t.giu });
    if (!t) return;
    if (t.di || t.ngam || t.bam.length || t.buocO || truocPad.size) dung('tay');
    if (khoa) return;
    for (const ten of t.bam) latched[ten] = true;
    if (t.buocO) latched.slotStep = t.buocO;
  }

  return {
    nguon,
    nha,
    kieu: () => kieu,
    datHutTay(hut) { tayCam.hut = hut; },
    /** Nút vừa bấm từ nguồn ảo: 'dash' | 'interact' | 'fire' | 'decline'. */
    bam(ten) { latched[ten] = true; },
    chonO(so) { latched.slot = so; },
    // Chạm thẳng vào tranh trạm thay cho bấm chuột (đi tới phòng).
    bamCanvas(diem) { mouse = diem; ngamCan = false; latched.fire = true; },
    // Gọi đúng một lần cho mỗi bước mô phỏng: nút vừa bấm được xóa sau khi đọc.
    // me: người đang điều khiển, để đổi hướng cần thành điểm ngắm. khoaTayCam: đang mở màn.
    read(camera, me = null, { khoaTayCam = false } = {}) {
      docTay(khoaTayCam);
      const yaw = camera.yawDeg ?? 45;
      let move = moveVector(down, yaw);
      const can = !move.x && !move.z && nguonDs.find((n) => n.di);
      if (can) {
        const v = theoMan(can.di.x, can.di.y, yaw);
        const dai = Math.max(1, Math.hypot(v.x, v.z));
        move = { x: v.x / dai, z: v.z / dai };
      }
      const out = { moveX: move.x, moveZ: move.z, aimX: 0, aimZ: 0, aimActive: false, chuot: false };
      const ngam = nguonDs.find((n) => n.ngam);
      if (ngam) ngamCan = true;
      if (ngamCan) {
        if (ngam && me) {
          let h = theoMan(ngam.ngam.x, ngam.ngam.y, yaw);
          const dai = Math.hypot(h.x, h.z) || 1;
          h = { x: h.x / dai, z: h.z / dai };
          if (ngam.hut) h = ngam.hut(h);
          Object.assign(out, { aimX: me.x + h.x * TAM_NGAM, aimZ: me.z + h.z * TAM_NGAM, aimActive: true });
        }
      } else if (mouse) {
        const w = camera.toWorld(mouse.x, mouse.y);
        out.aimX = w.x;
        out.aimZ = w.z;
        out.aimActive = true;
        out.chuot = true;
      }
      for (const [name, codes] of Object.entries(HELD)) out[name] = codes.some((c) => down.has(c)) || nguonDs.some((n) => !!n.giu[name]);
      out.dash = latched.dash;
      out.interact = latched.interact;
      out.decline = latched.decline;
      out.fire = latched.fire;
      out.fireHeld = fireHeld || nguonDs.some((n) => !!n.giu.fireHeld);
      out.slot = latched.slot;
      out.slotStep = camera.panelOpen ? 0 : latched.slotStep; // bảng camera mở thì con lăn là phóng
      clear();
      return out;
    },
  };
}

// Vẽ cảnh trong trạm: tranh theo từng phòng, người, mảnh che, dấu trên phòng, lời nhắc E. Chỉ đọc ctx.tram.
import { SCREEN_W, SCREEN_H, createCamera } from '../core/camera.mjs';
import { DT } from '../core/loop.mjs';
import { veNguoi } from '../render/nguoi.mjs';
import { cylinder } from '../render/khoi.mjs';
import { tam } from '../render/bat.mjs';
import { MAU, MAU_HUD, phongCanvas } from '../ui/mau.mjs';
import { anhMan } from '../ui/hinh-vat.mjs';
import { giamChuyenDong } from '../data/cai-dat.mjs';
import { CO, VONG, CHE, HUY_HIEU } from './du-lieu.mjs';
import { CO_TRANH, PX_U_TRANH, PHONG, NPC, sangTranh, tuTranh, tranhDaSua, coNguoi, khoaTranh } from './index.mjs';

const CAO = PX_U_TRANH; // px tranh từ chân tới đỉnh đầu
// Vùng HUD trạm, px màn: dải nút ở trên cùng, thẻ mục tiêu ở góc trên phải.
const HUD = { duoiNut: 108, theX: 1330, duoiThe: 404 };
const MUI = 64; // chỗ cho mũi tên mục tiêu ở trên bảng tên
const NUA = PX_U_TRANH / 2; // nửa bề ngang chỗ người chiếm, px tranh
const ID_CUA = Object.fromEntries(Object.entries(PHONG).map(([id, p]) => [p.kh, id]));

// y của đường chân tại x, ngoài hai đầu thì lấy đầu gần hơn.
export function yChan([[ax, ay], [bx, by]], x) {
  const k = bx === ax ? 0 : Math.max(0, Math.min(1, (x - ax) / (bx - ax)));
  return ay + (by - ay) * k;
}

/** Các mảnh che người đứng ở p (px tranh): đúng bản của phòng, chạm chỗ người chiếm, và chân người nằm sau đường chân. */
export function manhChe(g, p) {
  return CHE.filter((m) => {
    const ban = ID_CUA[m.k] && tranhDaSua(g, ID_CUA[m.k]) ? 'da_sua' : 'hong'; // trung tâm không có việc sửa, luôn là bản hỏng như nền
    const [, , w, h] = m.o;
    return m.ban === ban && m.x < p.x + NUA && m.x + w > p.x - NUA && m.y < p.y + 6 && m.y + h > p.y - CAO - 12 && p.y < yChan(m.chan, p.x);
  });
}

let nen = null; // { khoa, canvas }: tranh đã ghép theo trạng thái phòng
function tranhNen(g) {
  const khoa = khoaTranh(g);
  if (nen?.khoa === khoa) return nen.canvas;
  const [hong, daSua] = [anhMan('tram:hong'), anhMan('tram:da-sua')];
  if (!hong || !daSua) return null; // chưa tải xong
  const c = Object.assign(document.createElement('canvas'), { width: CO[0], height: CO[1] });
  const v = c.getContext('2d');
  v.drawImage(hong, 0, 0);
  for (const [id, { kh }] of Object.entries(PHONG)) {
    if (!tranhDaSua(g, id)) continue;
    v.save();
    duongVong(v, VONG[kh]);
    v.clip();
    v.drawImage(daSua, 0, 0);
    v.restore();
  }
  nen = { khoa, canvas: c };
  return c;
}

function duongVong(g, vong) {
  g.beginPath();
  vong.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath();
}

const giua = (a, b, k) => ({ x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k });
const cam = createCamera();

/** y của bảng tên (giữa dòng đầu) sau khi đẩy ra khỏi HUD. phai: mép phải của bảng, tren: chỗ cần chừa phía trên. */
export function tranhHud(y, phai, tren = 0) {
  const nen = (phai > HUD.theX ? HUD.duoiThe : HUD.duoiNut) + 20 + tren;
  return Math.max(nen, y);
}

// Thẻ chữ căn giữa tại (x, y), dòng đầu đậm, nằm ngoài HUD. Trả y đã đặt.
function theChu(g, x, y0, dong, tren) {
  const co = [24, 20];
  const rong = Math.max(...dong.map((s, i) => { g.font = phongCanvas(co[i], i ? 'thuong' : 'rat'); return g.measureText(s).width; })) + 40;
  const cao = 40 + (dong.length - 1) * 28;
  const x0 = Math.max(8, Math.min(SCREEN_W - 8 - rong, x - rong / 2));
  const y = tranhHud(y0, x0 + rong, tren);
  tam(g, x0, y - 20, rong, cao);
  g.textAlign = 'center';
  dong.forEach((s, i) => {
    g.font = phongCanvas(co[i], i ? 'thuong' : 'rat');
    g.fillStyle = i ? MAU.chuPhu : MAU.chu;
    g.fillText(s, x0 + rong / 2, y + 9 + i * 28);
  });
  return y;
}

function dau(g, ten, x, y, co, thay) {
  const h = anhMan(`dau:${ten}`);
  if (h) { g.drawImage(h, x - co / 2, y - co / 2, co, co); return; }
  g.font = phongCanvas(co * 0.7, 'rat');
  g.textAlign = 'center';
  g.fillStyle = MAU.amber;
  g.fillText(thay, x, y + co * 0.25);
}

/** Lời nhắc ngay trên đầu người: ô phím E rồi tới việc. */
function nhacE(g, x, day, chu) {
  g.font = phongCanvas(24, 'rat');
  const w = g.measureText(chu).width + 82;
  const x0 = Math.max(8, Math.min(SCREEN_W - 8 - w, x - w / 2));
  const y0 = Math.max(8, day - 48);
  tam(g, x0, y0, w, 48, { ray: MAU_HUD.chu });
  g.fillStyle = MAU_HUD.chu;
  g.fillRect(x0 + 18, y0 + 8, 32, 32);
  g.textAlign = 'center';
  g.fillStyle = MAU_HUD.lot;
  g.fillText('E', x0 + 34, y0 + 33);
  g.textAlign = 'left';
  g.fillStyle = MAU_HUD.chu;
  g.fillText(chu, x0 + 62, y0 + 33);
}

/**
 * view.time như renderer.draw nhận. mo: mô hình của màn trạm (moTram), dùng mo.o để vẽ dấu và tên phòng.
 * dat(cam, khóa, { x, z }, trạng thái): đặt hình NPC, như dat của drawPort. sauCanh: gọi khi xong cảnh, trước chữ và dấu.
 */
export function drawTram(g, ctx, { time }, { mo = null, dat = () => false, sauCanh = null } = {}) {
  const t = ctx.tram;
  const k = Math.max(0, Math.min(1, time / DT - ctx.tick));
  const me = { ...t, ...giua(t.cu, t, k) };
  Object.assign(cam, giua(t.camCu, t.cam, k), { size: t.cam.size });
  const s = CO_TRANH / cam.size;
  const goc = cam.toScreen(...Object.values(tuTranh(0, 0)));
  const tren = (x, y) => [goc.x + x * s, goc.y + y * s];

  g.save();
  g.fillStyle = MAU.nenTram;
  g.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const nenTram = tranhNen(ctx.game);
  if (nenTram) g.drawImage(nenTram, goc.x, goc.y, CO[0] * s, CO[1] * s);

  // Người đứng xa vẽ trước. Sau mỗi người vẽ lại các mảnh nằm trước người đó.
  const nguoi = [{ p: sangTranh(me), ve: () => veNguoi(ctx, g, cam, me, time, { bo: 'tram', dung: true }) || cylinder(g, cam, me.x, me.z, 0.3, 1, MAU.chu) }];
  for (const [ma, { cho }] of Object.entries(NPC)) {
    if (coNguoi(ctx.game, ma)) nguoi.push({ p: { x: cho[0], y: cho[1] }, ve: () => dat(cam, ma, tuTranh(...cho)) });
  }
  nguoi.sort((a, b) => a.p.y - b.p.y);
  for (const n of nguoi) {
    n.ve();
    for (const m of manhChe(ctx.game, n.p)) {
      const [ox, oy, w, h] = m.o;
      const manhAnh = anhMan(m.ban === 'hong' ? 'tram:che-hong' : 'tram:che-da-sua');
      if (manhAnh) g.drawImage(manhAnh, ox, oy, w, h, ...tren(m.x, m.y), w * s, h * s);
    }
  }

  sauCanh?.();

  const [cx, cy] = tren(sangTranh(me).x, sangTranh(me).y);
  const dinh = cy - (CAO + 14) * s; // đáy lời nhắc, ngay trên đầu
  const nhun = giamChuyenDong() ? 0 : 6 * Math.sin(time * 5);
  for (const o of mo?.o ?? []) {
    const P = PHONG[o.id];
    if (!P) continue;
    const [trong, tro] = [t.phong === o.id, t.tro === o.id];
    if (tro || o.mucTieu) {
      g.save();
      g.translate(goc.x, goc.y);
      g.scale(s, s);
      duongVong(g, VONG[P.kh]);
      g.strokeStyle = MAU.chu;
      g.lineWidth = 4 / s;
      if (!tro) g.setLineDash([16 / s, 10 / s]);
      g.stroke();
      g.restore();
    }
    if (o.dau && !trong) dau(g, { hong: 'tram-hong', duoc: 'tram-sua-duoc', khoa: 'tram-khoa' }[o.dau], ...tren(...HUY_HIEU[P.kh]), 48, { hong: '✕', duoc: '✓', khoa: '■' }[o.dau]);
    let [bx, by] = tren(...P.bang);
    // Phòng mục tiêu ở ngoài khung thì bảng tên và mũi tên nằm ở mép màn phía đó.
    if (o.mucTieu && !trong) { bx = Math.max(200, Math.min(SCREEN_W - 200, bx)); by = Math.min(SCREEN_H - 140, by); }
    // Bảng tên đè lên người hay lời nhắc thì đưa lên trên lời nhắc, trên đó là HUD thì đưa xuống dưới chân.
    by = Math.max(HUD.duoiNut + 20, by);
    if (trong && Math.abs(bx - cx) < 240 && by > dinh - 76 && by < cy + 20) by = dinh - 76 < HUD.duoiNut + 20 ? cy + 44 : dinh - 76;
    if (trong || tro || o.mucTieu) {
      const them = o.dau === 'duoc' ? 'Sửa được' : tro || (trong && o.dau) ? o.ghiChu : null;
      by = theChu(g, bx, by, [o.ten, them].filter(Boolean), o.mucTieu && !trong ? MUI : 0);
    }
    if (!o.mucTieu || t.prompt?.id === o.id) continue;
    const [mx, my] = trong ? tren(...P.e) : [bx, by];
    dau(g, 'tram-muc-tieu', mx, my - (trong ? 40 : 56) + nhun, 56, '▼');
  }

  if (mo && t.prompt) nhacE(g, cx, dinh, t.prompt.chu);
  g.restore();
}

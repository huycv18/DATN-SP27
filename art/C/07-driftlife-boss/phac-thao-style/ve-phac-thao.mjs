// Phác thảo nhanh 4 Driftlife MVP và Scrapmaw theo art-style-chung.md (2026-11-27).
// Chạy: node ve-phac-thao.mjs   -> sinh SVG, rồi xuất PNG bằng Chrome headless (nếu có).
// Đơn vị: px ở 1080p. 1 u = 108 px. Mặt sàn chiếu isometric camera (45, 45, 0):
// điểm sàn (x, z) -> màn hình ((x - z) * 0,7071, (x + z) * 0,5). Hướng mặt "chéo xuống" = +z.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const U = 108;

const C = {
  bg: '#1E1C3D', grid: '#2C2958', ink: '#0D0B24', text: '#CFCBEE', textDim: '#8E89C0',
  glow: '#80C5C8', glowHot: '#E2FCFA', glowOff: '#3C5F6C', glowPale: '#A9DCDD',
  warn: '#FFB020', danger: '#FF3B30', dotTram: '#A8392C', floorShadow: '#0B0A20',
};
const M = {
  moth:   { rim: '#CDEFF1', light: '#7E9BD2', mid: '#5670A8', dark: '#33406E' },
  mothFar:{ rim: '#9FC4D8', light: '#5C76AC', mid: '#43568A', dark: '#283260' },
  krill:  { rim: '#F2DDF6', light: '#A586B8', mid: '#765A8E', dark: '#44305A' },
  ray:    { rim: '#D0F4EE', light: '#6EA6B2', mid: '#4B7C8E', dark: '#2B4A60' },
  eel:    { rim: '#C2E4F4', light: '#56739A', mid: '#394D74', dark: '#1F2A4A' },
  eelFin: { rim: '#9FC0DA', light: '#40577E', mid: '#2C3B60', dark: '#1A2340' },
  flesh:  { rim: '#C9BAF2', light: '#5D4C8A', mid: '#40346A', dark: '#251D46' },
  plateR: { rim: '#F0C2A4', light: '#B6604A', mid: '#8A4636', dark: '#582C26' },
  plateC: { rim: '#E6D6B4', light: '#CDBE9C', mid: '#A08F74', dark: '#675A4A' },
  metal:  { rim: '#CACDE2', light: '#787D99', mid: '#545874', dark: '#32354C' },
  suit:   { rim: '#FFE0C2', light: '#FF9A52', mid: '#F26B1D', dark: '#A3400E' },
  bone:   { rim: '#FFFFFF', light: '#EAE2CE', mid: '#C9BEA4', dark: '#8E8470' },
};

let MODE = 'mau'; // mau | toden | tatsang
let defs = [];
let uid = 0;

const f = n => Math.round(n * 10) / 10;
const pj = (x, z, h = 0) => [f((x - z) * 0.70711), f((x + z) * 0.5 - h)];

// Đổ bóng cel kiểu Hades: viền sáng, sáng, giữa, tối. Ánh sáng chính từ trên trái.
function cel(shape, mat, o = {}) {
  const sw = o.sw ?? 3;
  if (MODE === 'toden') return shape.replace(/^<(\w+)/, `<$1 fill="#000" stroke="#000" stroke-width="${sw}" stroke-linejoin="round"`);
  const id = 'k' + (++uid);
  const r = o.rim ?? 1.5, l = o.light ?? 5, d = o.dark ?? 6;
  defs.push(shape.replace(/^<(\w+)/, `<$1 id="${id}"`));
  defs.push(`<clipPath id="c${id}"><use href="#${id}"/></clipPath>`);
  defs.push(`<mask id="m${id}" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000"><rect x="-4000" y="-4000" width="8000" height="8000" fill="#fff"/><use href="#${id}" fill="#000" transform="translate(${-d},${-d})"/></mask>`);
  return `<g><g clip-path="url(#c${id})">` +
    `<use href="#${id}" fill="${mat.rim}"/>` +
    `<use href="#${id}" fill="${mat.light}" transform="translate(${r},${r})"/>` +
    `<use href="#${id}" fill="${mat.mid}" transform="translate(${l},${f(l * 1.2)})"/>` +
    `<rect x="-4000" y="-4000" width="8000" height="8000" fill="${mat.dark}" mask="url(#m${id})"/>` +
    `</g><use href="#${id}" fill="none" stroke="${C.ink}" stroke-width="${sw}" stroke-linejoin="round"/></g>`;
}

// Phần phát quang: lớp nền (màu tắt, nằm trong base color) và lớp emissive (có bloom).
function emis(shape, o = {}) {
  const kind = o.stroke ? 'stroke' : 'fill';
  const sw = o.stroke ? `stroke-width="${o.stroke}" stroke-linecap="round" fill="none"` : '';
  const wrap = (col) => `<g ${kind}="${col}" ${sw}>${shape}</g>`;
  if (MODE === 'toden') return { base: '', glow: '' };
  const base = wrap(o.off ?? C.glowOff);
  if (MODE === 'tatsang') return { base, glow: '' };
  const col = o.color ?? C.glow;
  const blur = o.bloom ?? 'bS';
  const glow = `<g style="mix-blend-mode:screen"><g filter="url(#${blur})" opacity="${o.bloomOp ?? 0.95}">${wrap(col)}</g>${wrap(o.core ?? col)}</g>`;
  return { base, glow };
}

function pool(cx, cy, rx, ry, col = C.glow, op = 0.35) {
  if (MODE !== 'mau') return '';
  const id = 'p' + (++uid);
  defs.push(`<radialGradient id="${id}"><stop offset="0" stop-color="${col}" stop-opacity="${op}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>`);
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
}
function shadow(cx, cy, rx, ry, op = 0.6) {
  if (MODE === 'toden') return '';
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${C.floorShadow}" opacity="${op}"/>`;
}

// Dải thuôn theo đường giữa đã chiếu lên màn hình: pts [[sx, sy, w]].
function ribbon(pts) {
  const L = [], R = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    let tx = b[0] - a[0], ty = b[1] - a[1];
    const n = Math.hypot(tx, ty) || 1; tx /= n; ty /= n;
    const w = pts[i][2] / 2;
    L.push([f(pts[i][0] - ty * w), f(pts[i][1] + tx * w)]);
    R.push([f(pts[i][0] + ty * w), f(pts[i][1] - tx * w)]);
  }
  return 'M' + L.map(p => p.join(',')).join(' L') + ' L' + R.reverse().map(p => p.join(',')).join(' L') + ' Z';
}
const poly = pts => 'M' + pts.map(p => p.join(',')).join(' L') + ' Z';
const line = pts => 'M' + pts.map(p => p.join(',')).join(' L');

// ---------------------------------------------------------------- Noor (giữ chỗ)
function noor() {
  const s = M.suit;
  let b = shadow(0, 0, 22, 9);
  b += cel(`<rect x="0" y="-84" width="24" height="36" rx="6"/>`, M.metal);
  b += cel(`<path d="M1,-36 L11,-36 L12,-4 L2,-4 Z"/>`, { ...s, light: s.mid, mid: s.dark });
  b += cel(`<path d="M-15,-36 L-4,-36 L-5,-2 L-16,-2 Z"/>`, s);
  b += cel(`<path d="M-21,-72 Q-22,-40 -17,-33 L13,-33 Q17,-42 15,-72 Q-3,-78 -21,-72 Z"/>`, s);
  b += `<path d="M-21,-55 L15,-55 L15,-50 L-21,-50 Z" fill="${MODE === 'toden' ? '#000' : M.suit.dark}"/>`;
  b += cel(`<path d="M-20,-70 Q-31,-57 -28,-42 L-20,-42 Q-22,-55 -13,-63 Z"/>`, s);
  b += cel(`<circle cx="-3" cy="-88" r="20"/>`, s);
  b += cel(`<ellipse cx="-9" cy="-85" rx="12" ry="9.5"/>`, { rim: '#9FD0E0', light: '#3F5E86', mid: '#2A3E5E', dark: '#18243C' }, { sw: 2.5 });
  return { floor: '', body: b, glow: '' };
}

// ---------------------------------------------------------------- Driftmoth (S, hiền)
function driftmoth() {
  let floor = shadow(0, 0, 13, 8) + pool(0, 0, 40, 28, C.glow, 0.4);
  let b = '', g = '';
  b += cel(`<path d="M-1,-50 C-6,-67 -22,-79 -28,-71 C-32,-62 -19,-50 -4,-45 Z"/>`, M.mothFar);
  const s1 = emis(`<ellipse cx="-17" cy="-65" rx="4" ry="3.5"/>`, { bloom: 'bS' });
  b += s1.base; g += s1.glow;
  b += cel(`<ellipse cx="1" cy="-47" rx="6.5" ry="11" transform="rotate(50 1 -47)"/>`, M.moth);
  const core = emis(`<ellipse cx="3" cy="-49" rx="2.6" ry="4.5" transform="rotate(50 3 -49)"/>`, { core: C.glowHot });
  b += core.base; g += core.glow;
  // râu ngắn dày
  const ant = `<path d="M-9,-42 Q-17,-48 -16,-56" /><path d="M-5,-44 Q-8,-53 -3,-58"/>`;
  b += `<g fill="none" stroke="${MODE === 'toden' ? '#000' : C.ink}" stroke-width="4" stroke-linecap="round">${ant}</g>`;
  b += cel(`<circle cx="-16" cy="-57" r="2.6"/>`, M.moth, { sw: 2, light: 1, dark: 1 });
  b += cel(`<circle cx="-3" cy="-59" r="2.6"/>`, M.moth, { sw: 2, light: 1, dark: 1 });
  b += cel(`<circle cx="-7" cy="-38" r="6"/>`, M.moth, { light: 3, dark: 3 });
  b += MODE === 'toden' ? '' : `<circle cx="-10" cy="-37" r="2" fill="${C.ink}"/>`;
  b += cel(`<path d="M0,-49 C10,-65 29,-67 29,-54 C29,-42 14,-37 2,-43 Z"/>`, M.moth);
  const s2 = emis(`<ellipse cx="17" cy="-54" rx="5" ry="4"/>`, { bloom: 'bS' });
  b += s2.base; g += s2.glow;
  return { floor, body: b, glow: g };
}

// ---------------------------------------------------------------- Sting Krill (S, đi bầy)
function stingKrill() {
  let floor = shadow(0, 0, 12, 7) + pool(0, 0, 22, 15, C.glow, 0.22);
  let b = '', g = '';
  b += cel(`<path d="M14,-47 Q21,-60 11,-67 Q2,-70 -5,-63 L3,-61 Q10,-58 8,-49 Z"/>`, M.krill, { light: 3, dark: 3 });
  const dot = MODE === 'toden' ? '' : `<circle cx="-2" cy="-63" r="2.2" fill="${C.dotTram}"/>`;
  b += cel(`<ellipse cx="12" cy="-44" rx="6" ry="5"/>`, M.krill, { light: 3, dark: 3 });
  b += cel(`<ellipse cx="6" cy="-37" rx="7.5" ry="6.5"/>`, M.krill, { light: 3, dark: 3 });
  b += cel(`<ellipse cx="-2" cy="-31" rx="8" ry="7.5"/>`, M.krill, { light: 3, dark: 3 });
  for (const t of ['M-6,-25 L-10,-18 L-2,-24 Z', 'M1,-27 L0,-21 L5,-27 Z', 'M8,-33 L10,-27 L12,-34 Z'])
    b += cel(`<path d="${t}"/>`, M.krill, { sw: 2, light: 1, dark: 1 });
  const ph = emis(`<circle cx="-1" cy="-26" r="2"/><circle cx="6" cy="-31.5" r="2"/>`, { color: C.glowPale, bloom: 'bS', bloomOp: 0.6 });
  b += ph.base; g += ph.glow;
  const st = MODE === 'toden' ? '#000' : C.ink;
  b += `<path d="M-14,-36 L-17,-43 M-8,-37 L-7,-45" stroke="${st}" stroke-width="3" stroke-linecap="round"/>`;
  b += cel(`<path d="M-20,-30 L-16,-37 L-7,-38.5 L-3,-31 L-6,-23 L-15,-21 Z"/>`, M.krill, { light: 3, dark: 3 });
  b += dot;
  const eyes = emis(`<circle cx="-17" cy="-44.5" r="2.5"/><circle cx="-7" cy="-46" r="2.5"/>`, { core: C.glowHot, bloom: 'bM', off: '#4A7380' });
  b += eyes.base; g += eyes.glow;
  return { floor, body: b, glow: g };
}

// ---------------------------------------------------------------- Skitter Ray (S, chạy trốn)
function skitterRay() {
  const h = 34;
  let floor = shadow(0, 0, 34, 20, 0.5) + pool(0, 0, 50, 34, C.glow, 0.25);
  let b = '', g = '';
  // đuôi roi
  const tail = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16, z = -22 - 82 * t, x = 14 * Math.sin(t * 2.4);
    const [sx, sy] = pj(x, z, h + 2 - 8 * t);
    tail.push([sx, sy, 5 - 2.6 * t]);
  }
  b += cel(`<path d="${ribbon(tail)}"/>`, M.ray, { sw: 2.5, light: 1, dark: 1.5 });
  const N = pj(0, 32, h + 2), LW = pj(-48, -4, h + 11), TB = pj(0, -24, h), RW = pj(48, -4, h + 11);
  const q = (x, z, hh) => pj(x, z, hh).join(',');
  const wing = `M${N} Q${q(-36, 24, h + 6)} ${LW} Q${q(-18, -16, h + 5)} ${TB} Q${q(18, -16, h + 5)} ${RW} Q${q(36, 24, h + 6)} ${N} Z`;
  // độ dày mép dưới
  b += cel(`<path d="${wing}" transform="translate(0,3)"/>`, { rim: M.ray.dark, light: M.ray.dark, mid: M.ray.dark, dark: '#1C3044' }, { sw: 3 });
  b += cel(`<path d="${wing}"/>`, M.ray, { light: 6, dark: 7 });
  const [hx, hy] = pj(0, 14, h + 5);
  b += cel(`<ellipse cx="${hx}" cy="${hy}" rx="11" ry="7.5" transform="rotate(-35 ${hx} ${hy})"/>`, M.ray, { sw: 2, light: 3, dark: 3 });
  for (const s of [-1, 1]) {
    const [ex, ey] = pj(s * 5, 20, h + 9);
    b += MODE === 'toden' ? '' : `<circle cx="${ex}" cy="${ey}" r="2" fill="${C.ink}"/>`;
  }
  const dots = [[-24, 0], [24, 0], [-12, -9], [12, -9], [0, 2]].map(([x, z]) => { const [sx, sy] = pj(x, z, h + 7); return `<circle cx="${sx}" cy="${sy}" r="2.8"/>`; }).join('');
  const d = emis(dots, { bloom: 'bS' });
  b += d.base; g += d.glow;
  return { floor, body: b, glow: g };
}

// ---------------------------------------------------------------- Arc Eel (M, giữ lãnh thổ)
// tele: null | 'cancan' (Lao cắn, vàng) | 'phongdien' (Phóng điện vòng, đỏ)
function arcEel(tele = null) {
  const spine = [];
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const z = 96 - 206 * t;
    const x = 22 * Math.sin(5.4 * t + 0.25) * (tele ? 0.75 : 1);
    const h = 52 + 12 * (1 - t) + (tele ? 6 * (1 - t) : 0);
    const w = t < 0.12 ? 21 : t < 0.3 ? 21 - (t - 0.12) * 8 : 19.6 * Math.pow(1 - (t - 0.3) / 0.7, 0.85) + 2.4;
    spine.push({ x, z, h, w, t });
  }
  const scr = spine.map(p => [...pj(p.x, p.z, p.h), p.w]);
  let floor = '';
  if (MODE !== 'toden') {
    const sh = spine.map(p => pj(p.x, p.z, 0));
    floor += `<path d="${line(sh)}" fill="none" stroke="${C.floorShadow}" stroke-width="16" stroke-linecap="round" opacity="0.5"/>`;
  }
  floor += pool(...pj(0, 0), 110, 75, C.glow, 0.25);
  let b = '', g = '';
  b += cel(`<path d="${ribbon(scr)}"/>`, M.eel, { light: 5, dark: 6 });
  // dải cơ quan điện dọc hai sườn
  const bandCol = tele === 'phongdien' ? C.danger : C.glow;
  for (const side of [-1, 1]) {
    const pts = [];
    for (let i = 0; i < scr.length; i++) {
      const p = spine[i]; if (p.t < 0.16 || p.t > 0.86) continue;
      const a = scr[Math.max(0, i - 1)], c = scr[Math.min(scr.length - 1, i + 1)];
      let tx = c[0] - a[0], ty = c[1] - a[1]; const n = Math.hypot(tx, ty); tx /= n; ty /= n;
      const off = side * p.w * 0.3;
      pts.push([f(scr[i][0] - ty * off), f(scr[i][1] + tx * off - 1)]);
    }
    const e = emis(`<path d="${line(pts)}"/>`, { stroke: 3.5, color: bandCol, core: tele === 'phongdien' ? '#FFD0C8' : C.glow, bloom: tele === 'phongdien' ? 'bM' : 'bS' });
    b += e.base; g += e.glow;
  }
  // vây lưng răng cưa: thấp khi tuần, dựng khi Cảnh giác hoặc báo trước
  const finH = tele ? 13 : 5;
  const base = [], tip = [];
  spine.forEach((p, i) => {
    if (p.t < 0.2 || p.t > 0.84) return;
    base.push(pj(p.x, p.z, p.h + 2));
    tip.push(pj(p.x, p.z, p.h + 2 + (i % 2 ? finH : finH * 0.35)));
  });
  b += cel(`<path d="${poly([...base, ...tip.reverse()])}"/>`, M.eelFin, { sw: 2, light: 2, dark: 2 });
  // hàm dưới nhô, đầu
  const h0 = spine[0];
  const ell = (cx, cz, rx, rz, hh, a0 = 0, a1 = Math.PI * 2) => {
    const pts = []; for (let k = 0; k <= 28; k++) { const a = a0 + (a1 - a0) * k / 28; pts.push(pj(cx + rx * Math.cos(a), cz + rz * Math.sin(a), hh)); }
    return poly(pts);
  };
  b += cel(`<path d="${ell(h0.x, 102, 12, 22, h0.h - 8)}"/>`, M.eelFin, { light: 2, dark: 3 });
  b += cel(`<path d="${ell(h0.x, 94, 17, 25, h0.h)}"/>`, M.eel, { light: 4, dark: 5 });
  const [jx, jy] = pj(h0.x, 116, h0.h - 7);
  if (tele === 'cancan') {
    const e = emis(`<circle cx="${jx}" cy="${jy}" r="3.2"/>`, { color: C.warn, core: '#FFF0C0', bloom: 'bM' });
    b += e.base; g += e.glow;
  } else if (MODE !== 'toden') b += `<circle cx="${jx}" cy="${jy}" r="2.2" fill="${C.dotTram}"/>`;
  const eyes = [-1, 1].map(s => { const [ex, ey] = pj(h0.x + s * 8, 104, h0.h + 5); return `<circle cx="${ex}" cy="${ey}" r="2.6"/>`; }).join('');
  const ey = emis(eyes, { core: C.glowHot, bloom: 'bM', off: '#4A7380' });
  b += ey.base; g += ey.glow;
  // thân sáng màu đòn khi báo trước
  if (tele && MODE === 'mau') {
    const col = tele === 'cancan' ? C.warn : C.danger;
    g += `<path d="${ribbon(scr)}" fill="${col}" opacity="0.3" style="mix-blend-mode:screen"/>`;
    g += `<path d="${ell(h0.x, 94, 14.5, 22, h0.h)}" fill="${col}" opacity="${tele === 'cancan' ? 0.45 : 0.3}" style="mix-blend-mode:screen"/>`;
  }
  return { floor, body: b, glow: g, head: pj(h0.x, 100, 0) };
}

// ---------------------------------------------------------------- Scrapmaw (boss, pha 1 cuộn quanh lõi)
function scrapmaw() {
  let floor = shadow(0, 0, 250, 172, 0.55) + pool(0, 0, 260, 180, C.glow, 0.3);
  let b = '', g = '';
  // 3 Neo xúc tu nằm trên sàn, nối ra Neo (vật dựng)
  const anchors = [22, 200, 275];
  for (const deg of anchors) {
    const a = deg * Math.PI / 180, pts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18, R = 150 + 125 * t, wob = 0.12 * Math.sin(t * 6);
      const [sx, sy] = pj(R * Math.cos(a + wob), R * Math.sin(a + wob), 22 - 18 * t);
      pts.push([sx, sy, 22 - 12 * t]);
    }
    b += cel(`<path d="${ribbon(pts)}"/>`, M.flesh, { light: 3, dark: 4 });
    const e = emis(`<path d="${line(pts.slice(2, 15).map(p => [p[0], p[1] - 1]))}"/>`, { stroke: 3 });
    b += e.base; g += e.glow;
    const [cx, cy] = pts[pts.length - 1];
    b += cel(`<path d="M${cx - 16},${cy - 2} L${cx - 8},${cy - 14} L${cx + 10},${cy - 14} L${cx + 17},${cy - 2} L${cx + 8},${cy + 8} L${cx - 9},${cy + 8} Z"/>`, M.metal, { light: 3, dark: 3 });
  }
  // thân: chuỗi đốt quanh lõi, gắn phế liệu
  const beads = [];
  const turns = 1.12, n = 30, phiEnd = 100 * Math.PI / 180, phi0 = phiEnd - turns * 2 * Math.PI;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), phi = phi0 + (phiEnd - phi0) * t;
    const R = 150 - 22 * (1 - t) * (t < 0.15 ? 1 : 0.6);
    const br = 30 + 10 * t;
    beads.push({ x: R * Math.cos(phi), z: R * Math.sin(phi), h: br * 0.95, r: br, i });
  }
  // cổ nhô lên phía trước rồi tới đầu
  const last = beads[beads.length - 1];
  for (let k = 1; k <= 4; k++) beads.push({ x: last.x - 6 * k, z: last.z + 22 * k, h: last.h + 18 * k, r: 40 + k, i: n + k, neck: true });
  const head = beads[beads.length - 1];
  const depth = p => p.x + p.z;
  const sorted = [...beads].sort((a, c) => depth(a) - depth(c) || a.i - c.i);
  const drawBead = (p) => {
    const [sx, sy] = pj(p.x, p.z, p.h);
    let s = cel(`<circle cx="${sx}" cy="${sy}" r="${f(p.r)}"/>`, M.flesh, { light: 6, dark: 9 });
    const ve = p.i % 2 ? { base: '', glow: '' } : emis(`<path d="M${f(sx - p.r * 0.55)},${f(sy + p.r * 0.38)} Q${sx},${f(sy + p.r * 0.62)} ${f(sx + p.r * 0.5)},${f(sy + p.r * 0.42)}"/>`, { stroke: 3.5 });
    s += ve.base; g += ve.glow;
    if (!p.neck || p.i % 2) {
      const r = p.r, j = (p.i * 37 % 11) / 11 - 0.5;
      const pl = [[sx - r * (0.78 + j * 0.1), sy - r * 0.15], [sx - r * 0.35, sy - r * (0.92 + j * 0.08)], [sx + r * (0.5 - j * 0.2), sy - r * 0.78], [sx + r * 0.72, sy - r * (0.05 - j * 0.2)], [sx + r * 0.1, sy + r * 0.12]].map(q => q.map(f));
      s += cel(`<path d="${poly(pl)}"/>`, p.i % 3 === 0 ? M.plateC : M.plateR, { sw: 2.5, light: 3, dark: 4 });
    }
    return s;
  };
  // lõi năng lượng (vật dựng): bệ, trụ, khối cầu
  const core = () => {
    let s = cel(`<ellipse cx="0" cy="0" rx="62" ry="44"/>`, M.metal, { light: 4, dark: 6 });
    s += cel(`<path d="M-24,0 L-24,-104 L-14,-114 L14,-114 L24,-104 L24,0 Q0,10 -24,0 Z"/>`, M.metal, { light: 5, dark: 7 });
    const o = emis(`<circle cx="0" cy="-136" r="26"/>`, { color: C.glow, core: C.glowHot, bloom: 'bL', off: '#5C7F86' });
    s += cel(`<circle cx="0" cy="-136" r="26"/>`, { rim: '#E0F2F2', light: '#8FB4B8', mid: '#6A8E94', dark: '#45646C' }, { light: 5, dark: 6 });
    s += o.base; g += o.glow;
    if (MODE === 'mau') g += pool(0, -136, 70, 70, C.glowHot, 0.35);
    return s;
  };
  let coreDone = false;
  for (const p of sorted) {
    if (!coreDone && depth(p) > -40) { b += core(); coreDone = true; }
    b += drawBead(p);
  }
  // 2 xúc tu ngắn tự do để quét, quanh cổ
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const [sx, sy] = pj(head.x + s * (30 + 50 * t) - 10 * t, head.z - 10 + 40 * t, head.h - 30 - 50 * t + 30 * t * t);
      pts.push([sx, sy, 15 - 10 * t]);
    }
    b += cel(`<path d="${ribbon(pts)}"/>`, M.flesh, { light: 3, dark: 3 });
  }
  // đầu: miệng giác hút tròn, vòng răng, họng phát quang
  const [hx, hy] = pj(head.x, head.z, head.h);
  b += cel(`<circle cx="${hx}" cy="${hy}" r="50"/>`, M.flesh, { light: 7, dark: 10 });
  b += cel(`<path d="M${hx - 44},${hy - 18} L${hx - 22},${hy - 50} L${hx + 18},${hy - 52} L${hx + 40},${hy - 24} L${hx + 6},${hy - 30} Z"/>`, M.plateR, { light: 3, dark: 4 });
  const mx = hx - 12, my = hy + 10;
  b += cel(`<ellipse cx="${mx}" cy="${my}" rx="31" ry="27" transform="rotate(-20 ${mx} ${my})"/>`, { rim: '#D8C6F6', light: '#7A66A8', mid: '#5A4A88', dark: '#3A2E62' }, { light: 4, dark: 4 });
  b += MODE === 'toden' ? '' : `<ellipse cx="${mx}" cy="${my}" rx="23" ry="19.5" transform="rotate(-20 ${mx} ${my})" fill="${C.ink}"/>`;
  let teeth = '';
  for (let k = 0; k < 12; k++) {
    const a = k / 12 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    const rot = (x, y) => { const r = -20 * Math.PI / 180; return [f(mx + x * Math.cos(r) - y * Math.sin(r)), f(my + x * Math.sin(r) + y * Math.cos(r))]; };
    const p1 = rot(22 * c - 5 * s, 18.5 * s + 4 * c), p2 = rot(22 * c + 5 * s, 18.5 * s - 4 * c), p3 = rot(12 * c, 10 * s);
    teeth += `<path d="${poly([p1, p2, p3])}"/>`;
  }
  b += MODE === 'toden' ? '' : `<g fill="${M.bone.light}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round">${teeth}</g>`;
  const th = emis(`<circle cx="${mx}" cy="${my}" r="7"/>`, { core: C.glowHot, bloom: 'bM' });
  b += th.base; g += th.glow;
  return { floor, body: b, glow: g };
}

// ---------------------------------------------------------------- dựng cảnh
function place(c, x, y, s = 1) {
  return `<g transform="translate(${x},${y}) scale(${s})">${c.floor}${c.body}${MODE === 'mau' ? c.glow : ''}</g>`;
}
function isoGrid(ox, oy, w, h) {
  if (MODE === 'toden') return '';
  let s = '';
  for (let k = -30; k <= 30; k++) {
    const a = pj(k * U, -40 * U), b = pj(k * U, 40 * U), c = pj(-40 * U, k * U), d = pj(40 * U, k * U);
    s += `<path d="M${a[0] + ox},${a[1] + oy} L${b[0] + ox},${b[1] + oy} M${c[0] + ox},${c[1] + oy} L${d[0] + ox},${d[1] + oy}"/>`;
  }
  return `<g stroke="${C.grid}" stroke-width="1" opacity="0.8">${s}</g>`;
}
function label(x, y, t1, t2) {
  const col = MODE === 'toden' ? '#222' : C.text, col2 = MODE === 'toden' ? '#555' : C.textDim;
  return `<text x="${x}" y="${y}" fill="${col}" font-size="15" font-weight="600" text-anchor="middle">${t1}</text>` +
    (t2 ? `<text x="${x}" y="${y + 18}" fill="${col2}" font-size="12.5" text-anchor="middle">${t2}</text>` : '');
}
function svg(w, h, body, title) {
  const bg = MODE === 'toden' ? '#ECEAF4' : C.bg;
  const tcol = MODE === 'toden' ? '#111' : C.text;
  const filters = `<filter id="bS" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="3"/></filter>` +
    `<filter id="bM" x="-300%" y="-300%" width="700%" height="700%"><feGaussianBlur stdDeviation="5"/></filter>` +
    `<filter id="bL" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Segoe UI, Arial, sans-serif">` +
    `<defs>${filters}${defs.join('')}</defs><rect width="${w}" height="${h}" fill="${bg}"/>` +
    `<text x="24" y="34" fill="${tcol}" font-size="20" font-weight="700">${title}</text>${body}</svg>`;
}

function lineup() {
  defs = [];
  const base = 430;
  let s = `<g clip-path="none">${isoGrid(0, base, 1900, 800)}</g>`;
  const items = [
    [noor(), 80, 'Noor', 'giữ chỗ so cỡ, 1 u = 108 px'],
    [driftmoth(), 225, 'Driftmoth', 'S, hiền, sải cánh 0,5 u'],
    [stingKrill(), 345, 'Sting Krill', 'S, đi bầy, 0,4 u'],
    [skitterRay(), 490, 'Skitter Ray', 'S, chạy trốn, sải 0,9 u'],
    [arcEel(), 750, 'Arc Eel', 'M, giữ lãnh thổ, dài 2 u'],
    [scrapmaw(), 1330, 'Scrapmaw pha 1', 'boss, cuộn 4 u quanh lõi'],
  ];
  for (const [c, x, n, d] of items) s += place(c, x, base);
  const ly = 660;
  for (const [, x, n, d] of items) s += label(x, ly, n, d);
  const sub = MODE === 'toden' ? 'bản tô đen' : MODE === 'tatsang' ? 'tắt lớp phát quang' : 'đủ màu và phát quang';
  return svg(1900, 710, s, `The Novent - Driftlife MVP và Scrapmaw, đúng tỉ lệ 1080p, hướng chéo xuống (${sub})`);
}

function zoom() {
  defs = [];
  let s = '';
  const row = (c, x, y, k, n) => place(c, x, y, k) + label(x, y + 40, n, `phóng ${k} lần`);
  s += row(noor(), 150, 560, 3, 'Noor');
  s += row(driftmoth(), 470, 560, 5, 'Driftmoth');
  s += row(stingKrill(), 810, 560, 5, 'Sting Krill');
  s += row(skitterRay(), 1200, 540, 3.5, 'Skitter Ray');
  s += row(arcEel(), 1620, 560, 1.8, 'Arc Eel');
  return svg(1900, 650, s, 'Phóng to để xem khối, nét và lớp phát quang (cùng hình với bản đúng tỉ lệ)');
}

function telegraph() {
  defs = [];
  let s = isoGrid(0, 480, 1500, 700);
  // A: Lao cắn, báo trước 0,7 s, vàng
  const ax = 470, ay = 390;
  const ea = arcEel('cancan');
  const [hx, hy] = ea.head;
  // vệt hướng mờ phẳng trên sàn trước đầu (độ dài là giả định)
  const v0 = pj(-14, 110), v1 = pj(-12, 110 + 2.2 * U), v2 = pj(12, 110 + 2.2 * U), v3 = pj(14, 110), vt = pj(0, 110 + 2.7 * U);
  const streak = `<path d="${poly([v0, v1, vt, v2, v3])}" fill="${C.warn}" fill-opacity="0.18" stroke="${C.warn}" stroke-width="2" stroke-opacity="0.8"/>`;
  s += `<g transform="translate(${ax},${ay})">${streak}</g>` + place(ea, ax, ay) + place(noor(), ax - 300, ay + 175);
  s += label(ax, 690, 'Báo trước Lao cắn (0,7 s, vàng)', 'hàm sáng vàng, vây dựng, vệt hướng mờ trên sàn [độ dài vệt là giả định]');
  // B: Phóng điện vòng, báo trước 1,0 s, đỏ (theo đề xuất G3)
  const bx = 1080, by = 400;
  const ring = `<ellipse cx="0" cy="0" rx="${2.5 * U}" ry="${f(2.5 * U * 0.7071)}" fill="${C.danger}" fill-opacity="0.12" stroke="${C.danger}" stroke-width="3" stroke-opacity="0.9"/>`;
  s += `<g transform="translate(${bx},${by})">${MODE === 'toden' ? '' : ring}</g>` + place(arcEel('phongdien'), bx, by) + place(noor(), bx + 300, by + 130);
  s += label(bx, 690, 'Báo trước Phóng điện vòng (1,0 s, đỏ theo đề xuất G3)', 'dải điện hai sườn đỏ, thân sáng đỏ, viền vùng bán kính 2,5 u trên sàn');
  return svg(1500, 730, s, 'Arc Eel - khung giữa pha Báo trước, đúng tỉ lệ 1080p');
}

const jobs = [
  ['01-dan-hang-ti-le', 'mau', lineup, 1900, 710],
  ['02-to-den', 'toden', lineup, 1900, 710],
  ['03-tat-phat-quang', 'tatsang', lineup, 1900, 710],
  ['04-phong-to', 'mau', zoom, 1900, 650],
  ['05-arc-eel-bao-truoc', 'mau', telegraph, 1500, 730],
];
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
for (const [name, mode, fn, w, h] of jobs) {
  MODE = mode; uid = 0;
  const file = path.join(DIR, name + '.svg');
  fs.writeFileSync(file, fn());
  if (chrome && !process.argv.includes('--no-png')) {
    execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
      `--window-size=${w},${h}`, `--screenshot=${path.join(DIR, name + '.png')}`, 'file:///' + file.replace(/\\/g, '/')], { stdio: 'ignore' });
  }
  console.log('Đã ghi', name);
}

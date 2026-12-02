// Sinh phac-thao-4-nhan-vat.svg: 4 nhân vật chính hướng chéo xuống theo art-style-chung.md.
// Chạy: node art/C/05-nhan-vat/phac-thao-style/sinh-phac-thao.mjs
// Toạ độ mỗi nhân vật: chân ở (0,0), 300 đơn vị = 1 u, trục y hướng xuống.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const INK = '#120E2A';      // nét mực ngả xanh chàm (art-style-chung.md mục 2)
const NEN = '#1E1C3D';      // nền Vành đai ngoài
const RIM = '#E6D8FF';      // viền sáng phía trên trái

// 3 tông mỗi vật liệu: sáng, giữa, tối (bóng ngả tím chàm)
const MAU = {
  cam: ['#FF9D55', '#F26B1D', '#9C3B2A'],
  soc: ['#4E3046', '#38233F', '#251831'],
  than: ['#5E5A76', '#423D5B', '#2B2742'],
  bonh: ['#E3D9C6', '#B3A893', '#6F6774'],
  lamxam: ['#93A6BF', '#667C99', '#3F4C6C'],
  lamngoc: ['#7FE6F7', '#1FB5D6', '#136F93'],
  toi: ['#55546A', '#38384F', '#24233A'],
  chanh: ['#F2F78A', '#D8E21F', '#8C9416'],
  xamam: ['#B4A79F', '#857773', '#564B57'],
  hongtim: ['#F27CC6', '#D6309B', '#88205F'],
  kem: ['#F1EADD', '#C9BFAF', '#857C82'],
  quet: ['#C7B89A', '#958668', '#5E5262'],
};
const grad = ([id, [s, g, t]]) =>
  `<linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s}"/><stop offset=".3" stop-color="${s}"/><stop offset=".3" stop-color="${g}"/><stop offset=".66" stop-color="${g}"/><stop offset=".66" stop-color="${t}"/><stop offset="1" stop-color="${t}"/></linearGradient>`;

const N = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"';
const P = (pts, m) => `<polygon points="${pts}" fill="url(#g-${m})" ${N}/>`;
const R = (x, y, w, h, rx, m, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#g-${m})" ${N} ${extra}/>`;
const E = (cx, cy, rx, ry, m, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${m.startsWith('#') ? m : `url(#g-${m})`}" ${N} ${extra}/>`;
const PATH = (d, m) => `<path d="${d}" fill="url(#g-${m})" ${N}/>`;

// Bình Oxy bậc 0 và bộ đẩy dùng chung cho cả 4 (mảnh nâng cấp chung)
const binh = (x, y) => R(x, y, 36, 84, 15, 'bonh', `transform="rotate(-8 ${x + 18} ${y + 42})"`) + `<rect x="${x + 6}" y="${y + 10}" width="24" height="8" fill="${INK}" opacity=".5" transform="rotate(-8 ${x + 18} ${y + 42})"/>`;
const day = (x, y) => P(`${x},${y} ${x + 22},${y} ${x + 20},${y + 32} ${x + 4},${y + 38}`, 'than');

// Mặt sau tấm kính: da, mắt, lông mày, rồi lớp kính phủ và vệt lóa
const mat = ({ cx, cy, rx, ry, da, toc, bieu }) => `
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1B2140" ${N}/>
  <ellipse cx="${cx + 4}" cy="${cy + 4}" rx="${rx * 0.62}" ry="${ry * 0.86}" fill="${da}"/>
  <path d="M${cx - rx * 0.6},${cy - ry * 0.45} Q${cx + 4},${cy - ry * 1.05} ${cx + rx * 0.7},${cy - ry * 0.45} L${cx + rx * 0.6},${cy - ry * 0.25} Q${cx + 4},${cy - ry * 0.6} ${cx - rx * 0.5},${cy - ry * 0.2} Z" fill="${toc}"/>
  ${bieu}
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#4A5BA8" opacity=".28"/>
  <path d="M${cx - rx * 0.7},${cy - ry * 0.1} Q${cx - rx * 0.55},${cy - ry * 0.75} ${cx - rx * 0.05},${cy - ry * 0.85}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;

const NOOR = `
  ${binh(-72, -240)}${day(-68, -152)}
  ${P('-30,-122 -8,-122 -12,-36 -30,-36', 'cam')}${P('-30,-82 -9,-82 -10,-68 -30,-68', 'soc')}
  ${P('-38,-40 -8,-40 -6,-2 -42,0', 'than')}
  ${P('2,-122 26,-122 28,-34 6,-34', 'cam')}${P('4,-80 27,-80 27,-66 5,-66', 'soc')}
  ${P('0,-38 34,-38 40,4 2,4', 'than')}
  ${P('-54,-202 -40,-202 -44,-150 -58,-154', 'cam')}
  ${P('-48,-206 46,-206 52,-190 28,-152 36,-120 -38,-120 -30,-152 -54,-190', 'cam')}
  ${P('-51,-188 49,-188 44,-176 -45,-176', 'soc')}${P('-30,-152 28,-152 31,-140 -33,-140', 'soc')}
  ${P('-37,-128 35,-128 36,-116 -38,-116', 'than')}
  ${P('40,-202 54,-202 60,-154 46,-150', 'cam')}
  <polygon points="42,-186 56,-186 57,-172 43,-172" fill="#A33A2A" ${N}/>
  ${E(2, -205, 34, 10, 'than')}
  ${R(-41, -334, 12, 54, 3, 'than')}${R(-41, -334, 32, 12, 3, 'than')}<circle cx="-11" cy="-328" r="6" fill="#FFB070" ${N}/>
  ${E(4, -250, 54, 50, 'cam')}
  ${mat({ cx: 18, cy: -246, rx: 36, ry: 26, da: '#B97A55', toc: '#1E1414', bieu: `<rect x="8" y="-250" width="7" height="4" fill="${INK}"/><rect x="26" y="-250" width="7" height="4" fill="${INK}"/><rect x="6" y="-256" width="11" height="3" fill="${INK}"/><rect x="24" y="-256" width="11" height="3" fill="${INK}"/><rect x="15" y="-234" width="12" height="2.5" fill="${INK}"/>` })}`;

const JONAS = `
  ${binh(-82, -252)}${day(-76, -164)}
  ${P('-66,-152 -48,-150 -50,-134 -66,-136', 'than')}${P('-60,-214 -46,-214 -50,-150 -64,-152', 'lamxam')}
  ${P('-28,-136 -6,-136 -14,-38 -34,-38', 'lamxam')}${P('-42,-42 -12,-42 -10,-2 -46,0', 'than')}
  ${P('4,-136 28,-136 34,-36 10,-36', 'lamxam')}${P('6,-40 40,-40 46,4 8,4', 'than')}
  ${P('-56,-220 62,-220 66,-202 26,-136 -24,-136 -58,-202', 'lamxam')}
  ${P('-26,-144 28,-144 28,-132 -26,-132', 'than')}
  <rect x="-8" y="-198" width="24" height="18" rx="3" fill="#2A2740" ${N}/><circle cx="4" cy="-189" r="5" fill="#9FB8FF" ${N}/>
  ${P('40,-220 62,-220 66,-204 42,-204', 'lamngoc')}
  ${P('46,-218 62,-206 128,-252 118,-268', 'lamxam')}
  ${P('116,-272 134,-260 156,-272 158,-264 136,-246 120,-252', 'than')}
  ${E(4, -218, 36, 10, 'than')}
  <g transform="rotate(6 5 -262)">
    ${R(-48, -312, 106, 96, 30, 'lamxam')}
    ${R(-24, -322, 22, 12, 3, 'lamngoc')}
    <g transform="rotate(-14 32 -268)">${mat({ cx: 32, cy: -268, rx: 36, ry: 25, da: '#E9B999', toc: '#6B4A2E', bieu: `<rect x="22" y="-272" width="6" height="6" rx="3" fill="${INK}"/><rect x="40" y="-272" width="6" height="6" rx="3" fill="${INK}"/><path d="M24,-258 Q35,-248 46,-258" fill="none" stroke="${INK}" stroke-width="3"/>` })}
    <ellipse cx="32" cy="-268" rx="36" ry="25" fill="none" stroke="#1FB5D6" stroke-width="5"/></g>
  </g>`;

const MEI = `
  ${binh(-66, -208)}${day(-62, -132)}
  ${P('-30,-98 -10,-98 -14,-32 -30,-32', 'toi')}${P('-38,-36 -10,-36 -8,-2 -42,0', 'than')}
  ${P('4,-98 26,-98 28,-32 8,-32', 'toi')}${P('4,-36 34,-36 40,4 4,4', 'than')}
  ${P('-34,-190 36,-190 58,-112 44,-96 -46,-96 -58,-112', 'toi')}
  ${P('22,-132 50,-132 54,-112 26,-112', 'chanh')}
  ${P('-40,-186 -28,-186 -10,-148 -24,-142', 'toi')}
  <g transform="rotate(-6 8 -158)">${R(-16, -178, 50, 40, 5, 'quet')}<rect x="-6" y="-170" width="30" height="16" fill="#1B2140" ${N}/><rect x="-2" y="-164" width="16" height="4" fill="#D8E21F"/><path d="M-16,-150 Q-30,-130 -20,-112" fill="none" stroke="${INK}" stroke-width="5"/></g>
  ${P('32,-186 46,-184 36,-142 22,-148', 'toi')}
  <circle cx="-18" cy="-146" r="9" fill="url(#g-than)" ${N}/><circle cx="30" cy="-146" r="9" fill="url(#g-than)" ${N}/>
  ${E(2, -192, 30, 9, 'than')}
  <g transform="rotate(-8 4 -224)">
    ${R(42, -290, 11, 26, 3, 'than')}<circle cx="47" cy="-292" r="7" fill="#D8E21F" ${N}/>
    ${PATH('M-60,-196 Q-66,-268 4,-272 Q74,-268 68,-196 Z', 'toi')}
    ${P('-62,-206 70,-206 68,-194 -60,-194', 'chanh')}
    ${mat({ cx: 16, cy: -226, rx: 42, ry: 26, da: '#F1C9A5', toc: '#1A1410', bieu: `<circle cx="6" cy="-224" r="9" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="30" cy="-224" r="9" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="6" cy="-224" r="2.5" fill="${INK}"/><circle cx="30" cy="-224" r="2.5" fill="${INK}"/><circle cx="20" cy="-209" r="3" fill="${INK}"/>` })}
  </g>`;

const TARIQ = `
  ${binh(-96, -264)}${day(-90, -178)}
  ${P('-88,-216 -66,-216 -72,-150 -94,-154', 'xamam')}${P('-102,-158 -72,-154 -74,-124 -102,-128', 'kem')}
  ${P('-44,-150 -16,-150 -34,-38 -58,-42', 'xamam')}${P('-70,-46 -30,-42 -30,-2 -74,-4', 'than')}
  ${P('14,-150 42,-150 58,-38 32,-34', 'xamam')}${P('28,-40 66,-42 74,2 30,4', 'than')}
  ${P('-82,-240 84,-240 90,-214 50,-148 -48,-148 -88,-214', 'xamam')}
  ${P('-40,-230 44,-230 36,-184 -34,-184', 'hongtim')}
  ${P('-50,-158 50,-158 50,-144 -50,-144', 'than')}
  ${R(38, -166, 34, 26, 4, 'kem')}<rect x="51" y="-162" width="8" height="18" fill="${INK}"/><rect x="46" y="-157" width="18" height="8" fill="${INK}"/>
  ${P('-90,-246 -52,-248 -56,-214 -92,-212', 'xamam')}
  ${P('70,-212 92,-214 100,-152 78,-148', 'xamam')}${P('72,-154 104,-158 108,-126 76,-122', 'kem')}
  ${P('42,-250 102,-242 112,-204 60,-202', 'hongtim')}
  ${E(4, -240, 46, 12, 'than')}
  ${R(-70, -300, 22, 44, 4, 'xamam')}${R(58, -300, 22, 44, 4, 'xamam')}
  ${PATH('M-52,-236 Q-56,-322 6,-326 Q66,-322 62,-236 Z', 'xamam')}
  <path d="M-30,-304 L-18,-296 L-28,-288" fill="none" stroke="${INK}" stroke-width="4"/>
  ${mat({ cx: 20, cy: -270, rx: 36, ry: 22, da: '#6B4030', toc: '#140C0C', bieu: `<polygon points="6,-280 20,-274 20,-270 6,-276" fill="${INK}"/><polygon points="34,-280 22,-274 22,-270 34,-276" fill="${INK}"/><rect x="10" y="-270" width="6" height="5" fill="${INK}"/><rect x="26" y="-270" width="6" height="5" fill="${INK}"/><rect x="14" y="-256" width="14" height="3" fill="${INK}"/>` })}`;

const NV = [
  ['noor', 'Noor', '1,00 u', NOOR, 1.00],
  ['jonas', 'Jonas', '1,05 u', JONAS, 1.05],
  ['mei', 'Mei', '0,90 u', MEI, 0.90],
  ['tariq', 'Tariq', '1,08 u', TARIQ, 1.08],
];

const W = 1700, H = 1320;
const use = (id, x, y, s, f = '') => `<use href="#${id}" transform="translate(${x} ${y}) scale(${s})" ${f ? `filter="url(#${f})"` : ''}/>`;
const bong = (x, y, s) => `<ellipse cx="${x}" cy="${y}" rx="${70 * s}" ry="${50 * s}" fill="#05040F" opacity=".45"/>`;
const chu = (x, y, t, c = '#E6E1F5', size = 20, w = 600) => `<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="middle">${t}</text>`;
const trai = (x, y, t, c, size = 22) => `<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="700">${t}</text>`;

// Hàng 1: màu cỡ lớn (260 px mỗi u). Hàng 2: tô đen cùng cỡ. Hàng 3: cỡ trong game 108 px và 60 px.
const S1 = 260 / 300, X1 = [260, 620, 980, 1340];
let body = '';
body += `<rect width="${W}" height="${H}" fill="${NEN}"/>`;
body += `<polygon points="0,0 520,0 1500,560 1100,560" fill="#B9A8FF" opacity=".06"/><polygon points="0,0 260,0 900,560 700,560" fill="#D9CCFF" opacity=".05"/>`;
for (let i = 0; i < 70; i++) { const x = (i * 397) % W, y = (i * 211) % 500; body += `<circle cx="${x}" cy="${y}" r="${1 + (i % 3) * 0.6}" fill="#CFC8F0" opacity=".5"/>`; }
body += trai(40, 50, 'Phác nhanh 4 nhân vật chính, hướng chéo xuống, sáng chính từ trên trái', '#F3EEFF', 26);
body += `<text x="40" y="80" fill="#A9A2C9" font-family="Segoe UI, Arial, sans-serif" font-size="17">Theo art/art-style-chung.md. Bộ đồ ngoài, bậc 0 (bình Oxy, bộ đẩy dùng chung). Hàng trên 260 px mỗi u, hàng dưới cỡ trong game.</text>`;
const Y1 = 470;
NV.forEach(([id, ten, cao], i) => { body += bong(X1[i], Y1, S1) + use(id, X1[i], Y1, S1); body += chu(X1[i], Y1 + 46, `${ten}  ${cao}`); });

// Hàng 2: tô đen
const Y2T = 540, Y2 = 870;
body += `<rect x="20" y="${Y2T}" width="${W - 40}" height="${Y2 - Y2T + 60}" rx="10" fill="#D9D5E6"/>`;
body += trai(40, Y2T + 34, 'Tô đen, cùng cỡ', '#1E1C3D', 20);
NV.forEach(([id], i) => { body += use(id, X1[i], Y2, S1, 'den'); });

// Hàng 3: cỡ trong game
const Y3T = 960;
body += trai(40, Y3T + 30, 'Cỡ trong game: 108 px mỗi u (1080p) và 60 px mỗi u (camera co-op lùi xa nhất)', '#F3EEFF', 20);
const nhom = (x0, y, s, nen, f, nhan) => {
  let o = `<rect x="${x0}" y="${y - 200}" width="410" height="250" rx="8" fill="${nen}" stroke="#3A3660"/>`;
  const buoc = 278 * s; // đủ chỗ cho tay chỉ của Jonas không chạm bình Oxy người bên cạnh
  NV.forEach(([id], i) => { const x = x0 + 205 + (i - 1.5) * buoc; if (!f) o += bong(x, y, s); o += use(id, x, y, s, f); });
  return o + chu(x0 + 205, y + 36, nhan, nen === NEN ? '#E6E1F5' : '#1E1C3D', 16, 500);
};
const Y3 = 1240;
body += nhom(15, Y3, 108 / 300, NEN, '', 'Màu, 108 px mỗi u');
body += nhom(435, Y3, 108 / 300, '#D9D5E6', 'den', 'Tô đen, 108 px mỗi u');
body += nhom(855, Y3, 60 / 300, NEN, '', 'Màu, 60 px mỗi u');
body += nhom(1275, Y3, 60 / 300, '#D9D5E6', 'den', 'Tô đen, 60 px mỗi u');

const defs = `<defs>
${Object.entries(MAU).map(grad).join('\n')}
<filter id="muc" x="-30%" y="-20%" width="160%" height="140%">
  <feMorphology in="SourceAlpha" operator="dilate" radius="7" result="d"/>
  <feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="net"/>
  <feOffset in="SourceAlpha" dx="6" dy="6" result="lech"/>
  <feComposite in="SourceAlpha" in2="lech" operator="out" result="mep"/>
  <feFlood flood-color="${RIM}" flood-opacity=".85"/><feComposite in2="mep" operator="in" result="vien"/>
  <feMerge><feMergeNode in="net"/><feMergeNode in="SourceGraphic"/><feMergeNode in="vien"/></feMerge>
</filter>
<filter id="den" x="-30%" y="-20%" width="160%" height="140%"><feFlood flood-color="#0D0B18"/><feComposite in2="SourceAlpha" operator="in"/></filter>
${NV.map(([id, , , g]) => `<g id="${id}" filter="url(#muc)">${g}</g>`).join('\n')}
</defs>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n${defs}\n${body}\n</svg>\n`;
const ra = join(dirname(fileURLToPath(import.meta.url)), 'phac-thao-4-nhan-vat.svg');
writeFileSync(ra, svg);
console.log('ghi', ra, svg.length, 'byte');

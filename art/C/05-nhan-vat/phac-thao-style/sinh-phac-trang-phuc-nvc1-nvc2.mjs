// Sinh trang-phuc-nvc1-nvc2.svg: phác Noor (NVC1, nữ) và Jonas (NVC2, nam) theo trang-phuc-nvc1-nvc2.md.
// Chạy: node art/C/05-nhan-vat/phac-thao-style/sinh-phac-trang-phuc-nvc1-nvc2.mjs
// Toạ độ: chân ở (0,0), 300 đơn vị = 1 u, trục y hướng xuống. Helper và bảng màu lấy từ sinh-phac-thao.mjs.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const INK = '#120E2A';
const NEN = '#1E1C3D';
const RIM = '#E6D8FF';

const MAU = {
  cam: ['#FF9D55', '#F26B1D', '#9C3B2A'],
  than: ['#5E5A76', '#423D5B', '#2B2742'],
  bonh: ['#E3D9C6', '#B3A893', '#6F6774'],
  lamxam: ['#93A6BF', '#667C99', '#3F4C6C'],
  lamngoc: ['#7FE6F7', '#1FB5D6', '#136F93'],
};
const grad = ([id, [s, g, t]]) =>
  `<linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s}"/><stop offset=".3" stop-color="${s}"/><stop offset=".3" stop-color="${g}"/><stop offset=".66" stop-color="${g}"/><stop offset=".66" stop-color="${t}"/><stop offset="1" stop-color="${t}"/></linearGradient>`;

const N = 'stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"';
const P = (pts, m) => `<polygon points="${pts}" fill="url(#g-${m})" ${N}/>`;
const R = (x, y, w, h, rx, m, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#g-${m})" ${N} ${extra}/>`;
const E = (cx, cy, rx, ry, m, extra = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#g-${m})" ${N} ${extra}/>`;
const binh = (x, y) => R(x, y, 36, 84, 15, 'bonh', `transform="rotate(-8 ${x + 18} ${y + 42})"`) + `<rect x="${x + 6}" y="${y + 10}" width="24" height="8" fill="${INK}" opacity=".5" transform="rotate(-8 ${x + 18} ${y + 42})"/>`;
const day = (x, y) => P(`${x},${y} ${x + 22},${y} ${x + 20},${y + 32} ${x + 4},${y + 38}`, 'than');

// Mặt trong kính mũ: da, mắt, tóc, lớp kính
const mat = ({ cx, cy, rx, ry, da, toc, bieu }) => `
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#1B2140" ${N}/>
  <ellipse cx="${cx + 4}" cy="${cy + 4}" rx="${rx * 0.62}" ry="${ry * 0.86}" fill="${da}"/>
  <path d="M${cx - rx * 0.6},${cy - ry * 0.45} Q${cx + 4},${cy - ry * 1.05} ${cx + rx * 0.7},${cy - ry * 0.45} L${cx + rx * 0.6},${cy - ry * 0.25} Q${cx + 4},${cy - ry * 0.6} ${cx - rx * 0.5},${cy - ry * 0.2} Z" fill="${toc}"/>
  ${bieu}
  <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#4A5BA8" opacity=".28"/>
  <path d="M${cx - rx * 0.7},${cy - ry * 0.1} Q${cx - rx * 0.55},${cy - ry * 0.75} ${cx - rx * 0.05},${cy - ry * 0.85}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".8"/>`;

// Noor (NVC1): đồ liền bonh, mảng cam trên vai, túi ngực, đai chéo, ủng than viền cam
const NOOR = `
  ${binh(-72, -240)}${day(-68, -152)}
  ${P('-30,-122 -8,-122 -12,-36 -30,-36', 'bonh')}
  ${P('2,-122 26,-122 28,-34 6,-34', 'bonh')}
  ${P('-38,-40 -8,-40 -6,-2 -42,0', 'than')}
  ${P('0,-38 34,-38 40,4 2,4', 'than')}
  ${P('-54,-202 -40,-202 -44,-150 -58,-154', 'bonh')}
  ${P('40,-202 54,-202 60,-154 46,-150', 'bonh')}
  ${P('-46,-206 48,-206 40,-160 36,-122 -36,-122 -40,-160', 'bonh')}
  ${P('-48,-206 46,-206 50,-192 -44,-190', 'cam')}
  ${P('-54,-202 -40,-202 -44,-186 -56,-186', 'cam')}
  ${P('40,-202 54,-202 56,-186 42,-186', 'cam')}
  ${P('-44,-160 -36,-160 -36,-122 -40,-122', 'cam')}
  ${P('36,-160 44,-160 40,-122 36,-122', 'cam')}
  <rect x="-1" y="-200" width="3" height="78" fill="${INK}" opacity=".7"/>
  ${R(-36, -178, 22, 26, 4, 'than')}${R(14, -178, 22, 26, 4, 'than')}
  ${P('-42,-198 -32,-204 34,-146 24,-138', 'than')}
  ${R(-40, -134, 80, 10, 3, 'than')}
  <circle cx="-51" cy="-146" r="8" fill="url(#g-than)" ${N}/><circle cx="50" cy="-146" r="8" fill="url(#g-than)" ${N}/>
  ${R(-6, -220, 12, 16, 3, 'than')}
  <g transform="rotate(-8 4 -224)">
    ${R(42, -290, 11, 26, 3, 'than')}<circle cx="47" cy="-292" r="7" fill="#F26B1D" ${N}/>
    ${E(4, -250, 54, 50, 'cam')}
    ${mat({ cx: 18, cy: -246, rx: 36, ry: 26, da: '#B97A55', toc: '#1E1414', bieu: `<rect x="8" y="-250" width="7" height="4" fill="${INK}"/><rect x="26" y="-250" width="7" height="4" fill="${INK}"/><rect x="6" y="-256" width="11" height="3" fill="${INK}"/><rect x="24" y="-256" width="11" height="3" fill="${INK}"/><rect x="15" y="-234" width="12" height="2.5" fill="${INK}"/>` })}
  </g>`;

// Jonas (NVC2): áo trắng cổ đứng, mảng lam ngọc ở vai, đai chéo, quần ống bó, ủng than viền lam
const JONAS = `
  ${binh(-82, -252)}${day(-76, -164)}
  ${P('-66,-152 -48,-150 -50,-134 -66,-136', 'than')}
  ${P('-60,-214 -46,-214 -50,-150 -64,-152', 'bonh')}
  ${P('-28,-136 -6,-136 -14,-38 -34,-38', 'bonh')}
  ${P('-42,-42 -12,-42 -10,-2 -46,0', 'than')}
  ${P('4,-136 28,-136 34,-36 10,-36', 'bonh')}
  ${P('6,-40 40,-40 46,4 8,4', 'than')}
  ${P('-56,-220 62,-220 66,-202 26,-136 -24,-136 -58,-202', 'bonh')}
  ${P('-56,-220 -30,-220 -36,-200 -58,-206', 'lamxam')}
  ${P('40,-220 62,-220 66,-204 42,-204', 'lamngoc')}
  ${P('-44,-200 -34,-206 34,-140 26,-132', 'than')}
  ${R(-26, -144, 54, 8, 2, 'than')}
  ${P('-26,-222 26,-222 30,-212 -30,-212', 'bonh')}
  <rect x="-8" y="-198" width="24" height="18" rx="3" fill="#2A2740" ${N}/><circle cx="4" cy="-189" r="5" fill="#9FB8FF" ${N}/>
  ${P('52,-218 70,-212 84,-148 64,-140', 'bonh')}
  ${P('60,-150 84,-156 86,-124 62,-120', 'than')}
  ${E(4, -218, 36, 10, 'than')}
  <g transform="rotate(6 5 -262)">
    <path d="M-30,-268 Q-40,-226 -24,-212 L-20,-250 Z" fill="#2F4BA0" ${N}/>
    <path d="M36,-268 Q46,-226 30,-212 L26,-250 Z" fill="#2F4BA0" ${N}/>
    <ellipse cx="5" cy="-262" rx="30" ry="34" fill="#E9B999" ${N}/>
    <path d="M-32,-266 Q-34,-306 6,-304 Q38,-304 36,-266 Q24,-288 0,-288 Q-16,-284 -32,-266 Z" fill="#2F4BA0" ${N}/>
    <rect x="-4" y="-272" width="5" height="6" rx="2" fill="${INK}"/><rect x="14" y="-272" width="5" height="6" rx="2" fill="${INK}"/>
    <path d="M0,-248 Q7,-242 14,-248" fill="none" stroke="${INK}" stroke-width="2.5"/>
  </g>`;

const NV = [
  ['noor2', 'Noor (NVC1, nữ)', 1.0, NOOR],
  ['jonas2', 'Jonas (NVC2, nam)', 1.05, JONAS],
];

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

const W = 1000, H = 1120;
const use = (id, x, y, s, f = '') => `<use href="#${id}" transform="translate(${x} ${y}) scale(${s})" ${f ? `filter="url(#${f})"` : ''}/>`;
const chu = (x, y, t, c = '#E6E1F5', size = 20, w = 600) => `<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="${w}" text-anchor="middle">${t}</text>`;
const trai = (x, y, t, c, size = 22) => `<text x="${x}" y="${y}" fill="${c}" font-family="Segoe UI, Arial, sans-serif" font-size="${size}" font-weight="700">${t}</text>`;

let body = `<rect width="${W}" height="${H}" fill="${NEN}"/>`;
body += trai(40, 50, 'Phác trang phục NVC1 Noor và NVC2 Jonas, theo trang-phuc-nvc1-nvc2.md', '#F3EEFF', 26);
body += `<text x="40" y="80" fill="#A9A2C9" font-family="Segoe UI, Arial, sans-serif" font-size="17">Hàng trên 260 px mỗi u, hàng giữa tô đen cùng cỡ, hàng dưới cỡ trong game 108 px mỗi u.</text>`;

const X = [300, 700];
const S1 = 260 / 300, Y1 = 440;
NV.forEach(([id, ten, cao], i) => { body += use(id, X[i], Y1, S1); body += chu(X[i], Y1 + 46, `${ten}  ${cao} u`); });

body += `<rect x="20" y="520" width="${W - 40}" height="360" rx="10" fill="#D9D5E6"/>`;
body += trai(40, 554, 'Tô đen, cùng cỡ', '#1E1C3D', 20);
const Y2 = 840;
NV.forEach(([id], i) => { body += use(id, X[i], Y2, S1, 'den'); });

const S3 = 108 / 300, Y3 = 1060;
body += `<rect x="20" y="935" width="${W - 40}" height="150" rx="10" fill="${NEN}" stroke="#3A3660"/>`;
body += trai(40, 968, 'Cỡ trong game: 108 px mỗi u (1080p)', '#F3EEFF', 18);
NV.forEach(([id], i) => { body += use(id, X[i] + 120, Y3, S3); });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">\n${defs}\n${body}\n</svg>\n`;
const ra = join(dirname(fileURLToPath(import.meta.url)), 'trang-phuc-nvc1-nvc2.svg');
writeFileSync(ra, svg);
console.log('ghi', ra, svg.length, 'byte');

// Sinh 2 tờ phác style dụng cụ MVP (SVG) rồi xuất PNG bằng Chrome headless.
// Chạy từ gốc repo: node art/C/11-vu-khi-trang-bi/phac-thao-style/ve-phac-thao.mjs
// Vẽ ở 4 lần cỡ trong game: 1 u = 432 px (Noor cao 108 px ở 1080p). Hình 1x là thu nhỏ 0,25 của cùng hình.
import fs from 'fs'
import { execFileSync } from 'child_process'

const DIR = 'art/C/11-vu-khi-trang-bi/phac-thao-style/'
const U = 432
const INK = '#16132E', RIM = '#FFF3DC', BG = '#1E1C3D'
const WARM = '#FFF4D6', BLUE = '#3D7BFF', TEAL = '#80C5C8'
const T = {
  cream: { L: '#F0E4C6', M: '#CBB892', D: '#7D7080' },
  beige: { L: '#D6BE98', M: '#A88E6C', D: '#64566A' },
  rust: { L: '#C27A5A', M: '#93503F', D: '#57323F' },
  grip: { L: '#6A6070', M: '#463E50', D: '#2A2538' },
  steel: { L: '#B8B4C0', M: '#8C8798', D: '#55506A' },
  ice: { L: '#E4F0F2', M: '#A9CAD3', D: '#6A8296' },
  board: { L: '#4A4660', M: '#34304A', D: '#221F34' },
  orange: { L: '#FF8C4C', M: '#F26B1D', D: '#9C3E33' },
  coal: { L: '#5E5A6C', M: '#403C50', D: '#29263A' },
  gray: { L: '#A8A4B4', M: '#7A7590', D: '#4C4862' },
  helm: { L: '#E6E1EA', M: '#B9B3C4', D: '#6E6884' },
  visor: { L: '#3A5470', M: '#22304A', D: '#141C30' },
  band: { L: '#B0503E', M: '#8E3A2E', D: '#5A2830' },
}
const DARK = '#1A1830'

const P = pts => 'M' + pts.map(p => p.join(',')).join('L') + 'Z'
const poly = (cx, cy, rx, ry, n = 8, rot = Math.PI / n) =>
  Array.from({ length: n }, (_, i) => [+(cx + rx * Math.cos(rot + i * 2 * Math.PI / n)).toFixed(1), +(cy + ry * Math.sin(rot + i * 2 * Math.PI / n)).toFixed(1)])

let uid = 0
const clips = []
// Một khối: 3 tông cắt cứng (sáng trên, tối dưới), viền sáng phía trên trái, nét mực ngả chàm.
function part(pts, t, l, dk, w = 11) {
  const d = P(pts), id = 'c' + uid++
  clips.push(`<clipPath id="${id}"><path d="${d}"/></clipPath>`)
  return `<g><path d="${d}" fill="${t.M}"/><g clip-path="url(#${id})">` +
    `<path d="M-2000,-2000H2000V${l + 3}L-2000,${l - 3}Z" fill="${t.L}"/>` +
    `<path d="M-2000,2000H2000V${dk - 3}L-2000,${dk + 3}Z" fill="${t.D}"/>` +
    `<path d="${d}" transform="translate(3,5)" fill="none" stroke="${RIM}" stroke-width="5" opacity=".85"/></g>` +
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/></g>`
}
const flat = (pts, fill, w = 6) => `<path d="${P(pts)}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>`
const line = (pts, w = 4, c = INK) => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const glow = s => `<g class="glow" filter="url(#glow)">${s}</g>`
const dot = (x, y, r, c) => `<path d="${P(poly(x, y, r, r))}" fill="${c}"/>`

// Mỗi món: body (để tô đen) và glow (lớp phát sáng riêng). Trục dài nằm ngang, đầu dụng cụ bên phải.
const TOOLS = [
  {
    id: 'laotu', ten: 'Lao từ', ma: 'TOL-211', dai: 0.55, cx: 118, cy: 0, ho: 'Seed Station', dau: 'đĩa từ và mũi lao ngạnh',
    body: () => [
      part(poly(98, 22, 20, 16), T.steel, 14, 30),
      line([[84, 18], [112, 18]]), line([[82, 26], [114, 26]]),
      part([[0, -12], [44, -16], [52, 6], [36, 24], [6, 18], [-4, 4]], T.grip, -4, 12),
      part([[34, -16], [150, -20], [164, -11], [164, 11], [150, 15], [38, 15]], T.cream, -6, 8),
      part([[66, -18], [84, -18.6], [84, 15], [66, 15]], T.rust, -6, 8, 5),
      part([[160, -30], [172, -34], [184, -24], [187, 0], [184, 24], [172, 34], [160, 30], [156, 0]], T.rust, -14, 14),
      line([[171, -26], [173, 26]]),
      part([[184, -5], [200, -5], [202, -18], [217, -9], [242, 0], [217, 9], [202, 18], [200, 5], [184, 5]], T.cream, -3, 3),
    ].join(''),
    glow: () => glow(dot(124, -10, 7, WARM) + dot(238, 0, 9, WARM) + line([[204, -12], [238, 0], [204, 12]], 5, WARM)),
  },
  {
    id: 'khaithac', ten: 'Dụng cụ khai thác', ma: 'TOL-102', dai: 0.45, cx: 98, cy: 0, ho: 'Seed Station', dau: 'mũi khoan xoắn và móc nạy',
    body: () => [
      part([[12, -30], [22, -60], [84, -64], [92, -34], [76, -34], [72, -48], [32, -46], [28, -30]], T.grip, -56, -40),
      part([[128, 26], [150, 32], [170, 58], [158, 66], [144, 48], [124, 38]], T.beige, 36, 52),
      part([[0, -30], [112, -38], [126, -26], [126, 30], [112, 38], [10, 36], [0, 24]], T.cream, -14, 16),
      part([[30, -32], [46, -33.5], [46, 36.6], [30, 35.5]], T.rust, -14, 16, 5),
      part([[126, -30], [142, -25], [142, 25], [126, 30]], T.rust, -8, 10),
      part([[142, -22], [198, 0], [142, 22]], T.steel, -6, 6),
      line([[152, -18], [162, 14]], 5), line([[166, -12.3], [176, 8.2]], 5), line([[180, -6.6], [188, 3.4]], 5),
    ].join(''),
    glow: () => glow(dot(100, -26, 7, WARM) + dot(194, 0, 10, WARM)),
  },
  {
    id: 'sungluoi', ten: 'Súng lưới', ma: 'TOL-202', dai: 0.40, cx: 88, cy: 4, ho: 'Ingrid chế', dau: 'miệng loe và hộp Lưới cuộn',
    body: () => [
      part([[14, 6], [38, 6], [34, 52], [14, 54], [8, 42]], T.grip, 10, 42),
      line([[12, 22], [36, 16]]), line([[11, 34], [35, 28]]), line([[10, 46], [34, 40]]),
      part([[0, -20], [98, -24], [110, -15], [110, 13], [0, 14]], T.beige, -10, 6),
      part([[26, -20], [76, -22], [72, 10], [24, 12]], T.cream, -14, 4, 5),
      dot(36, -11, 7, T.steel.D), dot(62, -12, 7, T.steel.D),
      part([[108, -16], [122, -16], [178, -48], [178, 48], [122, 16], [108, 16]], T.cream, -14, 14),
      part([[170, -42], [180, -46], [185, 0], [180, 46], [170, 42], [166, 0]], { L: DARK, M: DARK, D: DARK }, -99, 99, 6),
      part(poly(58, 26, 23, 23), T.rust, 14, 36),
      dot(58, 26, 8, DARK),
    ].join(''),
    glow: () => glow(dot(100, -14, 6, WARM) +
      line([[172, -30], [180, -10], [172, 10], [180, 30]], 3, WARM) + line([[176, -36], [176, 36]], 3, WARM)),
  },
  {
    id: 'duixung', ten: 'Dùi xung', ma: 'TOL-201', dai: 0.35, cx: 76, cy: 0, ho: 'Ingrid chế', dau: 'hai chấu chẻ đôi',
    body: () => [
      part([[0, -11], [52, -13], [54, 13], [0, 11], [-4, 0]], T.grip, -4, 6),
      line([[10, -10], [4, 10]]), line([[24, -11], [18, 11]]), line([[38, -12], [32, 12]]),
      part([[50, -22], [64, -22], [66, 0], [64, 22], [50, 22]], T.beige, -10, 10),
      part([[64, -16], [108, -18], [118, -10], [118, 10], [108, 18], [64, 16]], T.rust, -6, 8),
      part([[74, -14], [100, -15], [98, 4], [74, 5]], T.cream, -9, 2, 5),
      part([[112, -22], [152, -27], [155, -14], [118, -10]], T.cream, -21, -14),
      part([[118, 10], [155, 14], [152, 27], [112, 22]], T.cream, 14, 21),
    ].join(''),
    glow: () => glow(dot(151, -20, 6, BLUE) + dot(151, 20, 6, BLUE) +
      line([[151, -18], [145, -6], [156, 0], [146, 8], [151, 18]], 4, BLUE)),
  },
  {
    id: 'longmau', ten: 'Lồng mẫu', ma: 'TOL-501', dai: 0.5, cx: 95, cy: 0, ho: 'Ingrid chế', dau: 'trụ 3 ô tròn, quai kéo',
    body: () => [
      line([[-28, 0], [-80, 18], [-120, 10]], 14), line([[-28, 0], [-80, 18], [-120, 10]], 6, T.steel.M),
      part([[8, -18], [-16, -26], [-30, -10], [-30, 10], [-16, 26], [8, 18]], T.grip, -12, 12),
      flat([[-6, -10], [-18, -12], [-21, 0], [-18, 12], [-6, 10]], DARK, 5),
      part([[10, -44], [22, -54], [186, -54], [198, -44], [198, 44], [186, 54], [22, 54], [10, 44]], T.beige, -26, 30),
      ...[24, 76, 128, 180].map(x => part([[x, -54], [x + 10, -54], [x + 10, 54], [x, 54]], T.rust, -26, 30, 5)),
      part([[198, -44], [210, -34], [216, 0], [210, 34], [198, 44]], T.cream, -20, 20),
      ...[55, 107, 159].map(x => flat(poly(x, -2, 19, 19), DARK, 6)),
      part([[36, -68], [170, -68], [177, -61], [170, -54], [36, -54], [29, -61]], T.ice, -64, -58, 6),
    ].join(''),
    glow: () => glow(`<path d="${P(poly(107, 0, 11, 8, 6))}" fill="${TEAL}"/>` + dot(107, -2, 16, TEAL + '55')),
  },
  {
    id: 'kichnguon', ten: 'Bộ kích nguồn', ma: 'TOL-401', dai: 0.3, cx: 72, cy: 0, ho: 'Ingrid chế từ phế liệu', dau: 'hộp vỏ tàu và hai kẹp cáp',
    body: () => [
      `<path d="M86,-14 C102,-20 104,-38 112,-38" fill="none" stroke="${INK}" stroke-width="15"/><path d="M86,-14 C102,-20 104,-38 112,-38" fill="none" stroke="${T.grip.M}" stroke-width="6"/>`,
      `<path d="M86,16 C102,18 106,26 118,25" fill="none" stroke="${INK}" stroke-width="15"/><path d="M86,16 C102,18 106,26 118,25" fill="none" stroke="${T.grip.M}" stroke-width="6"/>`,
      part([[-4, -28], [78, -36], [92, -24], [90, 34], [8, 40], [-6, 28]], T.rust, -18, 22),
      part([[8, -30], [50, -33], [48, -18], [6, -15]], T.cream, -28, -18, 5),
      part([[20, -6], [72, -10], [72, 24], [22, 28]], T.board, -4, 20, 5),
      flat([[50, 0], [64, -2], [62, 14], [48, 12]], '#141226', 0),
      part([[106, -44], [136, -52], [141, -44], [124, -38], [143, -32], [137, -24], [106, -30]], T.cream, -46, -30),
      part([[114, 18], [146, 10], [151, 18], [134, 24], [153, 30], [147, 38], [114, 32]], T.cream, 14, 30),
    ].join(''),
    glow: () => glow(dot(32, 6, 7, WARM) + line([[139, -36], [146, -30], [141, -26], [148, -20]], 3, WARM)),
  },
]
const ROT = 25 // nghiêng chéo xuống phải, như vật nằm theo trục lưới isometric

const defs = () => `<defs>
<filter id="glow" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="den"><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"/></filter>
<filter id="mo"><feGaussianBlur stdDeviation="10"/></filter>
<linearGradient id="vet" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4D6" stop-opacity=".10"/><stop offset=".6" stop-color="#FFF4D6" stop-opacity="0"/></linearGradient>
${clips.join('\n')}
</defs>`
const FONT = `font-family="Segoe UI, Arial, sans-serif"`
const txt = (x, y, s, size = 20, fill = '#EDE6F5', weight = 400) => `<text x="${x}" y="${y}" ${FONT} font-size="${size}" font-weight="${weight}" fill="${fill}">${s}</text>`
const nen = (w, h) => `<rect width="${w}" height="${h}" fill="${BG}"/><path d="M0,0H${w * 0.55}L${w * 0.25},${h}H0Z" fill="url(#vet)"/>`

// Tờ 1: 6 dụng cụ MVP
{
  const W = 1920, H = 1260
  const bodies = TOOLS.map(t => { t.svgBody = t.body(); t.svgGlow = t.glow(); return t })
  const cell = (t, i) => {
    const x = 330 + (i % 3) * 630, y = 250 + Math.floor(i / 3) * 330
    const len = t.dai * U
    return `<ellipse cx="${x + 10}" cy="${y + 70}" rx="${len * 0.42}" ry="${len * 0.1}" fill="#0C0A20" opacity=".6" filter="url(#mo)"/>
<g transform="translate(${x},${y}) rotate(${ROT}) translate(${-t.cx},${-t.cy})">${t.svgBody}${t.svgGlow}</g>
${txt(x - 270, y + 140, `${t.ten} (${t.ma})`, 26, '#F4EEDC', 600)}
${txt(x - 270, y + 170, `${t.ho}. Nhận ra bằng: ${t.dau}.`, 17, '#B9B3CC')}
${txt(x - 270, y + 194, `Dài ${String(t.dai).replace('.', ',')} u, trên tay ${Math.round(t.dai * 108)} px ở 1080p`, 17, '#B9B3CC')}`
  }
  const sil = (t, i, s, y0) => {
    const x = 200 + i * 290
    return `<g transform="translate(${x},${y0}) scale(${s}) rotate(${ROT}) translate(${-t.cx},${-t.cy})" filter="url(#den)">${t.svgBody}</g>`
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
${defs()}${nen(W, H)}
${txt(60, 64, 'Dụng cụ MVP, phác style 2026-11-27', 34, '#F4EEDC', 700)}
${txt(60, 98, 'Prop nhìn chéo xuống, vẽ 4 lần cỡ trong game (1 u = 432 px). Sáng chính trên trái. Đốm sáng là lớp phát sáng riêng có bloom. Bản phác, chưa phải hình chốt.', 19, '#B9B3CC')}
${bodies.map(cell).join('\n')}
<rect x="40" y="860" width="${W - 80}" height="370" rx="6" fill="#DCD8E4"/>
${txt(60, 894, 'Tô đen, tắt lớp phát sáng. Hàng trên: cỡ trên tay ở 1080p (1 u = 108 px). Hàng dưới: phóng 2 lần để xem.', 19, '#2A2640', 600)}
${bodies.map((t, i) => sil(t, i, 0.25, 960)).join('')}
${bodies.map((t, i) => sil(t, i, 0.5, 1100)).join('')}
${bodies.map((t, i) => txt(200 + i * 290 - 70, 1205, t.ten, 16, '#2A2640', 600)).join('')}
</svg>`
  fs.writeFileSync(DIR + 'dung-cu-mvp.svg', svg)
}

// Tờ 2: Noor cầm Lao từ, hướng chéo xuống
{
  const W = 1500, H = 960
  const tool = TOOLS[0]
  const grip = 26, gx = 20, gy = -196, a = 28 * Math.PI / 180
  const at = x => [+(gx + (x - grip) * Math.cos(a)).toFixed(1), +(gy + (x - grip) * Math.sin(a)).toFixed(1)]
  const [fx, fy] = at(100)
  const toolG = `<g transform="translate(${gx},${gy}) rotate(28) translate(${-grip},0)">${tool.body()}</g>`
  const toolGlow = `<g transform="translate(${gx},${gy}) rotate(28) translate(${-grip},0)">${tool.glow()}</g>`
  const noorBody = [
    part([[-70, -300], [-30, -312], [-20, -200], [-62, -190], [-80, -210]], T.cream, -280, -215),
    part([[-70, -196], [-44, -200], [-48, -176], [-66, -174]], T.grip, -194, -182),
    part([[-38, -178], [-6, -176], [-14, -100], [-44, -104]], T.coal, -170, -120),
    part([[-46, -108], [-14, -104], [-34, -40], [-60, -48]], T.orange, -92, -62),
    part([[-62, -52], [-32, -42], [-38, -20], [-70, -26]], T.gray, -46, -30),
    part([[0, -178], [40, -180], [38, -100], [6, -98]], T.coal, -170, -120),
    part([[6, -104], [40, -106], [44, -30], [14, -28]], T.orange, -90, -50),
    part([[12, -34], [48, -36], [60, -6], [16, 0]], T.gray, -28, -10),
    part([[-52, -290], [54, -292], [60, -262], [34, -214], [44, -176], [-40, -174], [-32, -214], [-56, -262]], T.coal, -272, -200),
    part([[-30, -282], [50, -286], [52, -262], [30, -228], [-14, -226], [-34, -256]], T.orange, -272, -240, 6),
    part([[-38, -186], [44, -188], [46, -172], [-40, -170]], T.gray, -184, -176, 6),
    part([[-70, -292], [-44, -298], [-36, -268], [-62, -256], [-76, -270]], T.orange, -286, -264),
    part([[-66, -276], [-40, -280], [-22, -222], [-48, -210]], T.coal, -270, -220),
    part([[-48, -216], [-24, -226], [22, -204], [12, -182]], T.coal, -214, -196),
    part(poly(6, -356, 80, 80, 12), T.helm, -400, -320),
    part(poly(26, -346, 54, 42, 12), T.visor, -372, -330, 8),
    flat([[-12, -372], [12, -384], [16, -377], [-6, -364]], RIM, 0),
    part([[54, -404], [64, -406], [64, -462], [90, -462], [90, -473], [54, -473]], T.gray, -468, -420, 7),
    toolG,
    part(poly(24, -192, 17, 17), T.gray, -200, -184),
    part([[52, -282], [78, -278], [86, -216], [60, -212]], T.coal, -270, -224),
    part([[54, -248], [82, -250], [83, -233], [56, -231]], T.band, -246, -236, 5),
    part([[60, -220], [86, -222], [fx + 8, fy - 6], [fx - 14, fy + 2]], T.coal, -212, -180),
    part([[46, -298], [76, -290], [80, -266], [58, -254], [40, -270]], T.orange, -288, -262),
    part(poly(fx, fy, 16, 16), T.gray, fy - 8, fy + 8),
  ].join('')
  const noor = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">${noorBody}${toolGlow}</g>`
  const noorDen = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})" filter="url(#den)">${noorBody}</g>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
${defs()}${nen(W, H)}
${txt(60, 64, 'Noor cầm Lao từ, hướng chéo xuống', 34, '#F4EEDC', 700)}
${txt(60, 98, 'Cùng tay vẽ với dụng cụ, cùng 4 lần cỡ. Noor ở đây chỉ để đo tỉ lệ dụng cụ trên tay, hình Noor theo brief nhân vật.', 19, '#B9B3CC')}
<ellipse cx="420" cy="900" rx="140" ry="22" fill="#0C0A20" opacity=".5" filter="url(#mo)"/>
${noor(400, 880, 1)}
${txt(820, 170, '1080p, Noor 108 px', 20, '#F4EEDC', 600)}
${noor(900, 330, 0.25)}
${txt(1040, 170, '720p, 72 px', 20, '#F4EEDC', 600)}
${noor(1110, 300, 1 / 6)}
${txt(1240, 170, 'Phóng 2 lần', 20, '#F4EEDC', 600)}
${noor(1300, 420, 0.5)}
<rect x="800" y="480" width="660" height="300" rx="6" fill="#DCD8E4"/>
${txt(820, 514, 'Tô đen, tắt lớp phát sáng: 108 px và 216 px', 19, '#2A2640', 600)}
${noorDen(900, 730, 0.25)}
${noorDen(1150, 760, 0.5)}
${txt(820, 830, 'Lao từ dài 0,55 u, chĩa theo hướng ngắm. Tay sau giữ cán, tay trước đỡ dưới thân.', 17, '#B9B3CC')}
${txt(820, 856, 'Mũi lao và đèn trạng thái là lớp phát sáng trắng ấm, không dùng cam hay hổ phách.', 17, '#B9B3CC')}
</svg>`
  fs.writeFileSync(DIR + 'noor-cam-lao-tu.svg', svg)
}

// Xuất PNG
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync)
for (const [f, w, h] of [['dung-cu-mvp', 1920, 1260], ['noor-cam-lao-tu', 1500, 960]]) {
  const abs = fs.realpathSync(DIR + f + '.svg').replace(/\\/g, '/')
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${w},${h}`, `--screenshot=${fs.realpathSync(DIR)}/${f}.png`, 'file:///' + abs], { stdio: 'ignore' })
  console.log('ok', DIR + f + '.png', fs.statSync(DIR + f + '.png').size)
}

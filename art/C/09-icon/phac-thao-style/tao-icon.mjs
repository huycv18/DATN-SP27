// Sinh 9 icon phác thảo theo art/art-style-chung.md và bản đối chiếu trên 1 trang
// Chạy: node tao-icon.mjs   Kết quả nằm cạnh file này
// Canvas 128, hiển thị trong game coi như 64 nên chi tiết nhỏ nhất là 8 đơn vị
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = dirname(fileURLToPath(import.meta.url))
const INK = '#16143B'
const BG = '#2A2757'
const EMPTY = '#3B3866'
const RAR = { 1: '#A7B0BA', 2: '#45C46A', 3: '#4FA3FF', 4: '#C77DFF' }

const lum = h => {
  const n = parseInt(h.slice(1), 16)
  const y = Math.round(0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255))
  return '#' + y.toString(16).padStart(2, '0').repeat(3)
}

const pts = a => a.map(p => p.join(',')).join(' ')
// bộ vẽ: f là mảng màu qua c (bản thường hoặc bản xám)
const mk = c => ({
  fill: (a, col) => `<polygon points="${pts(a)}" fill="${c(col)}"/>`,
  line: (a, col, w) => `<polyline points="${pts(a)}" fill="none" stroke="${c(col)}" stroke-width="${w}"/>`,
  edge: (a, w = 4) => `<polygon points="${pts(a)}" fill="none" stroke="${c(INK)}" stroke-width="${w}"/>`,
  path: (d, col) => `<path d="${d}" fill="${c(col)}"/>`,
  pathEdge: (d, w = 4) => `<path d="${d}" fill="none" stroke="${c(INK)}" stroke-width="${w}"/>`,
  rect: (x, y, w, h, col, r = 0, sw = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c(col)}"${sw ? ` stroke="${c(INK)}" stroke-width="${sw}"` : ''}/>`,
})

// Mỗi món: id, bậc (1 Thường, 2 Ít gặp, 3 Hiếm, 4 Đặc biệt), file, hàm vẽ
const ICONS = [
  {
    id: 'RES-101', tier: 1, file: 'res-101-manh-vo-cradle',
    draw: (d, c) => {
      const out = [[16, 56], [56, 24], [96, 30], [106, 50], [92, 60], [112, 88], [78, 108], [34, 102], [14, 76]]
      return d.fill([[16, 56], [56, 24], [96, 30], [106, 50], [92, 60], [66, 64]], '#EBDDBB')
        + d.fill([[16, 56], [66, 64], [34, 102], [14, 76]], '#C9B28A')
        + d.fill([[66, 64], [92, 60], [112, 88], [78, 108], [34, 102]], '#6F3F40')
        + d.fill([[38, 40], [56, 24], [78, 28], [58, 46]], '#D2573A')
        + d.edge(out)
        + d.line([[19, 56], [56, 27], [94, 33]], '#FFF1D0', 3)
    },
  },
  {
    id: 'RES-102', tier: 1, file: 'res-102-day-cap-dut',
    draw: (d, c) => {
      const p = [[24, 100], [32, 68], [64, 76], [70, 42], [102, 32]]
      const sh = p.map(([x, y]) => [x + 3, y + 3])
      const hi = p.map(([x, y]) => [x - 3, y - 3])
      const fray = (x, y, tos) => tos.map(([a, b]) => `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c(INK)}" stroke-width="12" stroke-linecap="round"/>`).join('')
        + tos.map(([a, b]) => `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c('#E09A55')}" stroke-width="6" stroke-linecap="round"/>`).join('')
      return fray(24, 100, [[16, 110], [26, 112], [34, 108]])
        + fray(102, 32, [[110, 22], [116, 30], [112, 40]])
        + d.line(p, INK, 22)
        + d.line(p, '#58537A', 14)
        + d.line(sh, '#38345A', 5)
        + d.line(hi, '#9A94BE', 4)
    },
  },
  {
    id: 'RES-103', tier: 1, file: 'res-103-quang-sat',
    draw: (d, c) => {
      const out = [[18, 84], [24, 52], [56, 28], [96, 40], [112, 74], [88, 106], [42, 104]]
      return d.fill([[24, 52], [56, 28], [96, 40], [64, 62]], '#9D90BD')
        + d.fill([[24, 52], [64, 62], [42, 104], [18, 84]], '#6E6290')
        + d.fill([[96, 40], [112, 74], [88, 106], [42, 104], [64, 62]], '#433B63')
        + d.fill([[72, 72], [98, 62], [102, 74], [78, 86]], '#C9C2DE')
        + d.edge(out)
        + d.line([[27, 53], [56, 31], [94, 42]], '#D9D2EE', 3)
    },
  },
  {
    id: 'RES-105', tier: 1, file: 'res-105-bang-nuoc-duc',
    draw: (d, c) => {
      const out = [[34, 106], [20, 60], [50, 14], [84, 26], [108, 70], [78, 110]]
      return d.fill([[20, 60], [50, 14], [84, 26], [58, 60]], '#EAF6FB')
        + d.fill([[20, 60], [58, 60], [34, 106]], '#A9CDE0')
        + d.fill([[84, 26], [108, 70], [78, 110], [34, 106], [58, 60]], '#6C98B8')
        + d.fill([[56, 72], [80, 66], [84, 90], [60, 98]], '#8BA9BD')
        + d.edge(out)
        + d.line([[23, 60], [50, 17], [82, 29]], '#FFFFFF', 3)
    },
  },
  {
    id: 'RES-104', tier: 2, file: 'res-104-bo-mach-chay',
    draw: (d, c) => {
      const out = [[18, 36], [84, 36], [110, 60], [110, 100], [18, 100]]
      return [48, 64, 80].map(y => d.rect(6, y, 16, 10, '#E0A060', 2, 3)).join('')
        + d.fill([[18, 36], [84, 36], [96, 48], [18, 48]], '#8A6A4C')
        + d.fill([[18, 48], [96, 48], [110, 60], [110, 100], [18, 100]], '#5E4636')
        + d.fill([[70, 66], [110, 60], [110, 100], [48, 100], [58, 82]], '#2F2A2E')
        + d.line([[54, 66], [70, 66], [80, 54]], '#E0A060', 4)
        + d.rect(28, 56, 28, 28, '#9AA0B8', 3, 3)
        + d.edge(out)
        + d.line([[21, 39], [83, 39], [94, 49]], '#C99B6E', 3)
    },
  },
  {
    id: 'SMP-101', tier: 1, file: 'smp-101-mo-sinh-hoc',
    draw: (d, c) => {
      const body = 'M22 70 C14 42 42 22 70 26 C100 30 112 62 94 90 C80 108 40 108 22 70Z'
      return d.path(body, '#6FC3BF')
        + d.path('M96 58 C108 76 96 96 76 102 C60 106 46 102 38 94 C66 96 92 84 96 58Z', '#3E8A8C')
        + d.path('M30 56 C32 40 48 32 62 34 C52 40 44 50 42 64Z', '#A8EDE6')
        + `<circle cx="68" cy="66" r="20" fill="${c('#A8EDE6')}" opacity="0.35"/>`
        + `<circle cx="68" cy="66" r="11" fill="${c('#E8FFFB')}" stroke="${c(INK)}" stroke-width="3"/>`
        + d.pathEdge(body)
    },
  },
  {
    id: 'CON-101', tier: 2, file: 'con-101-binh-oxy-nho',
    draw: (d, c) => {
      return d.rect(54, 22, 20, 18, '#5B6479', 0, 4)
        + d.rect(48, 12, 32, 12, '#454D60', 3, 4)
        + d.rect(40, 36, 48, 70, '#8E98AA', 14)
        + d.path('M70 36 H74 A14 14 0 0 1 88 50 V92 A14 14 0 0 1 74 106 H70Z', '#5B6479')
        + d.rect(46, 46, 8, 52, '#C5CEDA', 4)
        + d.rect(40, 66, 48, 16, '#52D6C2', 0, 3)
        + `<rect x="40" y="36" width="48" height="70" rx="14" fill="none" stroke="${c(INK)}" stroke-width="4"/>`
    },
  },
  {
    id: 'SMP-191', tier: 4, file: 'smp-191-hach-thu-linh',
    draw: (d, c) => {
      const oct = [[42, 16], [86, 16], [112, 42], [112, 86], [86, 112], [42, 112], [16, 86], [16, 42]]
      return d.fill([[16, 42], [42, 16], [86, 16], [64, 64]], '#6A6490')
        + d.fill([[86, 16], [112, 42], [112, 86], [86, 112], [42, 112], [64, 64]], '#2E2A4A')
        + d.fill([[16, 42], [64, 64], [42, 112], [16, 86]], '#484268')
        + d.edge(oct)
        + `<polygon points="${pts([[64, 24], [96, 64], [64, 104], [32, 64]])}" fill="${c('#8EE0CB')}" opacity="0.3"/>`
        + d.fill([[64, 34], [64, 64], [42, 64]], '#D2FAF0')
        + d.fill([[64, 34], [86, 64], [64, 64]], '#8EE0CB')
        + d.fill([[42, 64], [86, 64], [64, 94]], '#4FA898')
        + d.edge([[64, 34], [86, 64], [64, 94], [42, 64]], 3.5)
    },
  },
  {
    id: 'CGO-101', tier: 1, file: 'cgo-101-kien-phe-lieu',
    draw: (d, c) => {
      const top = [[64, 18], [112, 40], [64, 62], [16, 40]]
      const left = [[16, 40], [64, 62], [64, 110], [16, 88]]
      const right = [[64, 62], [112, 40], [112, 88], [64, 110]]
      return d.fill(top, '#EBDDBB')
        + d.fill(left, '#C9B28A')
        + d.fill(right, '#7E4538')
        + d.fill([[26, 60], [54, 73], [54, 94], [26, 81]], '#D2573A')
        + d.edge(top) + d.edge(left) + d.edge(right)
        + d.line([[20, 40], [64, 21]], '#FFF1D0', 3)
    },
  },
]

const frame = (it, c) => {
  const d = mk(c)
  const col = RAR[it.tier]
  const pips = [0, 1, 2, 3].map(i => `<rect x="${10 + i * 12}" y="114" width="8" height="8" fill="${c(i < it.tier ? col : EMPTY)}"/>`).join('')
  return `<rect x="2" y="2" width="124" height="124" rx="12" fill="${c(BG)}" stroke="${c(col)}" stroke-width="4"/>`
    + `<g stroke-linejoin="round" stroke-linecap="round">${it.draw(d, c)}</g>` + pips
}

const ident = h => h

for (const it of ICONS) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="128" height="128" role="img"><title>${it.id}</title>${frame(it, ident)}</svg>`
  writeFileSync(join(OUT, it.file + '.svg'), svg)
}

// Trang đối chiếu: hàng 1 cỡ đủ, hàng 2 cỡ 64 (cỡ trong game), hàng 3 cỡ 64 đen trắng
const STEP = 140
const W = ICONS.length * STEP + 20
const cell = (it, c, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 128 128">${frame(it, c)}</svg>`
const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="sans-serif" font-size="13" fill="#A9A5C9">${t}</text>`
let body = `<rect width="${W}" height="404" fill="#1E1C3D"/>`
body += label(20, 28, 'Cỡ đủ 128')
body += label(20, 208, 'Cỡ trong game 64')
body += label(20, 308, 'Đen trắng, cỡ 64')
ICONS.forEach((it, i) => {
  const x = 20 + i * STEP
  body += cell(it, ident, x, 38, 128)
  body += label(x + 4, 184, it.id)
  body += cell(it, ident, x + 32, 216, 64)
  body += cell(it, lum, x + 32, 316, 64)
})
writeFileSync(join(OUT, 'trang-doi-chieu.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 404" width="${W}" height="404" role="img"><title>9 icon phác thảo theo art style chung</title>${body}</svg>`)
console.log('xong', ICONS.length, 'icon và trang đối chiếu')

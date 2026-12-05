// Bản chi tiết của 9 icon, cùng hình khối và bảng tông với tao-icon.mjs
// Chạy: node tao-icon-chi-tiet.mjs   Kết quả nằm trong thư mục chi-tiet/
// Chi tiết phụ (đinh tán, vết rỉ, đường mạch, mặt khía) nhỏ tới 3 đơn vị trên canvas 128,
// nên ở cỡ 64 chúng mờ đi và chỉ còn hình khối chính
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'chi-tiet')
mkdirSync(OUT, { recursive: true })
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

const mk = c => ({
  fill: (a, col) => `<polygon points="${pts(a)}" fill="${c(col)}"/>`,
  edge: (a, w = 4) => `<polygon points="${pts(a)}" fill="none" stroke="${c(INK)}" stroke-width="${w}"/>`,
  line: (a, col, w = 2) => `<polyline points="${pts(a)}" fill="none" stroke="${c(col)}" stroke-width="${w}"/>`,
  path: (dd, col, op = 1) => `<path d="${dd}" fill="${c(col)}" opacity="${op}"/>`,
  pathEdge: (dd, w = 4) => `<path d="${dd}" fill="none" stroke="${c(INK)}" stroke-width="${w}"/>`,
  rect: (x, y, w, h, col, r = 0, sw = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c(col)}"${sw ? ` stroke="${c(INK)}" stroke-width="${sw}"` : ''}/>`,
  circ: (x, y, r, col, sw = 0, op = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c(col)}" opacity="${op}"${sw ? ` stroke="${c(INK)}" stroke-width="${sw}"` : ''}/>`,
  rivets: (a, col = '#9C8760') => a.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c(col)}" stroke="${c(INK)}" stroke-width="1.4"/>`).join(''),
})

// vạch ngang dây: các đoạn ngắn vuông góc với đường đi, đặt đều theo độ dài
const ticks = (c, p, step, half, col, w) => {
  let s = ''
  for (let i = 0; i < p.length - 1; i++) {
    const [x1, y1] = p[i], [x2, y2] = p[i + 1]
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L, ny = (x2 - x1) / L
    for (let t = step / 2; t < L; t += step) {
      const x = x1 + (x2 - x1) * t / L, y = y1 + (y2 - y1) * t / L
      s += `<line x1="${(x - nx * half).toFixed(1)}" y1="${(y - ny * half).toFixed(1)}" x2="${(x + nx * half).toFixed(1)}" y2="${(y + ny * half).toFixed(1)}" stroke="${c(col)}" stroke-width="${w}" stroke-linecap="round"/>`
    }
  }
  return s
}

const ICONS = [
  {
    id: 'RES-101', tier: 1, file: 'res-101-manh-vo-cradle',
    draw: (d, c) => {
      const out = [[16, 56], [56, 24], [96, 30], [106, 50], [92, 60], [112, 88], [78, 108], [34, 102], [14, 76]]
      return d.fill([[16, 56], [56, 24], [96, 30], [106, 50], [92, 60], [66, 64]], '#EBDDBB')
        + d.fill([[16, 56], [66, 64], [34, 102], [14, 76]], '#C9B28A')
        + d.fill([[66, 64], [92, 60], [112, 88], [78, 108], [34, 102]], '#6F3F40')
        // vệt rỉ chảy xuống mặt kem và mặt trái
        + d.fill([[22, 62], [30, 60], [34, 70], [28, 80], [24, 72]], '#A9703F')
        + d.fill([[70, 52], [78, 50], [76, 58], [72, 60]], '#B48055')
        // mảng sơn đỏ cam có vết nứt và vạch chữ
        + d.fill([[38, 40], [56, 24], [78, 28], [58, 46]], '#D2573A')
        + d.fill([[56, 24], [78, 28], [70, 36], [60, 32]], '#E9835A')
        + d.line([[48, 36], [58, 39], [54, 45]], INK, 1.6)
        + d.line([[62, 38], [72, 34]], '#FFE9C4', 2)
        // mép gãy lởm chởm sáng hơn, đường nối tấm, đinh tán
        + d.line([[90, 64], [108, 89], [78, 105]], '#E6A27B', 2.5)
        + d.line([[70, 70], [88, 82], [78, 92], [92, 100]], '#3E2330', 2)
        + d.line([[24, 78], [44, 83]], '#A8916A', 1.6) + d.line([[22, 68], [34, 72]], '#A8916A', 1.6)
        + d.line([[30, 56], [52, 50], [90, 46]], '#B9A077', 1.6)
        + d.rivets([[46, 54], [62, 53], [78, 46]])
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
      const strand = (x, y, tos) => tos.map(([a, b, col]) => `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c(INK)}" stroke-width="9" stroke-linecap="round"/>`).join('')
        + tos.map(([a, b, col]) => `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c(col)}" stroke-width="4.5" stroke-linecap="round"/>`).join('')
        + tos.map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2" fill="${c('#FFD9A0')}"/>`).join('')
      return strand(24, 100, [[12, 106, '#E09A55'], [24, 110, '#C97B4A'], [36, 106, '#E09A55']])
        + strand(102, 32, [[112, 20, '#E09A55'], [120, 28, '#C97B4A'], [114, 40, '#E09A55']])
        + d.line(p, INK, 22)
        + d.line(p, '#58537A', 14)
        + d.line(sh, '#38345A', 5)
        + d.line(hi, '#9A94BE', 4)
        + ticks(c, p, 9, 6, '#38345A', 2)
        // kẹp nối cam rỉ ở khúc giữa và vết cháy
        + d.fill([[56, 66], [66, 70], [64, 84], [54, 80]], '#C9602F')
        + d.edge([[56, 66], [66, 70], [64, 84], [54, 80]], 2.4)
        + d.line([[57, 69], [65, 73]], '#F29A62', 1.8)
        + d.circ(60, 76, 1.8, '#FFD9A0')
        + d.fill([[34, 70], [40, 68], [42, 74], [36, 76]], '#2A2638')
    },
  },
  {
    id: 'RES-103', tier: 1, file: 'res-103-quang-sat',
    draw: (d, c) => {
      const out = [[18, 84], [24, 52], [56, 28], [96, 40], [112, 74], [88, 106], [42, 104]]
      return d.fill([[24, 52], [56, 28], [96, 40], [64, 62]], '#9D90BD')
        + d.fill([[24, 52], [64, 62], [42, 104], [18, 84]], '#6E6290')
        + d.fill([[96, 40], [112, 74], [88, 106], [42, 104], [64, 62]], '#433B63')
        // gân sắt ánh kim chạy chéo và đốm tinh thể
        + d.fill([[70, 72], [100, 60], [104, 70], [76, 84]], '#C9C2DE')
        + d.fill([[72, 74], [98, 63], [100, 67], [74, 79]], '#EFEBFA')
        + d.fill([[44, 66], [56, 64], [50, 76]], '#B7ADD4')
        + d.fill([[30, 74], [38, 72], [36, 82]], '#8B7FB0')
        + d.fill([[56, 92], [68, 88], [72, 98], [60, 100]], '#2A2547')
        // khía mặt đá, hố, tinh thể nhỏ nhô lên đỉnh
        + d.line([[40, 54], [58, 58], [62, 62]], '#5C5080', 1.6)
        + d.line([[64, 62], [76, 78], [84, 98]], '#2A2547', 1.8)
        + d.line([[24, 70], [34, 66]], '#8B7FB0', 1.6)
        + d.fill([[58, 30], [63, 14], [69, 33]], '#D9E5F4') + d.edge([[58, 30], [63, 14], [69, 33]], 2.4)
        + d.fill([[70, 34], [76, 22], [80, 38]], '#B9CDE6') + d.edge([[70, 34], [76, 22], [80, 38]], 2)
        + d.edge(out)
        + d.line([[27, 53], [56, 31], [94, 42]], '#D9D2EE', 3)
        + `<path d="M100 76 l3 -6 l3 6 l-3 6z" fill="${c('#FFFFFF')}"/>`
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
        // vệt đục giữa khối, mặt khía phụ, nứt, bọt khí
        + d.fill([[30, 64], [52, 62], [44, 84], [34, 92]], '#C5E1EF')
        + d.fill([[62, 34], [78, 34], [70, 50]], '#FFFFFF')
        + d.line([[58, 60], [66, 76], [62, 96]], '#E8F6FC', 1.8)
        + d.line([[70, 78], [78, 86], [74, 98]], '#4C7694', 1.6)
        + d.line([[44, 66], [50, 74], [46, 82]], '#7FA9C4', 1.6)
        + d.circ(48, 90, 2.6, '#EAF6FB', 1.2) + d.circ(56, 82, 1.8, '#EAF6FB', 1.2) + d.circ(86, 58, 2.2, '#C5E1EF', 1.2)
        // cột băng nhỏ lòi ra đáy và ánh sao
        + d.fill([[40, 104], [44, 111], [50, 105]], '#CBE6F2') + d.edge([[40, 104], [44, 111], [50, 105]], 2.2)
        + d.edge(out)
        + d.line([[23, 60], [50, 17], [82, 29]], '#FFFFFF', 3)
        + `<path d="M94 38 l2.5 -7 l2.5 7 l7 2.5 l-7 2.5 l-2.5 7 l-2.5 -7 l-7 -2.5z" fill="${c('#FFFFFF')}"/>`
    },
  },
  {
    id: 'RES-104', tier: 2, file: 'res-104-bo-mach-chay',
    draw: (d, c) => {
      const out = [[18, 36], [84, 36], [110, 60], [110, 100], [18, 100]]
      const pad = (x, y) => d.circ(x, y, 2.6, '#E3B07C', 1.2)
      return [48, 64, 80].map(y => d.rect(6, y, 16, 10, '#E0A060', 2, 3)).join('')
        + d.fill([[18, 36], [84, 36], [96, 48], [18, 48]], '#8A6A4C')
        + d.fill([[18, 48], [96, 48], [110, 60], [110, 100], [18, 100]], '#5E4636')
        + d.fill([[70, 66], [110, 60], [110, 100], [48, 100], [58, 82]], '#2F2A2E')
        // mạch đồng gấp khúc 90 độ cộng điểm hàn
        + d.line([[26, 94], [26, 90], [40, 90], [40, 78]], '#E0A060', 2.4)
        + d.line([[44, 94], [60, 94], [60, 88], [70, 88]], '#E0A060', 2.4)
        + d.line([[60, 54], [90, 54], [100, 62]], '#C98A4B', 2.4)
        + d.line([[62, 60], [84, 60]], '#C98A4B', 2.4)
        + pad(26, 94) + pad(40, 78) + pad(44, 94) + pad(70, 88) + pad(90, 54)
        // chip vuông có chân và tụ trụ
        + d.rect(28, 54, 28, 28, '#9AA0B8', 3, 3)
        + [0, 1, 2, 3].map(i => d.rect(32 + i * 6, 50, 3, 4, '#D4D8E6') + d.rect(32 + i * 6, 82, 3, 4, '#D4D8E6')).join('')
        + d.rect(34, 60, 16, 16, '#6E7490', 2)
        + d.circ(38, 64, 1.8, '#E6EAF6')
        + d.rect(74, 70, 10, 14, '#7B8BA8', 3, 2) + d.rect(74, 70, 10, 4, '#C9D2E6', 2)
        // vết cháy đen loang góc phải có viền than hồng
        + d.path('M84 82 C94 72 108 76 110 88 L110 100 L80 100 C84 94 80 88 84 82Z', '#171520')
        + d.line([[84, 83], [92, 76], [104, 78]], '#E86A2C', 1.8)
        + d.circ(98, 90, 1.8, '#E86A2C') + d.circ(90, 94, 1.4, '#F2A04A')
        + d.edge(out)
        + d.line([[21, 39], [83, 39], [94, 49]], '#C99B6E', 3)
    },
  },
  {
    id: 'SMP-101', tier: 1, file: 'smp-101-mo-sinh-hoc',
    draw: (d, c) => {
      const body = 'M22 70 C14 42 42 22 70 26 C100 30 112 62 94 90 C80 108 40 108 22 70Z'
      return d.circ(64, 66, 54, '#6FC3BF', 0, 0.12)
        + d.path(body, '#6FC3BF')
        + d.path('M96 58 C108 76 96 96 76 102 C60 106 46 102 38 94 C66 96 92 84 96 58Z', '#3E8A8C')
        + d.path('M30 56 C32 40 48 32 62 34 C52 40 44 50 42 64Z', '#A8EDE6')
        // gân mạch tỏa ra từ nhân
        + d.line([[68, 66], [52, 50], [44, 46]], '#3E8A8C', 2.2) + d.line([[68, 66], [88, 52], [94, 48]], '#4E9E9E', 2.2)
        + d.line([[68, 66], [86, 82], [90, 92]], '#2F7476', 2.2) + d.line([[68, 66], [48, 82], [40, 90]], '#4E9E9E', 2.2)
        + d.line([[52, 50], [50, 40]], '#3E8A8C', 1.8) + d.line([[88, 52], [98, 56]], '#4E9E9E', 1.8)
        // nhân có vòng, lõi phát sáng và đồng tử
        + d.circ(68, 66, 20, '#A8EDE6', 0, 0.35)
        + d.circ(68, 66, 13, '#DFFAF6', 2.4)
        + d.circ(68, 66, 7, '#E8FFFB', 1.8)
        + d.circ(66, 64, 2.4, '#FFFFFF')
        // bóng khí, đốm màng, điểm bóng ướt
        + d.circ(36, 84, 3.2, '#A8EDE6', 1.4) + d.circ(46, 94, 2.2, '#A8EDE6', 1.2) + d.circ(98, 74, 2.6, '#8FD6D0', 1.2)
        + d.circ(82, 40, 2.4, '#4E9E9E') + d.circ(30, 66, 2, '#4E9E9E')
        + d.pathEdge(body)
        + d.path('M36 44 C42 36 52 33 60 34 C52 38 46 42 42 48Z', '#FFFFFF', 0.85)
    },
  },
  {
    id: 'CON-101', tier: 2, file: 'con-101-binh-oxy-nho',
    draw: (d, c) => {
      return d.rect(54, 22, 20, 18, '#5B6479', 0, 4)
        // van: cổ, tay vặn chữ thập, đầu ra ống
        + d.rect(48, 12, 32, 10, '#454D60', 3, 4)
        + d.rect(40, 5, 48, 7, '#C98A4B', 3, 3)
        + d.rect(60, 4, 8, 18, '#E0A060', 2, 3)
        + d.rect(78, 18, 12, 7, '#7F8798', 2, 3)
        // thân bình, đồng hồ áp suất, vòng đai, dải Oxy
        + d.rect(40, 36, 48, 70, '#8E98AA', 14)
        + d.path('M70 36 H74 A14 14 0 0 1 88 50 V92 A14 14 0 0 1 74 106 H70Z', '#5B6479')
        + d.rect(46, 46, 8, 52, '#C5CEDA', 4)
        + d.rect(40, 40, 48, 6, '#6D7689', 0, 2.4)
        + d.rect(40, 96, 48, 6, '#6D7689', 0, 2.4)
        + d.circ(64, 54, 8, '#E9EDF3', 2.6)
        + d.line([[64, 54], [68, 50]], '#D2573A', 2)
        + d.circ(64, 54, 1.4, INK)
        + d.rect(40, 66, 48, 16, '#52D6C2', 0, 3)
        + [0, 1, 2, 3, 4, 5].map(i => `<line x1="${48 + i * 7}" y1="${68}" x2="${48 + i * 7}" y2="${i % 2 ? 73 : 76}" stroke="${c(INK)}" stroke-width="1.6"/>`).join('')
        + d.line([[44, 80], [84, 80]], '#2E9C8C', 1.6)
        // trầy xước và móp
        + d.line([[76, 88], [82, 94]], '#464E62', 1.6) + d.line([[74, 92], [78, 98]], '#464E62', 1.6)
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
        // vòng giáp trong, vết nứt vỏ, bu lông 8 góc
        + `<polygon points="${pts([[46, 24], [82, 24], [104, 46], [104, 82], [82, 104], [46, 104], [24, 82], [24, 46]])}" fill="none" stroke="${c('#16143B')}" stroke-width="2"/>`
        + d.line([[100, 50], [92, 58], [98, 66]], '#6A6490', 1.8) + d.line([[28, 90], [34, 82], [28, 76]], '#16143B', 1.8)
        + d.line([[60, 108], [66, 98]], '#6A6490', 1.8)
        + d.rivets([[34, 28], [94, 28], [106, 60], [94, 100], [34, 100], [22, 60]], '#B3AEDA')
        // tia sáng từ lõi ra các khe giáp
        + d.line([[64, 64], [64, 20]], '#8EE0CB', 1.8) + d.line([[64, 64], [108, 64]], '#8EE0CB', 1.8)
        + d.line([[64, 64], [20, 64]], '#8EE0CB', 1.8) + d.line([[64, 64], [64, 108]], '#8EE0CB', 1.8)
        + `<polygon points="${pts([[64, 24], [96, 64], [64, 104], [32, 64]])}" fill="${c('#8EE0CB')}" opacity="0.3"/>`
        // tinh thể nhiều mặt
        + d.fill([[64, 34], [64, 64], [42, 64]], '#D2FAF0')
        + d.fill([[64, 34], [86, 64], [64, 64]], '#8EE0CB')
        + d.fill([[42, 64], [64, 64], [64, 94]], '#6FC7B2')
        + d.fill([[64, 64], [86, 64], [64, 94]], '#3F9C8A')
        + d.line([[64, 34], [64, 94]], '#C9F5E8', 1.2) + d.line([[42, 64], [86, 64]], '#C9F5E8', 1.2)
        + d.edge([[64, 34], [86, 64], [64, 94], [42, 64]], 3.5)
        + d.circ(56, 52, 2, '#FFFFFF') + d.circ(72, 74, 1.6, '#D2FAF0')
        + d.edge(oct)
        + d.line([[19, 42], [44, 19], [84, 19]], '#C8C2F0', 3)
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
        // ván ghép mặt trên, nẹp góc kim loại tối
        + d.line([[40, 29], [88, 51]], '#B9A077', 1.6) + d.line([[88, 29], [40, 51]], '#B9A077', 1.6)
        + d.fill([[64, 18], [74, 23], [64, 28], [54, 23]], '#4A4560')
        + d.fill([[16, 40], [26, 45], [26, 56], [16, 51]], '#4A4560')
        + d.fill([[112, 40], [102, 45], [102, 56], [112, 51]], '#4A4560')
        + d.fill([[64, 100], [64, 110], [74, 105], [74, 95]], '#3A3652')
        // nhãn dán mặt trái có hình mảnh vỏ, dải vạch cảnh báo mặt phải
        + d.fill([[24, 60], [56, 75], [56, 96], [24, 81]], '#F1E8CF')
        + d.fill([[30, 68], [44, 75], [42, 85], [30, 79]], '#D2573A')
        + d.line([[28, 84], [52, 95]], '#A8916A', 1.6)
        + d.fill([[72, 72], [104, 56], [104, 66], [72, 82]], '#E0A060')
        + [0, 1, 2, 3].map(i => d.fill([[76 + i * 8, 71 - i * 4], [80 + i * 8, 69 - i * 4], [80 + i * 8, 77 - i * 4], [76 + i * 8, 79 - i * 4]], '#2F2A2E')).join('')
        + d.fill([[70, 92], [90, 82], [92, 90], [74, 100]], '#5E2C33')
        + d.rivets([[34, 48], [94, 48], [70, 105]], '#9C8760')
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
  writeFileSync(join(OUT, it.file + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="256" height="256" role="img"><title>${it.id}</title>${frame(it, ident)}</svg>`)
}

// Trang đối chiếu: cỡ 192, cỡ 64, đen trắng cỡ 64
const STEP = 212, BIG = 192
const W = ICONS.length * STEP + 20
const cell = (it, c, x, y, s) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 128 128">${frame(it, c)}</svg>`
const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="sans-serif" font-size="13" fill="#A9A5C9">${t}</text>`
let body = `<rect width="${W}" height="${38 + BIG + 20 + 170}" fill="#1E1C3D"/>`
body += label(20, 26, 'Cỡ 192') + label(20, 284, 'Cỡ 64') + label(20, 372, 'Đen trắng, cỡ 64')
ICONS.forEach((it, i) => {
  const x = 20 + i * STEP
  body += cell(it, ident, x, 38, BIG) + label(x + 4, 250, it.id)
  body += cell(it, ident, x + 64, 292, 64) + cell(it, lum, x + 64, 380, 64)
})
const H = 38 + BIG + 20 + 170 + 60
writeFileSync(join(OUT, 'trang-doi-chieu.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img"><title>9 icon chi tiết</title>${body}</svg>`)
console.log('xong', ICONS.length)

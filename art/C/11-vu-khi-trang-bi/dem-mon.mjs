// Đếm vũ khí, dụng cụ, thiết bị trong GDD The Novent cho art, và soát 3 file md cùng thư mục.
// Chạy từ gốc repo: node art/C/11-vu-khi-trang-bi/dem-mon.mjs
// Nguồn: ITEM LIST.tsv (danh mục), Upgrade.tsv (bậc), Assets.tsv (yêu cầu art). Không sửa file GDD nào.
import fs from 'fs'

const SHEET = 'projects/game-moi/gdd/sheet/'
const DIR = 'art/C/11-vu-khi-trang-bi/'
const doc = f => fs.readFileSync(f, 'utf8').split(/\r?\n/)

// 1. Danh mục: mọi dòng Type "Dụng cụ (...)" của ITEM LIST, cộng 4 vật tiêu hao là chi phí dùng dụng cụ (vat-pham.md:69, luật T2)
const VAT_TIEU_HAO_CUA_DUNG_CU = ['Lưới cuộn', 'Ống gây mê', 'Phao kéo', 'Kim sinh thiết']
const item = doc(SHEET + 'ITEM LIST.tsv')
const mon = []
item.forEach((l, i) => {
  const c = l.split('\t')
  if (i === 0 || c.length < 7) return
  const [, ten, type, nhan, , note, ban] = c
  if (!type.startsWith('Dụng cụ') && !VAT_TIEU_HAO_CUA_DUNG_CU.includes(ten)) return
  // Cách hiện trên màn (gợi ý art, suy từ GDD): tay = cầm trên tay, keo = kéo theo, cua = chìa không mang theo, dan = đạn hiện trên dụng cụ, cham = dùng bằng Tương tác chạm
  const cach = type === 'Dụng cụ (Chìa)' ? 'cua' : type === 'Dụng cụ (Chứa)' ? 'keo'
    : ['Lưới cuộn', 'Ống gây mê'].includes(ten) ? 'dan' : ['Phao kéo', 'Kim sinh thiết'].includes(ten) ? 'cham' : 'tay'
  mon.push({ ten, type, nhan, note, mvp: ban.trim() === 'MVP', dong: i + 1, cach, bac: [{ bac: 1, mvp: ban.trim() === 'MVP', chuong: null }] })
})

// 2. Bậc nâng cấp dụng cụ: khối Task trùng tên món trong Upgrade.tsv
let task = ''
doc(SHEET + 'Upgrade.tsv').forEach((l, i) => {
  const c = l.split('\t')
  if (c[1]) task = c[1]
  const m = mon.find(x => x.ten === task)
  const b = /^Bậc (\d)$/.exec(c[2] || '')
  if (!m || !b) return
  const ch = /Mở chương (\d)/.exec(c[3] || '')
  m.bac.push({ bac: +b[1], mvp: (c[5] || '').trim() === 'MVP', chuong: ch ? +ch[1] : null, dong: i + 1 })
})

// 3. In bảng
const tick = b => (b ? 'MVP' : 'Sau MVP')
console.log('| Dòng ITEM LIST | Tên | Type | Cách hiện | Bậc (dòng Upgrade) | Nhãn |')
console.log('|---|---|---|---|---|---|')
for (const m of mon) {
  const bac = m.bac.map(b => `${b.bac}${b.dong ? ` (${b.dong}, ${tick(b.mvp)})` : ''}`).join(', ')
  console.log(`| ${m.dong} | ${m.ten} | ${m.type} | ${m.cach} | ${bac} | ${tick(m.mvp)} |`)
}

const dem = (f) => [mon.filter(m => f(m) && m.mvp).length, mon.filter(m => f(m) && !m.mvp).length]
const nhom = ['tay', 'keo', 'cua', 'dan', 'cham']
console.log('\n| Cách hiện | MVP | Sau MVP | Tổng |\n|---|---|---|---|')
for (const n of nhom) { const [a, b] = dem(m => m.cach === n); console.log(`| ${n} | ${a} | ${b} | ${a + b} |`) }
const [ta, tb] = dem(() => true)
console.log(`| Tổng | ${ta} | ${tb} | ${ta + tb} |`)

// Hình trên tay (gợi ý art): 3 hướng vẽ (ngang, chĩa xuống, chĩa lên) cho mỗi bậc có hình riêng
const HUONG = 3
const tay = mon.filter(m => m.cach === 'tay')
const bacMvp = tay.reduce((s, m) => s + m.bac.filter(b => b.mvp).length, 0)
const bacAll = tay.reduce((s, m) => s + m.bac.length, 0)
console.log(`\nDụng cụ cầm tay: ${tay.length} món, ${bacAll} bậc (MVP ${bacMvp}). Hình trên tay ${HUONG} hướng: MVP ${bacMvp * HUONG}, cả game ${bacAll * HUONG}`)
console.log(`Bậc nâng cấp có dòng Upgrade: ${mon.reduce((s, m) => s + m.bac.length - 1, 0)} (MVP ${mon.reduce((s, m) => s + m.bac.filter(b => b.dong && b.mvp).length, 0)})`)

// Ghi chú có nói bậc mà Upgrade không có dòng (chỗ trống cho gd-items)
for (const m of mon) if (/Bậc [23]/.test(m.note) && m.bac.length === 1) console.log(`Lệch: ${m.ten} (ITEM LIST dòng ${m.dong}) ghi bậc 2, 3 trong Note nhưng Upgrade.tsv không có dòng bậc`)

// 4. Dòng Assets.tsv nhắc tới dụng cụ
const KHOA = /dụng cụ|lao móc|Lao từ|Dùi xung|Súng lưới|lồng mẫu|Phao kéo|khai thác|bản thiết kế/i
const as = doc(SHEET + 'Assets.tsv').map((l, i) => [i + 1, l.split('\t')]).filter(([i, c]) => i > 1 && KHOA.test(c[1] || ''))
console.log(`\nAssets.tsv nhắc dụng cụ: ${as.length} dòng`)
for (const [i, c] of as) console.log(`  ${i} | ${c[2]} | ${c[1].slice(0, 110)}`)

// 5. Soát 3 file md: tên ở tiêu đề món phải có trong danh mục, văn phong không gạch dài, không chấm phẩy, không emoji
let loi = 0
const ten = new Set(mon.map(m => m.ten))
for (const f of ['danh-sach.md', 'ngon-ngu-thiet-ke.md', 'brief-tung-mon.md']) {
  if (!fs.existsSync(DIR + f)) { console.log(`Thiếu ${f}`); loi++; continue }
  doc(DIR + f).forEach((l, i) => {
    if (/[—–;]|[\u{1F300}-\u{1FAFF}]/u.test(l.replace(/`[^`]*`/g, ''))) { console.log(`${f}:${i + 1} văn phong: ${l.slice(0, 80)}`); loi++ }
    const h = /^### (.+?) \((TOL|CON)-\d+/.exec(l)
    if (h && !ten.has(h[1])) { console.log(`${f}:${i + 1} tên không có trong ITEM LIST: ${h[1]}`); loi++ }
  })
}
console.assert(mon.length === new Set(mon.map(m => m.ten)).size, 'trùng tên')
console.log(`\nSoát md: ${loi} lỗi`)
process.exitCode = loi ? 1 : 0

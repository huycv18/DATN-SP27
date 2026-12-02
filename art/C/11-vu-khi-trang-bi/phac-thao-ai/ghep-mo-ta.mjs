// Ghép khung mô tả bên phải mỗi tờ concept AI, xuất PNG bằng Chrome headless.
// Chạy từ gốc repo: node art/C/11-vu-khi-trang-bi/phac-thao-ai/ghep-mo-ta.mjs
// Số và luật lấy từ ../mo-ta-chi-tiet.md (có nguồn GDD). Phần "Vì sao có hình này" là gợi ý art.
import fs from 'fs'
import os from 'os'
import path from 'path'
import { execFileSync } from 'child_process'

const DIR = path.resolve('art/C/11-vu-khi-trang-bi/phac-thao-ai')
const OUT = path.join(DIR, 'co-mo-ta')
const W_ANH = 1672, H = 941, W_KHUNG = 780

const MON = [
  ['01-lao-tu', 'Lao từ', 'TOL-211 · MVP · có từ đầu, ô 2', {
    'Mô tả': 'Súng phóng lao đầu từ có dây cáp, đồ phát sẵn của Seed Station. Gốc gợi ý là súng móc neo hàng khi tàu cập cảng thuộc địa.',
    'Công dụng': 'Đánh xa 10 sát thương, tầm 8 u, nhịp 0,8 s. Móc dây vào con cỡ S, vật trôi hoặc đồng đội rồi giữ để kéo về. Bậc 3 kéo được cả con cỡ M đang Bất lực.',
    'Dùng khi nào': 'Gom đồ trôi ở xa. Lôi một con ra khỏi đàn. Kéo đồng đội khỏi chỗ nguy hiểm. Đánh con vật định hạ để lấy nguyên liệu.',
    'Vì sao có hình này': 'Dài và thẳng nhất bộ vì tầm xa nhất. Trống cuộn cáp dưới thân vì phải có dây để kéo. Đĩa từ ở đầu vì món này hút và móc vật kim loại. Vỏ đúc liền vì là đồ phát sẵn.',
    'Ưu điểm': 'Đánh từ xa an toàn, không tốn đạn. Làm được nhiều việc nhất trong bộ khởi điểm.',
    'Nhược điểm': 'Gây sát thương nên làm mẫu sống mất sao. Sát thương thấp. Bậc 1 và 2 chỉ kéo được cỡ S.',
  }],
  ['02-dung-cu-khai-thac', 'Dụng cụ khai thác', 'TOL-102 · MVP · có từ đầu, ô 1', {
    'Mô tả': 'Máy khoan dạng hộp có quai xách, mũi khoan ống rỗng và móc nạy. Đồ phát sẵn, gốc gợi ý là máy khoan lấy lõi đất cho thuộc địa.',
    'Công dụng': 'Khoan khoáng và băng độ cứng 1 tới 3, nạy hòm cấp khóa 1 tới 3. Bậc 2 nhanh gấp 1,4, bậc 3 nhanh gấp 1,9.',
    'Dùng khi nào': 'Mọi chuyến, đây là nguồn tài nguyên chính. Bay tới trong 2 u, giữ chuột trái 3 tới 7 s. Vừa khoan vừa bay được.',
    'Vì sao có hình này': 'Mũi khoan và móc nạy chung một thân vì GDD gộp hai dụng cụ cũ làm một. Thân hộp dày, ngắn để khác hẳn Lao từ dài mảnh khi chỉ nhìn bóng đen.',
    'Ưu điểm': 'Không tốn gì. Khoan mà vẫn né được. Nâng cấp thấy rõ hiệu quả.',
    'Nhược điểm': 'Không đánh được quái mà vẫn chiếm 1 ô. Bậc thấp hơn độ cứng thì chậm gấp 4. Phải áp sát.',
  }],
  ['03-sung-luoi', 'Súng lưới', 'TOL-202 · MVP · Ingrid chế, chương 1', {
    'Mô tả': 'Súng bắn lưới miệng loe, hộp Lưới cuộn ở hông. Ingrid chế vì không chịu được việc làm nát sinh vật còn nguyên vẹn.',
    'Công dụng': 'Bắt sống tới 3 con cỡ S trong vùng bán kính 1,5 u, tầm 7 u. Trúng con cỡ M trở lên thì quấn 2 s, chậm 70%.',
    'Dùng khi nào': 'Gặp đàn cỡ S muốn mang về nuôi, bán hoặc nghiên cứu. Bắn khi con vật còn khỏe để được mẫu 3 sao. Cần giữ chân con lớn để thoát thân.',
    'Vì sao có hình này': 'Miệng phễu loe vì lưới bung thành vùng, không bắn một điểm. Hộp tròn ở hông là chỗ chứa đạn, nhìn là biết món này tốn đạn. Tán đinh, dây bện vì là đồ thợ chế.',
    'Ưu điểm': 'Bắt nhanh nhất, nhiều con một lúc, không cần làm choáng, giữ được mẫu 3 sao.',
    'Nhược điểm': 'Tốn 1 Lưới cuộn mỗi phát, nạp lại 3 s. Không bắt được cỡ M. Ở bậc 0 mang món này thì phải bỏ Dùi xung.',
  }],
  ['04-dui-xung', 'Dùi xung', 'TOL-201 · MVP · Ingrid chế, chương 1', {
    'Mô tả': 'Dùi chích điện cầm một tay, đầu chẻ hai chấu. Gốc gợi ý là tụ điện Ingrid gỡ từ máy sốc tim của phòng y tế trạm.',
    'Công dụng': '0 sát thương, 20 điểm Choáng mỗi lần trong nón 60 độ, tầm 2,5 u, nhịp 0,5 s. Đầy thanh thì con vật Choáng 4 s.',
    'Dùng khi nào': 'Bắt tay không tốn đạn: choáng rồi giữ E 1,5 s. Lấy nguyên liệu 2 sao: choáng rồi giữ Q (Kết nhanh). Chặn con vật sắp ra đòn.',
    'Vì sao có hình này': 'Ngắn nhất bộ vì tầm gần nhất. Hai chấu vì tia điện phóng giữa hai cực, khe giữa hai chấu là dấu nhận diện. Tia xanh dương trùng màu vòng choáng.',
    'Ưu điểm': 'Không tốn đạn, không làm hỏng mẫu. Vừa chuẩn bị bắt vừa tự vệ. Nhịp nhanh.',
    'Nhược điểm': 'Phải áp sát. 12 lần liên tiếp thì nóng, nghỉ 4 s. Mỗi lần con vật tỉnh, choáng lần sau khó hơn. Vô dụng với loài miễn choáng.',
  }],
  ['05-long-mau', 'Lồng mẫu', 'TOL-501 · MVP · Ingrid chế, chương 1', {
    'Mô tả': 'Lồng trụ nằm ngang có 3 ô kính tròn, ống nước trên lưng, bay theo người bắt bằng dây kéo.',
    'Công dụng': 'Chở mẫu sống cỡ S về trạm, vì mẫu sống không vào túi. Tối đa 3 con mỗi người mỗi chuyến.',
    'Dùng khi nào': 'Không cần bấm gì. Lồng tự mở khi bắt con đầu tiên bằng Súng lưới hoặc bắt tay, rồi tự bay theo.',
    'Vì sao có hình này': '3 ô kính đúng bằng sức chứa, nhìn là biết lồng đầy chưa. Tròn, có nước để giống chỗ ấp, đối lập lồng thu hoạch của The Wardens. Lồng không tự sáng, sáng là con vật bên trong.',
    'Ưu điểm': 'Không chiếm ô, không chiếm túi, không làm chậm người kéo.',
    'Nhược điểm': 'Chỉ 3 con. Không chứa được cỡ M, L. Thêm một vật bay sau lưng, 4 người cùng kéo dễ rối hình.',
  }],
  ['06-bo-kich-nguon', 'Bộ kích nguồn', 'TOL-401 · MVP · chìa, chương 1', {
    'Mô tả': 'Hộp ghép từ mảnh vỏ Cradle, mặt là bo mạch cháy, hai kẹp cáp nối bằng băng keo. Món chế vội trong đêm đầu.',
    'Công dụng': 'Chìa mở cửa D1 khóa nguồn ở Station Cinder. Chương 2 dùng lại để bật điện khoang ngủ đông Station Wick.',
    'Dùng khi nào': 'Chế một lần ở Xưởng ngay sau khi vớt Kỹ sư. Không mang theo, ai trong nhóm chạm vào cửa cũng mở.',
    'Vì sao có hình này': 'Làm thẳng từ phế liệu thô nên trông thô nhất bộ. Hai kẹp cáp để cắp vào bảng điện cửa, nhìn là hiểu "kích điện".',
    'Ưu điểm': 'Không chiếm ô, không tốn gì sau khi chế, mở cho cả nhóm.',
    'Nhược điểm': 'Chỉ có một việc. Là cổng cứng, chưa chế thì không đi tiếp được.',
  }],
  ['07-sung-gay-me', 'Súng gây mê', 'TOL-203 · Sau MVP · chương 2', {
    'Mô tả': 'Súng tiêm thú y nòng mảnh, ống thuốc trong nằm trên lưng, bầu khí nén ở đuôi. Ingrid chế từ nghiên cứu Sting Krill.',
    'Công dụng': '60 điểm Mê, tác dụng sau 1,5 s, tầm 10 u, nhịp 3 s. Đầy thanh thì con vật Ngủ 12 s.',
    'Dùng khi nào': 'Loài lớn hoặc nguy hiểm không nên áp sát. Làm con vật Ngủ trước khi gắn Phao kéo (cỡ M) hay Kim sinh thiết (cỡ L).',
    'Vì sao có hình này': 'Ống thuốc lộ ra để thấy món này tốn đạn. Nòng dài mảnh vì tầm xa nhất bộ. Bầu khí nén, không báng súng, để không giống súng quân sự.',
    'Ưu điểm': 'Xa nhất bộ. Ngủ lâu gấp 3 lần Choáng.',
    'Nhược điểm': 'Chậm: 1,5 s mới tác dụng, nhịp 3 s. Tốn Ống gây mê. Đánh vào con đang Ngủ là nó tỉnh. Máy The Wardens miễn mê.',
  }],
  ['08-may-quet-xung', 'Máy quét xung', 'TOL-301 · Sau MVP · chương 2', {
    'Mô tả': 'Đĩa ăng-ten trên cán ngắn, nhìn từ cạnh như chữ D. Có màn hình tròn nhỏ phía sau.',
    'Công dụng': 'Hiện điểm khai thác trong bán kính quanh mình. Note ghi bậc 2 hiện cả hạng, bậc 3 hiện cả Driftlife.',
    'Dùng khi nào': 'Vào vùng mới cần tìm khoáng nhanh. Cách kích hoạt và bán kính GDD chưa ghi.',
    'Vì sao có hình này': 'Đĩa ăng-ten là hình ai cũng hiểu là "dò tìm". Chữ D khác hẳn mọi món dài trong bộ.',
    'Ưu điểm': 'Tìm khoáng nhanh hơn, tức đỡ tốn Oxy mỗi chuyến.',
    'Nhược điểm': 'Không khai thác, không đánh mà vẫn chiếm 1 ô. Bậc 2 và 3 chưa có dòng nâng cấp trong GDD.',
  }],
  ['09-may-cat-than-tau', 'Máy cắt thân tàu', 'TOL-402 · Sau MVP · chìa, chương 4', {
    'Mô tả': 'Khung cắt lớn có đĩa cắt trên cần gập và hai chân bám từ, gắn thẳng lên vách tàu.',
    'Công dụng': 'Chìa mở vách vào Cradle Interior, nội thất tàu mẹ.',
    'Dùng khi nào': 'Có bản thiết kế từ chương 3 (sau boss Warden Reaper hoặc ở Shop), chế một lần. Không mang theo, chạm vách là mở.',
    'Vì sao có hình này': 'To và nặng để cho thấy vỏ tàu mẹ dày, không phá bằng tay được. Đây là khoảnh khắc mở cửa vào bí mật lớn nhất game.',
    'Ưu điểm': 'Không chiếm ô, mở cho cả nhóm.',
    'Nhược điểm': 'Chỉ một việc, dùng một lần. Prop lớn, tốn công vẽ cho một cảnh.',
  }],
]

const TIEU_HAO = [
  ['Lưới cuộn', 'CON-102 · MVP', 'Đạn Súng lưới, 1 mỗi phát. Mỗi mẻ chế ra 10.', 'Hộp tròn khớp đúng hộp ở hông Súng lưới.', 'Rẻ, chế nhiều.', 'Hết là súng vô dụng. Chiếm 1 Khối túi.'],
  ['Ống gây mê', 'CON-103 · Sau MVP', 'Đạn Súng gây mê, chiết từ Đặc sản Driftmoth.', 'Ống trong để thấy thuốc.', 'Gắn với vòng nuôi và nghiên cứu.', 'Phải có Driftmoth mới chiết được.'],
  ['Phao kéo', 'CON-106 · Sau MVP', 'Gắn lên con cỡ M đang Bất lực, giữ E 1 s, 3 s sau phao đưa con vật về kho trạm.', 'Phao có 3 chân kẹp và bộ đẩy nhỏ.', 'Không phải tự kéo con lớn về.', 'Phải làm Bất lực trước. Bị đánh trúng lúc gắn là hủy.'],
  ['Kim sinh thiết', 'CON-107 · Sau MVP', 'Lấy mẫu loài cỡ L, giữ E 2 s. Mẫu luôn 3 sao, con vật không bị hạ.', 'Kim rỗng có buồng mẫu trong.', 'Có mẫu loài khổng lồ mà không giết.', 'Phải đứng sát con lớn 2 s.'],
]

// Giữ số và đơn vị trên cùng một dòng (3 s, 7 u, 60 độ)
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(\d) (s|u|độ|sao|con|lần)(?![\p{L}])/gu, '$1&nbsp;$2')
const CSS = `*{margin:0;padding:0;box-sizing:border-box}
body{width:${W_ANH + W_KHUNG}px;height:${H}px;display:flex;background:#1E1C3D;font-family:"Segoe UI",Arial,sans-serif;overflow:hidden}
img{width:${W_ANH}px;height:${H}px;display:block}
.a{position:relative}
.n{position:absolute;transform:translateX(-50%);padding:6px 16px;border-radius:6px;background:#16132Ecc;border:1px solid #3A3566;color:#FFF4D6;font-size:26px;font-weight:600;white-space:nowrap}
.k{width:${W_KHUNG}px;height:${H}px;background:#16132E;border-left:3px solid #2E2A52;padding:34px 40px;color:#DCD6EA;display:flex;flex-direction:column}
h1{font-size:44px;color:#FFF4D6;font-weight:700;line-height:1.1}
.tag{font-size:19px;color:#9E97BC;margin:8px 0 20px;letter-spacing:.3px}
.m{margin-bottom:16px}
.m b{display:block;font-size:16px;text-transform:uppercase;letter-spacing:1.2px;color:#C9B892;margin-bottom:4px}
.m p{font-size:21.5px;line-height:1.38}
.uu b{color:#9FD7C2}.nh b{color:#D99A86}
.hai{display:flex;gap:22px}.hai .m{flex:1}
.ghi{margin-top:auto;font-size:13px;color:#6F6890}
.v{border-top:1px solid #2E2A52;padding:14px 0}.v h2{font-size:27px;color:#FFF4D6;margin-bottom:4px}.v h2 span{font-size:16px;color:#9E97BC;font-weight:400;margin-left:10px}
.v p{font-size:19.5px;line-height:1.4}.v i{font-style:normal;color:#C9B892}`

const muc = (k, v) => `<div class="m ${k === 'Ưu điểm' ? 'uu' : k === 'Nhược điểm' ? 'nh' : ''}"><b>${k}</b><p>${esc(v)}</p></div>`
const khung = ([, ten, tag, d]) => `<h1>${ten}</h1><div class="tag">${tag}</div>
${['Mô tả', 'Công dụng', 'Dùng khi nào', 'Vì sao có hình này'].map(k => muc(k, d[k])).join('')}
<div class="hai">${muc('Ưu điểm', d['Ưu điểm'])}${muc('Nhược điểm', d['Nhược điểm'])}</div>
<div class="ghi">Số và luật theo GDD. "Vì sao có hình này" là gợi ý art. Ảnh AI để chốt ý, artist vẽ lại.</div>`
const khungTieuHao = () => `<h1>Vật tiêu hao</h1><div class="tag">Đi cùng dụng cụ, nằm trong túi</div>
${TIEU_HAO.map(([ten, tag, dung, hinh, uu, nh]) => `<div class="v"><h2>${ten}<span>${tag}</span></h2>
<p><i>Công dụng:</i> ${esc(dung)}</p><p><i>Vì sao có hình này:</i> ${esc(hinh)}</p>
<p><i>Ưu:</i> ${esc(uu)} <i>Nhược:</i> ${esc(nh)}</p></div>`).join('')}
<div class="ghi">Số và luật theo GDD. "Vì sao có hình này" là gợi ý art.</div>`

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(fs.existsSync)
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ghep-'))
fs.mkdirSync(OUT, { recursive: true })
// Nhãn tên đặt trên từng món của tờ nhiều món: [tên, x tâm, y] theo pixel ảnh gốc 1672x941
const NHAN = {
  '10-vat-tieu-hao': [['Lưới cuộn', 215, 175], ['Ống gây mê', 575, 175], ['Phao kéo', 970, 145], ['Kim sinh thiết', 1380, 160]],
}
const nhan = file => (NHAN[file] || []).map(([t, x, y]) => `<div class="n" style="left:${x}px;top:${y}px">${t}</div>`).join('')
const viec = [...MON.map(m => [m[0], khung(m)]), ['10-vat-tieu-hao', khungTieuHao()]]
for (const [file, html] of viec) {
  const anh = 'file:///' + path.join(DIR, file + '.png').replace(/\\/g, '/')
  const trang = path.join(TMP, file + '.html')
  fs.writeFileSync(trang, `<!doctype html><meta charset="utf-8"><style>${CSS}</style><body><div class="a"><img src="${anh}">${nhan(file)}</div><div class="k">${html}</div></body>`)
  const dich = path.join(OUT, file + '.png')
  // Chrome headless thỉnh thoảng thoát lỗi khi chạy dồn, thử lại tối đa 3 lần
  for (let lan = 1; ; lan++) try { chup(trang, dich); break } catch (e) { if (lan === 3) throw e }
  console.log('ok', path.relative(process.cwd(), dich))
}
fs.rmSync(TMP, { recursive: true })

function chup(trang, dich) {
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--window-size=${W_ANH + W_KHUNG},${H}`, `--screenshot=${dich}`, 'file:///' + trang.replace(/\\/g, '/')], { stdio: 'ignore' })
}

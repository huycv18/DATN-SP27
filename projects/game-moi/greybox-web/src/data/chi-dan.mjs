// Chữ chỉ dẫn người mới (ban-giao/greybox-web/demo-d4.md mục 6). Mã tut.* chép nguyên văn từ strings/strings.tsv, test so lại.
// {tên} là phím, đổi thành ô phím lúc vẽ.
export const CHU = {
  'tut.t01': '{move} đi tới điểm sáng',
  'tut.t02': 'Mục tiêu ở góc phải, {notebook} Sổ tay',
  'tut.t03': 'Chọn đồ ở Cửa khí rồi Sẵn sàng',
  'tut.t04': '{move} để bay tới vòng sáng',
  'tut.t05': 'Giữ {brake} để dừng gọn',
  'tut.t07': '{interact} để nhặt phế liệu',
  'tut.t11': '{bag} mở Cargo, tính bằng kg',
  'demo.drill': 'Bấm {slot} để cầm khoan',
  'tut.t08': 'Giữ {tool} để khoan cho tới khi vỡ',
  'tut.t38': 'Giữ {interact} để mở container',
  'tut.t09': 'Bay vào hành lang thu hồi để về',
  'tut.t16': 'Giữ {interact} để kéo buồng ngủ',
  'tut.t13': 'Giữ {tool} để Tether bám con vật',
  'tut.t19': 'Giữ bám tới khi đầy vòng để bắt',
  'tut.t39': 'Vòng rung: ngắm theo trước khi thoát',
  'tut.t14': 'Thấy báo đòn thì {dash} để né',
  'tut.t31': 'Mỗi lần Dash tốn Oxy',
  'tut.t06': 'Oxy vừa là thời gian, vừa là mạng',
  'tut.t62': 'Oxy còn nửa. Tính đường về đi.',
  'tut.t63': 'Oxy sắp hết. Về ngay!',
  'tut.t60': 'Xa quá bị dòng cuốn đẩy vào đấy.',
  'tut.t61': 'Hốc có đèn là bên trong có đồ.',
  'tut.t15': 'Giữ {recall} ở Beacon để về',
  'tut.t12': 'Đủ vật liệu thì xác nhận sửa',
  'tut.t32': '{map} mở bản đồ',
  'tut.t21': 'Bấm Mở bán để đón khách',
  'tut.t22': 'Tàu chờ có hạn, xem thanh trên tàu',
  'tut.t23': '{interact} lấy thành phẩm đã xong',
  'tut.t24': '{interact} giao cho tàu đúng món',
  'tut.t26': 'Xem phần Mất để biết đã phí gì',
  'tut.t64': 'Tikko bán bình Oxy. Mai bay xa hơn',
  'tut.t65': 'Hình của Tikko nằm trong Sổ tay',
  'tut.t66': 'Nạp mà không dùng sẽ mất',
  'demo.run': 'Giữ {run} để chạy',
};
// Màn chạm: ghép "tên nút + việc" đọc không ra câu nói, hoặc chỉ vào thứ không có trên màn, thì viết riêng.
export const CHU_CHAM = {
  'tut.t01': 'Kéo cần trái đi tới điểm sáng',
  'tut.t02': 'Mục tiêu ở góc phải, chạm vào để xem đủ', // lúc bay không có nút Sổ tay
  'tut.t09': 'Bay về hành lang sáng rồi bấm Về trạm',
  'tut.t16': 'Tới sát buồng ngủ rồi giữ Kéo',
  'tut.t23': 'Tới quầy rồi bấm Lấy',
  'tut.t24': 'Tới dock của tàu rồi bấm Giao',
  'tut.t04': 'Kéo cần trái để bay tới vòng sáng',
  'tut.t07': 'Tới sát phế liệu rồi bấm Nhặt',
  'tut.t08': 'Giữ nút Khoan cho tới khi vỡ',
  'tut.t11': 'Chạm ô kg để mở Cargo',
  'tut.t13': 'Kéo cần phải về phía con vật để Tether bám',
  'tut.t14': 'Thấy báo đòn thì bấm Dash để né',
  'tut.t15': 'Tới Beacon rồi giữ nút Về trạm',
  'tut.t32': 'Chạm nút Bản đồ để xem bản đồ lớn', // hiện lúc đang ở trạm, ở đó không có bản đồ nhỏ
  'tut.t38': 'Tới sát container rồi giữ Mở',
  'demo.drill': 'Chạm ô khoan để cầm lên',
  'demo.run': 'Chạm nút Chạy để chạy',
};
export const PHIM = { notebook: 'J', move: 'W A S D', brake: 'Space', interact: 'E', bag: 'Tab', tool: 'Chuột trái', dash: 'Shift', run: 'Shift', recall: 'F', map: 'M' };
// Tay cầm, bố cục Xbox (core/input.mjs, ui/tay-cam.mjs). Sổ tay nằm trong menu Start.
export const PHIM_TAY = { notebook: 'Start, rồi', move: 'Cần trái', brake: 'LT', interact: 'A', bag: 'Back', tool: 'RT', dash: 'RB', run: 'RB', recall: 'Y', map: 'LB', slot: 'D-pad' };
// Màn chạm: tên nút trên màn (ux/dien-thoai.md mục 4), cho câu nào không có trong CHU_CHAM.
export const PHIM_CHAM = { notebook: 'Sổ tay', move: 'Cần trái', brake: 'Phanh', interact: 'Nút việc', bag: 'Cargo', tool: 'Cần phải', dash: 'Dash', run: 'Chạy', recall: 'Về trạm', map: 'Bản đồ nhỏ', slot: 'ô khoan' };

export const MO_DAU = {
  gioiThieu: 'Trạm hỏng rồi. Ra ngoài nhặt đồ về sửa.',
  chan: 'Cần bàn phím và chuột.',
  phimThem: [['Shift', 'Giữ: chạy trong trạm'], ['1 đến 4', 'Đổi đồ đang cầm'], ['R', 'Từ chối ở cảng']], // chỉ ở bảng của Cài đặt, bảng Cách chơi giữ tám dòng
  phim: [['W A S D', 'Bay'], ['Chuột trái', 'Dùng đồ đang cầm'], ['E', 'Nhặt, mở, về ở hành lang'], ['Shift, Space', 'Lướt nhanh, phanh'], ['F', 'Giữ: về ở Recall Beacon'], ['G', 'Giữ: dùng bình Oxy'], ['Tab, M', 'Túi đồ, bản đồ'], ['Esc', 'Tạm dừng']],
};
export const BAT_YEU = 'Skitter Ray phải bắn yếu bớt thì Tether mới bám. Arc Eel cũng vậy, và cần Tether cấp 2.'; // Sổ tay máy tính cũng ghi câu này
// Trang Cách chơi trên màn chạm (GD-151), thay bảng phím. Câu của GDM, đã sửa theo cách game chạy.
export const CACH_CHAM = {
  dau: 'Cầm ngang điện thoại, chơi bằng hai ngón cái.',
  muc: [
    ['Cần trái', 'Kéo để bay. Trong trạm thì để đi, chạm nút Chạy để chạy.'],
    ['Cần phải', 'Kéo để ngắm, kéo xa hơn là bắn một phát. Khoan, cắt, Tether thì giữ nguyên, thả tay là dừng.'],
    ['Dash', 'Lướt nhanh để né. Tốn Oxy.'],
    ['Phanh', 'Giữ để dừng lại.'],
    ['Nút lớn bên phải', 'Hiện khi có việc để làm: nhặt, khoan, mở container, qua cổng.'],
    ['Thanh đồ ở dưới', 'Chạm một ô để đổi dụng cụ.'],
    ['Bắt sống', 'Cầm Tether, giữ cần phải về phía con vật cho tới khi vòng đầy. Còn nhiều máu thì được nhiều sao. ' + BAT_YEU],
  ],
  // Mục riêng: người mới cần nhất.
  ve: ['Oxy hết là thua chuyến. Chỉ giữ lại được một món.', 'Bay vào hành lang có phao sáng rồi bấm Về trạm.',
    'Gặp Recall Beacon thì giữ nút Về trạm để về ngay.', 'Có bình thì giữ nút Bình để hồi Oxy.'],
};
export const THUA = { chon: 'Chọn 1 món giữ, còn lại mất', ve: 'Không sao, chuyến sau đi tiếp.' }; // tut.t53, demo.fail
export const KET = ['Hết bản chơi thử. Cảm ơn bạn đã chơi!', 'Bạn bí ở đâu? Thích đoạn nào?', 'Kể cho người gửi link này nghe nhé.'];

// ART-84 việc C: chụp mọi màn của bản web hiện tại, 1920 x 1080, ghi kèm man-ui.csv. Không sửa game: chỉ nạp bản lưu, bấm phím, gọi thao tác có sẵn.
//   node projects/game-moi/tools/chup-man/chup.mjs [số hay tên màn ...]     chạy từ gốc repo, không ghi gì thì chụp hết
// Mỗi hàng của MAN là một ảnh. nhom: hàng cùng nhóm dùng chung một lần mở trang, theo đúng thứ tự, nên chụp lẻ một hàng vẫn chạy các hàng trước nó.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { GB, GIUA, HONG, KHO, MAU, MOC, TRANG, moTrang } from './trang.mjs';

const RA = resolve('goi-unity/_tham-khao/man');
const chon = process.argv.slice(2);

// ---- Bảng màn ----  [tên file, tên màn, file mã, mục GDD, mở bằng, việc]
const UX = (ma) => `ux-ui.md ${ma}`;
const M = [];
const nhom = (ten, mo, hang) => hang.forEach((h, i) => M.push({ nhom: ten, mo, dau: i === 0, ten: h[0], man: h[1], ma: h[2], gdd: h[3], phim: h[4], vao: h[5], tuy: h[6] ?? {} }));

for (const [cu, rnd, ten, chu] of [[null, 0, 'xac-tau', 'XacTau'], ['xac-tau', 0, 'ngu-dong', 'NguDong'], ['ngu-dong', 0.99, 'nhin-tren', 'NhinTren']]) {
  nhom(`splash-${ten}`, { url: '', truoc: `localStorage.clear();${cu ? `localStorage.setItem('novent.splash','${cu}');` : ''}`, rnd, splash: true }, [
    [`Loading_${chu}`, 'Splash và loading', 'src/splash.mjs, index.html', 'DECISIONS GD-134', 'Tự hiện khi mở trang', async () => {}, { splash: true }]]);
}
const home = 'src/ui/man/mo-dau.mjs';
const caiDat = 'src/ui/man/cai-dat.mjs';
nhom('home', { url: '' }, [
  ['Home_ChuaCoBanLuu', 'Màn mở đầu', home, UX('UI-01'), 'Tự hiện sau splash', async () => {}],
  ['TheGioiMoi_Viet', 'Thế giới mới, chọn nhân vật', home, UX('UI-02'), 'Home, nút Bắt đầu khi chưa có bản lưu, nút Thế giới mới khi đã có', (h) => h.nut('Bắt đầu')],
  ['TheGioiMoi_Niamh', 'Thế giới mới, chọn nhân vật', home, UX('UI-02'), 'Như trên, bấm Niamh', (h) => h.nut('Niamh')],
  ['TinhDay_MotNguoi', 'Cảnh tỉnh dậy', 'src/ui/man/tinh-day.mjs', UX('UI-05'), 'Thế giới mới, nút Bắt đầu', async (h) => { await h.nut('Việt'); await h.nut('Bắt đầu'); }],
]);
nhom('home2', { url: '' }, [
  ['CachChoi_Bang', 'Cách chơi', home, UX('UI-55'), 'Home, nút Cách chơi', (h) => h.nut('Cách chơi')],
  ['CaiDat_HinhAnh', 'Cài đặt', caiDat, UX('UI-51'), 'Home hoặc Tạm dừng, nút Cài đặt', async (h) => { await h.phim('Escape'); await h.nut('Cài đặt'); }],
  ['CaiDat_AmThanh', 'Cài đặt', caiDat, UX('UI-51'), 'Cài đặt, trang Âm thanh', (h) => h.nut('Âm thanh')],
  ['CaiDat_DieuKhien', 'Cài đặt', caiDat, UX('UI-51'), 'Cài đặt, trang Điều khiển', (h) => h.nut('Điều khiển')],
  ['CaiDat_HoTro', 'Cài đặt', caiDat, UX('UI-51'), 'Cài đặt, trang Hỗ trợ', (h) => h.nut('Hỗ trợ')],
]);
nhom('home3', { url: '', luu: GIUA }, [
  ['Home_CoBanLuu', 'Màn mở đầu', home, UX('UI-01'), 'Tự hiện sau splash', async () => {}],
  ['XacNhan_GhiDeBanLuu', 'Hộp xác nhận', home, UX('UI-54'), 'Thế giới mới, nút Bắt đầu khi đã có bản lưu', async (h) => { await h.nut('Thế giới mới'); await h.nut('Bắt đầu'); }],
]);

const tramHud = 'src/tram/hud.mjs, src/tram/ve.mjs';
const PHONG = [[null, 'TrungTam', 'Trung tâm kết nối'], ['ngu', 'BuongNguDong', 'Buồng ngủ đông'], ['cuakhi', 'CuaKhi', 'Cửa khí'], ['kho', 'Kho', 'Kho'], ['KH04', 'KhoangNeo', 'Khoang neo'], ['KH05', 'Xuong', 'Xưởng'], ['KH06', 'LienLac', 'Khoang liên lạc và Shop'], ['KH07', 'Cang', 'Cảng'], ['ENG1', 'DongCo', 'Động cơ']];
const RIENG = ['cuakhi', 'kho']; // hai phòng chỉ có một bản hình
const vaoPhong = (g) => PHONG.filter(([id]) => g === GIUA || !RIENG.includes(id)).map(([id, ma, ten]) => [`Tram_${ma}_${g === GIUA ? 'DaSua' : 'Hong'}`, `Trạm Station Ember: ${ten}`, tramHud, UX('UI-10'), 'Đi bộ tới phòng', async (h) => {
  if (ma === 'TrungTam') await h.js(`T.g(${JSON.stringify(g === GIUA ? { ...GIUA, rooms: { ...GIUA.rooms, ENG1: true }, milestones: MOC(9), flags: { ...GIUA.flags, daXemKet: true } } : HONG)})`);
  await h.cho(0.4); await h.js(`T.dung(${JSON.stringify(id)})`); await h.cho(0.6);
}]);
nhom('tram-hong', { url: '?choi=1' }, [
  ...vaoPhong(HONG),
  ['SuaKhoang_ThieuVatLieu', 'Sửa khoang', 'src/ui/man/khoang.mjs', UX('UI-17'), 'E ở phòng hỏng', (h) => h.js("T.mo('KH04')")],
  ['Ngu_ChuaToiToi', 'Ngủ và lưu', 'src/ui/man/ngu.mjs', UX('UI-44'), 'E ở Buồng ngủ đông', async (h) => { await h.js('T.nha()'); await h.js("T.mo('ngu')"); }],
]);
nhom('tram-da-sua', { url: '?choi=1' }, vaoPhong(GIUA));

const T = (them = {}) => `T.g(${JSON.stringify({ ...GIUA, ...them })})`;
const xuong = 'src/ui/man/xuong.mjs';
const mo = (id, them) => async (h) => { await h.js('T.nha()'); await h.js(T(them)); await h.js(`T.mo('${id}')`); };
nhom('man-tram', { url: '?choi=1' }, [
  ['SuaKhoang_DuVatLieu', 'Sửa khoang', 'src/ui/man/khoang.mjs', UX('UI-17'), 'E ở phòng hỏng', async (h) => { await h.js(T({ rooms: { ...GIUA.rooms, KH06: false, KH07: false }, milestones: MOC(6) })); await h.js("T.mo('KH06')"); }],
  ['DongCo_ConThieu', 'Động cơ chính', 'src/ui/man/khoang.mjs', UX('UI-18'), 'E ở phòng Động cơ', mo('ENG1')],
  ['CuaKhi_DuDo', 'Chuẩn bị chuyến ở Cửa khí', 'src/ui/man/cua-khi.mjs', UX('UI-11'), 'E ở Cửa khí', mo('cuakhi')],
  ['Kho_DayDu', 'Kho', 'src/ui/man/kho.mjs', UX('UI-12'), 'Tab hoặc E ở Kho', mo('kho')],
  ['Kho_Trong', 'Kho', 'src/ui/man/kho.mjs', UX('UI-12'), 'Tab hoặc E ở Kho', mo('kho', { storage: { items: {}, specimens: [] }, blueprints: [] })],
  ['Xuong_DuVatLieu', 'Xưởng: tinh chế và chế', xuong, UX('UI-13'), 'E ở Xưởng', mo('KH05')],
  ['Xuong_ChePhanThieu', 'Xưởng: nâng cấp', xuong, UX('UI-16'), 'Xưởng, thẻ Nâng cấp, chọn món thiếu đồ tinh chế, nút Tinh chế phần thiếu', async (h) => { await mo('KH05', { storage: { items: { ...KHO, 'COM-101': 0, 'COM-102': 0, 'COM-103': 0, 'COM-104': 0 }, specimens: MAU }, equipment: { 'TOL-601': 1, 'TOL-604': 1 } })(h); await h.nut('Nâng cấp'); await h.nut('Thermal Cutter'); await h.nut('Tinh chế phần thiếu'); }],
  ['NangCap_DanhSach', 'Xưởng: nâng cấp', xuong, UX('UI-16'), 'Xưởng, thẻ Nâng cấp', async (h) => { await mo('KH05')(h); await h.nut('Nâng cấp'); }],
  ['NangCap_DungCu', 'Xưởng: nâng cấp', xuong, UX('UI-16'), 'Xưởng, thẻ Nâng cấp, chọn dụng cụ', (h) => h.nut('Plasma Tether')],
  ['Shop_DuTien', 'Shop', 'src/ui/man/shop.mjs', UX('UI-15'), 'E ở Khoang liên lạc', mo('KH06', { tally: 2400 })],
  ['Shop_ThieuTien', 'Shop', 'src/ui/man/shop.mjs', UX('UI-15'), 'E ở Khoang liên lạc', mo('KH06', { tally: 10 })],
  ['SoTay_MucTieu', 'Sổ tay', 'src/ui/man/so-tay.mjs', UX('UI-19'), 'J', async (h) => { await h.js('T.nha()'); await h.js(T()); await h.phim('KeyJ'); }],
  ['SoTay_Driftlife', 'Sổ tay', 'src/ui/man/so-tay.mjs', UX('UI-19'), 'J, mục Driftlife', (h) => h.nut('Driftlife')],
  ['SoTay_CongThuc', 'Sổ tay', 'src/ui/man/so-tay.mjs', UX('UI-19'), 'J, mục Công thức', (h) => h.nut('Công thức')],
  ['BuoiToi_BaLuaChon', 'Chọn hoạt động buổi tối', 'src/ui/man/buoi-toi.mjs', UX('UI-38'), 'E ở Cảng, pha Tối', mo('KH07', { phase: 'evening' })],
  ['ChuanBiBan_MoiVao', 'Chuẩn bị phiên bán', 'src/ui/man/chuan-bi-ban.mjs', UX('UI-14'), 'Chọn buổi tối, thẻ Giờ giao thương', (h) => h.nut('Giờ giao thương')],
  ['Ngu_BuoiToi', 'Ngủ và lưu', 'src/ui/man/ngu.mjs', UX('UI-44'), 'E ở Buồng ngủ đông, pha Tối', mo('ngu', { phase: 'evening' })],
  ['QuaNgay_SoNgayLat', 'Chuyển ngày', 'src/ui/lop.mjs, hàm quaNgay', UX('UI-44'), 'Ngủ, nút Ngủ', async (h) => { await h.js('window.hen=setTimeout;window.setTimeout=(f,ms,...a)=>hen(f,ms*6,...a);1'); await h.nut('Ngủ'); await h.cho(5.5); }, { nhanh: true }],
  ['TamDung_OTram', 'Tạm dừng', 'src/ui/man/tam-dung.mjs', UX('UI-50'), 'Esc', async (h) => { await h.cho(14); await h.js('window.setTimeout=hen;1'); await h.js(T()); await h.phim('Escape'); }],
]);
nhom('noi-chuyen', { url: '?choi=1' }, [
  ['NoiChuyen_CanhTruyenIngrid', 'Hộp thoại truyện', 'src/ui/man/thoai.mjs', UX('UI-53'), 'Tự hiện khi đạt mốc', async (h) => { await h.js(T({ rooms: { ...GIUA.rooms, KH05: false, KH06: false, KH07: false }, milestones: MOC(4) })); await h.js("greybox.ctx.game.flags.canh=['C1.4'];greybox.ctx.events.emit('game:changed',{})"); }],
  ['NoiChuyen_CanhTruyenLinh', 'Hộp thoại truyện', 'src/ui/man/thoai.mjs', UX('UI-53'), 'Tự hiện khi đạt mốc', async (h) => { await h.js(T({ milestones: MOC(7) })); await h.js("greybox.ctx.game.flags.canh=['C1.7'];greybox.ctx.events.emit('game:changed',{})"); }],
  ['NoiChuyen_Tikko', 'Hộp thoại truyện', 'src/ui/man/thoai.mjs', UX('UI-53'), 'Tự hiện khi đạt mốc', async (h) => { await h.js(T()); await h.js("greybox.ctx.game.flags.canh=['C1.8'];greybox.ctx.events.emit('game:changed',{})"); }],
  ['NoiChuyen_IngridOXuong', 'Nói chuyện với người trạm', 'src/ui/man/thoai.mjs', UX('UI-53'), 'E cạnh Ingrid trong Xưởng', async (h) => { await h.js(T()); await h.cho(0.4); await h.js("T.dung('KH05')"); await h.cho(2.5); await h.duHinh(); await h.js("T.mo('NPC-INGRID')"); }],
  ['KetChuong_Chuong1', 'Hết chương 1', 'src/ui/man/het-chuong.mjs', 'chuong-1.md, mốc C1.9', 'Lắp xong Động cơ giai đoạn 1', async (h) => { await h.phim('Enter'); await h.js(T({ day: 14, tripIndex: 22, rooms: { ...GIUA.rooms, ENG1: true }, milestones: MOC(9), flags: { soPhien: 6, soHong: 2 } })); }],
]);
nhom('noi-chuyen-2', { url: '?choi=1' }, [
  ['NoiChuyen_LinhOLienLac', 'Nói chuyện với người trạm', 'src/ui/man/thoai.mjs', UX('UI-53'), 'E cạnh Linh trong Khoang liên lạc', async (h) => { await h.js(T()); await h.cho(0.4); await h.js("T.dung('KH06')"); await h.cho(2.5); await h.duHinh(); await h.cho(3); await h.duHinh(); await h.js("T.mo('NPC-LINH')"); }],
]);

const hud = 'src/ui/hud.mjs';
const cam = (o) => (h) => h.phim(`Digit${o}`);
const node = "(greybox.ctx.map.nodes.filter((n)=>n.kind==='Node'&&!n.done).sort((a,b)=>Math.hypot(a.x-greybox.ctx.player.x,a.z-greybox.ctx.player.z)-Math.hypot(b.x-greybox.ctx.player.x,b.z-greybox.ctx.player.z)))";
nhom('bay', { url: '?choi=1' }, [
  ['HUD_BenKeo', 'HUD ngoài không gian', hud, UX('UI-30'), 'Cửa khí, nút Sẵn sàng', async (h) => { await h.js(`T.bay(${JSON.stringify(GIUA)})`); await h.cho(2); }],
  ['HUD_Thuong', 'HUD ngoài không gian', hud, UX('UI-30'), 'Đang bay', async (h) => { await h.js(`T.canh(${node}[2],3.2)`); await h.cho(2); }],
  ['HUD_DangKhaiThac', 'HUD ngoài không gian', hud, UX('UI-30'), 'Cầm Mining Drill, giữ chuột trái vào điểm khai thác', async (h) => {
    const p = await h.js(`(async()=>{const n=${node}.find((v)=>v.contentId==='SLV-102')??${node}[0];await T.canh(n,1.6);window.__dich=n;return 1})()`); await h.cho(1); await cam(4)(h); await h.nham('__dich', 1.5); return p; }],
  ['HUD_DangBat', 'HUD ngoài không gian', hud, UX('UI-30'), 'Cầm Plasma Tether, giữ chuột trái vào Driftlife', async (h) => {
    await h.tha(); await h.js("(async()=>{window.__dich=greybox.ctx.creatures.find((c)=>c.speciesId==='DL-G01')??greybox.ctx.creatures[0];await T.canh(__dich,2.2);return 1})()"); await h.cho(0.2); await cam(1)(h); await h.nham('__dich', 0.6); }, { nhanh: true }],
  ['HUD_DangDanh', 'HUD ngoài không gian', hud, UX('UI-30'), 'Cầm Plasma Rifle, bắn Driftlife', async (h) => {
    await h.tha(); await h.js("(async()=>{window.__dich=greybox.ctx.creatures.find((c)=>c.speciesId==='DL-G04')??greybox.ctx.creatures.find((c)=>c.speciesId==='DL-G05')??greybox.ctx.creatures[0];await T.canh(__dich,3.5);return 1})()"); await h.cho(1); await cam(3)(h); for (let i = 0; i < 3; i++) { await h.nham('__dich', 0.12); await h.tha(); await h.cho(0.45); } await h.nham('__dich', 0.06); }, { nhanh: true }],
  ['HUD_OxyThap', 'HUD ngoài không gian', hud, UX('UI-30'), 'Oxy còn dưới 25%', async (h) => { await h.tha(); await h.js(`T.canh(${node}[4],3.2)`); await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax*.24'); await h.cho(1.2); }, { nhanh: true }],
  ['HUD_OxyNguyHiem', 'HUD ngoài không gian', hud, UX('UI-30'), 'Oxy còn dưới 10%', async (h) => { await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax*.09'); await h.cho(1.2); }, { nhanh: true }],
  ['Cargo_CoDo', 'Cargo', 'src/ui/man/cargo.mjs', UX('UI-31'), 'Tab khi đang bay', async (h) => { await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax*.7'); await h.js('T.tui()'); await h.phim('Tab'); await h.cho(1); }],
  ['WorldMap_DangBay', 'World Map', 'src/ui/man/ban-do.mjs, src/tools/ve.mjs', UX('UI-33'), 'M khi đang bay', async (h) => { await h.phim('Tab'); await h.js("(async()=>{const p=greybox.ctx.player;const {x,z}=p;for(const n of greybox.ctx.map.nodes.slice(0,24)){T.toi(n.x+2,n.z);await new Promise((r)=>setTimeout(r,60));}T.toi(x,z);return 1})()"); await h.cho(0.5); await h.phim('KeyM'); await h.cho(1); }],
  ['TamDung_DangBay', 'Tạm dừng', 'src/ui/man/tam-dung.mjs', UX('UI-50'), 'Esc khi đang bay', async (h) => { await h.phim('KeyM'); await h.phim('Escape'); }],
  ['XacNhan_ThoatChuyen', 'Hộp xác nhận', 'src/ui/man/tam-dung.mjs', UX('UI-54'), 'Tạm dừng khi đang bay, nút về màn mở đầu', (h) => h.nut('màn mở đầu')],
  ['Ngat_ChonMonGiu', 'Thất bại: chọn 1 món giữ lại', 'src/ui/man/ket-chuyen.mjs', UX('UI-35'), 'Hết Oxy', async (h) => { await h.phim('Escape'); await h.phim('Escape'); await h.js('greybox.ctx.player.oxygen=0.01'); await h.cho(2.5); }],
  ['TongKet_ThatBai', 'Tổng kết chuyến', 'src/ui/man/ket-chuyen.mjs', UX('UI-36'), 'Chọn xong món giữ', async (h) => { await h.nut('Giữ'); await h.cho(1); }],
]);
nhom('ve-tram', { url: '?choi=1' }, [
  ['HUD_BayDem', 'HUD ngoài không gian', hud, UX('UI-30'), 'Chọn buổi tối, nút Đi đêm', async (h) => { await h.js(`T.bay(${JSON.stringify({ ...GIUA, phase: 'evening' })})`); await h.cho(1); await h.js(`T.canh(${node}[2],3.2)`); await h.cho(2); }],
  ['TongKet_VeAnToan', 'Tổng kết chuyến', 'src/ui/man/ket-chuyen.mjs', UX('UI-36'), 'E trong Recovery Corridor', async (h) => { await h.js('T.tui()'); await h.js("(()=>{const c=greybox.ctx.map.corridor;return T.toi((c.minX+c.maxX)/2,(c.minZ+c.maxZ)/2)})()"); await h.cho(1); await h.phim('KeyE'); await h.cho(2.5); }],
]);

const cang = 'src/ui/man/cang.mjs, src/render/cang-hud.mjs';
nhom('cang', { url: '?choi=1' }, [
  ['GiaoThuong_MoCang', 'HUD cảng', cang, UX('UI-40'), 'Chuẩn bị bán, nút Mở cảng', async (h) => {
    await h.js(`(async()=>{await T.g(${JSON.stringify({ ...GIUA, phase: 'evening' })});const G=await import('${GB}/game/index.mjs');const {products,planMenu}=await import('${GB}/trade/menu.mjs');const menu=[];for(const p of products(greybox.ctx)){const thu=[...menu,{key:p.key,qty:3}];if(menu.length<4&&planMenu(greybox.ctx,thu).ok)menu.push({key:p.key,qty:3});}const r=G.moPhien(greybox.ctx,menu);if(!r.ok)throw new Error(r.lyDo+JSON.stringify(products(greybox.ctx).slice(0,3)));return 1})()`); await h.cho(1.5); }],
  ['GiaoThuong_CoTauChoHang', 'HUD cảng', cang, UX('UI-40'), 'Tàu cập bến và đặt đơn', async (h) => { await h.js("(()=>{let n=0;while(greybox.ctx.trade.orders.length<2&&n++<4000)greybox.world.step({});return greybox.ctx.trade.time})()"); await h.cho(1); }],
  ['GiaoThuong_DichVuTau', 'Tương tác tại chỗ ở cảng', cang, UX('UI-46'), 'Tàu xin dịch vụ', async (h) => { await h.js("(()=>{let n=0;while(!greybox.ctx.trade.docks.some((d)=>d.ship?.service?.state==='offered')&&n++<6000&&greybox.ctx.game.where==='port')greybox.world.step({});const d=greybox.ctx.trade.docks.findIndex((v)=>v.ship?.service);const o=greybox.ctx.trade.layout.docks[d];if(o)Object.assign(greybox.ctx.trade.player,{x:o.x*.8,z:o.z*.8});return d})()"); await h.cho(1); }],
  ['TamDung_BoPhien', 'Hộp xác nhận', 'src/ui/man/tam-dung.mjs', UX('UI-54'), 'Tạm dừng giữa phiên, nút về màn mở đầu', async (h) => { await h.phim('Escape'); await h.nut('màn mở đầu'); }],
  ['BaoCaoPhien_CuoiPhien', 'Báo cáo phiên bán', 'src/ui/man/bao-cao.mjs', UX('UI-43'), 'Hết giờ giao thương', async (h) => { await h.phim('Escape'); await h.phim('Escape'); await h.js("(()=>{const st=greybox.ctx.trade.stats;Object.assign(st,{goods:420,tips:38,services:40,done:4,delivered:true,rp:12});let n=0;while(greybox.ctx.game.where==='port'&&n++<40000)greybox.world.step({});return n})()"); await h.cho(1.5); }],
]);

const phong = (id, doi = 1.5) => async (h) => { await h.js(`(()=>{const c=greybox.ctx;const z=c.data.CinderScene.Zones.find((v)=>v.ZoneID==='${id}');return T.toi(...z.Probe)})()`); await h.cho(doi); };
const TEN_C = { C1: 'Cửa khí hỏng', C2: 'Hành lang trục', C3: 'Khoang ngủ đông trái', C5: 'Khoang ngủ đông phải', C7: 'Khoang lái' };
const vaoCinder = async (h) => { await h.js(`T.bay(${JSON.stringify({ ...GIUA, loadout: ['TOL-601', 'TOL-603', 'TOL-602', 'TOL-606'] })})`); await h.cho(1); await h.js("greybox.ctx.events.emit('scene:request',{to:'cinder'}),greybox.ctx.map.scene"); await h.js("for (const id of ['D1','D2']) greybox.ctx.events.emit('door:open',{id})"); };
nhom('cinder', { url: '?choi=1' }, [
  ...['C1', 'C2', 'C3', 'C5'].map((id) => [`Cinder_${id}`, `Station Cinder ${id}: ${TEN_C[id]}`, 'src/render/phong.mjs, src/ui/hud.mjs', 'zone-cinder.md', id === 'C1' ? 'Bay vào cửa Station Cinder' : 'Bay trong Cinder', async (h) => { if (id === 'C1') await vaoCinder(h); await phong(id)(h); }]),
  ['WorldMap_TrongCinder', 'World Map', 'src/ui/man/ban-do.mjs, src/tools/ve.mjs', UX('UI-33'), 'M trong Cinder', async (h) => { await h.phim('KeyM'); await h.cho(1); }],
  ['Cinder_C6_TruocTran', 'Scrapmaw trong C6: chưa vào trận', 'src/creature/boss.mjs, src/ui/hud.mjs', 'combat-driftlife.md 2.12', 'Vào C6', async (h) => { await h.phim('KeyM'); await phong('C6')(h); await h.duHinh(); await phong('C6')(h); await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax'); }, { nhanh: true }],
  ['Scrapmaw_Pha1', 'Scrapmaw pha 1', 'src/creature/boss.mjs, src/ui/hud.mjs', 'combat-driftlife.md 2.12', 'Bắn Scrapmaw hoặc neo', async (h) => { await phong('C6')(h); await h.js("greybox.ctx.events.emit('creature:damage',{id:greybox.ctx.boss.id,amount:1,source:'TOL-603'})"); await h.cho(1.6); await phong("C6", 0.5)(h); await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax*.8'); }, { nhanh: true }],
  ['Scrapmaw_Pha2', 'Scrapmaw pha 2', 'src/creature/boss.mjs, src/ui/hud.mjs', 'combat-driftlife.md 2.12', 'Bứt hết ba neo', async (h) => { await h.js("(()=>{const c=greybox.ctx;for(const a of c.boss.anchors)c.events.emit('creature:damage',{id:c.boss.id+':'+a.id,amount:9999,source:'TOL-601'});return c.boss.state})()"); for (let i = 0; i < 40 && await h.js('greybox.ctx.boss?.state') !== 'p2'; i++) await h.cho(0.25); await h.js("(()=>{const b=greybox.ctx.boss;return T.toi(Math.max(42,b.x-1.6),Math.max(1.5,b.z-1.6))})()"); await h.cho(0.25); await h.js('greybox.ctx.player.oxygen=greybox.ctx.player.oxygenMax*.8'); }, { nhanh: true }],
]);
nhom('cinder-xong', { url: '?choi=1' }, [
  ['Scrapmaw_DaHa', 'Scrapmaw đã hạ, C6', 'src/creature/boss.mjs, src/ui/hud.mjs', 'combat-driftlife.md 2.12', 'Hạ Scrapmaw', async (h) => { const b = GIUA.flags; GIUA.flags = { ...b, bossDown: true }; await vaoCinder(h); GIUA.flags = b; await phong('C6')(h); await h.duHinh(); await phong('C6')(h); }],
  ['Cinder_C7', `Station Cinder C7: ${TEN_C.C7}`, 'src/render/phong.mjs, src/ui/hud.mjs', 'zone-cinder.md', 'Qua cửa D3 sau khi hạ Scrapmaw', phong('C7')],
]);
M.forEach((m, i) => { m.so = String(i + 1).padStart(2, '0'); m.file = `${m.so}_${m.ten}.png`; });

// ---- So với FigCraft (concept/ui-concept-v3.figcraft, bản mới nhất). Khung có chữ "(cũ)" trong tên thì bỏ. ----
const FIG = {
  'UI-01': ['UI-01 Home bản 2', ''], 'UI-02': ['UI-02 Tạo thế giới', 'FigCraft có đặt tên thế giới và chọn số người. Bản web chỉ chọn Việt hay Niamh'],
  'UI-05': ['UI-05 Cảnh tỉnh dậy', 'Câu radio trong FigCraft là bản cũ. Bản web dùng tranh buồng ngủ đông mới (ART-77)'],
  'UI-10': ['UI-10 Trạm', 'Bản web đã thay tranh phẳng bằng cảnh ghép lớp có đèn, có Ingrid và Linh đứng trong phòng'], 'UI-11': ['UI-11 Cửa khí', ''], 'UI-12': ['UI-12 Kho', ''],
  'UI-13': ['UI-13 Xưởng', ''], 'UI-14': ['UI-14 Chuẩn bị bán', ''], 'UI-15': ['UI-15 Shop', ''], 'UI-16': ['UI-16 Nâng cấp', 'Bản web dùng hình dụng cụ bậc 2 mới (ART-75)'], 'UI-17': ['UI-17 Sửa khoang', ''], 'UI-18': ['UI-18 Động cơ', ''],
  'UI-19': ['UI-19 Sổ tay', ''], 'UI-30': ['UI-30 HUD', 'Cảnh nền trong FigCraft là hình cũ. HUD lấy theo bản web'], 'UI-31': ['UI-31 Cargo', ''], 'UI-33': ['UI-33 World Map', ''], 'UI-35': ['UI-35 Thua chuyến', ''], 'UI-36': ['UI-36 Về tới trạm', ''],
  'UI-38': ['UI-38 Buổi tối', ''], 'UI-40': ['UI-40 HUD cảng', 'Cảnh cảng trong FigCraft là hình cũ'], 'UI-43': ['UI-43 Báo cáo phiên', ''], 'UI-44': ['UI-44 Ngủ', 'Màn chuyển ngày chưa có trong FigCraft'], 'UI-46': ['UI-46 Tương tác tại chỗ', ''],
  'UI-50': ['UI-50 Tạm dừng', ''], 'UI-51': ['UI-51 Cài đặt bản 3', 'FigCraft chưa có trang Âm thanh'], 'UI-53': ['UI-53 Hộp thoại', 'Lời thoại trong FigCraft là bản cũ, lấy theo bản web'], 'UI-54': ['UI-54 Hộp xác nhận', ''], 'UI-55': ['', 'Chưa có trong FigCraft'],
};
const FIG_THIEU = { 'UI-04': 'UI-04 Tham gia thế giới', 'UI-34': 'UI-34 Ngạt', 'UI-37': 'UI-37 Chờ đồng đội', 'UI-39': 'UI-39 Tổng kết chuyến', 'UI-52': 'UI-52 Đổi phím', 'UI-10, UI-30, UI-40, UI-50': 'Các khung có chữ co-op 2 người' };
// Màn có trong GDD hay FigCraft mà bản web không tới được.
const THIEU = [
  ['Tham gia thế giới', 'UI-04', 'Bản web chỉ chơi một mình'], ['Ngạt (co-op)', 'UI-34', 'Bản web chỉ chơi một mình, hết Oxy là thua luôn'], ['Chờ và theo dõi đồng đội', 'UI-37', 'Bản web chỉ chơi một mình'],
  ['Tổng kết chuyến cả nhóm', 'UI-39', 'Bản web chỉ chơi một mình'], ['Đổi phím', 'UI-52', 'Bản web chưa đổi phím được, bảng phím xem ở Cài đặt, trang Điều khiển'], ['HUD, trạm, cảng, tạm dừng khi co-op 2 người', 'UI-10, UI-30, UI-40, UI-50', 'Bản web chỉ chơi một mình'],
  ['Nghiên cứu', 'UI-21', 'Sau MVP'], ['Khoang sinh quyển', 'UI-22', 'Sau MVP'], ['Station Cinder C4', 'zone-cinder.md', 'Dữ liệu map không có khu C4, chỉ có C1, C2, C3, C5, C6, C7'],
];

// ---- Chạy ----
const can = M.filter((m) => !chon.length || chon.some((c) => c === m.so || c === String(+m.so) || m.ten.includes(c) || m.nhom === c));
if (!can.length) throw new Error('không có màn nào khớp');
mkdirSync(RA, { recursive: true });
const loi = [];
const { e, h, doi, duHinh, goc, NONG, dong } = await moTrang();
try {
  const cacNhom = [...new Set(can.map((m) => m.nhom))];
  for (const ten of cacNhom) {
    const hang = M.filter((m) => m.nhom === ten);
    const cuoi = Math.max(...can.filter((m) => m.nhom === ten).map((m) => hang.indexOf(m)));
    const { mo: mt } = hang[0];
    try {
      // Trang trống cùng máy chủ để đặt bản lưu trước khi game chạy.
      await e.toi(`${goc}anh/bang-anh.json`);
      await e.chay(mt.truoc ?? "localStorage.clear()");
      await e.chay("localStorage.setItem('novent.caidat',JSON.stringify({chatLuong:'dep',chatTay:true,giamChuyenDong:false}))");
      if (mt.luu) await e.chay(`(async()=>{const G=await import('${GB}/game/index.mjs');localStorage.setItem(G.KHOA_LUU,JSON.stringify({...G.trangThaiMoi(1),...${JSON.stringify(mt.luu)}}))})()`);
      const { identifier } = mt.rnd === undefined ? {} : await e.lenh('Page.addScriptToEvaluateOnNewDocument', { source: `Math.random=()=>${mt.rnd}` });
      if (mt.splash) await e.lenh('Network.emulateNetworkConditions', { offline: false, latency: 40, downloadThroughput: 900e3, uploadThroughput: 900e3 });
      await e.toi(goc + mt.url);
      if (!mt.splash) {
        await doi(`window.greybox&&!document.getElementById('tai')&&(${mt.url ? "greybox.ctx.game?.where==='station'&&greybox.ctx.tram" : "document.querySelector('.ui-mo-dau')"})`, 'mở game');
        await e.chay(TRANG);
        if (mt.url) await e.chay('T.g({})');
        await doi('greybox.ctx.render.nhanVat||greybox.ctx.render.nguoi2d', 'hình nhân vật', 20);
      }
      for (const m of hang.slice(0, cuoi + 1)) {
        try {
          await m.vao(h);
          if (m.tuy.splash) await doi("[...document.querySelectorAll('#tai img')].every((i)=>i.complete&&i.naturalWidth)&&Number(document.getElementById('tai').dataset.p)>25", 'tranh splash', 60);
          else if (m.tuy.nhanh) await e.ngu(60);
          else await duHinh();
          if (!can.includes(m)) continue;
          writeFileSync(join(RA, m.file), await e.chup());
          console.log('chụp', m.file, m.tuy.splash ? '' : await e.chay(`(async()=>{const c=greybox.ctx;return [c.game?.where,c.game?.phase,document.querySelector('.ui-man-lop')?.firstElementChild?.className,'chờ '+${NONG}.dangCho(),c.render.nhanVat?'3D':'2D'].join(' ')})()`));
        } catch (l) { loi.push(`${m.file}: ${l.message.split('\n')[0]}`); console.log('LỖI', loi.at(-1)); writeFileSync(join(RA, `LOI-${m.file}`), await e.chup()); }
      }
      await h.tha();
      if (identifier) await e.lenh('Page.removeScriptToEvaluateOnNewDocument', { identifier });
      if (mt.splash) await e.lenh('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    } catch (l) { loi.push(`nhóm ${ten}: ${l.message.split('\n')[0]}`); console.log('LỖI', loi.at(-1)); }
  }
} finally { await dong(); }
const o = (v) => `"${String(v).replaceAll('"', '""')}"`;
const fig = (m) => FIG[/UI-\d+/.exec(m.gdd)?.[0]] ?? ['', 'Chưa có trong FigCraft'];
writeFileSync(join(RA, '../man-ui.csv'), `\uFEFF${[['Image', 'Captured', 'Screen', 'SourceFile', 'GDD', 'OpenBy', 'FigCraftFrame', 'Note'],
  ...M.map((m) => [...(existsSync(join(RA, m.file)) ? [`man/${m.file}`, 'Yes'] : ['', 'No']), m.man, m.ma, m.gdd, m.phim, ...fig(m)]),
  ...THIEU.map(([man, gdd, ly]) => ['', 'No', man, '', gdd, '', FIG_THIEU[gdd] ?? '', `Không chụp được: ${ly}`])].map((r) => r.map(o).join(',')).join('\n')}\n`);
console.log(`${can.length} màn, ${loi.length} lỗi`, loi);
process.exit(loi.length ? 1 : 0);

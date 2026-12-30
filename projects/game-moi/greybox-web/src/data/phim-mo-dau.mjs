// GD-207: phim mở đầu. Đổi phim (thêm, bớt cảnh, đổi giây, chỗ lớp, câu chữ) chỉ sửa file này.
// Cảnh và câu theo ban-giao/playtest-161/mo-dau.md "Bản phim" (PROPOSED, chờ Lead). Hình trong anh/phim/ là bản phác của Art, dùng tạm.
//
// Mỗi cảnh: giay; noi (cách nối TỪ cảnh trước vào cảnh này: 'mo' chồng mờ, 'cat' cắt thẳng, 'toi' qua màn tối, 'trang' chớp trắng);
//   chu (câu hiện dưới màn, cảnh liền nhau cùng câu thì câu đứng yên); tieng (mã tiếng, chưa thu); rung: [biên, giây bắt đầu, giây kết thúc];
//   hat: { loai: 'bui' | 'tia' | 'suong', so, mau }; lop: vẽ từ sau ra trước.
// Mỗi lớp: hinh (file trong anh/) hoặc mau + rong + cao (khối màu); tu, den: chỗ lúc đầu và lúc cuối { x, y, co, goc, mo }.
//   x, y: lệch khỏi giữa màn, tính theo phần bề ngang và bề cao màn. co: 1 là vừa phủ kín màn. goc: độ. mo: độ đậm 0 tới 1.
//   rong, cao của khối màu cũng theo phần màn. em: 'em' (mặc định), 'deu', 'vao', 'ra'.

const nen = (hinh, tu, den, em) => ({ hinh: `phim/${hinh}.webp`, tu, den, em });
const mi = (y, toi) => ({ mau: '#0d0722', rong: 1.2, cao: 0.6, tu: { y }, den: { y: toi }, em: 'vao' }); // vật cảnh

export const PHIM = [
  { giay: 4, noi: 'toi', chu: 'Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới.', tieng: 'intro.k1', hat: { loai: 'bui', so: 30, mau: '#c98a5a' }, // vật cảnh
    lop: [nen('s1', { x: 0.03, co: 1.16 }, { x: -0.02, co: 1.02 })] },
  { giay: 3.5, noi: 'mo', chu: 'Trái Đất đã cạn. Cả đoàn ngủ, bay tới nhà mới.', hat: { loai: 'suong', so: 14, mau: '#e8dcff' }, // vật cảnh
    lop: [nen('s2', { co: 1 }, { co: 1.08 })] },
  { giay: 4, noi: 'toi', chu: 'Bạn ngủ ở Ember, một trạm con trong lòng tàu mẹ.', tieng: 'intro.k2',
    lop: [nen('s3', { x: -0.08, co: 1.2 }, { x: 0, co: 1.1 })] },
  { giay: 3, noi: 'mo', chu: 'Bạn ngủ ở Ember, một trạm con trong lòng tàu mẹ.',
    lop: [nen('s4', { goc: -1.5, co: 1.08 }, { goc: 1.5, co: 1.08 }), { mau: '#ffffff', rong: 1.2, cao: 1.2, tu: { mo: 0 }, den: { mo: 0.9 }, em: 'vao' }] }, // vật cảnh
  { giay: 9, noi: 'trang', chu: 'Tàu mẹ phóng trạm đi, rồi vỡ. Ember văng ra xa.', tieng: 'intro.k3', rung: [0.012, 4.5, 7.5], hat: { loai: 'tia', so: 40, mau: '#ffb060' }, // vật cảnh
    lop: [
      { mau: '#140b30', rong: 1.2, cao: 1.2 }, // vật cảnh
      nen('tau-truoc', { x: -0.14, co: 0.5 }, { x: -0.3, y: 0.06, goc: -9, co: 0.5 }, 'vao'),
      nen('tau-sau', { x: 0.2, co: 0.5 }, { x: 0.36, y: -0.06, goc: 8, co: 0.5 }, 'vao'),
      nen('tram', { y: 0.05, co: 0.06 }, { x: -0.12, y: 0.2, goc: -26, co: 0.46 }, 'vao'),
      nen('manh', { x: 0.1, co: 0.15, mo: 0 }, { x: 0.45, y: -0.25, goc: 60, co: 0.55 }, 'vao'),
    ] },
  { giay: 4, noi: 'cat', hat: { loai: 'suong', so: 10, mau: '#cdbcf0' }, // vật cảnh
    lop: [nen('s6', { co: 1 }, { co: 1.04 }, 'deu')] },
  { giay: 4.5, noi: 'mo', chu: 'Neo đứt. Trạm trôi mãi, không tàu nào cập được.', tieng: 'intro.k4', rung: [0.008, 2.2, 2.7], hat: { loai: 'tia', so: 16, mau: '#bfe4ff' }, // vật cảnh
    lop: [nen('s7', { x: 0.1, co: 1.3 }, { x: -0.02, co: 1.04 }, 'ra')] },
  { giay: 4, noi: 'mo', chu: 'Neo đứt. Trạm trôi mãi, không tàu nào cập được.', hat: { loai: 'bui', so: 24, mau: '#b7a6e0' }, // vật cảnh
    lop: [nen('s8', { co: 1.18 }, { co: 1.02 }, 'deu')] },
  { giay: 3.5, noi: 'toi', chu: 'Muốn neo lại thì ra ngoài nhặt đồ về sửa.', tieng: 'intro.k5', hat: { loai: 'suong', so: 20, mau: '#ffffff' }, // vật cảnh
    lop: [nen('s9', { co: 1 }, { co: 1.3 }, 'vao')] },
  // Cảnh cuối (GDM 2026-12-30): tay co lại, sương tan, rồi hai mi mắt mở ra. Tranh tay co chưa có, tạm dùng cảnh 2.
  { giay: 3.5, noi: 'mo', chu: 'Muốn neo lại thì ra ngoài nhặt đồ về sửa.',
    lop: [nen('s2', { x: -0.12, co: 1.35 }, { x: -0.05, co: 1.15 }), mi(-0.9, -0.3), mi(0.9, 0.3)] },
];

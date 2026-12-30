#!/usr/bin/env node
// Sinh wiki cho người chơi (wiki/index.html): những gì chơi được ở chương 1.
// Số đọc từ config/chuong-1 và chữ lấy từ mã game, chỉ phần mô tả là viết tay ở đây.
// Chạy: node projects/game-moi/tools/xuat-wiki.mjs         ghi wiki/index.html
//       ... --kiem               cổng: thoát 1 khi index.html cũ hơn nguồn, thiếu ảnh, thiếu nguồn hay lộ chữ cấm
//       ... --pages <thư mục>    bản GitHub Pages (ảnh về anh/)
//       ... --artifact <thư mục> bản đăng Artifact (bỏ thẻ khung, ảnh về anh/)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BANG, taoC1 } from '../greybox-web/src/data/chuong-1.mjs';
import { TRANG_BI } from '../greybox-web/src/data/so-tam.mjs';
import { SO_TAM as SO_CANG } from '../greybox-web/src/trade/so-tam.mjs';
import { PHIM, PHIM_TAY, MO_DAU, CACH_CHAM, BAT_YEU } from '../greybox-web/src/data/chi-dan.mjs';

const GAME = join(dirname(fileURLToPath(import.meta.url)), '..');
const WIKI = join(GAME, 'wiki');
const G = '../greybox-web/anh/'; // đường dẫn ảnh tính từ wiki/index.html
const icon = (ma) => `${G}tam-concept/B/${ma}.webp`;
const chanDung = (ten) => `${G}tam-concept/chan-dung/${ten}_binh_thuong.webp`;
const phong = (ma) => `${G}tam-concept/D/${ma}.webp`;

export const docC1 = () => taoC1(Object.fromEntries(BANG.map((b) => [b, readFileSync(join(GAME, 'config/chuong-1', `${b}.csv`), 'utf8')])));

const so = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const tien = (n) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} Tally`;
// Mẫu dùng trong phần mô tả: @MA thành link tới mục có mã đó.
const muc = (ma, ten, anh, dong, phu = '') => ({ ma, ten, phu, anh, dong: dong.filter(([, v]) => v !== '' && v != null) });

// ---- Chữ viết tay. Chỉ chương 1 ----
const NGUOI = [
  ['PC-1', 'Việt', 'viet', 'Việt Nam', 'Người truyền lửa'],
  ['PC-2', 'Jonas', 'jonas', 'Đức', 'Chỗ dựa'],
  ['PC-3', 'Mei', 'mei', 'Nhật Bản', 'Cây hài'],
  ['PC-4', 'Niamh', 'niamh', 'Ireland', 'Bộ não'],
];
const NGUOI_PHU = [
  ['ingrid', 'Ingrid', chanDung('ingrid'), 'Kỹ sư', 'Phụ trách @KH05. Cứu được Ingrid thì sửa Xưởng để tinh chế, chế tạo và nâng cấp.'],
  ['linh', 'Linh', chanDung('linh'), 'Thông dịch viên', 'Cứu được Linh thì sửa được @KH06 và @KH07. Linh dịch lời thương nhân.'],
  ['tikko', 'Tikko', 'anh/tikko.webp', 'Thương nhân người Oru', 'Khách quen đầu tiên, lái tàu Loose Bolt. Mê đồ Trái Đất. Bán @CON-101 cho bạn.'],
  ['bram', 'Bram', icon('STY-111'), 'Giọng qua bộ đàm', 'Lắp xong giai đoạn 1 của @KH13 thì nghe được Bram gọi từ Station Lantern.'],
];

const LOAI = [
  ['DL-G01', 'Driftmoth', 'Trôi thành đàn quanh mảnh vỡ, không tấn công. Bắn một con thì cả đàn tản ra.', 'Loài dễ bắt nhất, dùng để tập: thấy nó yếu thì ngừng bắn.', []],
  ['DL-G02', 'Skitter Ray', 'Thấy người thì lướt đi, không bao giờ đánh.', 'Tới từ sau lưng, dồn vào góc hoặc dùng @TOL-602. Giữ ngắm và bay theo.', []],
  ['DL-G04', 'Sting Krill', 'Bỏ qua bạn cho tới khi một con bị đánh, rồi cả đàn phản công.', 'Thấy vệt báo thì né ngang. Bay ra xa đàn, hoặc dùng @TOL-602 và @TOL-603.', [['Đòn lao chích', 'krill_charge']]],
  ['DL-G05', 'Arc Eel', 'Đi một mình quanh xác tàu có điện, đuổi kẻ xâm nhập.', 'Né vòng điện bằng Dash, đánh lúc nó đang hồi. Nguy quá thì bỏ chạy.', [['Đòn lao cắn', 'eel_bite'], ['Vòng phóng điện', 'eel_electric']]],
];
const DAI = { Near: 'gần', Mid: 'giữa', Far: 'xa' };
const SAO = 'Còn từ 70% máu: 3 sao. Từ 30%: 2 sao. Thấp hơn: 1 sao.'; // ngưỡng ở combat-driftlife.md luật 26

const DON = [ // [mã đòn, tên, hình, cách né]
  ['scrapmaw_stab', 'Đâm càng', 'Vệt thẳng dài, khi bạn đứng xa', 'Bay ngang ra khỏi vệt', 'Cả hai pha'],
  ['scrapmaw_sweep_near', 'Quét càng', 'Hình quạt trước mặt, khi bạn đứng gần', 'Bay lùi ra', 'Pha 1'],
  ['scrapmaw_whip', 'Quật xúc tu', 'Vệt thẳng nhắm vào chỗ bạn vừa né tới', 'Né tiếp, đừng dừng lại ngay', 'Pha 1, từ khi đứt một xúc tu'],
  ['scrapmaw_charge_long', 'Lao băng phòng', 'Vệt rộng. Nó tự hãm trước vách', 'Bay ngang. Ép sát vách không thoát được', 'Pha 2'],
  ['scrapmaw_charge_wall', 'Đâm vách', 'Lùi lấy đà, gầm rồi lao thẳng tới vách', 'Đứng quay lưng về vách hay trụ, chờ nó phóng rồi bay ngang', 'Pha 2'],
  ['scrapmaw_tail', 'Quét đuôi', 'Vòng tròn quanh thân, khi lõi vừa khép', 'Rút ra trước khi lõi khép', 'Pha 2'],
  ['scrapmaw_room_discharge', 'Lõi phòng phóng điện', 'Vòng tròn giữa phòng', 'Bay ra khỏi vòng', 'Pha 2'],
];

const NODE = {
  'SLV-101': ['Mảnh vỡ trôi', 'Bấm nhặt'], 'SLV-102': ['Mạch quặng sắt', 'Khoan bằng @TOL-604'], 'SLV-103': ['Tảng băng trôi', 'Cắt bằng @TOL-605'],
  'SLV-104': ['Hòm kỹ thuật vỡ', 'Giữ để mở'], 'SLV-105': ['Tấm vỏ lớn', 'Cắt bằng @TOL-606'], 'SLV-111': ['Hòm kỹ thuật trong Cinder', 'Giữ để mở'],
  'SLV-112': ['Kho hàng gia cố trong Cinder', 'Cần @TOL-606 cấp 2'],
};
const DUNG_CU = {
  'TOL-601': ['Bắn yếu rồi bắt sống Driftlife. Đạn không giới hạn.', 'Có sẵn'],
  'TOL-604': ['Khoan mạch quặng.', 'Có sẵn'],
  'TOL-605': ['Cắt tảng băng.', 'Mua ở Xưởng sau phiên bán đầu'],
  'TOL-606': ['Cắt tấm vỏ lớn gắn chặt.', 'Mua ở Xưởng sau phiên bán đầu'],
  'TOL-602': ['Làm tê liệt con vật, không gây sát thương.', 'Tìm bản thiết kế trong Station Cinder rồi mua ở Xưởng'],
  'TOL-603': ['Súng tầm xa, sát thương lớn.', 'Tìm bản thiết kế trong Station Cinder rồi mua ở Xưởng'],
};
const NANG_CAP = {
  Oxygen: ['Bình Oxy của bộ đồ', null], Cargo: ['Khoang hàng', null], Thruster: ['Động cơ đẩy', 'Bay nhanh hơn, Dash hồi nhanh hơn'],
  Suit: ['Lớp giáp bộ đồ', null],
};

const PHONG = [ // [mã, tên, hình, việc, công thức sửa]
  ['KH01', 'Buồng ngủ đông', 'KH01_repaired', 'Ngủ sang ngày mới và lưu game.', ''],
  ['KH02', 'Cửa khí', 'KH02', 'Chọn đồ mang theo rồi xuất phát. Về tới đây thì Oxy được nạp đầy.', ''],
  ['KH03', 'Kho', 'KH03', 'Chứa chung mọi thứ mang về.', ''],
  ['KH04', 'Khoang neo', 'KH04_repaired', 'Việc sửa đầu tiên: giữ trạm khỏi trôi. Sửa xong thì tối đó bán được chuyến hàng đầu.', 'RPR-KH04'],
  ['KH05', 'Xưởng', 'KH05_repaired', 'Tinh chế đồ thô, chế đồ và nâng cấp. Cần cứu @ingrid mới sửa được. Sửa xong thì chế được @RCP-205 để đi cứu @linh.', 'RPR-KH05'],
  ['KH06', 'Khoang liên lạc', 'KH06_repaired', 'Mở Shop. Cần cứu @linh mới sửa được.', 'RPR-KH06'],
  ['KH07', 'Cảng', 'KH07_repaired', 'Cần cứu @linh mới sửa được. Trước đó cảng chạy tạm một dock, đã có máy chế hàng. Sửa xong cả @KH06 và khoang này thì có ba dock, khay thải và làm mát.', 'RPR-KH07'],
  ['KH13', 'Động cơ chính', 'KH13_repaired', 'Lắp đủ vật liệu giai đoạn 1 thì đầu đẩy sáng lại một phần và bắt được sóng Station Lantern, khép lại chương 1.', 'RPR-ENG1'],
];
const HOAT_DONG = [
  ['giao-hang', 'Giao hàng', 'Từ phiên đầu', 'Đọc bong bóng trên tàu, lấy đúng món ở quầy, mang tới dock và bấm giao. Chỗ hỏng trên tàu được chữa ngay. Giao nhanh được thêm tip.'],
  ['nen-rac', 'Nén chất thải', 'Đã sửa Khoang liên lạc và Cảng', 'Chế hàng làm đầy khay thải. Giữ phím ở máy nén cho khay trống, đầy khay thì máy dừng.'],
  ['lam-mat', 'Làm mát', 'Đã sửa Khoang liên lạc và Cảng', 'Máy chạy lâu thì nóng. Giữ phím ở van làm mát trước khi nó quá nhiệt.'],
  ['mo-khoa-neo', 'Mở khóa neo', 'Sau khi đã từng nén thải và làm mát', 'Thỉnh thoảng tàu đi để lại khóa đỏ. Tới dock giữ phím thì dock mới nhận tàu khác.'],
  ['nap-nang-luong', 'Nạp năng lượng cho tàu', 'Sau khi đã từng nén thải và làm mát', 'Nhận việc, giữ phím cho thanh dâng rồi thả đúng vùng sáng.'],
  ['va-vo', 'Vá vỏ tàu', 'Sau khi đã từng nén thải và làm mát', 'Nhận việc rồi vá từng điểm hư trước khi tàu hết kiên nhẫn.'],
  ['chan-doan', 'Chẩn đoán', 'Sau khi đã từng nén thải và làm mát', 'Nhận việc, xem tín hiệu 6 module và chọn module bất thường.'],
];

// Hazard chưa có trong config/chuong-1, game đọc từ file map.
export const docMap = () => JSON.parse(readFileSync(join(GAME, 'ban-giao/greybox-web/greybox-map.json'), 'utf8'));
const HAZARD = [ // [mã, tên, hình, làm gì người chơi, cách né]
  ['H01', 'Mảnh trôi', 'Khối đá hoặc xác trôi thẳng ngang lối đi. Có vệt bụi phía trước và mũi tên ở mép màn', 'Va trúng thì bị hất ra', 'Đi trước hoặc sau nó, hoặc nấp sau vật lớn'],
  ['H02', 'Cáp chập', 'Cáp đứt, loé tia lửa nhỏ và rè lên trước khi phóng điện', 'Trúng thì bị choáng', 'Qua lúc điện tắt, hoặc đi vòng. Cáp trong khoang máy tắt trong trận Scrapmaw'],
  ['H03', 'Ống xì', 'Luồng khí, hơi trắng rỉ ra trước khi xì', 'Không mất Oxy, chỉ đẩy lệch hướng', 'Bay xuôi luồng để đi nhanh, hoặc chờ lúc nghỉ'],
];

export function dungDuLieu(c1, map = docMap()) {
  const P = (bang, dong, truong) => {
    const v = c1.so[bang]?.[dong]?.[truong];
    if (v == null) throw new Error(`ThamSoDon thiếu ${bang} ${dong} ${truong}`);
    return v;
  };
  const tim = (bang, cot, v) => {
    const r = c1[bang].find((x) => x[cot] === v);
    if (!r) throw new Error(`${bang}.csv thiếu ${v}`);
    return r;
  };
  const nguyen = (ma) => {
    const ds = c1.Ingredient.filter((r) => r.RecipeID === ma);
    if (!ds.length) throw new Error(`Ingredient.csv thiếu ${ma}`);
    return ds.map((r) => `${r.RequiredQuantity} ${r.RequiredItemID.startsWith('DL-') ? 'mẫu ' : ''}@${r.RequiredItemID}`).join(', ');
  };
  const vat = (ma) => tim('ItemDefinition', 'ItemDefinitionID', ma);
  const dps = (ma, bac = 1) => tim('EquipmentLevelStats', 'EquipmentLevelStatsID', `${ma}_lv${bac}`);

  // Nhân vật
  const nhanVat = [
    ...NGUOI.map(([ma, ten, f, nuoc, vai]) => muc(ma, ten, chanDung(f), [
      ['Là ai', 'Người của kíp vận hành trạm Ember'], ['Quốc gia', nuoc], ['Tính cách', vai], ['Khi chơi', 'Chọn ai cũng được, chỉ khác hình'],
    ], 'Nhân vật người chơi')),
    ...NGUOI_PHU.map(([ma, ten, anh, vai, mo]) => muc(ma, ten, anh, [['Giới thiệu', mo]], vai)),
  ];

  // Driftlife
  const driftlife = LOAI.map(([ma, ten, hanhVi, cach, don]) => {
    const st = tim('CreatureStats', 'CreatureStatsID', ma), bat = tim('CaptureProfile', 'CaptureProfileID', ma);
    const noi = [...new Set(c1.SpawnEntry.filter((e) => e.ContentID === ma && DAI[e.ChunkType] && e.Weight >= 10).map((e) => DAI[e.ChunkType]))];
    if (!noi.length) throw new Error(`SpawnEntry.csv không còn ${ma}`);
    const mau = ma.replace('DL-G0', 'LIV-11').replace('LIV-115', 'LIV-114');
    return muc(ma, ten, icon(mau), [
      ['Gặp ở', `Khu ${noi.join(', ')}`], ['Hành vi', hanhVi], ['Đối phó', cach],
      ...don.map(([t, a]) => { const d = tim('AttackPattern', 'AttackPatternID', a); return [t, `Mất ${d.OxyDamage} Oxy, báo trước ${so(d.TelegraphDuration)} giây`]; }),
      ['Máu', `${st.MaxHP}`],
      ['Bắt sống', `Tether cấp ${bat.MinCaptureTier}${bat.MaxCaptureHPRatio < 1 ? `, đánh còn từ ${so(bat.MaxCaptureHPRatio * 100)}% máu trở xuống` : ''}. Giữ ngắm khoảng ${so(bat.CaptureDuration)} giây${bat.HandCaptureDuration ? '. Đang bị @TOL-602 làm tê liệt thì bắt bằng tay được' : ''}`],
      ['Số sao', SAO], ['Cân nặng', `${so(st.MinWeight)} đến ${so(st.MaxWeight)} kg`],
      ...c1.TradeProduct.filter((h) => c1.Ingredient.some((r) => r.RecipeID === h.RecipeID && r.RequiredItemID === ma))
        .map((h) => ['Làm được', `@${h.TradeProductID}: mẫu chết ${tien(h.PriceDead)}, sống 1 sao ${tien(h.PriceStar1)}, 2 sao ${tien(h.PriceStar2)}, 3 sao ${tien(h.PriceStar3)}`]),
    ]);
  });

  // Scrapmaw
  const tether = dps('tether');
  const xt = P('BossPart', 'BS-1-XT', 'PartHP'), loi = P('BossDefinition', 'BS-1', 'MaxHP'), nac = P('BossPart', 'BS-1-LOI-NAC', 'CrackStages'), lo = P('BossPart', 'BS-1-LOI-NAC', 'VulnerableDuration');
  const boss = [
    muc('BS-1', 'Pha 1: phá ba xúc tu', 'anh/BS-1-p1.webp', [
      ['Ở đâu', 'Khoang máy của Station Cinder. Mở sau đơn hàng đầu và khi @linh đã về trạm'],
      ['Làm gì', `Bắn đứt 3 xúc tu bằng @TOL-601, mỗi cái ${Math.ceil(xt / tether.DamagePerHit)} phát trúng. Bắn vào thân chỉ nảy tia`],
      ['Nhịp', 'Mỗi xúc tu đứt, nó quật thêm một cú mỗi lượt'],
    ], 'Scrapmaw'),
    muc('BS-1-P2', 'Pha 2: dụ nó đâm vách', 'anh/BS-1-p2.webp', [
      ['Lõi lộ khi nào', `Chỉ khi nó lao đầu vào vách hoặc trụ giữa phòng. Lõi lộ ${lo} giây`],
      ['Làm gì', `Áp vào bắn lõi. Lõi rạn ${nac} nấc, mỗi nấc ${Math.ceil(loi / nac / tether.DamagePerHit)} phát Tether, rạn một nấc thì vỏ khép ngay`],
      ['Cuối trận', 'Lõi còn nửa thì nó lao ba cú mỗi lượt thay vì hai'],
      ['Phần thưởng', `@SMP-191 cho động cơ chính${c1.LootEntry.filter((e) => e.LootGroupID === 'LG-191' && e.ItemID !== 'SMP-191').map((e) => `, ${e.MinQuantity} @${e.ItemID}`).join('')}`],
      ['Nếu thua', 'Chỉ mất chuyến đó. Trận bắt đầu lại từ đầu'],
    ], 'Scrapmaw'),
    ...DON.map(([ma, ten, hinh, ne, pha]) => {
      const d = tim('AttackPattern', 'AttackPatternID', ma);
      return muc(ma, ten, '', [['Khi nào', pha], ['Nhìn thấy', hinh], ['Cách né', ne], ['Trúng thì', `Mất ${d.OxyDamage} Oxy`], ['Báo trước', `${so(d.TelegraphDuration)} giây`]], 'Đòn');
    }),
  ];

  // Trang bị và nâng cấp
  const nangCap = (dich) => c1.UpgradeLevel.filter((u) => u.TargetID === dich).sort((a, b) => a.ToLevel - b.ToLevel);
  const dong = (u, moTa) => [u.FromLevel === 0 && u.TargetID.startsWith('TOL') ? 'Mua' : `Cấp ${u.ToLevel + (u.TargetID.startsWith('TOL') ? 0 : 1)}`,
    `${moTa ?? u.Effect.replace(/(\d)\.(\d)/g, '$1,$2').replace(/ (\d+) u\b/g, ' $1 ô')}. Giá ${tien(u.PriceAmount)} và ${nguyen(u.CostRecipeID)}`];
  const MO_TA = {
    'UPG-TET-2': `Bắt được Arc Eel, tầm xa hơn`,
    'UPG-THC-1': 'Cắt được băng', 'UPG-SVC-1': 'Cắt được tấm vỏ lớn', 'UPG-STA-1': 'Có súng gây tê', 'UPG-RIF-1': 'Có súng bắn tỉa',
    'UPG-THC-2': 'Cắt băng nhanh hơn', 'UPG-DRL-2': 'Khoan nhanh hơn', 'UPG-SVC-2': 'Mở được kho hàng gia cố',
  };
  const chiSo = (ma) => {
    if (ma === 'TOL-601') return `Sát thương ${tether.DamagePerHit}, một phát mỗi ${so(tether.FireInterval)} giây`;
    if (ma === 'TOL-602') { const s = dps('stasis'); return `Tê liệt ${so(s.StasisDuration)} giây, ${s.AmmoCapacity} đạn mỗi chuyến`; }
    if (ma === 'TOL-603') { const r = dps('rifle'); return `Sát thương ${r.DamagePerHit}, ${r.AmmoCapacity} đạn mỗi chuyến`; }
    return '';
  };
  const trangBi = [
    ...Object.entries(DUNG_CU).map(([ma, [viec, cach]]) => muc(ma, TRANG_BI[ma].ten, icon(`${ma}_icon`), [
      ['Công dụng', viec], ['Chỉ số', chiSo(ma)], ['Cách có', cach], ...nangCap(ma).map((u) => dong(u, MO_TA[u.UpgradeLevelID])),
    ], 'Dụng cụ')),
    ...Object.entries(NANG_CAP).map(([dich, [ten, moTa]]) => {
      const ds = nangCap(dich);
      if (!ds.length) throw new Error(`UpgradeLevel.csv thiếu ${dich}`);
      if (dich === 'Suit') {
        const bot = (truong) => Math.round(P('SuitStats', 'suit_lv1', truong) * 100);
        moTa = `Trúng đòn và hazard mất ít Oxy hơn ${100 - bot('CombatOxyDamageMultiplier')}%. Phần Oxy hao thêm do bay xa giảm ${bot('DistanceOxyReduction')}%`;
      }
      return muc(ds[0].UpgradeLevelID, ten, icon(ds[0].UpgradeLevelID), ds.map((u) => dong(u, moTa)), 'Nâng cấp');
    }),
  ];
  const thieu = c1.UpgradeLevel.filter((u) => !DUNG_CU[u.TargetID] && !NANG_CAP[u.TargetID]);
  if (thieu.length) throw new Error(`Wiki chưa có mục cho nâng cấp ${thieu.map((u) => u.TargetID)}`);

  // Vật phẩm
  const dungDe = (ma) => [...new Set(c1.Ingredient.filter((r) => r.RequiredItemID === ma).map((r) => ({
    Refine: () => `tinh chế @${c1.Recipe.find((x) => x.RecipeID === r.RecipeID).OutputID}`,
    Craft: () => `chế @${c1.Recipe.find((x) => x.RecipeID === r.RecipeID).OutputID}`,
    Quest: () => 'làm @RCP-205', Repair: () => 'sửa khoang', Upgrade: () => 'nâng cấp', Engine: () => 'lắp động cơ',
    Trade: () => `làm @${c1.TradeProduct.find((p) => p.RecipeID === r.RecipeID).TradeProductID}`,
  })[r.Use]()))].join(', ');
  const layTu = (ma) => {
    const ra = [];
    for (const n of c1.ResourceNode) {
      const nhom = c1.LootGroup.filter((g) => g.LootTableID === n.LootTableID).map((g) => g.LootGroupID);
      if (c1.LootEntry.some((e) => e.ItemID === ma && nhom.includes(e.LootGroupID))) ra.push(`@${n.ResourceNodeID}`);
    }
    const tc = c1.Recipe.find((r) => r.OutputID === ma);
    if (tc) ra.push(`Xưởng: ${nguyen(tc.RecipeID)}`);
    const shop = c1.ShopEntry.find((s) => s.ItemID === ma);
    if (shop) ra.push(`Shop, ${tien(shop.PriceAmount)}${shop.DailyStockLimit ? `, tối đa ${shop.DailyStockLimit} mỗi ngày` : ''}`);
    if (ma === 'SMP-191') ra.push('Hạ Scrapmaw');
    return ra.join('. ');
  };
  const vatPham = c1.ItemDefinition.filter((i) => !/^(SMP-11|LIV-)/.test(i.ItemDefinitionID)).map((i) => {
    const ma = i.ItemDefinitionID;
    const tu = layTu(ma);
    if (!tu) throw new Error(`${ma} không còn nguồn nhận`);
    return muc(ma, i.NameKey, icon(ma), [
      ['Lấy từ', tu], ['Dùng để', ma === 'CON-101' ? `Giữ phím để hồi ${P('OxygenConsumable', ma, 'RestoreAmount')} Oxy. Mang tối đa ${P('OxygenConsumable', ma, 'MaxCarryPerTrip')} bình` : dungDe(ma)],
      ['Nặng', ma === 'ENG-101' ? 'Không chiếm khoang hàng' : `${so(i.UnitWeightKg)} kg`],
    ]);
  });
  vatPham.push(muc('RCP-205', TRANG_BI['TOL-401'].ten, icon('TOL-401'), [['Chế ở', `Xưởng: ${nguyen('RCP-205')}`], ['Dùng để', 'Cắm vào ổ nguồn để mở đường vào trong']]));
  const diem = c1.ResourceNode.map((n) => {
    const d = NODE[n.ResourceNodeID];
    if (!d) throw new Error(`Wiki chưa có tên cho ${n.ResourceNodeID}`);
    const nhom = c1.LootGroup.filter((g) => g.LootTableID === n.LootTableID).map((g) => g.LootGroupID);
    const roi = c1.LootEntry.filter((e) => nhom.includes(e.LootGroupID)).map((e) => `@${e.ItemID}`);
    return muc(n.ResourceNodeID, d[0], icon(`${n.ResourceNodeID}_icon`), [['Cách lấy', d[1]], ['Có thể ra', roi.join(', ')]]);
  });

  // Hàng bán
  const hang = c1.TradeProduct.map((p) => muc(p.TradeProductID, p.NameKey, icon(p.TradeProductID), [
    ['Nguyên liệu', nguyen(p.RecipeID)],
    ['Giá bán', p.PriceBase ? tien(p.PriceBase) : `${tien(p.PriceDead)} (mẫu chết) đến ${tien(p.PriceStar3)} (sống 3 sao)`],
    ['Thời gian chế', `${p.ProductionDuration} giây`],
    ['Bán từ', p.TradeProductID === SO_CANG.tutorialProduct ? 'Tối ngày 1, từ cảng chạy tạm' : 'Khi cảng đủ ba dock'],
  ]));

  // Trạm và giờ giao thương
  const tram = [
    ...PHONG.map(([ma, ten, hinh, viec, sua]) => muc(ma, ten, phong(hinh), [['Làm gì', viec], ['Vật liệu sửa', sua ? nguyen(sua) : '']], 'Khoang')),
    muc('phien', 'Giờ giao thương', '', [
      ['Một phiên', `Tối đa ${so(P('TradeSession', 'c1', 'SessionDuration') / 60)} phút, chọn tối đa ${P('Menu', 'c1', 'MaxProductTypes')} loại hàng rồi bấm Mở bán`],
      ['Ba dock', `Sửa xong @KH06 và @KH07 thì đón được ${P('PortLayout', 'c1', 'DockCount')} tàu cùng lúc`],
      ['Cảng chạy tạm', `Một dock, chỉ bán @${SO_CANG.tutorialProduct}, tối đa ${P('TempPort', 'c1', 'MaxOrders')} đơn, phiên ${so(SO_CANG.tempDuration / 60)} phút`],
      ['Lưu ý', 'Nguyên liệu đã đưa vào menu mà không dùng hết thì mất'],
    ], 'Cảng'),
    ...HOAT_DONG.map(([ma, ten, mo, cach]) => muc(ma, ten, '', [['Mở', mo], ['Cách làm', cach]], 'Hoạt động')),
  ];

  // Cách chơi
  const [gan, ...xa] = [...c1.OxygenDistance].sort((a, b) => a.Distance - b.Distance);
  const xaTram = `Càng xa trạm thì trời càng tối. Quá ${gan.Distance} m, Oxy hao nhanh ${xa.map((r) => `gấp ${so(r.ConsumptionMultiplier)} lần ở ${r.Distance} m`).join(' và ')}. Trong Station Cinder thì hao như thường`;
  const veNgay = `Giữ nút về ${so(map.ExtractionProfile[0].RecallHoldDuration)} giây, trúng đòn thì phải giữ lại`;
  const bang = (ten, khoa) => muc(ten, ten, '', khoa);
  const choi = [
    muc('vong', 'Một ngày', '', [
      ['Ban ngày', 'Sáng và Chiều mỗi buổi một chuyến ra ngoài nhặt, khoan, bắt Driftlife. Oxy vừa là thời gian vừa là máu'],
      ['Đi xa', xaTram],
      ['Bãi vỡ', 'Đổi mỗi ngày. Trong ngày, đồ đã lấy và mang về được thì không mọc lại'],
      ['Về trạm', 'Bay vào hành lang thu hồi. Sửa khoang, tinh chế, nâng cấp'],
      ['Buổi tối', 'Mở cảng bán hàng lấy Tally, hoặc đi đêm. Xong thì ngủ'],
      ['Đi đêm', 'Mở khi đã giao đơn đầu và sửa Xưởng. Đi đêm thì tối đó không bán. Đêm gặp Driftlife với tỉ lệ khác ban ngày'],
      ['Tiếp Oxy', `Điểm tiếp Oxy ngoài bãi hồi ${P('OxygenCache', 'cache_c1', 'RestoreAmount')} Oxy. Mỗi chuyến ${P('OxygenCache', 'cache_c1', 'UseLimitPerTrip')} điểm, mỗi điểm dùng một lần`],
      ['Recall Beacon', `Gặp ngoài bãi thì về trạm được. ${veNgay}`],
      ['Hết Oxy', 'Thua chuyến, chỉ giữ lại được một món'],
      ['Bắt sống', `Bắn bằng Tether, giữ ngắm tới khi đầy vòng. ${BAT_YEU}`],
    ]),
    bang('Máy tính', [...MO_DAU.phim.map(([k, v]) => [k, v]), ...MO_DAU.phimThem, [PHIM.notebook, 'Sổ tay']]),
    bang('Tay cầm', [
      [PHIM_TAY.move, 'Bay, đi'], [PHIM_TAY.tool, 'Dùng đồ đang cầm'], [PHIM_TAY.interact, 'Nhặt, mở, thao tác'], [PHIM_TAY.dash, 'Dash, giữ để chạy trong trạm'],
      [PHIM_TAY.recall, 'Giữ ở Beacon để về'], [PHIM_TAY.map, 'Bản đồ'], [PHIM_TAY.bag, 'Túi đồ'], [`${PHIM_TAY.slot} trái, phải`, 'Đổi ô đồ'], [`${PHIM_TAY.slot} xuống`, 'Giữ: dùng bình Oxy'], ['X', 'Từ chối ở cảng'], ['Start', 'Tạm dừng, Sổ tay'],
    ]),
    bang('Điện thoại', [['Cầm máy', CACH_CHAM.dau], ...CACH_CHAM.muc, ['Về trạm', `${CACH_CHAM.ve[1]} Ở Recall Beacon: ${veNgay.toLowerCase()}`], ['Bình Oxy', CACH_CHAM.ve[3]]]),
  ];

  // Hazard
  const hazard = HAZARD.map(([ma, ten, thay, lam, ne]) => {
    const p = map.HazardProfile.find((x) => x.HazardProfileID === ma);
    if (!p) throw new Error(`greybox-map.json thiếu ${ma}`);
    return muc(ma, ten, '', [
      ['Nhận ra', thay], ['Tác hại', `${p.OxyDamage ? `Mất ${p.OxyDamage} Oxy. ` : ''}${lam}${p.OxyDamage && map.HazardMotion.find((x) => x.HazardProfileID === ma)?.StunDuration ? ` ${so(map.HazardMotion.find((x) => x.HazardProfileID === ma).StunDuration)} giây` : ''}`],
      ['Báo trước', `${so(p.TelegraphDuration)} giây`], ['Nhịp', p.ActiveDuration ? `Bật ${so(p.ActiveDuration)} giây, nghỉ ${so(p.Cooldown)} giây` : 'Trôi liên tục'], ['Cách né', ne],
    ]);
  });

  return [
    { id: 'cach-choi', ten: 'Cách chơi', muc: choi },
    { id: 'nhan-vat', ten: 'Nhân vật', muc: nhanVat },
    { id: 'driftlife', ten: 'Driftlife', muc: driftlife },
    { id: 'scrapmaw', ten: 'Scrapmaw', muc: boss },
    { id: 'hazard', ten: 'Hazard', muc: hazard },
    { id: 'trang-bi', ten: 'Trang bị', muc: trangBi },
    { id: 'vat-pham', ten: 'Vật phẩm', muc: [...vatPham, ...diem] },
    { id: 'hang-ban', ten: 'Hàng bán', muc: hang },
    { id: 'tram', ten: 'Trạm và cảng', muc: tram },
  ];
}

// Chữ không được lên trang: truyện từ chương 2, nhãn và tên nội bộ.
const CAM = /Daskel|Sevra|Ilvane|Solace|Warden|Sennar|LOCKED|PROPOSED|PROTOTYPE|REFERENCE|TBD|MVP|\bgd-|\bGD-\d|GDM|\bLead\b|\bHuy\b/;

export function dung(khuon, loai) {
  const coMa = new Set(loai.flatMap((l) => l.muc.map((m) => m.ma)));
  for (const l of loai) for (const m of l.muc) {
    if (!m.ten || !m.dong.length) throw new Error(`${m.ma} thiếu tên hoặc nội dung`);
    const chu = [m.ten, m.phu, ...m.dong.flat()].join(' ');
    if (CAM.test(chu)) throw new Error(`${m.ma} có chữ không được lên wiki: ${chu.match(CAM)[0]}`);
    for (const [, ma] of chu.matchAll(/@([\w-]*\w)/g)) if (!coMa.has(ma)) throw new Error(`${m.ma} dẫn tới ${ma} không có mục`);
  }
  if (!khuon.includes('/*DATA*/null')) throw new Error('khuon.html thiếu chỗ /*DATA*/null');
  const json = JSON.stringify(loai).replace(/</g, '\\u003c');
  return khuon.replace('/*DATA*/null', () => json); // hàm để $ trong dữ liệu không bị hiểu là mẫu thay thế
}

export const dsAnh = (loai) => [...new Set(loai.flatMap((l) => l.muc.map((m) => m.anh)).filter(Boolean))];

// Bản đăng: ảnh gom về anh/ cạnh trang.
export const gomAnh = (html, anh) => anh.reduce((h, a) => h.replaceAll(`"${a}"`, `"anh/${basename(a)}"`), html);

// Khung Artifact tự bọc doctype, head, body.
export function choArtifact(html) {
  const ra = html
    .replace(/<!doctype html>\s*/i, '').replace(/<\/?html[^>]*>\s*/gi, '').replace(/<\/?head>\s*/gi, '')
    .replace(/<meta [^>]*>\s*/gi, '').replace(/<\/?body>\s*/gi, '');
  if (/<(html|head|body)\b/i.test(ra) || !ra.trimStart().startsWith('<title>')) throw new Error('Bản Artifact còn thẻ khung hoặc title không đứng đầu');
  return ra;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const loai = dungDuLieu(docC1());
  const html = dung(readFileSync(join(WIKI, 'khuon.html'), 'utf8'), loai);
  const anh = dsAnh(loai);
  const mat = anh.filter((a) => !existsSync(join(WIKI, a)));
  if (mat.length) throw new Error(`Thiếu ảnh: ${mat.join(', ')}`);
  if (new Set(anh.map((a) => basename(a))).size !== anh.length) throw new Error('Hai ảnh trùng tên file');
  const dem = loai.map((l) => `${l.ten} ${l.muc.length}`).join(', ');
  const co = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
  const ra = co('--pages') || co('--artifact');
  if (process.argv.includes('--kiem')) {
    let cu = '';
    try { cu = readFileSync(join(WIKI, 'index.html'), 'utf8'); } catch {}
    // git autocrlf trả CRLF trên Windows, so theo nội dung.
    if (cu.replace(/\r\n/g, '\n') !== html.replace(/\r\n/g, '\n')) { console.log('TRẢ LẠI  wiki/index.html cũ hơn nguồn, chạy lại node projects/game-moi/tools/xuat-wiki.mjs'); process.exit(1); }
    console.log(`ĐẠT  wiki khớp nguồn. ${dem}`);
  } else if (ra) {
    mkdirSync(join(ra, 'anh'), { recursive: true });
    const trang = gomAnh(html, anh);
    writeFileSync(join(ra, 'index.html'), co('--artifact') ? choArtifact(trang) : trang);
    if (co('--pages')) writeFileSync(join(ra, '.nojekyll'), '');
    for (const a of anh) copyFileSync(join(WIKI, a), join(ra, 'anh', basename(a)));
    console.log(`Đã ghi bản đăng vào ${ra}, ${anh.length} ảnh. ${dem}`);
  } else {
    writeFileSync(join(WIKI, 'index.html'), html);
    console.log(`Đã ghi wiki/index.html. ${dem}`);
  }
}

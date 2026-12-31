// Một nguồn cho dòng mục tiêu (GD-166). Xét từ trên xuống, dòng đầu khớp thì lấy.
//   viec  việc đang làm, hiện khi bay và ở Sổ tay
//   cau   việc ngay lúc này ở trạm, dich là phòng cần tới
//   phong phòng đang cần vật liệu (liệt kê thứ thiếu, đánh dấu trong Cargo)
import { KHOANG, coTrongKho, congThuc, tenVat, kiemSua, kiemChe, kiemNangCap } from './index.mjs';

const NGU = { cau: 'Nghỉ ở Buồng ngủ đông', dich: 'ngu' }; // lbl.goal_sleep
const ra = (cau) => ({ cau, dich: 'cuakhi' });
export const khoangCanSua = ({ rooms, milestones: m }) => (!rooms.KH04 ? 'KH04' : !m['C1.4'] ? null : !rooms.KH05 ? 'KH05' : !m['C1.6'] ? null : ['KH06', 'KH07', 'ENG1'].find((id) => !rooms[id]) ?? null);

function lapDongCo(ctx) {
  const thieu = [];
  // Đồ đang trong Cargo tính là đã có, chỉ còn mang về.
  const mang = (id) => (ctx.game.where === 'trip' ? (ctx.cargo?.stacks ?? []).reduce((s, d) => s + (d.itemId === id ? d.qty : 0), 0) : 0);
  const co = (id) => coTrongKho(ctx, id) + mang(id);
  let canMang = false;
  if (!coTrongKho(ctx, 'ENG-101')) thieu.push('Van tiết lưu (mua ở Shop bằng Tally)');
  if (!co('SMP-191')) thieu.push('lõi của Scrapmaw (khu sâu Cinder)');
  for (const i of congThuc(ctx, KHOANG.ENG1.congThuc).inputs) {
    if (i.itemId !== 'ENG-101' && i.itemId !== 'SMP-191' && co(i.itemId) < i.qty) thieu.push(`${tenVat(ctx, i.itemId)} ${co(i.itemId)}/${i.qty}`);
    if (coTrongKho(ctx, i.itemId) < i.qty && mang(i.itemId)) canMang = true;
  }
  const veTram = canMang ? 'Mang đồ trong Cargo về trạm' : '';
  if (thieu.length) return `Lắp động cơ, còn thiếu: ${thieu.join(', ')}${veTram && `. ${veTram}`}`;
  return veTram ? `${veTram} để lắp động cơ` : 'Sửa Động cơ giai đoạn 1';
}

// Một lúc một đích (GD-206): bán, chế hay mua giữa chừng không kéo người sang phòng khác, chỉ đổi khi việc đang chỉ hết làm được hoặc sang pha mới.
const dangChi = new WeakMap(); // game → { luc, id }

// Việc ở trạm khi đã đủ phòng: nâng cấp, mua van, rồi lõi.
function sauCung(ctx) {
  const g = ctx.game;
  if (g.rooms.ENG1) return { cau: 'Hết chương 1', dich: null };
  const van = coTrongKho(ctx, 'ENG-101');
  const duTien = () => g.tally >= Number(ctx.c1.ShopEntry.find((e) => e.ShopEntryID === 'SHP-01').PriceAmount);
  // Xếp theo ưu tiên. Có tiền rồi thì nhắc dụng cụ mới trước, bậc cao hơn để người chơi tự chọn.
  const viec = [
    ['nang', () => ctx.c1.UpgradeLevel.some((u) => !u.FromLevel && u.TargetID.startsWith('TOL-') && kiemNangCap(ctx, u.UpgradeLevelID, { cheThieu: true }).ok), { cau: 'Dùng Tally và đồ tinh chế nâng cấp ở Xưởng', dich: 'KH05' }],
    ['mua', () => !van && duTien(), { cau: 'Mua Van tiết lưu ở Shop', dich: 'KH06' }],
    ['gom', () => !van && !duTien(), ra('Khai thác, tinh chế, bán hàng lấy Tally mua Van tiết lưu')],
    ['loi', () => van, ra(coTrongKho(ctx, 'SMP-191') ? 'Kiếm vật liệu lắp Động cơ' : 'Hạ Scrapmaw, lấy lõi cho Động cơ')],
  ];
  const luc = `${g.day}|${g.phase}`;
  const cu = dangChi.get(g);
  const [id, , muc] = viec.find(([id, con]) => cu?.luc === luc && cu.id === id && con()) ?? viec.find(([, con]) => con());
  dangChi.set(g, { luc, id });
  return muc;
}

// Mạch chương theo tiến độ. Đơn đầu cho Tikko đứng ngay sau Khoang hãm xoay, trước khoang liên lạc và cảng.
function theoTienDo(ctx) {
  const g = ctx.game;
  const m = g.milestones;
  const toi = g.phase === 'evening';
  if (!g.rooms.KH04) return { viec: 'Sửa Khoang hãm xoay cho tàu ghé', ...(toi ? NGU : ra('Ra Cửa khí kiếm đồ sửa Khoang hãm xoay')) };
  if (toi && !m['C1.8']) return { viec: 'Mở phiên hướng dẫn ở Cảng, giao một Bộ vá vỏ cho Tikko', cau: 'Ra cảng, giao đơn đầu cho Tikko', dich: 'KH07' };
  const banToi = toi && { cau: g.rooms.KH05 ? 'Tối: bán hàng, đi đêm hoặc đi ngủ' : 'Tối: bán hàng hoặc đi ngủ', dich: 'KH07' };
  const viec = (v, tram) => ({ viec: v, ...(banToi || tram) });
  if (!m['C1.4']) return viec('Vào Station Cinder, móc buồng của Ingrid và kéo về Bến kéo', ra('Vào Cinder, kéo buồng Ingrid về'));
  if (!g.rooms.KH05) return viec('Sửa Xưởng', ra('Ra ngoài kiếm đồ sửa Xưởng'));
  if (!m['C1.6']) {
    if (g.equipment['TOL-401']) return viec('Vào Cinder, qua cửa khóa nguồn, kéo buồng của Linh về Bến kéo', ra('Vào Cinder, kéo buồng Linh về'));
    const che = !banToi && g.where !== 'trip' && kiemChe(ctx, ctx.c1.Recipe.find((r) => r.OutputID === 'TOL-401').RecipeID, 1, { cheThieu: true }).ok;
    return viec('Chế Bộ kích nguồn ở Xưởng', che ? { cau: 'Chế Bộ kích nguồn ở Xưởng', dich: 'KH05' } : ra('Ra ngoài kiếm đồ chế Bộ kích nguồn'));
  }
  const sua = khoangCanSua(g);
  if (sua && sua !== 'ENG1') return viec('Sửa Khoang liên lạc và Cảng', ra(`Ra ngoài kiếm đồ sửa ${KHOANG[sua].ten}`));
  // Đủ phòng mà chưa bán đơn nào (bản lưu cũ, hoặc bỏ qua mọi tối): chờ tối, Tikko ghé.
  if (!m['C1.8']) return { viec: 'Chờ tới pha Tối rồi mở phiên hướng dẫn cho Tikko', ...(g.phase === 'afternoon' ? { cau: 'Bỏ qua pha ở Buồng ngủ để chờ tới tối', dich: 'ngu' } : ra('Ra ngoài được. Tối về giao đơn cho Tikko')) };
  return viec(g.rooms.ENG1 ? 'Động cơ giai đoạn 1 đã lắp. Hết chương 1' : lapDongCo(ctx), banToi || g.where === 'trip' ? null : sauCung(ctx));
}

export function mucTieu(ctx) {
  const g = ctx.game;
  if (!g) return { viec: '', cau: '', dich: null, phong: null };
  const kq = theoTienDo(ctx);
  // Đang đánh Scrapmaw thì chỉ nói việc trước mắt, một dòng, không che miệng boss.
  if (ctx.boss?.state === 'p1') kq.viec = `Xúc tu còn ${ctx.boss.anchors.filter((a) => !a.broken).length}/${ctx.boss.anchors.length}`;
  if (ctx.boss?.state === 'transition' || ctx.boss?.state === 'p2') kq.viec = 'Dụ nó húc tường rồi bắn lõi';
  if (g.phase === 'sleep') return { ...kq, ...NGU, phong: null };
  const sua = khoangCanSua(g);
  // Lúc bay chỉ cần viec và phong, không hỏi công thức mỗi khung hình.
  const du = !!sua && (g.where !== 'trip' || sua === 'ENG1') && kiemSua(ctx, sua).ok;
  if (du) Object.assign(kq, { cau: `Đủ đồ rồi. Đi sửa ${KHOANG[sua].ten}`, dich: sua });
  // Động cơ chỉ liệt kê vật liệu khi đã đủ, lúc thiếu thì dòng việc đã kể.
  return { ...kq, phong: sua === 'ENG1' && !du ? null : sua };
}

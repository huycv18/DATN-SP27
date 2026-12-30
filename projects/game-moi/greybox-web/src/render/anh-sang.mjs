// Khối sáng, khối tối, nguồn sáng và bóng đổ (GD-120, bản thử ba nơi). Bản đồ sáng vẽ ở cỡ nhỏ rồi nhân lên cảnh.
// Hai lượt: bong() ngay sau khi vẽ sàn nên bóng chỉ nằm trên sàn, phu() sau khi vẽ xong cảnh và trước lớp Ánh sáng của tranh.
// Số ở SceneLight.csv, LightSource.csv và LightFlicker.csv (tám kiểu đèn), nơi chưa có dòng thì vẽ như cũ. Tắt nhanh: ctx.render.anhSang = false (bảng F8).
import { nocPhong } from '../tram/ve.mjs';
import { cuaPhong, lucToi } from './sang-phong.mjs';
import { SCREEN_W, SCREEN_H } from '../core/camera.mjs';
import { createBongHinh } from './bong-hinh.mjs';
import { hexToRgb } from './mau.mjs';
import { mucDen } from '../data/cai-dat.mjs';
import { profilesOf } from './lop.mjs';
import { NIGHT_DEFAULT } from './dem.mjs';
import { pointInPoly } from './hinh.mjs';
import { nong } from './nong.mjs';

const NHO = 4; // thu nhỏ bản đồ sáng
let W = SCREEN_W / NHO; // khung đổi bề rộng thì moKho dựng lại (GD-152)
const H = SCREEN_H / NHO;
const NAC = 5; // số nấc nhạt dần của một bóng
const CHUYEN = 0.9; // giây, đi giữa nơi có ánh sáng và nơi chưa có
const NANG = [190, 205, 255]; // vật cảnh: màu nắng

/** Bao lồi của các điểm [x, y], theo chiều kim đồng hồ. */
export function baoLoi(ds) {
  const p = [...ds].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const nua = (v) => { const r = []; for (const q of v) { while (r.length > 1 && (r.at(-1)[0] - r.at(-2)[0]) * (q[1] - r.at(-2)[1]) - (r.at(-1)[1] - r.at(-2)[1]) * (q[0] - r.at(-2)[0]) <= 0) r.pop(); r.push(q); } r.pop(); return r; };
  return p.length < 3 ? p : [...nua(p), ...nua(p.reverse())];
}

/** Bóng của một vật dưới một nguồn: { huong: [x, z], dai, dam } hoặc null khi ngoài tầm. nang: hướng nắng chung ngoài trời. */
export function bongCua(vat, den, nang = null, moiCao = 2.2) {
  const dai = vat.nguoi ? 1 : Math.min(3.8, moiCao * vat.h);
  if (nang) return { huong: nang, dai: Math.min(2.2, dai), dam: den.bong }; // nắng cao, bóng ngắn hơn bóng đèn
  const [dx, dz] = [vat.x - den.x, vat.z - den.z];
  const d = Math.hypot(dx, dz);
  if (d >= den.tam || d < 1e-3) return null;
  return { huong: [dx / d, dz / d], dai: dai * (0.6 + 0.6 * Math.min(1, d / den.tam)), dam: den.bong * (1 - (d / den.tam) ** 2) };
}

// Bóng Scrapmaw lúc còn quấn trụ: ánh lọt qua kẽ thành những ngón dài nhọn dần, [góc trên sàn, dài (u), rộng (u)] theo ảnh đích của Art (ART-72).
const NGON = [[-2.62, 7.6, 0.3], [-2.02, 5.6, 0.2], [-1.5, 6.4, 0.25], [-0.98, 4.6, 0.19], [-0.42, 6.6, 0.24], [0.22, 5.2, 0.22], [0.8, 6, 0.26], [1.5, 4.8, 0.24], [2.15, 6.2, 0.26], [2.86, 8.2, 0.3], [3.45, 6.4, 0.22]];

// Số ngẫu nhiên 0 tới 1 theo mã, để đèn lệch pha nhau mà lần nào chạy cũng như nhau.
const rieng = (ma) => { let h = 2166136261; for (const c of String(ma)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h = Math.imul(h ^ (h >>> 13), 1540483477); return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
const muot = (ma, t) => { const n = Math.floor(t); const k = t - n; const s = k * k * (3 - 2 * k); return rieng(`${ma}:${n}`) * (1 - s) + rieng(`${ma}:${n + 1}`) * s; };
const lerp = (a, b, k) => a + (b - a) * k;
const SAU = { L4: 0, L3: 1, L2: 2, L1: 3 }; // lớp nào nằm sâu hơn
const VIEN_XA = { mau: '196,190,255', dam: 0.6, day: 0.016 }; // vật cảnh: viền ở mép vật quay về chớp xa. day: phần dời ra xa tâm chớp, khoảng 3 px ở cách 190 px
const CHOP = new Set(['Flash', 'FarFlash']); // chớp: lúc nghỉ thì tắt hẳn
const RONG = 2.6; // u, nguồn chiếu rộng hơn chừng này thì sáng cả một mảng màn hình
const TOI_DA = 3; // lần sáng tối đột ngột mỗi giây trên cả khung, ngưỡng an toàn cho người nhạy sáng (GD-126)

/** Đèn đang sáng mấy phần, 0 tới 1. d: { id, kieu, chinh }, chinh là nguồn chính của nơi đó. s: dòng LightFlicker của kiểu đó. chap: mã đợt chập đang diễn ra.
 *  nhip: mã của lần sáng tối đột ngột đang diễn ra ('đợt:lần'), để createAnhSang giữ giới hạn an toàn mắt. nghi: mức khi lần đó không được phép. */
export function mucSong(d, s, time) {
  const [ap, an] = [Number(s?.LevelMin ?? 1), Number(s?.LevelMax ?? 1)];
  const P = lerp(Number(s?.PeriodMin ?? 0), Number(s?.PeriodMax ?? 0), rieng(d.id));
  const lech = rieng(`${d.id}|pha`);
  if (d.kieu === 'Breathe') return { k: lerp(ap, an, 0.5 + 0.5 * Math.cos((time / P + lech) * Math.PI * 2)) };
  if (d.kieu === 'Dying') return { k: lerp(ap, an, muot(d.id, time / P + lech)) };
  if (d.kieu === 'Pulse') {
    const [on, tat] = [Number(s.OnSeconds), Number(s.FadeSeconds)];
    const n = Math.floor((time + lech * (on + tat)) / (on + tat));
    const u = time + lech * (on + tat) - n * (on + tat);
    return { nhip: `${n}:0`, nghi: ap, k: u < on ? lerp(ap, 1, Math.min(1, u / 0.15)) : lerp(ap, 1, (1 - (u - on) / tat) ** 2) };
  }
  if (d.kieu === 'Screen') {
    const n = Math.floor(time / P + lech);
    const muc = [1, 0, 0.5, 1][Math.floor(rieng(`${d.id}:${n}`) * 4)];
    // Màn nhỏ rung nhanh, màn chiếu sáng cả vùng rộng thì rung chậm và êm cho an toàn mắt.
    const rung = 1 - Number(s.Jitter ?? 0) * (d.tam > RONG ? muot(`${d.id}~`, time * 2) : rieng(`${d.id}~${Math.floor(time * 10)}`));
    return { k: lerp(ap, an, muc) * rung, nghi: an * rung, nhip: muc < 1 ? `${n}:0` : null };
  }
  if (CHOP.has(d.kieu)) { // tắt hẳn lúc nghỉ, mỗi đợt lóe một lần rồi lóe lại yếu hơn
    const nua = d.kieu === 'FarFlash' ? P / 2 : P; // chớp xa: bảng ghi số ban ngày, đợt lẻ chỉ có ban đêm
    const n = Math.floor((time + lech * nua) / nua);
    const ma = `${d.id}:${n}`;
    const u = time + lech * nua - n * nua - rieng(ma) * nua * 0.35;
    if (u < 0 || (d.kieu === 'FarFlash' && n % 2 && rieng(`${ma}dem`) >= (d.dem ?? 0))) return { k: 0 };
    const i = Math.min(Math.floor(lerp(Number(s.BurstMin), Number(s.BurstMax) + 0.999, rieng(`${ma}b`))) - 1, Math.floor(u / Number(s.BurstGap)));
    const v = u - i * Number(s.BurstGap);
    const k = (i ? lerp(ap, an, rieng(`${ma}m${i}`)) : 1) * Math.max(0, Math.min(1, 1 - (v - Number(s.OnSeconds)) / Number(s.FadeSeconds))) ** 2;
    return k > 0 ? { k, nghi: 0, nhip: `${n}:${i}`, chap: i ? null : n } : { k: 0 };
  }
  if (d.kieu === 'Flicker') {
    const t = time + lech * P;
    const n = Math.floor(t / P);
    const ma = `${d.id}:${n}`;
    const u = t - n * P - rieng(ma) * P * 0.35; // đợt chập nằm đâu đó ở phần đầu của chu kỳ
    const dot = Math.floor(lerp(Number(s.BurstMin), Number(s.BurstMax) + 0.999, rieng(`${ma}b`)));
    const i = Math.floor(u / Number(s.BurstGap));
    if (u >= 0 && i < dot && u - i * Number(s.BurstGap) < 0.06 + 0.08 * rieng(`${ma}d${i}`)) {
      const thap = rieng(`${ma}t${i}`) < 0.35 ? 0 : lerp(ap, an, rieng(`${ma}m${i}`));
      return { k: d.chinh ? Math.max(0.35, thap) : thap, nghi: 1, nhip: `${n}:${i}`, chap: i === 0 ? n : null }; // nguồn chính không bao giờ tắt hẳn
    }
  }
  return { k: 1 };
}

export function createAnhSang({ g, ctx, makeCanvas, itNhay }) {
  const tam = () => { const c = makeCanvas(W, H); return { c, g: c.getContext('2d') }; };
  let kho = null;
  // Bản nhỏ của tranh để vẽ vào bản đồ sáng. Thu tấm lớn mỗi khung thì trình duyệt giải nén lại ảnh, khựng tới 0,3 giây.
  // Mỗi khung chỉ làm vài tấm, tấm chưa kịp làm thì bỏ qua khung đó.
  const banNho = new WeakMap();
  let conLam = 0;
  const bongHinh = createBongHinh(makeCanvas);
  function nhoCua(anh, w, h) {
    const cu = banNho.get(anh);
    if (cu && cu.width >= w * 0.7) return cu;
    if (conLam <= 0 || nong.cho(anh)) return cu ?? null;
    conLam--;
    const c = makeCanvas(Math.max(1, Math.ceil(w)), Math.max(1, Math.ceil(h)));
    const v = c.getContext('2d');
    v.imageSmoothingQuality = 'high';
    v.drawImage(nong(anh), 0, 0, c.width, c.height);
    banNho.set(anh, c);
    return c;
  }
  const moKho = () => {
    W = SCREEN_W / NHO;
    if (kho && kho.m.c.width !== Math.floor(W)) kho = null;
    kho ??= { m: tam(), d: tam(), s: tam(), v: null };
  };
  let tt = { canh: null, luc: 0, w: new Map(), sua: null }; // nơi nào đang chiếu bao nhiêu phần, lần sửa phòng vừa xong
  const chapCu = new Map(); // đèn -> đợt chập đã báo tia lửa
  const moc = []; // giờ của các lần sáng tối trong một giây vừa qua
  const phep = new Map(); // đèn -> { nhip, dot, cho }: lần đang diễn ra có được phép không
  let chopCu = null; // đợt chớp gần nhất { id, luc }
  // Gộp mọi nguồn trong khung: quá ba lần mỗi giây thì lần đó bị bỏ. Hai nguồn đổi cùng lúc tính là một.
  function duoc(d, s, nhip, time) {
    const cu = phep.get(d.id);
    if (cu?.nhip === nhip) return cu.cho;
    if (moc.at(-1) > time) { moc.length = 0; chopCu = null; } // đồng hồ chạy lại từ đầu
    while (moc.length && moc[0] <= time - 1) moc.shift();
    const [dot, lan] = nhip.split(':');
    const chop = CHOP.has(d.kieu);
    let dotCho = cu?.dot === dot ? cu.dotCho : true;
    if (chop && lan === '0') dotCho = !(chopCu && chopCu.id !== d.id && time - chopCu.luc < Number(s.MinSpacing));
    let cho = dotCho;
    if (cho && !(time - moc.at(-1) < 0.05)) { if (moc.length < TOI_DA) moc.push(time); else cho = false; }
    if (cho && chop) chopCu = { id: d.id, luc: time };
    phep.set(d.id, { nhip, dot, dotCho, cho });
    return cho;
  }
  let dac = []; // vật đặc đã vẽ trong khung đang có chớp xa
  let khe = null; // hai tấm nháp cỡ khung hình, chỉ tạo khi gặp chớp xa lần đầu
  let hinh = []; // ảnh của người, sinh vật, vật nhặt vừa vẽ trong khung này
  const so = (v) => Number(v);
  const bang = (ten) => ctx.c1?.[ten] ?? [];

  /** Số của một nơi, null khi nơi đó chưa có dòng nào hay đang tắt. */
  function noi(id) {
    if (ctx.render.anhSang === false) return null;
    const s = bang('SceneLight').find((r) => r.SceneLightID === id);
    if (!s) return null;
    const goc = s.SunDirDeg === null || s.SunDirDeg === '' || s.SunDirDeg === undefined ? null : (so(s.SunDirDeg) * Math.PI) / 180;
    const so1 = (v) => so(v) || 0;
    const neo = s.AnchorX === null || s.AnchorX === '' || s.AnchorX === undefined ? null : { x: so(s.AnchorX), z: so(s.AnchorZ) };
    return {
      id, toi: so(s.Ambient), mau: hexToRgb(s.AmbientColor), ngoai: so(s.OutsideAmbient), goc: so1(s.CornerDark), nang: goc === null ? null : [Math.cos(goc), Math.sin(goc)], bongNang: so1(s.SunShadow), sucNang: so1(s.SunStrength), tamNang: so1(s.SunRadius), bongNguoi: so(s.PlayerShadow), moiCao: so(s.ShadowPerHeight), bui: so1(s.DustBeam), neo,
      den: bang('LightSource').filter((r) => r.SceneLightID === id).map((r) => ({ id: r.LightSourceID, x: so(r.X), z: so(r.Z), h: so(r.Height), tam: so(r.Radius), mau: hexToRgb(r.Color), manh: so(r.Strength), bong: so1(r.ShadowStrength), xam: so1(r.Desaturate), kieu: r.FlickerKind || 'Static', theo: r.Follow || null, lop: r.Layer || null, chinh: so1(r.ShadowStrength) > 0 || String(r.Note ?? '').startsWith('Nguồn chính') })),
    };
  }
  /** Trộn các nơi đang chiếu thành một bộ số: mỗi đèn giữ nơi của nó và độ sáng lúc này (k). Mức hình Nhẹ thì không có lớp này.
   *  dich: mã một nơi, hoặc { mã: phần } khi đứng giữa hai nơi, null là không nơi nào. Mỗi nơi sáng lên hay tắt đi trong 0,9 giây, cộng lại luôn đủ một phần nên không hụt sáng giữa chừng.
   *  canh đổi (trạm sang chuyến bay) thì vào thẳng. dem: 0 tới 1 theo đêm, chỉ ngoài trời tối thêm. */
  function chon(dich, canh, time, { cam = null, dem = 0, cong = false } = {}) {
    if (ctx.render.anhSang === false || !mucDen()) { tt = { canh: null, luc: time, w: new Map(), sua: null }; return null; }
    const muon = new Map(Object.entries(typeof dich === 'string' ? { [dich]: 1 } : dich ?? {}).filter(([id, w]) => w > 0 && noi(id)));
    // cong (GD-146): hai phòng cùng mở, mỗi phòng sáng đủ theo độ mở của nó. Bên gọi tự mờ nên theo ngay, không chuyển thêm 0,9 giây.
    if (canh !== tt.canh) tt = { canh, luc: time, w: new Map(muon), sua: null };
    else if (cong) {
      for (const id of muon.keys()) if (id.endsWith('-da-sua') && tt.w.get(id.replace('-da-sua', '-hong')) > 0.5) tt.sua = { id, luc: time };
      tt = { ...tt, w: new Map(muon), luc: time };
    } else {
      const qua = time - tt.luc;
      const buoc = qua > 1 ? 1 : Math.max(0, Math.min(0.1, qua)) / CHUYEN; // bỏ vẽ hơn một giây thì vào thẳng
      for (const id of muon.keys()) if (!tt.w.has(id)) {
        if (id.endsWith('-da-sua') && tt.w.get(id.replace('-da-sua', '-hong')) > 0.5) tt.sua = { id, luc: time }; // vừa sửa xong ngay trước mắt
        tt.w.set(id, 0);
      }
      for (const [id, w] of tt.w) {
        const v = w + Math.max(-buoc, Math.min(buoc, (muon.get(id) ?? 0) - w));
        if (v > 1e-4) tt.w.set(id, v); else if (!muon.has(id)) tt.w.delete(id);
      }
      tt.luc = time;
    }
    const ds = [...tt.w].filter(([, w]) => w > 1e-4).map(([id, w]) => ({ ...noi(id), w }));
    const tong = ds.reduce((s, v) => s + v.w, 0);
    if (!tong) return null;
    for (const s of ds) s.phan = cong ? Math.min(1, s.w) : s.w / tong; // độ hiện của riêng nơi đó
    const tb = (ten) => ds.reduce((s, v) => s + (v.w / tong) * (Number.isFinite(v[ten]) ? v[ten] : 0), 0);
    const chinh = ds.reduce((a, b) => (b.w > a.w ? b : a));
    const sac = bang('LightFlicker');
    const gan = (d) => (cam ? Math.hypot(d.x - cam.x, d.z - cam.z) : 0);
    // Kiểu nào có MaxOnScreen thì chỉ chừng đó nguồn gần giữa khung được chạy: nhiều đèn chập cùng lúc thì rối mắt.
    const moi = ds.flatMap((s) => s.den);
    const trong = moi.filter((d) => gan(d) < 11 + d.tam).sort((a, b) => gan(a) - gan(b));
    const chay = new Set(sac.flatMap((r) => trong.filter((d) => d.kieu === r.FlickerKind).slice(0, Number(r.MaxOnScreen) || Infinity)).map((d) => d.id));
    // Chớp xin phép trước để không bị đèn chập giành hết lượt.
    const song_ = new Map([...moi].sort((a, b) => CHOP.has(b.kieu) - CHOP.has(a.kieu)).map((d) => {
      const r = sac.find((v) => v.FlickerKind === d.kieu);
      if (itNhay() || !chay.has(d.id)) return [d.id, { k: CHOP.has(d.kieu) ? 0 : d.kieu === 'Dying' ? (so(r.LevelMin) + so(r.LevelMax)) / 2 : 1 }];
      const m = mucSong({ ...d, dem: Math.min(1, dem / NIGHT_DEFAULT) }, r, time);
      return [d.id, m.nhip && !duoc(d, r, m.nhip, time) ? { k: m.nghi } : m];
    }));
    const prof = cam ? profilesOf(ctx.data, ctx.params) : {};
    const quet = (id) => { const kh = id.split('-')[0], { dinh } = nocPhong(kh, kh); return [dinh, cuaPhong(dinh, nocPhong('HUB', 'HUB').dinh)]; };
    const den = ds.flatMap((s) => s.den.map((d) => {
      const { k: song, chap = null } = song_.get(d.id);
      const troi = d.lop && s.neo && cam ? 1 - (prof[d.lop]?.Parallax ?? 1) : 0; // đèn gắn vào hình lớp sâu thì trôi cùng lớp đó
      const [x, z] = [d.x + (troi ? troi * (cam.x - s.neo.x) : 0), d.z + (troi ? troi * (cam.z - s.neo.z) : 0)];
      if (chap !== null && chapCu.get(d.id) !== chap) { chapCu.set(d.id, chap); if (s.phan > 0.5 && d.kieu !== 'FarFlash') for (let n = d.kieu === 'Flash' ? 3 : 1; n; n--) ctx.events?.emit('light:spark', { x, z, h: d.h }); } // dây đứt văng nhiều tia hơn bóng đèn chập
      // Vừa sửa xong: đèn bật lần lượt trong 1,5 giây, mỗi cái nháy một lần rồi đứng.
      const bat = tt.sua?.id === s.id ? (time - tt.sua.luc) - lucToi(...quet(s.id), x, z) : 9; // đèn gần cửa bật trước, đúng lúc vệt sáng đi tới
      const k = song * theoBoss(d) * (bat >= 0.3 ? 1 : bat <= 0 ? 0 : itNhay() ? bat / 0.3 : bat < 0.1 ? 0.7 : bat < 0.16 && duoc({ id: `${d.id}:bat` }, null, `${tt.sua.luc}:0`, time) ? 0.2 : 1);
      const am = d.kieu === 'Dying' && d.mau[0] > d.mau[2] ? (1 - song) * 0.4 : 0; // đèn ấm sắp tắt thì ngả đỏ sẫm
      return { ...d, noi: s.id, x, z, mau: am ? d.mau.map((v, j) => Math.round(lerp(v, [168, 82, 44][j], am))) : d.mau, manh: d.manh * s.phan * (1 + 0.15 * dem * (s.nang && d.kieu !== 'FarFlash' ? 1 : 0)), bong: d.bong * s.phan * Math.min(1, k), k, phan: s.phan };
    }));
    const toi = (s) => s.toi * (1 - 0.22 * dem * (s.nang ? 1 : 0));
    return {
      id: chinh.id, muc: Math.min(1, tong), ds: ds.map((s) => ({ ...s, toi: toi(s) })), phan: (id) => ds.find((s) => s.id === id)?.phan ?? 0,
      ngoai: tb('ngoai'), mau: [0, 1, 2].map((i) => ds.reduce((s, v) => s + (v.w / tong) * v.mau[i], 0)), toi: ds.reduce((s, v) => s + (v.w / tong) * toi(v), 0),
      nang: ds.find((s) => s.nang)?.nang ?? null, bongNang: tb('bongNang'), bongNguoi: tb('bongNguoi'), moiCao: tb('moiCao'), den: den.filter((d) => d.kieu !== 'FarFlash'), xa: den.filter((d) => d.kieu === 'FarFlash' && d.k > 0),
    };
  }
  // Đèn của phòng Scrapmaw theo trạng thái của nó: lõi bừng lên lúc báo phóng, neo rạn thì yếu và chập, vỡ thì tắt.
  function theoBoss(d) {
    if (!d.theo) return 1;
    if (!ctx.boss) return d.theo === 'CORE' ? 1 : 0;
    if (d.theo === 'CORE') { const a = ctx.boss.core?.attack; return a?.phase === 'telegraph' ? 1 + 0.35 * Math.min(1, (a.t ?? 0) / (a.telegraph || 1)) : a?.phase === 'active' ? 1.35 : 1; }
    const neo = ctx.boss.anchors.find((a) => a.id === d.theo);
    if (!neo || neo.broken || !['idle', 'p1'].includes(ctx.boss.state)) return 0;
    const con = (ctx.creatures ?? []).find((c) => c.id === `BS-1:${d.theo}`);
    return con && con.hp < con.maxHp * 0.67 ? 0.55 * (nhayNeo(d) ? 0.5 : 1) : 1;
  }
  // Neo rạn thì đèn chập từng nhịp 0,12 giây, cũng xin phép như mọi nguồn khác.
  function nhayNeo(d) {
    const n = Math.floor(tt.luc / 0.4);
    return !itNhay() && rieng(`${d.id}:neo${n}`) < 0.5 && tt.luc - n * 0.4 < 0.12 && duoc({ id: `${d.id}:neo` }, null, `${n}:0`, tt.luc);
  }
  /** Nguồn sáng tạm thời của hiệu ứng (GD-121): ctx.render.denTam = [{ x, z, h, tam, mau: '#RRGGBB', manh }], bên hiệu ứng đặt lại cả mảng mỗi khung. Không đổ bóng, mạnh nhất trước, tối đa 8. */
  const denTam = () => (ctx.render.denTam ?? []).filter((d) => d.tam > 0 && d.manh > 0).sort((a, b) => b.manh - a.manh).slice(0, 8)
    .map((d) => ({ id: 'tam', x: d.x, z: d.z, h: d.h ?? 0.5, tam: d.tam, mau: hexToRgb(d.mau), manh: Math.min(2, d.manh), k: 1, phan: 1 }));
  const diem = (cam, x, z, h = 0) => { const p = cam.toScreen(x, z, h); return [p.x / NHO, p.y / NHO]; };
  const ve = (c, ds) => { c.beginPath(); ds.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
  // Vũng sáng bầu dục trên sàn, tắt dần tới mép tầm.
  // Dải màu bán kính 1 giữ lại theo màu đèn, phóng bằng khung vẽ: không save(), không tạo dải mới mỗi khung (GD-129).
  const daiMau = new Map();
  function vung(c, [x, y], r, dep, mau, manh) {
    const khoa = mau.join(',');
    let nen = daiMau.get(khoa);
    if (!nen) {
      nen = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      for (const t of [0, 0.25, 0.45, 0.65, 0.82, 1]) nen.addColorStop(t, `rgba(${khoa},${((1 - t * t) ** 2).toFixed(3)})`);
      daiMau.set(khoa, nen);
    }
    c.setTransform(r, 0, 0, r * dep, x, y);
    c.globalAlpha = Math.min(1, Math.max(0, manh));
    c.fillStyle = nen;
    c.fillRect(-1, -1, 2, 2);
    c.globalAlpha = 1;
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  // Hướng từ (x, z) tới nguồn chính, màu và độ rọi 0 đến 1. null khi ở ngoài tầm.
  function nguonChinh(n, x, z) {
    if (n.nang) return { x: -n.nang[0], z: -n.nang[1], mau: NANG, manh: 0.6 };
    const d = n.den.filter((v) => v.bong > 0).sort((a, b) => b.phan - a.phan)[0];
    const xa = d && Math.hypot(d.x - x, d.z - z);
    return !d || xa >= d.tam || xa < 1e-3 ? null : { x: (d.x - x) / xa, z: (d.z - z) / xa, mau: d.mau, manh: Math.min(1, 1.3 * (1 - (xa / d.tam) ** 2)) * Math.min(1, d.k) };
  }

  // Viền sáng mỏng phía nguồn chính: ảnh trừ đi chính nó đã xê ra xa nguồn, còn lại một vệt ở mép.
  function vien(cam, n, nguoi, [anh, x, y, w, h]) {
    const s = nguonChinh(n, nguoi.x, nguoi.z);
    if (!s) return;
    const [a, b] = [cam.toScreen(nguoi.x, nguoi.z, 0), cam.toScreen(nguoi.x + s.x, nguoi.z + s.z, 0.6)]; // nguồn cao hơn nên hơi chếch lên
    const L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const day = 4.5 * cam.scale();
    if (!kho.v || kho.v.c.width < w) { const c = makeCanvas(Math.ceil(w), Math.ceil(h)); kho.v = { c, g: c.getContext('2d') }; }
    const v = kho.v.g;
    v.globalCompositeOperation = 'source-over';
    v.clearRect(0, 0, kho.v.c.width, kho.v.c.height);
    v.drawImage(anh, 0, 0, w, h);
    v.globalCompositeOperation = 'destination-out';
    v.drawImage(anh, (-(b.x - a.x) / L) * day, (-(b.y - a.y) / L) * day, w, h);
    v.globalCompositeOperation = 'source-in';
    v.fillStyle = `rgb(${s.mau.join(',')})`;
    v.fillRect(0, 0, kho.v.c.width, kho.v.c.height);
    g.save();
    g.globalAlpha *= 0.75 * s.manh * n.muc;
    g.globalCompositeOperation = 'lighter';
    g.drawImage(kho.v.c, 0, 0, w, h, x, y, w, h);
    g.restore();
  }

  // Luồng sáng qua bụi: trong phòng tỏa từ đèn chính, ngoài trời là ba dải nắng xiên quanh bến.
  function luong(cam, s, muc, phong, bien, time) {
    const n = s;
    const dai = [];
    if (n.nang) {
      const [ux, uz] = n.nang;
      for (const [lech, doc, rong] of [[-4.6, 1, 0.9], [-0.8, -0.6, 1.4], [3.4, 1.6, 0.8]]) {
        const [x, z] = [bien.x - uz * lech + ux * doc, bien.z + ux * lech + uz * doc];
        dai.push({ mau: NANG, dau: [x - ux * 5, z - uz * 5, 6.5, rong * 0.8], cuoi: [x, z, 0, rong], ngang: [-uz, ux] });
      }
    } else {
      const d = s.dangSang;
      if (!d) return;
      const t = phong.reduce((s, p) => [s[0] + p[0] / phong.length, s[1] + p[1] / phong.length], [0, 0]);
      const L = Math.hypot(t[0] - d.x, t[1] - d.z);
      const [ux, uz] = [(t[0] - d.x) / L, (t[1] - d.z) / L];
      const xa = d.tam * 0.8;
      dai.push({ mau: d.mau, dau: [d.x, d.z, d.h + 0.5, 0.25], cuoi: [d.x + ux * xa, d.z + uz * xa, 0, 1.9], ngang: [-uz, ux], tat: true, k: Math.min(1, d.k) });
    }
    const c = kho.s.g;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, W, H);
    for (const [i, b] of dai.entries()) {
      const tai = (u, v) => { const [p, q] = [b.dau, b.cuoi]; const l = (o) => p[o] + (q[o] - p[o]) * u; return diem(cam, l(0) + b.ngang[0] * v * l(3), l(1) + b.ngang[1] * v * l(3), l(2)); };
      const [p, q] = [tai(0, 0), tai(1, 0)];
      const nen = c.createLinearGradient(...p, ...q);
      const mau = (a) => `rgba(${b.mau.join(',')},${(a * (b.k ?? 1)).toFixed(3)})`;
      for (const [o, a] of b.tat ? [[0, 0.12], [0.4, 0.07], [1, 0]] : [[0, 0], [0.45, 0.06], [0.85, 0.05], [1, 0]]) nen.addColorStop(o, mau(a));
      c.fillStyle = nen;
      for (const r of [1.15, 1, 0.85, 0.7, 0.55, 0.4, 0.25]) { ve(c, [tai(0, -r), tai(0, r), tai(1, r), tai(1, -r)]); c.fill(); }
      const t = itNhay() ? 0 : time;
      for (let h = 0; h < 14; h++) { // hạt bụi trôi chậm trong luồng
        const [r1, r2] = [(h * 0.618 + i * 0.31) % 1, (h * 0.377 + i * 0.17) % 1];
        const u = (r1 + t * (0.008 + 0.008 * r2)) % 1;
        const [x, y] = tai(u, 0.8 * Math.sin(r2 * 6.28 + t * 0.13));
        c.fillStyle = mau(0.75 * Math.sin(u * Math.PI) * (0.6 + 0.4 * Math.sin(t * 0.7 + h * 2)));
        c.fillRect(x, y, 1, 1);
      }
    }
    g.save();
    g.globalAlpha *= n.bui * n.phan * muc;
    g.globalCompositeOperation = 'screen';
    g.imageSmoothingQuality = 'high';
    g.drawImage(kho.s.c, 0, 0, SCREEN_W, SCREEN_H);
    g.restore();
  }

  return {
    noi,
    chon,
    /** Phao dẫn đường sáng theo nhịp, lúc yếu vẫn còn gần một nửa để không mất lối. */
    phao(id, time) { const s = bang('LightFlicker').find((r) => r.FlickerKind === 'Pulse'); return !s || itNhay() ? 1 : lerp(0.45, 1, mucSong({ id, kieu: 'Pulse' }, s, time).k); },
    /** Vẽ một vật phải giữ nguyên độ sáng và nhớ các ảnh nó vừa vẽ, để phu() chừa đúng hình. nguoi: có thì thêm viền sáng.
     *  shortcut: vật che phía trước cũng sáng lên ở chỗ trùng hình, thấy rõ ở đâu thì trừ hình vật che ra. */
    chep(cam, n, draw, nguoi = null) {
      if (!n) { draw(); return; }
      moKho();
      const goc = g.drawImage;
      const dau = hinh.length;
      g.drawImage = (...a) => { if (g.globalCompositeOperation === 'source-over') hinh.push({ m: g.getTransform(), a: g.globalAlpha, v: a }); goc.apply(g, a); };
      try { draw(); } finally { g.drawImage = goc; }
      const than = nguoi && hinh.slice(dau).find((h) => h.v.length === 5);
      if (than) vien(cam, n, nguoi, than.v);
    },
    denTam,
    /** Chớp xa: quầng sau các lớp gần hơn, gọi ngay sau khi vẽ lớp sâu lop. Hình vẽ sau đó thành bóng đen trên quầng. */
    xa(cam, n, lop) {
      for (const d of n?.xa ?? []) {
        if ((d.lop || 'L4') !== lop) continue;
        const [p, r] = [cam.toScreen(d.x, d.z), d.tam * 108 * cam.scale()];
        const nen = g.createRadialGradient(0, 0, 0, 0, 0, r);
        for (const [o, a] of [[0, 1], [0.35, 0.6], [1, 0]]) nen.addColorStop(o, `rgba(${d.mau.join(',')},${(Math.min(1, d.manh * d.k) * a).toFixed(3)})`);
        g.save();
        g.translate(p.x, p.y);
        g.scale(1, cam.proj().squash);
        g.globalCompositeOperation = 'screen';
        g.fillStyle = nen;
        g.fillRect(-r, -r, r * 2, r * 2);
        g.restore();
      }
    },
    /** Nhớ hình các vật đặc nằm trước lớp có chớp xa, để vienXa() biết khe hở còn lại ở đâu. Không có chớp thì chỉ vẽ. */
    ghi(n, lop, draw) {
      if (!n?.xa.some((d) => SAU[d.lop || 'L4'] < SAU[lop])) { draw(); return; }
      const [anh, to] = [g.drawImage, g.fill];
      const nho = (ve) => { if (g.globalCompositeOperation === 'source-over') dac.push({ m: g.getTransform(), a: g.globalAlpha, ve }); };
      g.drawImage = (...v) => { nho((c) => c.drawImage(...v)); anh.apply(g, v); };
      g.fill = (...v) => { if (typeof v[0] === 'object') nho((c) => c.fill(...v)); to.apply(g, v); }; // thân tàu tô bằng Path2D
      try { draw(); } finally { g.drawImage = anh; g.fill = to; }
    },
    /** Viền sáng mảnh ở mép vật đặc quay về phía chớp xa (GD-126). Khe hở là chỗ không vật nào che, nới khe ra xa tâm chớp rồi trừ chính nó thì còn lại viền. */
    vienXa(cam, n) {
      const ds = dac;
      dac = [];
      if (!ds.length) return;
      const [w, h] = [g.canvas.width, g.canvas.height];
      if (khe?.k.canvas.width !== w || khe.k.canvas.height !== h) khe = { k: makeCanvas(w, h).getContext('2d'), v: makeCanvas(w, h).getContext('2d') };
      const { k, v } = khe;
      k.setTransform(1, 0, 0, 1, 0, 0);
      k.globalAlpha = 1;
      k.globalCompositeOperation = 'source-over';
      k.fillStyle = '#FFFFFF'; // vật cảnh: mặt nạ
      k.fillRect(0, 0, w, h);
      k.globalCompositeOperation = 'destination-out';
      for (const o of ds) { k.setTransform(o.m); k.globalAlpha = o.a; o.ve(k); }
      const tl = w / SCREEN_W;
      for (const d of n.xa) {
        const p = cam.toScreen(d.x, d.z);
        const [x, y, r] = [p.x * tl, p.y * tl, d.tam * 108 * cam.scale() * tl];
        v.setTransform(1, 0, 0, 1, 0, 0);
        v.globalCompositeOperation = 'source-over';
        v.clearRect(0, 0, w, h);
        const s = 1 + VIEN_XA.day;
        v.drawImage(k.canvas, x * (1 - s), y * (1 - s), w * s, h * s);
        v.globalCompositeOperation = 'destination-out';
        v.drawImage(k.canvas, 0, 0);
        v.globalCompositeOperation = 'source-in';
        const nen = v.createRadialGradient(x, y, 0, x, y, r);
        nen.addColorStop(0, `rgba(${VIEN_XA.mau},${(VIEN_XA.dam * Math.min(1, d.manh * d.k)).toFixed(3)})`);
        nen.addColorStop(1, `rgba(${VIEN_XA.mau},0)`);
        v.fillStyle = nen;
        v.fillRect(0, 0, w, h);
        g.save();
        g.globalCompositeOperation = 'screen';
        g.drawImage(v.canvas, 0, 0, SCREEN_W, SCREEN_H);
        g.restore();
      }
    },
    /** Bóng trên sàn. vat: [{ foot: [[x, z]...], x, z, h, nguoi }]. */
    bong(cam, n, vat, time) {
      if (!n) return;
      moKho();
      const c = kho.m.g;
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = '#FFFFFF'; // vật cảnh: trắng là không tối
      c.fillRect(0, 0, W, H);
      // Ánh ấm trên sàn tím dễ ra nâu đỏ, lẫn với màu nguy hiểm: làm sàn xám bớt quanh đèn đó trước.
      for (const d of n.den.filter((v) => v.xam > 0)) {
        const [p, r] = [cam.toScreen(d.x, d.z), d.tam * 108 * cam.scale()];
        const nen = g.createRadialGradient(0, 0, 0, 0, 0, r);
        nen.addColorStop(0, `rgba(128,128,128,${d.xam * d.phan})`); // vật cảnh
        nen.addColorStop(1, 'rgba(128,128,128,0)'); // vật cảnh
        g.save();
        g.translate(p.x, p.y);
        g.scale(1, cam.proj().squash);
        g.globalAlpha *= n.muc;
        g.globalCompositeOperation = 'saturation';
        g.fillStyle = nen;
        g.fillRect(-r, -r, r * 2, r * 2);
        g.restore();
      }
      const trongKhung = (v) => { const [x, y] = diem(cam, v.x, v.z); return x > -90 && x < W + 90 && y > -90 && y < H + 90; };
      const hinh = [];
      for (const v of vat.filter(trongKhung)) {
        const ds = (n.nang ? [bongCua(v, { bong: n.bongNang }, n.nang, n.moiCao)] : n.den.filter((d) => d.bong > 0 && !pointInPoly(d.x, d.z, v.foot)).map((d) => bongCua(v, d, null, n.moiCao))) // đèn nằm trong chính món đó thì món không đổ bóng của nó
          .filter(Boolean).map((b) => (v.nguoi ? { ...b, dam: Math.max(b.dam, 0.25) * n.bongNguoi } : b)).sort((a, b) => b.dam - a.dam).slice(0, 2);
        if (v.hinh) { // bóng theo hình (GD-173): không đa giác, không chấm chạm chân. Vẽ sau, thẳng lên khung: tấm đệm 1/4 làm mất dáng
          hinh.push([v, ds.length ? ds : [{ huong: n.nang ?? [1, -1], dam: 0.2 }]]); // ngoài tầm mọi đèn thì vẫn có bóng nhạt
          continue;
        }
        // Vật rỗng ruột như thang nâng nhìn xuyên được, nên bóng không phủ lên chính chân của nó.
        if (ds.length) {
          c.save();
          c.beginPath();
          c.rect(0, 0, W, H);
          v.foot.forEach(([x, z], i) => { const p = diem(cam, x, z); if (i) c.lineTo(...p); else c.moveTo(...p); });
          c.closePath();
          c.clip('evenodd');
          for (const b of ds) {
            for (let i = NAC; i > 0; i--) {
              const L = (b.dai * i) / NAC;
              const dinh = v.foot.flatMap(([x, z]) => [diem(cam, x, z), diem(cam, x + b.huong[0] * L, z + b.huong[1] * L)]);
              c.fillStyle = `rgba(8,8,30,${(1 - (1 - Math.min(0.92, b.dam)) ** (1.7 / NAC)).toFixed(3)})`; // vật cảnh
              ve(c, baoLoi(dinh));
              c.fill();
            }
          }
          c.restore();
        }
        // Bóng chạm chân: luôn có để vật bám sàn.
        for (const [no, a] of [[0.22, 0.16], [0.1, 0.24]]) {
          c.fillStyle = `rgba(8,8,30,${v.nguoi ? a * 1.7 : a})`; // vật cảnh. Người chơi đậm hơn để lúc nào cũng thấy chân chạm sàn
          ve(c, baoLoi(v.foot.map(([x, z]) => { const [ex, ez] = [x - v.x, z - v.z]; const e = Math.hypot(ex, ez) || 1; return diem(cam, x + (ex / e) * no, z + (ez / e) * no); })));
          c.fill();
        }
      }
      if (n.phan('C6') && ['idle', 'p1'].includes(ctx.boss?.state)) {
        const lac = itNhay() ? 0 : 0.045 * Math.sin(time * 1.3);
        const { x, z } = ctx.boss.core;
        // Bảy lớp mờ: lớp ngoài rộng và dài nhất, nên mép mềm và đuôi tan dần, không lẫn với vùng báo đòn.
        for (const [goc, dai, rong] of NGON) for (let i = 7; i > 0; i--) {
          const L = 1.5 + (dai - 1.5) * (0.3 + 0.1 * i);
          const w = rong * (0.55 + 0.13 * i);
          const at = (xa, lech, a = goc + lac) => diem(cam, x + Math.cos(a) * xa - Math.sin(a) * lech, z + Math.sin(a) * xa + Math.cos(a) * lech);
          c.fillStyle = `rgba(8,8,30,${(0.17 * n.phan('C6')).toFixed(3)})`; // vật cảnh
          ve(c, [at(1.2, -w * 2.1), at((1.2 + L) / 2, -w * 1.3), at(L, 0, goc + lac + 0.05), at((1.2 + L) / 2, w * 1.3), at(1.2, w * 2.1)]);
          c.fill();
        }
      }
      g.save();
      g.globalAlpha *= n.muc;
      g.globalCompositeOperation = 'multiply';
      g.imageSmoothingQuality = 'high';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
      g.save();
      g.globalAlpha *= n.muc;
      for (const [v, ds] of hinh) {
        for (const b of ds) {
          const xa = v.nguoi ? 0 : Math.max(b.dai ?? 0, v.h * 1.4); // con vật bay: đẩy ra theo hướng sáng, ngay dưới bụng thì thân che mất
          const [x, z] = [v.x + b.huong[0] * xa, v.z + b.huong[1] * xa];
          const p = cam.toScreen(x, z);
          const q = cam.toScreen(x + b.huong[0], z + b.huong[1]);
          bongHinh(g, v.khoa, v.hinh, p.x, p.y, [q.x - p.x, q.y - p.y], { dam: Math.min(v.nguoi ? 0.78 : 0.65, Math.max(v.nguoi ? 0.68 : 0.35, b.dam * 1.2)), nhoe: v.nguoi ? 2 : 4 }); // người: đậm, giữ được chân
        }
      }
      g.restore();
    },
    /** Khối tối và nguồn sáng, nhân lên cả cảnh. Hình đã qua chep() thì giữ nguyên độ sáng. mu: người đang bật đèn mũ.
     *  phong: (mã nơi) => đa giác sàn (u) của phòng đó, null là ngoài trời.
     *  phat: [{ entry, box }] lớp Ánh sáng của tranh, mặt đèn và màn hình vẽ sẵn giữ nguyên độ sáng (Art đòi ít nhất 90%). 
     *  chan: (id phòng) => [{ entry, box }] món phòng khác đứng trước, xóa đèn chỗ đó. bien: tâm bến ngoài trời. */
    phu(cam, n, { phong = () => null, cao = 2.4, mu = null, phat = [], chan = () => [], bien = null } = {}, time) {
      if (!n) return;
      moKho();
      const k = (108 * cam.scale()) / NHO;
      const dep = cam.proj().squash;
      const [c, d] = [kho.m.g, kho.d.g];
      const mau = (m, muc) => `rgb(${m.map((v) => Math.round(Math.min(255, (v * muc * 255) / Math.max(...m)))).join(',')})`;
      const khuon = new Map();
      for (const s of n.ds) { const p = phong(s.id); if (p) khuon.set(s.id, { p, bao: baoLoi([...p.map(([x, z]) => diem(cam, x, z)), ...p.map(([x, z]) => diem(cam, x, z, cao))]) }); }
      const trongNha = khuon.size > 0;
      c.globalCompositeOperation = 'source-over';
      c.globalAlpha = 1;
      c.fillStyle = mau(n.mau, trongNha ? n.ngoai : n.toi + n.ds.reduce((s, v) => s + (bien?.id === v.id ? 0 : v.phan * v.sucNang), 0));
      c.fillRect(0, 0, W, H);
      for (const s of n.ds) {
        const o = khuon.get(s.id);
        if (!o) continue;
        c.globalAlpha = s.phan;
        c.fillStyle = mau(s.mau, s.toi);
        ve(c, o.bao);
        c.fill();
        // Góc phòng và chân vách tối thêm.
        const day = o.p.map(([x, z]) => diem(cam, x, z));
        c.save();
        ve(c, day);
        c.clip();
        c.lineJoin = 'round';
        for (const r of [1.5, 1, 0.5]) { c.strokeStyle = `rgba(6,6,28,${s.goc})`; c.lineWidth = r * 2 * k * 0.85; ve(c, day); c.stroke(); } // vật cảnh
        c.restore();
      }
      c.globalAlpha = 1;
      d.globalCompositeOperation = 'source-over';
      d.fillStyle = '#000000'; // vật cảnh: đen là không thêm
      d.fillRect(0, 0, W, H);
      c.globalCompositeOperation = d.globalCompositeOperation = 'lighter';
      for (const den of [...n.den, ...denTam()]) {
        const m = den.manh * den.k;
        if (m < 0.01) continue;
        const o = !den.id.endsWith('-loi-ra') && khuon.get(den.noi); // đèn lối ra nằm ở cửa, ngoài lòng phòng nên không cắt
        const [san, tren] = [diem(cam, den.x, den.z), diem(cam, den.x, den.z, den.h)];
        if (o) for (const e of [c, d]) { e.save(); ve(e, o.bao); e.clip(); } // đèn trong phòng không lọt qua vách
        const treo = den.kieu === 'Flash' && !(den.bong > 0); // chớp ở lớp sâu, dưới nó không có sàn: chỉ lóe quanh chỗ đứt, không vẽ vệt trên mặt sàn
        if (!treo) vung(c, san, den.tam * k, dep, den.mau, Math.min(1, m));
        vung(c, tren, den.tam * k * (treo ? 0.8 : 0.55), 1, den.mau, Math.min(1, m * (treo ? 1 : 0.7))); // hắt lên vách và đồ quanh đèn
        if (m > 1) { if (den.kieu !== 'Flash') vung(d, san, den.tam * k * 0.75, dep, den.mau, (m - 1) * 0.5); vung(d, tren, den.tam * k * 0.4, 1, den.mau, (m - 1) * 0.5); } // lõi trắng của chớp chỉ ở đúng chỗ dây đứt, sàn chỉ được rọi sáng
        if (o) for (const e of [c, d]) e.restore();
      }
      const ben = bien && n.ds.find((s) => s.id === bien.id);
      if (ben) vung(c, diem(cam, bien.x, bien.z), ben.tamNang * k, dep, NANG, (ben.sucNang + ben.toi - ben.ngoai) * ben.phan);
      c.globalCompositeOperation = 'source-over';
      const s = kho.s.g; // hình trắng của mọi vật đã nhớ
      conLam = 4;
      s.globalCompositeOperation = 'source-over';
      s.clearRect(0, 0, W, H);
      const [P, kz] = [cam.proj(), cam.scale() / NHO];
      const [ox, oy] = [P.X(cam.x, cam.z), P.Y(cam.x, cam.z)];
      const inNho = ({ entry, box, a = 1 }, luot) => {
        const [x, y, w, h] = [(box.x0 - ox) * kz + W / 2, (box.y0 - oy) * kz + H / 2, (box.x1 - box.x0) * kz, (box.y1 - box.y0) * kz];
        const anh = x < W && y < H && x + w > 0 && y + h > 0 && nhoCua(entry.img, w, h);
        if (!anh) return;
        s.globalAlpha = a; // phòng đang mờ thì mặt đèn của nó cũng mờ
        for (let i = 0; i < luot; i++) s.drawImage(anh, x, y, w, h);
        s.globalAlpha = 1;
      };
      // Phòng bị che vẽ trước, xóa chỗ bị che, rồi mới tới phòng đứng trước nó.
      const theoPhong = [...new Set(phat.map((m) => m.entry.room.id))].map((id) => ({ id, che: chan(id) })).sort((a, b) => b.che.length - a.che.length);
      for (const { id, che } of theoPhong) {
        for (const m of phat) if (m.entry.room.id === id) inNho(m, 3); // ba lượt cho mặt đèn nửa trong suốt cũng đủ sáng
        s.globalCompositeOperation = 'destination-out';
        for (const m of che) inNho(m, 1);
        s.globalCompositeOperation = 'source-over';
      }
      const nh = (NHO * g.canvas.width) / SCREEN_W; // khung vẽ có thể đang hạ độ nét
      for (const { m, a, v } of hinh) { s.setTransform(m.a / nh, m.b / nh, m.c / nh, m.d / nh, m.e / nh, m.f / nh); s.globalAlpha = a; const anh = v.length === 5 && !v[0].getContext ? nhoCua(v[0], v[3] / NHO, v[4] / NHO) ?? v[0] : v[0]; s.drawImage(anh, ...v.slice(1)); }
      hinh = [];
      s.setTransform(1, 0, 0, 1, 0, 0);
      s.globalAlpha = 1;
      s.globalCompositeOperation = 'source-in';
      s.fillStyle = '#FFFFFF'; // vật cảnh: trắng là không tối
      s.fillRect(0, 0, W, H);
      c.drawImage(kho.s.c, 0, 0);
      c.globalCompositeOperation = 'lighter';
      if (mu) { // đèn mũ rọi theo hướng nhìn
        for (const [xa, r, m] of [[0.9, 1.3, 0.2], [2, 2, 0.26], [3.3, 2.7, 0.16]]) vung(c, diem(cam, mu.x + mu.faceX * xa, mu.z + mu.faceZ * xa), r * k, dep, [255, 244, 220], m);
      }
      g.save();
      g.globalAlpha *= n.muc;
      g.imageSmoothingQuality = 'high';
      g.globalCompositeOperation = 'multiply';
      g.drawImage(kho.m.c, 0, 0, SCREEN_W, SCREEN_H);
      g.globalCompositeOperation = 'color-dodge';
      g.drawImage(kho.d.c, 0, 0, SCREEN_W, SCREEN_H);
      g.restore();
      for (const s of n.ds) if (s.bui && (khuon.has(s.id) || ben === s)) luong(cam, { ...s, dangSang: n.den.find((v) => v.noi === s.id && v.bong > 0) }, n.muc, khuon.get(s.id)?.p, bien, time);
    },
  };
}

/** Vật đổ bóng từ một món của cảnh (có foot và h). */
export const vatCua = (foot, h) => ({ foot, h, x: foot.reduce((s, p) => s + p[0], 0) / foot.length, z: foot.reduce((s, p) => s + p[1], 0) / foot.length });
/** Người hay con vật tròn bán kính r. */
export const vatTron = (x, z, r, h) => ({ x, z, h, foot: Array.from({ length: 8 }, (_, i) => [x + Math.cos((i * Math.PI) / 4) * r, z + Math.sin((i * Math.PI) / 4) * r]) });

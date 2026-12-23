// Số thử của greybox. Không đụng DOM.
// ctx.params: object phẳng, khóa 'Bảng.Trường', bảng nhiều hàng là 'Bảng.RowID.Trường'. Đọc thẳng mỗi bước, đừng nhớ lại lúc init.
// Muốn đổi số thì gọi datSo(), không ghi thẳng, để còn ghi vết và phát 'params:changed'.

const BANG_MOT_HANG = ['PlayerMovement', 'DashProfile', 'PlayerExtra', 'OxygenProfile', 'OxyWarningProfile', 'OxygenCache',
  'OxygenConsumable', 'CargoStats', 'InventoryRules', 'GreyboxRules', 'Camera', 'ShadowVisualProfile',
  'NavigationProfile', 'ExtractionProfile', 'TowProfile', 'EnvironmentProfile', 'ZoneDefinition'];
// Bảng nhiều hàng và trường làm mã hàng. Bảng không có trong hai danh sách này thì bỏ qua.
// MapDisplayElement chỉ có chữ và màu, bản đồ đọc thẳng từ data.
const BANG_NHIEU_HANG = {
  HazardProfile: 'HazardProfileID', HazardMotion: 'HazardProfileID', NodeInteraction: 'ContentID',
  LayerVisualProfile: 'LayerID', LayerCoverage: 'Area', Landmark: 'LandmarkID',
  GreyboxShape: 'GreyboxShapeID', CreatureToken: 'CreatureTokenID', MapDisplay: 'MapDisplayID', MapDisplayElement: 'MapDisplayElementID',
};
// Khóa code khác đang đọc nhưng tên bảng trong JSON đã khác: giữ một nguồn, dùng tên khóa đang đọc.
const DOI_TEN = { 'ShadowVisualProfile.OffsetPerHeight': 'Shadow.OffsetPerHeight' };

// Số chưa có ô trong greybox-map.json (PlaytestThresholds chỉ viết trong chữ HowToMeasure).
export const SO_THEM = {
  'Playtest.CollisionMinSpeed': 3,
  'Playtest.CollisionMergeSeconds': 0.5,
  'Playtest.StuckSpeed': 0.5,
  'Playtest.StuckSeconds': 1.5,
  'Playtest.LostSeconds': 15,
  'Playtest.LostGainU': 6,
  'Playtest.EmptyRadius': 7,
  'Playtest.PassRadius': 4,
  'Playtest.TrailSeconds': 0.25,
  'Night.Darkness': 0.55, // src/render/dem.mjs đọc, 0 đến 0,9
};

// GreyboxRules: code chỉ đọc các trường này. Phần còn lại là luật GDM đã chốt, chỉ xem, không chỉnh.
const LUAT_CODE_DOC = new Set(['StartOxygenConsumableCount', 'StartOxygenConsumableMin', 'StartOxygenConsumableMax',
  'CorridorPromptRequiresExit', 'OxyCriticalBeepSeconds', 'OxyEmergencyBeepSeconds'].map((t) => `GreyboxRules.${t}`));
const laLuatChot = (khoa) => khoa.startsWith('GreyboxRules.') && !LUAT_CODE_DOC.has(khoa);
// Số khác chỉ xem, kèm lý do. TẠM với GroupMin, GroupMax: khi nào phần map đọc ctx.params thì bỏ dòng đó.
const CHI_XEM = [
  [/^GreyboxShape\.Player\.Radius$/, 'chỉnh ở PlayerExtra.BodyRadius'],
  [/^GreyboxShape\.[^.]+\.Collides$/, 'chỉ xem'],
  [/^CreatureToken\.[^.]+\.Group(Min|Max)$/, 'map đọc từ JSON, chỉ xem'],
];
const lyDoChiXem = (khoa) => CHI_XEM.find(([re]) => re.test(khoa))?.[1];

// Chữ ghi cạnh một số trong bảng F8.
export function ghiChuKhoa(ctx, khoa) {
  if (laLuatChot(khoa)) return 'luật đã chốt, chỉ xem';
  return lyDoChiXem(khoa) ?? (ctx.debug.paramLocked.has(khoa) ? 'LOCKED' : '');
}

// Số nhỏ nhất cho phép. Còn lại là 0.
const NHO_NHAT = [[/^OxygenProfile\.OxygenCapacity$/, 1], [/CyclePeriod$/, 0.1], [/^Camera\.Size$/, 1]];
const nhoNhat = (khoa) => NHO_NHAT.find(([re]) => re.test(khoa))?.[1] ?? 0;

const laSo = (v) => typeof v === 'number' || typeof v === 'boolean';

// Dựng bảng số phẳng từ greybox-map.json. null thì lấy ở TempValues, không có thì bỏ khóa.
export function dungBang(data) {
  const so = {};
  const khoaCung = new Set();
  const nhan = {};
  const tam = data?.TempValues ?? [];
  const timTam = (bang, row, truong) =>
    tam.find((t) => t.Table === bang && t.Field === truong && t.RowID === row)
    ?? tam.find((t) => t.Table === bang && t.Field === truong && t.RowID === '*');
  const nhanCua = (bang, truong) => data?.FieldStatus?.find((f) => f.Table === bang && f.Fields.includes(truong))?.Status;

  const nhap = (bang, hang, row, tienTo) => {
    for (const [truong, goc] of Object.entries(hang)) {
      if (truong.endsWith('ID')) continue;
      const t = goc === null ? timTam(bang, row, truong) : undefined;
      const v = goc === null ? t?.Value : goc;
      if (!laSo(v)) continue;
      const khoa = DOI_TEN[`${tienTo}.${truong}`] ?? `${tienTo}.${truong}`;
      so[khoa] = v;
      nhan[khoa] = t?.Status ?? nhanCua(bang, truong) ?? '';
      if (nhan[khoa] === 'LOCKED' || laLuatChot(khoa) || lyDoChiXem(khoa)) khoaCung.add(khoa);
    }
  };

  for (const bang of BANG_MOT_HANG) {
    const hang = data?.[bang]?.[0];
    if (hang) nhap(bang, hang, hang[`${bang}ID`], bang);
  }
  for (const [bang, idTruong] of Object.entries(BANG_NHIEU_HANG)) {
    for (const hang of data?.[bang] ?? []) nhap(bang, hang, hang[idTruong], `${bang}.${hang[idTruong]}`);
  }
  // Khoảng bay tự do ngoài viền (KIEN-TRUC.md): map đọc khóa này, F8 có thanh kéo riêng.
  const calm = data?.MapBounds?.OpenRim?.CalmWidth;
  if (laSo(calm)) { so['OpenRim.CalmWidth'] = calm; nhan['OpenRim.CalmWidth'] = 'PROPOSED'; }
  for (const [khoa, v] of Object.entries(SO_THEM)) {
    if (!(khoa in so)) { so[khoa] = v; nhan[khoa] = 'PROPOSED'; }
  }
  return { so, khoaCung, nhan };
}

export function init(ctx) {
  const { so, khoaCung, nhan } = dungBang(ctx.data);
  ctx.params = so;
  ctx.debug ??= {};
  Object.assign(ctx.debug, { paramDefaults: { ...so }, paramLocked: khoaCung, paramLabels: nhan, paramLog: [] });
  ctx.debug.hazardMode ??= 'map'; // 'map' | 'all' | 'off', Dev 3 đọc
  ctx.debug.layers ??= { L0: true, L2: true, L3: true, L4: true }; // Dev 1 đọc
  // Phát lại chuyến hoặc test: data.ParamOverrides = { khóa: giá trị }.
  for (const [khoa, v] of Object.entries(ctx.data?.ParamOverrides ?? {})) datSo(ctx, khoa, v);
}

export function step() {}

// Trả true khi số thật sự đổi. Từ chối khóa lạ, khóa LOCKED, sai kiểu, số âm hay dưới mức nhỏ nhất.
export function datSo(ctx, khoa, giaTri) {
  const macDinh = ctx.debug.paramDefaults[khoa];
  if (macDinh === undefined || ctx.debug.paramLocked.has(khoa)) return false;
  if (typeof giaTri !== typeof macDinh) return false;
  if (typeof giaTri === 'number' && !(Number.isFinite(giaTri) && giaTri >= nhoNhat(khoa))) return false;
  if (khoa === 'GreyboxRules.StartOxygenConsumableCount'
    && !(Number.isInteger(giaTri) && giaTri >= ctx.params['GreyboxRules.StartOxygenConsumableMin'] && giaTri <= ctx.params['GreyboxRules.StartOxygenConsumableMax'])) return false;
  const tu = ctx.params[khoa];
  if (tu === giaTri) return false;
  ctx.params[khoa] = giaTri;
  ctx.debug.paramLog.push({ key: khoa, from: tu, to: giaTri, tick: ctx.tick ?? 0 });
  ctx.events?.emit('params:changed', { key: khoa, from: tu, to: giaTri });
  return true;
}

// Bỏ trống khoa thì trả hết về mặc định.
export function traMacDinh(ctx, khoa) {
  for (const k of khoa ? [khoa] : Object.keys(ctx.debug.paramDefaults)) datSo(ctx, k, ctx.debug.paramDefaults[k]);
}

export function soDaDoi(ctx) {
  return Object.entries(ctx.debug.paramDefaults)
    .filter(([k, v]) => ctx.params[k] !== v)
    .map(([key, macDinh]) => ({ key, macDinh, hienTai: ctx.params[key] }));
}

// FNV-1a trên các cặp đã xếp theo khóa: hai máy cùng số thì cùng mã.
export function bam(vatThe) {
  const xep = (v) => (Array.isArray(v) ? v.map(xep)
    : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, xep(v[k])])) : v);
  const chu = JSON.stringify(xep(vatThe));
  let h = 0x811c9dc5;
  for (let i = 0; i < chu.length; i++) { h ^= chu.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, '0');
}

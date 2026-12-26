// Game tự chơi nhạc từ nốt (GD-140). Nốt ở nhac-a.mjs do tools/am-thanh/nhac.py sinh, mỗi nhạc cụ ở đây chép đúng công thức bên đó
// bằng nút Web Audio có sẵn, nên không giải nén bài nào: bộ nhớ chỉ tốn đoạn nhiễu 2 giây và tiếng vang.
const Q = -3.0103; // lọc Butterworth, Web Audio tính Q bằng dB
const TAU = 2 * Math.PI;

/** Đồ dùng chung giữa các bài: đoạn nhiễu và sóng răng cưa. */
export function taoKho(ac) {
  const sr = ac.sampleRate;
  const nhieu = ac.createBuffer(1, sr * 2, sr);
  const d = nhieu.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(TAU * Math.random()); // nhiễu Gauss như bên Python
  return { nhieu, song: new Map() };
}

// Nhạc cụ: (ac, kho, ra, t, ...tham số). ra là nút nhận, t là giờ của AudioContext.
function dung(ac, ra, t) {
  const het = [];
  const nut = (n, toi) => { n.connect(toi); return n; };
  const gain = (toi, v = 1) => { const g = ac.createGain(); g.gain.value = v; return nut(g, toi); };
  const osc = (toi, f, tu = t) => { const o = ac.createOscillator(); o.frequency.value = f; if (toi) nut(o, toi); o.start(tu); het.push(o); return o; };
  const loc = (toi, type, f, q = Q) => { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return nut(b, toi); };
  const tat = (p, v0, tau, v1 = 0, tu = t) => { p.setValueAtTime(v0, tu); p.setTargetAtTime(v1, tu, tau); };
  const vao = (toi, giay, muc = 1) => { const g = gain(toi, 0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(muc, t + giay); return g; };
  const nha = (toi, luc, tau) => { const g = gain(toi); g.gain.setValueAtTime(1, t + luc); g.gain.setTargetAtTime(0, t + luc, tau); return g; };
  return { nut, gain, osc, loc, tat, vao, nha, dung: (dai) => { for (const o of het) o.stop(t + dai); return het; } };
}

export const NHAC_CU = {
  phim(ac, kho, ra, t, f, dai, luc) {
    const k = dung(ac, ra, t);
    const bao = k.gain(k.nha(ra, dai, 0.09), 1);
    k.tat(bao.gain, luc, 2.4 * (220 / f) ** 0.35);
    const vao = k.vao(bao, 0.006);
    const chinh = k.osc(vao, f);
    const fm = f * 1.001;
    const sau = k.gain(chinh.frequency, 0);
    k.tat(sau.gain, (1.4 * luc + 0.22) * fm, 0.45, 0.22 * fm);
    k.osc(sau, fm);
    const go = k.gain(vao, 0);
    k.tat(go.gain, 0.1 * luc, 0.07);
    k.osc(go, f * 4.02);
    return k.dung(dai + 0.35);
  },
  moc(ac, kho, ra, t, f, luc, tat) {
    const k = dung(ac, ra, t);
    const vao = k.vao(ra, 0.003, luc);
    for (const [boi, muc, tau] of [[1, 1, tat], [3.93, 0.3 * luc, 0.08], [9.2, 0.08 * luc, 0.025]]) {
      const g = k.gain(vao, 0);
      k.tat(g.gain, muc, tau);
      k.osc(g, f * boi);
    }
    return k.dung(tat * 4);
  },
  bass(ac, kho, ra, t, f, dai, luc) {
    const k = dung(ac, ra, t);
    const bao = k.gain(k.nha(ra, dai, 0.04), 0);
    k.tat(bao.gain, luc, 1.1);
    const vao = k.vao(bao, 0.012);
    k.osc(vao, f);
    for (const [boi, muc, tau] of [[2, 0.4, 0.25], [3, 0.12, 0.12]]) {
      const g = k.gain(vao, 0);
      k.tat(g.gain, muc, tau);
      k.osc(g, f * boi);
    }
    return k.dung(dai + 0.15);
  },
  sao(ac, kho, ra, t, f, dai, luc) {
    const k = dung(ac, ra, t);
    const cuoi = k.gain(ra);
    cuoi.gain.setValueAtTime(1, t + dai);
    cuoi.gain.linearRampToValueAtTime(0, t + dai + 0.12);
    const vao = k.vao(cuoi, 0.05, luc);
    for (const [boi, muc] of [[1, 1], [2, 0.09]]) {
      const o = k.osc(k.gain(vao, muc), f * boi);
      k.tat(o.frequency, 0.975 * f * boi, 0.035, f * boi); // trượt lên nốt
      const rung = k.gain(o.frequency, 0);
      rung.gain.setValueAtTime(0, t + 0.18);
      rung.gain.linearRampToValueAtTime(0.008 * f * boi, t + 0.48);
      k.osc(rung, 5.4);
    }
    const hoi = ac.createBufferSource();
    hoi.buffer = kho.nhieu;
    hoi.loop = true;
    hoi.connect(k.loc(k.gain(vao, 0.05), 'bandpass', f, 5));
    hoi.start(t, Math.random() * 1.5);
    hoi.stop(t + dai + 0.12);
    return [...k.dung(dai + 0.12), hoi];
  },
  chuong(ac, kho, ra, t, f, luc, tat) {
    const k = dung(ac, ra, t);
    const dai = tat * 3.5;
    const cuoi = k.gain(ra);
    cuoi.gain.setValueAtTime(1, t + dai - 0.3);
    cuoi.gain.linearRampToValueAtTime(0, t + dai);
    const vao = k.vao(cuoi, 0.008, luc / 1.8);
    for (const [boi, muc, tau] of [[1, 1, tat], [2.756, 0.35, tat * 0.35], [5.404, 0.12, tat * 0.12], [1.0028, 0.5, tat]]) {
      const g = k.gain(vao, 0);
      k.tat(g.gain, muc, tau);
      k.osc(g, f * boi);
    }
    return k.dung(dai);
  },
  men(ac, kho, ra, t, f, dai, luc, sang, vao, nha) {
    const k = dung(ac, ra, t);
    const tong = dai + nha;
    const bao = k.gain(ra, 0);
    const duong = Float32Array.from({ length: 64 }, (_, i) => {
      const u = (i / 63) * tong;
      return Math.min(1, u / vao) ** 1.5 * Math.max(0, Math.min(1, (tong - u) / nha)) ** 1.5 * (luc / 3);
    });
    bao.gain.setValueCurveAtTime(duong, t, tong);
    const loc = k.loc(bao, 'lowpass', sang);
    const bac = Math.max(2, Math.min(14, Math.floor((sang * 2.5) / f)));
    if (!kho.song.has(bac)) {
      const im = Float32Array.from({ length: bac }, (_, i) => (i ? 1 / i : 0));
      kho.song.set(bac, ac.createPeriodicWave(new Float32Array(bac), im, { disableNormalization: true }));
    }
    const het = [];
    for (const lech of [-0.006, 0, 0.0071]) {
      const o = ac.createOscillator();
      o.setPeriodicWave(kho.song.get(bac));
      o.frequency.value = f * (1 + lech);
      o.connect(loc);
      // Pha lệch ngẫu nhiên: ba sóng cùng xuất phát một lúc thì đầu nốt dồn thành một đỉnh.
      o.start(t + Math.random() / f);
      o.stop(t + tong);
      het.push(o);
    }
    return het;
  },
  trong(ac, kho, ra, t, f, luc, tat) {
    const k = dung(ac, ra, t);
    const bao = k.gain(ra, 0);
    k.tat(bao.gain, luc, tat);
    const o = k.osc(k.vao(bao, 0.003), f);
    k.tat(o.frequency, 2.2 * f, 0.025, f);
    return k.dung(tat * 5);
  },
  xat(ac, kho, ra, t, dai, lo, hi, luc, vao) {
    const k = dung(ac, ra, t);
    const bao = k.gain(ra, 0);
    bao.gain.setValueAtTime(0, t);
    bao.gain.linearRampToValueAtTime(luc / 3, t + vao);
    bao.gain.setTargetAtTime(0, t + vao, dai / 3.5);
    const n = ac.createBufferSource();
    n.buffer = kho.nhieu;
    n.connect(k.loc(k.loc(bao, 'lowpass', hi), 'highpass', lo));
    n.start(t, Math.random() * (2 - dai));
    n.stop(t + dai);
    return [n];
  },
};

// Tiếng vang: bốn vòng trễ có lọc mỗi tai rồi hai bộ rải pha, thay cho đáp ứng dội của dsp.phong.
// Không dùng ConvolverNode: đáp ứng 6 giây của bài ngoài không gian ngốn chừng 75 MB, mạng vòng trễ này chưa tới 1 MB.
const TRE = [[29.7, 37.1, 43.7, 53.9], [31.3, 36.2, 45.9, 57.1]]; // ms, hai tai lệch nhau cho rộng
export function vang(ac, dai, som, sang, lac = 0) { // lac: ms trễ dao động, để vòng trễ không ngân kiểu kim loại
  const nut = [];
  const tao = (n, toi) => { nut.push(n); if (toi) n.connect(toi); return n; };
  const gain = (v, toi) => { const g = tao(ac.createGain(), toi); g.gain.value = v; return g; };
  const loc = (type, f, toi) => { const b = tao(ac.createBiquadFilter(), toi); b.type = type; b.frequency.value = f; b.Q.value = Q; return b; };
  const tre = (giay, toi) => { const d = tao(ac.createDelay(giay + 0.01), toi); d.delayTime.value = giay; return d; };
  const gop = tao(ac.createChannelMerger(2));
  const may = [];
  const dao = (lac ? [0.31, 0.43, 0.57, 0.71] : []).map((f) => { // bốn dao động chậm, lệch nhau
    const o = tao(ac.createOscillator());
    o.frequency.value = f;
    o.start();
    may.push(o);
    const bien = gain(lac / 1000);
    o.connect(bien);
    return bien;
  });
  const vao = gain(1);
  const dauVao = loc('highpass', 40);
  vao.connect(dauVao);
  const rai = Math.min(2, 0.6 + som / 100); // nơi rộng thì dội xa hơn
  for (let k = 0; k < 2; k++) {
    const cuoi = gain(1);
    cuoi.connect(gop, 0, k);
    let ra = cuoi;
    for (const [ms, g] of [[11.9, 0.6], [3.7, 0.6]]) { // rải pha: y = -g x + trễ(x + g y)
      const vaoR = gain(1);
      const d = tre(ms / 1000, ra);
      vaoR.connect(d);
      vaoR.connect(gain(-g, ra));
      ra.connect(gain(g, d));
      ra = vaoR;
    }
    let tong = 0;
    const giu = TRE[k].map((ms) => { const d = (ms * rai) / 1000; const g = 10 ** ((-3 * d) / dai); tong += 1 / (1 - g * g); return [d, g]; });
    const muc = gain(Math.sqrt(VANG_MUC / tong), ra);
    for (const [i, [d, g]] of giu.entries()) {
      const v = tre(d, muc);
      dao[(i + k * 2) % 4]?.connect(v.delayTime);
      dauVao.connect(v);
      v.connect(loc('lowpass', sang * 0.8, gain(g, v))); // tiếng cao tắt nhanh hơn
    }
  }
  return { vao, ra: gop, nha: () => { for (const o of may) o.stop(); for (const n of nut) n.disconnect(); dauVao.disconnect(); } };
}
const VANG_MUC = 4.5; // đáp ứng bên Python dồn năng lượng vào 40 Hz tới 9 kHz nên dải giữa vang hơn mức chuẩn 1, dò bằng so_nhac.py

/** Đặt một nốt [giây, nhạc cụ, mức, lệch trái phải, gửi vang, ...tham số] vào giờ t. vao: nút khô, vang: nút gửi vang (bỏ trống thì không vang). */
export function datNot(ac, kho, dich, [, cu, muc, ben, gui, ...thamSo], t, vang = null, dang = null) {
  const nut = (toi, v) => { const g = ac.createGain(); g.gain.value = v; g.connect(toi); return g; };
  const vao = ac.createGain();
  const pan = ac.createStereoPanner();
  pan.pan.value = (4 / Math.PI) * Math.acos(Math.sqrt((1 - ben) / 2)) - 1;
  const to = nut(dich, muc * Math.SQRT2);
  pan.connect(to);
  vao.connect(pan);
  const dem = vang && nut(vang, muc * gui);
  if (dem) vao.connect(dem);
  const nguon = NHAC_CU[cu](ac, kho, vao, t, ...thamSo);
  let con = nguon.length;
  for (const n of nguon) {
    dang?.add(n);
    n.onended = () => { dang?.delete(n); if (!--con) { vao.disconnect(); pan.disconnect(); to.disconnect(); dem?.disconnect(); } };
  }
}

/**
 * Một bài đang chơi. bai: một mục của nhac-a.mjs. dich: nút nhận.
 * muc(lop, v, tau): mức của một lớp (0..1). lich(toi): đặt hết nốt tới giờ đó. dong(giay): tắt dần rồi nhả.
 */
export function moBai(ac, bai, dich, { batDau = ac.currentTime, tu = 0, mucDau = 0, kho = taoKho(ac) } = {}) {
  const nut = (toi, v = 1) => { const g = ac.createGain(); g.gain.value = v; g.connect(toi); return g; };
  const ra = nut(dich, bai.muc);
  const cat = ac.createBiquadFilter(); // loa nhỏ không phát được rung dưới 32 Hz
  cat.type = 'highpass';
  cat.frequency.value = 32;
  cat.Q.value = Q;
  cat.connect(ra);
  const cv = vang(ac, ...bai.vang);
  cv.ra.connect(cat);
  const lop = new Map(Object.keys(bai.lop).map((ten) => {
    let toi = cat;
    if (bai.loc?.[ten]) { // lớp bịt tiếng cao
      toi = ac.createBiquadFilter();
      toi.type = 'lowpass';
      toi.frequency.value = bai.loc[ten];
      toi.connect(cat);
    }
    return [ten, { kho: nut(toi, mucDau), gui: nut(cv.vao, mucDau), muc: mucDau, het: 0 }];
  }));
  const not_ = Object.entries(bai.lop).flatMap(([ten, ds]) => ds.map((e) => [e, lop.get(ten)])).sort((a, b) => a[0][0] - b[0][0]);
  const goc = batDau - tu; // giờ AudioContext ứng với đầu vòng 0
  let vong = 0;
  let i = not_.findIndex(([e]) => e[0] >= tu);
  if (i < 0) { i = 0; vong = 1; }
  const dang = new Set(); // nguồn đang kêu hay đã đặt giờ
  const dat = (e, l, t) => datNot(ac, kho, l.kho, e, t, l.gui, dang);
  return {
    kho,
    goc, // để câu nhấn rơi đúng phách
    soNguon: () => dang.size,
    muc(ten, v, tau = 1) {
      const l = lop.get(ten);
      if (!l || l.muc === v) return;
      l.muc = v;
      l.het = v ? Infinity : ac.currentTime + tau * 4; // đang tắt dần thì vẫn đặt nốt cho hết đoạn tắt
      for (const g of [l.kho, l.gui]) g.gain.setTargetAtTime(v, ac.currentTime, tau);
    },
    lich(toi) {
      for (;;) {
        const [e, l] = not_[i];
        const t = goc + vong * bai.dai + e[0];
        if (t >= toi) return;
        // Lỡ giờ (khung đứng lâu) thì bỏ, không dồn lại. Lớp đang tắt thì không tốn nút.
        if (t >= ac.currentTime - 0.05 && (l.muc > 0 || t < l.het)) dat(e, l, Math.max(t, ac.currentTime));
        if (++i === not_.length) { i = 0; vong += 1; }
      }
    },
    dong(giay = 1.5) {
      ra.gain.setTargetAtTime(0, ac.currentTime, giay / 4);
      for (const n of dang) n.stop(ac.currentTime + giay);
      const xong = () => { ra.disconnect(); cv.nha(); cat.disconnect(); };
      if (globalThis.setTimeout) setTimeout(xong, giay * 1000 + 100);
    },
  };
}

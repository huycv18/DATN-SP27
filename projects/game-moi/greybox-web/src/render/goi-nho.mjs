// Bộ hình nhẹ cho điện thoại (GD-151): gói theo vùng { tên hình: data URI }, muc (anh/nho/goi.json) là { gói: [tên hình] }.
export function taoGoiNho(muc, layGoi) {
  const cua = new Map(Object.entries(muc ?? {}).flatMap(([g, ds]) => ds.map((t) => [t, g])));
  return {
    co: cua.size > 0,
    /** Hứa ra data URI của hình, null khi hình không nằm trong gói nào (splash, logo, hoặc không có bộ nhẹ). */
    lay: (ten, nen) => (cua.has(ten) ? layGoi(`nho/${cua.get(ten)}`, nen).then((g) => g[ten]) : null),
  };
}

const UOC = 3e6; // byte, gói to nhất. Dùng khi máy chủ không cho biết cỡ thật

/** Hàng chờ tải gói hình (GD-216). sau: gói không bao giờ cần gấp. lay(tên) tải ngay: chỗ đang vẽ cần nó. lay(tên, true) là nạp nền: mỗi lúc một gói,
 *  đứng lại khi có gói cần ngay hay dung() (màn chờ đang che), theo thứ tự uuTien rồi thứ tự xin. Tải hỏng thử lại một lần. */
export function createHangGoi({ goi = (u, o) => fetch(u, o), uuTien = [], sau = [], dung = () => false, gio = () => performance.now(), ngu = (ms) => new Promise((xong) => { setTimeout(xong, ms); }) } = {}) {
  const co = new Map(); // tên -> việc
  const cho = []; // việc nền chưa chạy
  let chay = 0;
  let hen = false;
  const hang = (v) => { const i = uuTien.indexOf(v.ten); return i < 0 ? uuTien.length : i; };
  const taiMot = async (v) => {
    v.got = 0;
    const res = await goi(`anh/${v.ten}.json`, { cache: 'no-store', priority: v.gap ? 'high' : 'low' });
    if (!res.ok) throw new Error(`Không đọc được anh/${v.ten}.json (${res.status})`);
    if (!res.body?.getReader) return res.json();
    // Máy chủ nén thì content-length là cỡ nén, không so được với số byte đọc ra.
    v.tong = (!res.headers.get('content-encoding') && Number(res.headers.get('content-length'))) || UOC;
    const doc = res.body.getReader(), manh = [];
    for (let r = await doc.read(); !r.done; r = await doc.read()) { manh.push(r.value); v.got += r.value.length; }
    return new Response(new Blob(manh)).json();
  };
  const chayViec = (v) => {
    chay++;
    v.dangChay = true;
    taiMot(v).catch(() => ngu(1000).then(() => taiMot(v)))
      .then(v.xong, (err) => { co.delete(v.ten); v.hong(err); })
      .finally(() => { chay--; v.het = gio(); bom(); });
  };
  function bom() {
    if (hen || !cho.length) return;
    hen = true;
    ngu(0).then(() => {
      hen = false;
      if (!cho.length || chay) return; // gói đang chạy xong sẽ gọi lại
      cho.sort((a, b) => hang(a) - hang(b));
      // Gói trong uuTien là thứ màn chờ sắp cần, che cũng vẫn tải.
      if (hang(cho[0]) === uuTien.length && dung()) { hen = true; ngu(300).then(() => { hen = false; bom(); }); return; }
      chayViec(cho.shift());
    });
  }
  return {
    lay(ten, nen = false) {
      nen ||= sau.includes(ten);
      let v = co.get(ten);
      if (!v) {
        v = { ten, gap: !nen, got: 0, tong: UOC, het: null, dangChay: false };
        v.hua = new Promise((xong, hong) => { v.xong = xong; v.hong = hong; });
        co.set(ten, v);
        if (nen) { cho.push(v); bom(); } else chayViec(v);
      } else if (!nen && v.het === null) {
        v.gap = true;
        if (!v.dangChay) { cho.splice(cho.indexOf(v), 1); chayViec(v); }
      }
      return v.hua;
    },
    /** Phần byte đã về (0..1) của các gói đang cần ngay và gói trong uuTien, tính cả gói xong sau mốc tu. null là không chờ gói nào. */
    tienDo(tu = 0) {
      let got = 0, tong = 0;
      for (const v of co.values()) {
        if ((!v.gap && !uuTien.includes(v.ten)) || (v.het !== null && v.het < tu)) continue; // uuTien tính từ đầu, kẻo gói sau vào làm thanh đứng
        tong += v.tong;
        got += v.het === null ? Math.min(v.got, v.tong * 0.99) : v.tong;
      }
      return tong ? got / tong : null;
    },
  };
}

// Hàm dùng chung cho tools/: RNG có seed, phân vị, định dạng số kiểu Việt.
// mulberry32: cùng seed cho cùng chuỗi.
export function rngTu(seed) {
  let a = seed >>> 0;
  const r = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  r.int = (n) => Math.floor(r() * n);
  r.chon = (arr) => arr[Math.floor(r() * arr.length)];
  return r;
}

export const phanVi = (xs, p) => {
  if (!xs.length) return NaN;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.floor(p * s.length))];
};
export const tb = (xs) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : NaN);

// Số kiểu Việt: dấu phẩy thập phân.
export const vn = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace('.', ',') : '-');
export const pt = (x) => (Number.isFinite(x) ? `${Math.round(x * 100)}%` : '-');
export const soVn = (s) => Number(String(s).replace(',', '.'));

export const bangMd = (head, rows) => [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.join(' | ')} |`)].join('\n');

// Dòng nguồn của file kết quả: hash tham số (FNV-1a trên JSON), kèm giờ chạy trừ khi có cờ --khong-gio (để so hai lần chạy bằng diff).
export function dauChay(cfg) {
  let h = 0x811c9dc5;
  for (const ch of JSON.stringify(cfg)) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
  const hash = h.toString(16).padStart(8, '0');
  return process.argv.includes('--khong-gio') ? `hash tham số ${hash}` : `lúc ${new Date().toISOString()}, hash tham số ${hash}`;
}

// mulberry32, đúng mã ở mo-ta-greybox-web.md mục 8, để seed mẫu của bộ ghép map khớp từng ô.
// createRng(seed) trả về một hàm: r() ra số trong [0, 1). r.fork(key) ra luồng riêng,
// chỉ phụ thuộc seed gốc và key, không phụ thuộc luồng cha đã gọi bao nhiêu lần.

export function createRng(seed) {
  const root = seed >>> 0;
  let a = root;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t = t ^ (t + Math.imul(t ^ (t >>> 7), t | 61));
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  next.seed = root;
  next.next = next;
  next.range = (min, max) => min + next() * (max - min);
  next.int = (n) => Math.floor(next() * n);
  next.pick = (list) => list[Math.floor(next() * list.length)];
  next.fork = (key) => createRng(hashSeed(root, key));
  return next;
}

// FNV-1a trên seed và chuỗi key.
export function hashSeed(seed, key) {
  const text = `${seed >>> 0}:${key}`;
  let h = 0x811C9DC5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

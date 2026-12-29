// Gộp một nhóm module chỉ dùng chung với nhau thành một file, để gói không vượt trần 512 file của Artifact.
// Mỗi module thành một hàm chạy ngay, theo thứ tự ai được import thì chạy trước. Import ra ngoài nhóm đưa lên đầu file.
// shortcut: chỉ hiểu kiểu viết của src/ (import { a, b as c } trên một dòng, export đứng đầu dòng), gặp kiểu khác thì dừng, lúc đó dùng bộ đọc TypeScript như rut-gon.mjs.

/** ma: { 'ten.mjs': mã }, chinh: file mà bên ngoài import. Trả mã của file gộp, xuất đúng những tên chinh xuất. */
export function gopMa(ma, chinh) {
  const ngoai = new Map(); // đường dẫn ngoài nhóm -> tên biến
  const [xong, dangGop, khoi] = [new Map(), new Set(), []];
  const gop = (ten) => {
    if (xong.has(ten)) return;
    if (!(ten in ma)) throw new Error(`Gộp mã: không có ${ten}`);
    if (dangGop.has(ten)) throw new Error(`Gộp mã: ${ten} import vòng`);
    dangGop.add(ten);
    const xuat = [];
    const than = ma[ten]
      .replace(/^import \{([^}]*)\} from '([^']+)';/gm, (_, ds, tu) => {
        const lay = ds.trim().replace(/(\w+) as (\w+)/g, '$1: $2');
        if (/^\.\/[\w-]+\.mjs$/.test(tu)) { gop(tu.slice(2)); return `const { ${lay} } = ${`M${xong.get(tu.slice(2))}`};`; }
        if (!ngoai.has(tu)) ngoai.set(tu, `N${ngoai.size}`);
        return `const { ${lay} } = ${ngoai.get(tu)};`;
      })
      .replace(/^export \{([^}]*)\};/gm, (_, ds) => { xuat.push(...ds.split(',').map((t) => t.trim()).filter(Boolean)); return ''; })
      .replace(/^export ((?:const|let|class|function|async function) (\w+))/gm, (_, khai, t) => { xuat.push(t); return khai; });
    const la = /^(?:import|export)\b.*/m.exec(than);
    if (la) throw new Error(`Gộp mã: ${ten} có dòng chưa hiểu: ${la[0].slice(0, 80)}`);
    xong.set(ten, khoi.length);
    khoi.push(`const M${khoi.length} = (() => {\n${than}\nreturn { ${xuat.join(', ')} };\n})();`);
    if (ten === chinh) khoi.push(...xuat.map((t) => `export const ${t} = M${xong.get(ten)}.${t};`));
  };
  gop(chinh);
  const thua = Object.keys(ma).filter((t) => !xong.has(t));
  if (thua.length) throw new Error(`Gộp mã: không ai dùng ${thua.join(', ')}`);
  return [...[...ngoai].map(([tu, t]) => `import * as ${t} from '${tu}';`), ...khoi].join('\n');
}

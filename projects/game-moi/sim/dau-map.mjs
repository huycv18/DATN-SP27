// Dấu của dữ liệu và luật ghép map. Khác dấu trong sim/map-that.json nghĩa là bảng map của sim đã cũ.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const FILE = ['ban-giao/greybox-web/greybox-map.json', 'ban-giao/greybox-web/map-dang-a.json', 'greybox-web/src/map/ghep.mjs', 'greybox-web/src/map/ghep-dang.mjs'];
export const dauMap = () => { const h = createHash('sha1'); for (const f of FILE) h.update(readFileSync(new URL('../' + f, import.meta.url), 'utf8').replace(/\r/g, '')); return h.digest('hex').slice(0, 12); };

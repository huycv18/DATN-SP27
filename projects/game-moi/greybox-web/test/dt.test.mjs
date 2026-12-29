// Giao diện điện thoại (GD-154).
import { existsSync } from 'node:fs';
import { test, assert } from './khung.mjs';
import { MANH_DT } from '../src/ui/manh-dt.mjs';
import { KIEU_TUI } from '../src/ui/tui.mjs';

test('mảnh nào khai trong MANH_DT cũng có file, mảnh nào CSS túi gọi cũng được khai', () => {
  for (const t of MANH_DT) assert.ok(existsSync(new URL(`../anh/ui/${t}.webp`, import.meta.url)), t);
  for (const [, t] of KIEU_TUI.matchAll(/var\(--((?:dt-|sao-|huy-hieu-)[\w-]+)\)/g)) assert.ok(MANH_DT.includes(t), t);
});

// Bố cục ghép theo seed so với ghep() tham chiếu của cổng kiểm. Tách khỏi ghep-seed.test.mjs để chạy song song.
import { test, assert, docJson } from './khung.mjs';
import { ghep } from '../../tools/kiem-greybox.mjs';
import { ghepBoCuc } from '../src/map/ghep.mjs';

const data = docJson('../ban-giao/greybox-web/greybox-map.json');
const SO_SEED = 1000;
const cellsOf = (list) => list.map((c) => `${c.col},${c.row}:${c.chunkId}`).sort();
const refCells = (o) => Object.entries(o).map(([k, id]) => `${k}:${id}`).sort();

test('5 seed mẫu khớp từng ô, đúng số lần thử, đúng Beacon', () => {
  for (const ref of data.GeneratorSettings.ReferenceSeeds) {
    const got = ghepBoCuc(data, ref.Seed);
    assert.deepEqual(cellsOf(got.cells), ref.Cells.map((c) => `${c.GridPosition.join(',')}:${c.ChunkID}`).sort(), `seed ${ref.Seed}`);
    assert.equal(got.attempts, ref.Attempts, `seed ${ref.Seed} số lần thử`);
    assert.deepEqual(got.beaconMarkerIds, ref.BeaconMarkerIDs, `seed ${ref.Seed} Beacon`);
  }
});

test('1000 seed khớp ghep() tham chiếu, dưới 1% dùng map dự phòng', () => {
  let fallback = 0;
  let firstTry = 0;
  let attempts = 0;
  const distinct = new Set();
  for (let seed = 1; seed <= SO_SEED; seed++) {
    const want = ghep(data, seed);
    const got = ghepBoCuc(data, seed);
    if (!want) { assert.equal(got, null, `seed ${seed}`); fallback++; continue; }
    assert.deepEqual(cellsOf(got.cells), refCells(want.o), `seed ${seed}`);
    assert.deepEqual([got.attempts, got.beaconMarkerIds], [want.lan, want.beacon], `seed ${seed}`);
    attempts += got.attempts;
    if (got.attempts === 1) firstTry++;
    distinct.add(cellsOf(got.cells).join());
  }
  assert.ok(fallback < SO_SEED * 0.01, `${fallback} seed dùng map dự phòng`);
  console.log(`            đạt ngay ${(firstTry / SO_SEED * 100).toFixed(0)}%, trung bình ${(attempts / (SO_SEED - fallback)).toFixed(2)} lần, dự phòng ${fallback}, ${distinct.size} bố cục khác nhau`);
});

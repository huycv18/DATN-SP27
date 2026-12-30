import { test, assert } from './khung.mjs';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('gói riêng chạy dưới thư mục con, giữ gói gốc và từ chối ghi đè', () => {
  const thu = mkdtempSync(join(tmpdir(), 'novent-'));
  try {
    const vao = join(thu, 'gom'), ra = join(thu, 'choi');
    const ma = join(thu, 'goi-rieng.mjs');
    copyFileSync(new URL('../artifact/goi-rieng.mjs', import.meta.url), ma);
    mkdirSync(join(thu, 'rieng'));
    mkdirSync(join(vao, 'vo'), { recursive: true });
    mkdirSync(join(vao, 'src'));
    const goc = `<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Novent</title>
<meta name="claude:search" content="Bản thử">
</head>
<script type="module" src="vo/vo.mjs"></script>
<script type="module" src="src/main.mjs"></script>`;
    writeFileSync(join(vao, 'index.html'), goc);
    writeFileSync(join(vao, '.gom'), '');
    writeFileSync(join(vao, 'vo/vo.mjs'), 'vo');
    writeFileSync(join(vao, 'src/main.mjs'), 'main');
    for (const n of [32, 180, 512]) writeFileSync(join(thu, 'rieng', `icon-${n}.png`), String(n));

    const chay = () => spawnSync(process.execPath, [ma, vao, ra], {
      encoding: 'utf8', env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
    });
    const doc = (p) => readFileSync(join(ra, p), 'utf8');
    const kq = chay();
    assert.equal(kq.status, 0, kq.stderr);
    const html = doc('index.html');
    assert.doesNotMatch(html, /claude:search|vo\/vo.mjs/);
    assert.ok(html.indexOf('NOVENT_DIA_CHI = location.search') < html.indexOf('src/main.mjs'));
    for (const [ten, noi] of Object.entries({
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      'apple-mobile-web-app-capable': 'yes', 'mobile-web-app-capable': 'yes',
      'apple-mobile-web-app-status-bar-style': 'black-translucent',
      'apple-mobile-web-app-title': 'The Novent', 'theme-color': '#000', robots: 'noindex,nofollow',
    })) assert.ok(html.includes(`<meta name="${ten}" content="${noi}">`));
    assert.ok(html.includes('<link rel="manifest" href="manifest.webmanifest">'));
    assert.ok(html.includes('<link rel="apple-touch-icon" href="icon-180.png">'));
    const manifest = JSON.parse(doc('manifest.webmanifest'));
    assert.deepEqual(manifest, {
      name: 'The Novent', short_name: 'The Novent', lang: 'vi',
      display: 'fullscreen', display_override: ['fullscreen', 'standalone'],
      orientation: 'landscape', start_url: './', scope: './',
      background_color: '#000', theme_color: '#000',
      icons: [
        { src: 'icon-180.png', sizes: '180x180', type: 'image/png' },
        { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    });
    const gocWeb = 'https://test.invalid/DATN-SP27/choi/';
    for (const p of [manifest.start_url, manifest.scope, ...manifest.icons.map((i) => i.src)]) {
      assert.equal(new URL(p, gocWeb).href, gocWeb + p.replace(/^\.\//, ''));
    }
    assert.ok(html.includes('sizes="32x32" href="icon-32.png"'));
    assert.equal(doc('icon-32.png'), '32');
    assert.equal(doc('icon-180.png'), '180');
    assert.equal(doc('icon-512.png'), '512');
    assert.equal(doc('src/main.mjs'), 'main');
    assert.equal(doc('vo/vo.mjs'), 'vo');
    assert.ok(!existsSync(join(ra, '.gom')));
    assert.equal(readFileSync(join(vao, 'index.html'), 'utf8'), goc);
    assert.ok(existsSync(join(vao, '.gom')));
    assert.ok(!existsSync(join(vao, 'manifest.webmanifest')));
    const dai = Buffer.byteLength(html + doc('manifest.webmanifest') + '32180512mainvo');
    assert.ok(kq.stdout.includes(`7 file, ${dai} byte`));
    writeFileSync(join(ra, 'index.html'), 'cũ');
    const lai = chay();
    assert.notEqual(lai.status, 0);
    assert.match(lai.stderr, /không ghi đè/);
    assert.equal(doc('index.html'), 'cũ');
  } finally {
    rmSync(thu, { recursive: true, force: true });
  }
});

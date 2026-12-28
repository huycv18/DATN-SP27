// Mở Edge ẩn và điều khiển qua DevTools, dùng cho nén âm và kiểm trang nghe thử. Mỗi lần mở là một hồ sơ tạm riêng.
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EXE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
const ngu = (ms) => new Promise((xong) => { setTimeout(xong, ms); });

/** them: cờ thêm cho trình duyệt, ví dụ tắt đồ họa 3D. */
export async function moEdge(rong = 1280, cao = 900, them = []) {
  const exe = EXE.find((f) => existsSync(f));
  if (!exe) throw new Error('Không thấy Edge hay Chrome');
  const hoSo = mkdtempSync(join(tmpdir(), 'novent-am-'));
  // Hỏi hệ thống một cổng trống: trước đây tính từ số tiến trình, hai script trùng cổng thì tắt nhầm Edge của nhau.
  const cong = await new Promise((xong) => { const s = createServer().listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => xong(port)); }); });
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const p = spawn(exe, ['--headless=new', '--disable-extensions', '--disable-sync', `--remote-debugging-port=${cong}`, `--user-data-dir=${hoSo}`, `--window-size=${rong},${cao}`, '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=CalculateNativeWinOcclusion', '--no-first-run', ...them, 'about:blank'], { stdio: 'ignore', env });
  let trang;
  for (let i = 0; i < 50 && !trang; i++) {
    await ngu(300);
    trang = await fetch(`http://127.0.0.1:${cong}/json`).then((r) => r.json()).then((d) => d.find((x) => x.type === 'page')).catch(() => null);
  }
  if (!trang) { p.kill(); throw new Error('Edge không mở được'); }
  const ws = new WebSocket(trang.webSocketDebuggerUrl);
  await new Promise((xong) => { ws.onopen = xong; });
  const cho = {};
  let so = 0;
  ws.onmessage = (e) => { const m = JSON.parse(e.data); cho[m.id]?.(m); };
  const lenh = (method, params = {}) => new Promise((xong, hong) => {
    cho[++so] = (m) => (m.error ? hong(new Error(m.error.message)) : xong(m.result));
    ws.send(JSON.stringify({ id: so, method, params }));
  });
  return {
    lenh, ngu, pid: p.pid,
    async toi(url) { await lenh('Page.navigate', { url }); await ngu(700); },
    async chay(expression) {
      const r = await lenh('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    },
    async bam(x, y) { for (const type of ['mousePressed', 'mouseReleased']) await lenh('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); },
    async chup() { return Buffer.from((await lenh('Page.captureScreenshot', { format: 'png' })).data, 'base64'); },
    async dong() {
      await Promise.race([lenh('Browser.close').catch(() => {}), ngu(1500)]);
      p.kill();
      await ngu(400);
      try { rmSync(hoSo, { recursive: true, force: true }); } catch { /* Edge còn giữ file thì để hệ thống dọn thư mục tạm */ }
    },
  };
}

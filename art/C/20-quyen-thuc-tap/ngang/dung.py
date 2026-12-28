"""Dựng quyển Visual Research & Design Foundation, A4 ngang.
python -X utf8 dung.py [số trang...]  ->  quyen.html, the-novent-a4-ngang.pdf, xem/tNN.jpg. Có số trang thì chỉ dựng thử các trang đó vào xem/thu.pdf cho nhanh."""
import importlib, re, subprocess, sys
from pathlib import Path

import pymupdf

import khung as K

for m in ("phan1", "phan2", "phan3"):
    (K.O / f"{m}.py").exists() and importlib.import_module(m)
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
KIEM = """<script>document.fonts.ready.then(()=>{const l=[];document.querySelectorAll('section').forEach(s=>{const n=s.id;
s.querySelectorAll('.o').forEach(e=>{if(e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2)l.push(n+' tràn '+Math.round((e.scrollHeight-e.clientHeight)/3.78)+'mm: '+e.textContent.trim().slice(0,36))});
s.querySelectorAll('.im').forEach(e=>{if(e.clientHeight<45)l.push(n+' hình quá thấp '+e.clientHeight)})
s.querySelectorAll('img').forEach(e=>{if(!e.naturalWidth)l.push(n+' mất ảnh '+e.src)})});
const d=document.createElement('pre');d.id='kiem';d.textContent=l.join('\\n');d.style.display='none';document.body.append(d)})</script>"""
chon = [int(x) for x in sys.argv[1:]]
ten = "xem/thu" if chon else "quyen"
trang = [K.TRANG[i - 1].replace('"anh/', '"../anh/').replace('"../../12', '"../../../12') for i in chon] if chon else K.TRANG
(K.O / f"{ten}.html").write_text(f'<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>THE NOVENT - Visual Research & Design Foundation</title><style>{K.CSS}</style></head><body>{"".join(trang)}{KIEM}</body></html>', encoding="utf-8")
lenh = [CHROME, "--headless", "--disable-gpu", "--allow-file-access-from-files", "--virtual-time-budget=9000"]
url, pdf = (K.O / f"{ten}.html").as_uri(), K.O / ("xem/thu.pdf" if chon else "the-novent-a4-ngang.pdf")
a = subprocess.Popen(lenh + [f"--user-data-dir={K.O / 'xem/c1'}", "--dump-dom", url], stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
b = subprocess.Popen(lenh + [f"--user-data-dir={K.O / 'xem/c2'}", "--no-pdf-header-footer", f"--print-to-pdf={pdf}", url], stderr=subprocess.DEVNULL)
dom = a.communicate(timeout=90)[0].decode("utf-8", "ignore"); b.wait(90)
print(re.search(r'<pre id="kiem"[^>]*>(.*?)</pre>', dom, re.S)[1] or "Không trang nào tràn, đủ ảnh")
d = pymupdf.open(pdf)
assert len(d) == len(trang), (len(d), len(trang))
assert all(abs(p.rect.width / 72 * 25.4 - 297) < 1 and abs(p.rect.height / 72 * 25.4 - 210) < 1 for p in d)
(K.O / "xem").mkdir(exist_ok=True)
for n, i in enumerate(chon or range(1, len(d) + 1)):
    d[n].get_pixmap(dpi=110).save(K.O / f"xem/t{i:02d}.jpg", jpg_quality=82)
print(len(d), "trang", round(pdf.stat().st_size / 1e6), "MB")

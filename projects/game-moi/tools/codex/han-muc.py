"""Phần trăm hạn mức Codex đã dùng: số lớn nhất của khung 5 giờ và khung tuần, đọc từ nhật ký phiên mới nhất trên máy. Khung đã hết giờ tính là 0.
python -X utf8 han-muc.py            -> 26
python -X utf8 han-muc.py --chi-tiet -> kèm giờ mở lại"""
import json, re, sys, time
from pathlib import Path

ds = sorted((Path.home() / ".codex/sessions").glob("*/*/*/*.jsonl"), key=lambda p: p.stat().st_mtime, reverse=True)[:25]
moi = None  # (giờ ghi, rate_limits)
for f in ds:
    for dong in reversed(f.read_text("utf8", "replace").splitlines()):
        if '"used_percent"' not in dong: continue
        try: o = json.loads(dong)
        except ValueError: continue
        r = (o.get("payload") or {}).get("rate_limits")
        if not r or r.get("limit_id") not in (None, "codex"): continue
        if moi is None or o.get("timestamp", "") > moi[0]: moi = (o.get("timestamp", ""), r)
        break
if moi is None: print("?"); sys.exit(2)
khung = [k for k in (moi[1].get("primary"), moi[1].get("secondary")) if k]
con = [(k["used_percent"] if k.get("resets_at", 0) > time.time() else 0, k["window_minutes"], k.get("resets_at", 0)) for k in khung]
print(round(max(c[0] for c in con)))
if "--chi-tiet" in sys.argv:
    for p, phut, mo in con: print(f"khung {phut // 60} giờ: {p:.0f}%, mở lại {time.strftime('%d/%m %H:%M', time.localtime(mo))}")

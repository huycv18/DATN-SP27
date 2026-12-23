# -*- coding: utf-8 -*-
"""Kiểm skill vietnamese-hmr sau mỗi lần cập nhật: link nội bộ trỏ đúng file, script tìm đúng reference.

Chạy: python -X utf8 -I scripts/kiem_skill.py   (từ thư mục skill). Thoát 1 nếu có lỗi.
"""
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LINK_RE = re.compile(r"\]\(([^)#\s]+)(?:#[^)]*)?\)")
loi = []

for md in [ROOT / "SKILL.md", *ROOT.joinpath("references").rglob("*.md")]:
    for target in LINK_RE.findall(md.read_text(encoding="utf-8")):
        if "://" in target or target.startswith("mailto:"):
            continue
        if not (md.parent / target).exists():
            loi.append(f"link hỏng: {md.relative_to(ROOT)} -> {target}")

lenh = [
    ["scripts/patterns.py", "1"],
    ["scripts/validate_copy.py", "--list-rules"],
]
for args in lenh:
    r = subprocess.run([sys.executable, "-X", "utf8", "-I", *args], cwd=ROOT,
                       capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0 or not r.stdout.strip():
        loi.append(f"script lỗi: {' '.join(args)}: {r.stderr.strip()[:200]}")
    elif args[0].endswith("validate_copy.py") and "HUY001" not in r.stdout:
        loi.append("validate_copy.py không nạp luật HUY001")

for d in ("—", "–"):
    if d in (ROOT / "SKILL.md").read_text(encoding="utf-8").split("## Bước 1")[1]:
        loi.append(f"SKILL.md có gạch dài {d} ngoài mục luật")

print("\n".join(loi) if loi else "OK: link, script và luật HUY001 đều ổn")
sys.exit(1 if loi else 0)

"""Tu kiem skill ahy-ux-ui-game: link trong SKILL.md ton tai, du 9 reference, khong gach dai,
validate_wireframe.py chay qua tren wireframe-kit.svg.

Chay: python -X utf8 -I scripts/tu_kiem.py  (tu thu muc skill). In OK hoac danh sach loi, ma thoat 1 khi loi.
"""
import pathlib
import re
import subprocess
import sys

GOC = pathlib.Path(__file__).resolve().parent.parent
loi = []

skill = (GOC / "SKILL.md").read_text(encoding="utf-8")
if not skill.startswith("---\nname: ahy-ux-ui-game\n"):
    loi.append("SKILL.md: frontmatter sai ten")
for link in re.findall(r"\]\(([^)#]+)\)", skill):
    if not (GOC / link).exists() and not (GOC / (link + ".md")).exists():
        loi.append(f"SKILL.md: link hong {link}")

refs = sorted(p.name for p in (GOC / "references").glob("[1-9]-*.md"))
if len(refs) != 9:
    loi.append(f"references: can 9 file 1-9, co {len(refs)}: {refs}")

# link cheo giua cac reference phai tro toi file co that
ten_ref = {p.name for p in (GOC / "references").glob("*.md")}
for p in (GOC / "references").glob("*.md"):
    for ten in set(re.findall(r"\b([1-9]-[a-z0-9-]+\.md)\b", p.read_text(encoding="utf-8"))):
        if ten not in ten_ref:
            loi.append(f"{p.name}: nhac toi {ten} khong ton tai")

# licenses/ giu nguyen van ban goc; script goc giu nguyen ma
for p in list(GOC.rglob("*.md")) + list(GOC.rglob("*.svg")):
    if "licenses" in p.parts:
        continue
    t = p.read_text(encoding="utf-8")
    n = t.count("—") + t.count("–")
    if n:
        loi.append(f"{p.relative_to(GOC)}: {n} gach dai")

r = subprocess.run([sys.executable, "-X", "utf8", "-I", str(GOC / "scripts" / "validate_wireframe.py"),
                    str(GOC / "templates" / "wireframe-kit.svg")],
                   cwd=GOC, capture_output=True, text=True, encoding="utf-8")
if r.returncode != 0:
    loi.append(f"validate_wireframe.py tren wireframe-kit.svg: ma thoat {r.returncode}: {(r.stdout + r.stderr).strip()[-300:]}")

if loi:
    print("\n".join(loi))
    sys.exit(1)
print("OK")

"""Chạy design.audit từng trang. python -B -X utf8 soat.py [file.figcraft]"""
from collections import Counter
from fig import *
def lenh(vao, *ds):
    f = TAM / "soat.json"; f.write_text(json.dumps([dict(command=c, params=p) for c, p in ds]), "utf8"); r = subprocess.run([str(CLI), "--no-system-fonts", "run", "--in", str(vao), "--out", str(TAM / "soat.figcraft"), str(f)], capture_output=True, text=True, encoding="utf8", timeout=300); assert not r.returncode, r.stdout[:600] + r.stderr[-400:]; return [json.loads(x)["result"] for x in r.stdout.splitlines()]
if __name__ == "__main__":
    v = Path(sys.argv[1]) if sys.argv[1:] else TAM / "v2-t1.figcraft"; ds = lenh(v, ("page.list", {}))[0]
    for p in ds if isinstance(ds, list) else ds["pages"]:
        a = lenh(v, ("page.select", dict(id=p["id"])), ("design.audit", dict(scope="page")))[1]; print("##", p["name"], "điểm", a["score"], a["counts"], a["byRule"], a["nodes"], "lớp")
        for muc in ("high", "medium"):
            for (r, m), n in Counter((q["rule"], q["message"][:150]) for q in a["findings"] if q["severity"] == muc).most_common(9): print(f"  {muc} x{n} {r}: {m}", "|", next(q["path"] for q in a["findings"] if q["rule"] == r and q["message"][:150] == m)[-110:])
    # khung biến thể phải ôm đủ mọi biến thể, hai biến thể cách nhau ít nhất 16 px
    p = [p for p in (ds if isinstance(ds, list) else ds["pages"]) if p["name"].startswith("0")][0]; M = json.loads((TAM / "ma.json").read_text("utf8")); print("## Khung biến thể")
    for t, i in M.items():
        n = lenh(v, ("page.select", dict(id=p["id"])), ("node.get", dict(id=i, depth=1)))[1] if "/" not in t else {}; con = [c for c in n.get("children", []) if "=" in c["name"]]
        if not con: continue
        le = min(min(c["x"], c["y"], n["width"] - c["x"] - c["width"], n["height"] - c["y"] - c["height"]) for c in con); khe = min((max(a["x"] - b["x"] - b["width"], b["x"] - a["x"] - a["width"], a["y"] - b["y"] - b["height"], b["y"] - a["y"] - a["height"]) for k, a in enumerate(con) for b in con[:k]), default=99); print(f"  {'ĐẠT' if le >= 12 and khe >= 16 else 'CHẬT'} {t}: {len(con)} biến thể, lề {le:.0f}, khe {khe:.0f}")

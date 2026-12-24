"""Commit đúng hình và khai báo của một vùng, chừa việc dở của phiên khác trong bang-anh.json. Đang giữ khóa xuất mới chạy. python -B -X utf8 commit_vung.py VG3 "lời commit"
Nhiều cảnh vừa xuất cùng lượt thì ghi liền nhau, cách bằng dấu phẩy: chúng dùng chung hình nên phải vào một commit. """
import json, subprocess as sp, sys
from pathlib import Path
from dua_vao_game import xep_canh
G = Path(__file__).resolve().parents[3]; A = "projects/game-moi/greybox-web/anh/"; ma, loi = sys.argv[1].split(","), sys.argv[2]
g = lambda *a, i=None: sp.run(["git", *a], cwd=G, capture_output=True, check=True, input=i).stdout
def doc(p): raw = g("show", f"HEAD:{p}").decode("utf8"); d = json.loads(raw); return d, next(i for i in (1, 2, 4, None) if json.dumps(d, ensure_ascii=False, indent=i).strip() == raw.replace("\r\n", "\n").strip())
assert not g("diff", "--cached", "--name-only").strip(), "chỉ mục đang có đồ của phiên khác"
h, c1 = doc(A + "bang-anh.json"); k0, c2 = doc(A + "canh/mon/kich-co.json"); w = json.loads((G / A / "bang-anh.json").read_text("utf8")); k1 = json.loads((G / A / "canh/mon/kich-co.json").read_text("utf8"))
moi = {k: v for k, v in w["images"].items() if v.get("room") in ma}; cu = {k for k, v in h["images"].items() if v.get("room") in ma}; assert not (thieu := set(ma) - {v["room"] for v in moi.values()}), f"{thieu} chưa xuất"
h["images"] = {k: v for k, v in h["images"].items() if k not in cu} | moi
for u, ds in w["use"].items():      # canh:wake cho ngoài trời, mỗi phòng trạm một khóa riêng
    co_ = [k for k in ds if k in moi]
    if co_ or set(h["use"].get(u, [])) & cu: h["use"][u] = [k for k in h["use"].get(u, []) if k not in cu] + co_
hinh = sorted({v["file"] for v in moi.values()}); mon = {f.split("/")[-1].rsplit("-", 1)[0] for f in hinh}; k0 |= {k: v for k, v in k1.items() if k in mon}
dung = {v[f] for v in h["images"].values() for f in ("file", "top", "side") if v.get(f)}; co = set(g("ls-tree", "-r", "--name-only", "-z", "HEAD", A).decode("utf8").split("\0"))
doi = {f.split("/")[-1].rsplit("-", 1)[0]: f for f in hinh}      # món đã đổi tranh: vùng khác cùng dùng cũng trỏ sang file mới, như trên đĩa
for k, v in h["images"].items():
    if v.get("file") and A + v["file"] not in co | {A + f for f in hinh} or v.get("file") and not (G / A / v["file"]).exists(): assert k in w["images"], k; h["images"][k] = w["images"][k]
dung = {v[f] for v in h["images"].values() for f in ("file", "top", "side") if v.get(f)}; them = [A + f for f in sorted(dung) if A + f not in co]; bo = [p for p in co if p.startswith((A + "canh/mon/", *(A + f"canh/{m}/" for m in ma))) and p.endswith(".webp") and p[len(A):] not in dung and not (G / p).exists()]
h = xep_canh(h); canh = [A + f"canh/{r}.json" for r in set(ma) | {v["room"] for v in h["images"].values() if v.get("file", "").startswith("canh/mon/")} if (G / A / f"canh/{r}.json").exists()]
g("add", "--", *them, *canh); [g("rm", "-q", "--cached", "--", p) for p in bo]
for p, d, i in ((A + "bang-anh.json", h, c1), (A + "canh/mon/kich-co.json", k0, c2)): s = g("hash-object", "-w", "--stdin", i=(json.dumps(d, ensure_ascii=False, indent=i) + "\n").encode("utf8")).decode().strip(); g("update-index", "--cacheinfo", f"100644,{s},{p}")
g("commit", "-q", "-m", loi, "-m", "Co-Authored-By: Claude <noreply@anthropic.com>")
t = json.loads(g("show", f"HEAD:{A}bang-anh.json")); co = set(g("ls-tree", "-r", "--name-only", "-z", "HEAD", A).decode("utf8").split("\0")); thieu = [f for v in t["images"].values() for x in ("file", "top", "side") if (f := v.get(x)) and A + f not in co]
print(g("log", "--oneline", "-1").decode("utf8").strip(), "| hình thêm", len(them), "bỏ", len(bo), "| HEAD thiếu", thieu[:5])

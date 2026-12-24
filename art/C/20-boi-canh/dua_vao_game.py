"""ART-68: chờ khóa xuất, xuất vùng vào game, kiểm, commit đúng phần của vùng đó, trả khóa. Chạy nền: python -B -X utf8 dua_vao_game.py VG2 VG4
bang-anh.json thường có dòng phiên khác đang làm dở, nên commit bản ghép: bản đã commit cộng riêng dòng của vùng này. File trong thư mục làm việc giữ nguyên."""
import json, shutil, subprocess, sys, time
from pathlib import Path

GOC = Path(__file__).resolve().parents[3]
GAME = GOC / "projects/game-moi"
ANH = "projects/game-moi/greybox-web/anh"
KHOA = Path("C:/Users/Public/gpt-hang-doi/khoa-xuat")
NODE = "C:/Program Files/nodejs/node.exe"
git = lambda *a, **k: subprocess.run(["git", *a], cwd=GOC, capture_output=True, check=True, **k).stdout


def giu():
    for _ in range(240):
        try:
            KHOA.mkdir()
            (KHOA / "ai").write_text("art-trang-bi\n")
            return
        except FileExistsError:
            time.sleep(10)
    sys.exit("chờ khóa quá 40 phút")


def xep_canh(bang, canh=None):
    """Xếp như tools/gop-anh.mjs, vì đó cũng là thứ tự vẽ: hình ngoài cảnh trước, rồi từng cảnh theo tên file. Trong một cảnh giữ nguyên thứ tự."""
    canh = {p.stem for p in (GOC / ANH / "canh").glob("*.json")} if canh is None else canh
    khoa = lambda k: f"{c}.json" if (c := k.split("|")[0]) in canh else ""
    return {**bang, "images": {k: bang["images"][k] for k in sorted(bang["images"], key=khoa)}, "use": {n: sorted(ds, key=khoa) for n, ds in bang["use"].items()}}


def ghep_bang(cu, moi, ma, canh=None):
    """Bản đã commit cộng dòng của các vùng `ma` ở bản đang có."""
    cua = lambda k: k.split("|")[0] in ma
    ra = {**cu, "images": {**{k: v for k, v in cu["images"].items() if not cua(k)}, **{k: v for k, v in moi["images"].items() if cua(k)}}}
    ra["use"] = {n: [k for k in moi["use"].get(n, ds) if k in ra["images"]] if any(cua(k) for k in [*ds, *moi["use"].get(n, [])]) else ds for n, ds in {**{n: [] for n in moi["use"] if any(cua(k) for k in moi["use"][n])}, **cu["use"]}.items()}
    return xep_canh(ra, canh)


def main(ma):
    giu()
    try:
        chi_commit = "--chi-commit" in ma  # đã xuất và kiểm đạt, chỉ còn commit
        ma = [m for m in ma if m != "--chi-commit"]
        if "C1" in ma and not chi_commit:  # bản tách lớp dựng bằng tach_c1.py
            shutil.copy2(GOC / "file-craft/PhotoCraft/canh-khoi/C1-tach.pcraft", GOC / "file-craft/PhotoCraft/canh/C1.pcraft")
        for m in [m for m in ma if m.startswith("VG") and not chi_commit]:
            subprocess.run([sys.executable, "-B", "-X", "utf8", "ghep_vung.py", m], cwd=Path(__file__).parent, check=True)
        for m in [] if chi_commit else ma:
            r = subprocess.run([NODE, "tools/canh/kiem-vung.mjs", m], cwd=GAME, capture_output=True, text=True, encoding="utf8")
            print(m, "\n".join(d for d in r.stdout.split("\n") if d.startswith(("RỚT", "ĐẠT  ", "HỎNG", "  "))), r.stderr[-300:], flush=True)
            for i in (1, 2, 3):
                shutil.copy2(Path.home() / f"AppData/Local/Temp/novent-kiem/{m}-{i}.jpg", Path(__file__).parent / "vung/khung-that")
        moi = json.loads((GOC / ANH / "bang-anh.json").read_text("utf8"))
        bang = ghep_bang(json.loads(git("show", f"HEAD:{ANH}/bang-anh.json")), moi, ma)
        file = {v["file"] for k, v in bang["images"].items() if k.split("|")[0] in ma}
        assert file and all((GOC / ANH / f).exists() for f in file)
        kc = json.loads((GOC / ANH / "canh/mon/kich-co.json").read_text("utf8"))
        la = [f for f in git("diff", "--cached", "--name-only").decode().split("\n") if f and not any(f"/canh/{m}/" in f or f.endswith(f"/canh/{m}.json") for m in ma)]
        assert not la, f"vùng chờ commit đang có việc của phiên khác: {la[:3]}"
        git("add", *[f"{ANH}/{f}" for f in sorted(file)], *[f"{ANH}/canh/{m}.json" for m in ma])
        cu_kc = json.loads(git("show", f"HEAD:{ANH}/canh/mon/kich-co.json"))
        ten = {Path(f).name for f in file}
        cu_kc.update({k: v for k, v in kc.items() if v["file"] in ten})
        for duong, noi in ((f"{ANH}/bang-anh.json", bang), (f"{ANH}/canh/mon/kich-co.json", cu_kc)):
            h = git("hash-object", "-w", "--stdin", input=(json.dumps(noi, ensure_ascii=False, indent=1) + "\n").encode()).decode().strip()
            git("update-index", "--cacheinfo", f"100644,{h},{duong}")
        # hình cũ của vùng này không còn ai dùng thì bỏ khỏi commit
        con = {f"{ANH}/{v['file']}" for v in bang["images"].values() if v.get("file")}
        tien = tuple(f"{ANH}/canh/mon/{m.lower()}-" if m.startswith("VG") else f"{ANH}/canh/{m}/" for m in ma)
        for f in git("ls-files", f"{ANH}/canh").decode().split("\n"):
            if f.startswith(tien) and f not in con:
                git("rm", "-q", "--cached", f)
        git("commit", "-q", "-m", f"Bối cảnh: {', '.join(ma)} dựng bằng tranh của Art (ART-68)\n\nCo-Authored-By: Claude <noreply@anthropic.com>")
        co = set(git("ls-tree", "-r", "--name-only", "HEAD", ANH).decode().split("\n"))
        b = json.loads(git("show", f"HEAD:{ANH}/bang-anh.json"))["images"]
        print("commit", git("log", "--oneline", "-1").decode().strip(), "| trỏ thiếu:", [k for k, v in b.items() if v.get("file") and f"{ANH}/{v['file']}" not in co][:4])
    finally:
        (KHOA / "ai").unlink(missing_ok=True)
        KHOA.rmdir()


if __name__ == "__main__":
    a = {"images": {"X|1": 1, "VG2|1": 1}, "use": {"w": ["X|1", "VG2|1"], "z": ["X|1"]}}
    q = ghep_bang(a, {"images": {"X|1": 9, "VG2|2": 2, "Y|1": 3}, "use": {"w": ["Y|1", "VG2|2", "X|1"], "z": []}}, ["VG2"], {"VG2", "X"})
    assert q == {"images": {"X|1": 1, "VG2|2": 2}, "use": {"w": ["VG2|2", "X|1"], "z": ["X|1"]}} and list(q["images"]) == ["VG2|2", "X|1"], q
    q = xep_canh({"images": {"VG2|b": 1, "than": 1, "VG10|a": 1, "VG2|a": 1}, "use": {"w": ["VG2|b", "VG10|a", "VG2|a"]}}, {"VG2", "VG10"})
    assert list(q["images"]) == ["than", "VG10|a", "VG2|b", "VG2|a"] and q["use"]["w"] == ["VG10|a", "VG2|b", "VG2|a"], q
    main(sys.argv[1:])

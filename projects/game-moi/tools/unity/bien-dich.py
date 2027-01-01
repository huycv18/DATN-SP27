"""Biên dịch mã C# của một worktree The-Novent mà không mở Unity (GD-223).

  python -X utf8 projects/game-moi/tools/unity/bien-dich.py F:/wt/u102      chỉ module có sửa so với feat/web-164-port và module dùng nó
  python -X utf8 projects/game-moi/tools/unity/bien-dich.py F:/wt/u102 het  mọi module

Mượn tham số và thư viện của lần Unity biên dịch gần nhất ở F:/The-Novent, chỉ đọc. Kết quả để ở thư mục tạm.
Không chạy test, không kiểm prefab và scene. Module (asmdef) mới thì phải để Unity biên dịch một lần trước.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path

NHA = Path("F:/The-Novent")
UNITY = Path("C:/Program Files/Unity/Hub/Editor/6000.3.15f1/Editor/Data")


def main(cay, het):
    dag = max((NHA / "Library/Bee/artifacts").glob("*E.dag"), key=lambda p: p.stat().st_mtime)
    thu_muc = {json.loads(p.read_text("utf-8-sig"))["name"]: p.parent for p in (cay / "Assets/_Project").rglob("*.asmdef")}
    rsp, thieu = {}, []
    for ten in thu_muc:
        p = dag / f"{ten}.rsp"
        if p.exists(): rsp[ten] = p.read_text("utf-8-sig").splitlines()
        else: thieu.append(ten)
    can = {t: {m for d in ds if d.startswith("-r:") for m in re.findall(r"/(Novent[\w.]*)\.ref\.dll", d) if m in rsp} for t, ds in rsp.items()}

    def nguon(ten):
        khac = [d for d in thu_muc.values() if d != thu_muc[ten] and thu_muc[ten] in d.parents]
        return [f for f in thu_muc[ten].rglob("*.cs") if not any(d in f.parents for d in khac)]

    lam = set(rsp)
    if not het:
        git = lambda *a: subprocess.run(["git", "-C", str(cay), *a], capture_output=True, text=True, encoding="utf-8", check=True).stdout.split("\n")
        sua = {cay / d for d in git("diff", "--name-only", "feat/web-164-port") + git("ls-files", "-o", "--exclude-standard") if d.endswith(".cs")}
        lam = {t for t in rsp if any(thu_muc[t] in f.parents and not any(d in f.parents for d in thu_muc.values() if thu_muc[t] in d.parents) for f in sua)}
        while moi := {t for t in rsp if can[t] & lam} - lam: lam |= moi
    ra, xong, loi = Path(tempfile.mkdtemp(prefix="bien-dich-")), set(), 0
    while cho := lam - xong:
        ten = sorted(t for t in cho if not (can[t] & lam) - xong)[0]
        dong = []
        for d in rsp[ten]:
            if not d.startswith("-") and d.strip('"').endswith(".cs") or d.startswith(("-out:", "-refout:", "-analyzer:", "-additionalfile:", "/additionalfile:")): continue
            m = re.search(r"/(Novent[\w.]*)\.ref\.dll", d)
            dong.append(f'-r:"{ra / m[1]}.ref.dll"' if m and m[1] in xong else d)
        dong += [f'-out:"{ra / ten}.dll"', f'-refout:"{ra / ten}.ref.dll"'] + [f'"{f}"' for f in nguon(ten)]
        (ra / f"{ten}.rsp").write_text("\n".join(dong), "utf-8")
        k = subprocess.run([str(UNITY / "NetCoreRuntime/dotnet.exe"), str(UNITY / "DotNetSdkRoslyn/csc.dll"), "-noconfig", f"@{ra / ten}.rsp"], cwd=NHA, capture_output=True, text=True, encoding="utf-8", errors="replace")
        xong.add(ten)
        bao = [d for d in (k.stdout + k.stderr).splitlines() if ": error" in d or d.startswith("error")]
        if k.returncode:
            loi += 1
            print(f"HỎNG {ten}", *(bao or [k.stdout[-800:] + k.stderr[-800:]])[:15], sep="\n  ")
            break  # module sau dựa vào module này
    if thieu: print("Chưa kiểm, Unity chưa biên dịch lần nào:", ", ".join(thieu))
    print(f"{len(xong)}/{len(lam)} module, {loi} hỏng" if lam else "Không module nào có sửa")
    return 1 if loi or thieu else 0


sys.exit(main(Path(sys.argv[1]).resolve(), sys.argv[2:] == ["het"]))

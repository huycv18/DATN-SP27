"""Hàng chờ việc cho Codex và Gemini, chạy không tốn token Claude (Lead 2026-12-31: công việc chạy xuyên suốt, không ngắt quãng).

  python -X utf8 hang_cho.py chay      chạy mãi: còn hạn mức thì nhận việc, hết thì lưu phần dở và chờ làm mới rồi tự chạy tiếp
  python -X utf8 hang_cho.py xem       in trạng thái
  python -X utf8 hang_cho.py tu-kiem   phép kiểm nhỏ

Giao việc: đặt một file .md vào <KHO>/cho/, tên file là tên việc, chạy theo thứ tự tên. Đầu file:
  ai: codex | gemini
  thu_muc: F:/wt/ten-viec      nơi đứng làm việc
  ghi: co | khong              chỉ codex được ghi, và chỉ trong F:/wt hoặc KHO/nhap
  ---
  đề bài tự đứng được
Kết quả ở <KHO>/xong/<tên>/tra-loi.md. Hỏng 3 lần thì sang <KHO>/hong/. Không việc nào tự commit, Claude soát rồi mới dùng.
"""
import json, os, re, shutil, socket, subprocess, sys, threading, time
from pathlib import Path

NHA = Path(__file__).resolve().parent
GOC = NHA.parents[3]
KHO = Path(os.environ.get("HANG_CHO", Path.home() / "the-novent-luu-tru/hang-cho"))
DUNG, TIET = 90, 70  # phần trăm đã dùng: mức dừng, mức sang model tiết kiệm (Lead 2026-12-29)
MODEL = {"codex": ("gpt-6.2-sol", "gpt-6-luna"), "gemini": ("gemini-helium-high", "gemini-helium-low")}
RAM_MB = 800
LUAT = ("Bạn là thợ làm đúng một việc dưới đây, không phải quản lý. Không commit, không push, không cài gì, không dùng mạng, "
        "không sửa ngoài thư mục đang đứng. Không chắc thì nói không chắc. Kết thúc bằng báo cáo ngắn tiếng Việt: đã làm gì, "
        "đã kiểm gì và kết quả, còn gì chưa làm.\n\n")


def lenh(ds, cho=60, **k):
    return subprocess.run(ds, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=cho, stdin=subprocess.DEVNULL, **k)


def tim_gemini():
    return str(next((Path.home() / "AppData/Local/Microsoft/WinGet/Packages").glob("Google.Anti*/agy.exe")))


def tim_codex():
    bash = shutil.which("bash", path=r"C:\Program Files\Git\bin") or "bash"
    p = lenh([bash, ".claude/skills/gpt-bridge/scripts/find-codex.sh"], cwd=GOC).stdout.strip().splitlines()[-1]
    return re.sub(r"^/([a-zA-Z])/", r"\1:/", p)  # script trả đường dẫn kiểu Git Bash


def doc_gemini(chu):
    """Phần trăm đã dùng từ `agy usage`, lấy khung căng nhất. Không đọc được thì None."""
    con = [int(x) for x in re.findall(r"Remaining\s+(\d+)%", chu)]
    return 100 - min(con) if con else None


def da_dung(ai):
    try:
        if ai == "gemini":
            return doc_gemini(lenh([tim_gemini(), "usage"]).stdout)
        s = lenh([sys.executable, "-X", "utf8", str(NHA.parent / "codex/han-muc.py")]).stdout.split()
        return int(s[0]) if s and s[0].isdigit() else None
    except (OSError, StopIteration, IndexError, subprocess.TimeoutExpired):
        return None


def doc_de(chu):
    dau, sep, de = chu.replace("\r\n", "\n").partition("\n---\n")
    v = dict(re.findall(r"^(\w+):\s*(.+?)\s*$", dau, re.M))
    if not sep or v.get("ai") not in MODEL or not v.get("thu_muc") or not de.strip():
        raise ValueError("thiếu ai, thu_muc, dòng --- hoặc đề")
    d = Path(v["thu_muc"]).resolve()
    ghi = v.get("ghi") == "co"
    if ghi and (v["ai"] != "codex" or not any(g in d.parents for g in (Path("F:/wt").resolve(), (KHO / "nhap").resolve()))):
        raise ValueError("chỉ codex được ghi, và chỉ trong F:/wt hoặc KHO/nhap")
    return v["ai"], d, ghi, de.strip()


def ram():
    s = lenh(["powershell", "-NoProfile", "-Command", "[int]((Get-CimInstance Win32_OperatingSystem).FreePhysicalMemory/1KB)"]).stdout.strip()
    return int(s) if s.isdigit() else 0


def chay_viec(f, ai, d, ghi, de):
    """Trả về 'xong', 'het' (hết hạn mức, để lại hàng chờ) hoặc 'hong'."""
    o = KHO / "dang" / f.stem
    o.mkdir(parents=True, exist_ok=True)
    ra, log = o / "tra-loi.md", o / "nhat-ky.log"
    cu = log.read_text("utf-8", "replace") if log.exists() else ""
    phien = re.search(r"session id: *([0-9a-f-]{36})", cu, re.I) if ai == "codex" else None
    muc = da_dung(ai)
    model = MODEL[ai][1 if muc is not None and muc >= TIET else 0]
    if ai == "codex":
        c = [tim_codex(), "exec", "-C", str(d), "--skip-git-repo-check", "-s", "workspace-write" if ghi else "read-only", "-m", model,
             "-c", "model_reasoning_effort=medium", "--color", "never", "-o", str(ra)] + (["resume", phien[1]] if phien else []) + ["-"]
    else:
        de = "Chỉ dùng công cụ đọc file có sẵn, đọc từng file một. Không chạy lệnh terminal, lệnh đó bị chặn và làm hỏng cả việc.\n\n" + de
        ten = [x.relative_to(d).as_posix() for x in sorted(d.rglob("*")) if x.is_file()][:200]  # nó không liệt kê được thư mục
        de += f"\n\nFile trong {d.as_posix()}:\n" + "\n".join(ten)
        c = [tim_gemini(), "--mode", "plan", "--sandbox", "--model", model, "--print-timeout", "1200s"]
    vao = "Làm tiếp việc đang dở theo đúng đề ở trên, rồi viết báo cáo." if phien else LUAT + de
    if ai == "gemini" and ra.exists() and ra.stat().st_size:
        (o / "phan-do.md").write_bytes(ra.read_bytes())
        vao += "\n\nLần trước dừng giữa chừng vì hết hạn mức, phần đã viết:\n" + ra.read_text("utf-8", "replace")
    with open(log, "a", encoding="utf-8") as l, open(ra if ai == "gemini" else log, "w" if ai == "gemini" else "a", encoding="utf-8") as so:
        l.write(f"\n== {time.strftime('%d/%m %H:%M')} {ai} {model}, đã dùng {muc}%\n"); l.flush()
        p = subprocess.Popen(c, cwd=d, stdin=subprocess.PIPE, stdout=so, stderr=l, text=True, encoding="utf-8")
        p.stdin.write(vao); p.stdin.close()
        t0 = time.time()
        while p.poll() is None:
            time.sleep(3 if time.time() - t0 < 60 else 30)
            het = time.time() - t0 > 60 and (da_dung(ai) or 0) >= DUNG
            if p.poll() is not None:  # xong đúng lúc đang dò hạn mức
                break
            if het or time.time() - t0 > 3600:
                subprocess.run(["taskkill", "/F", "/T", "/PID", str(p.pid)], capture_output=True)
                p.wait()
                return "het" if het else "hong"
    if p.returncode == 0 and ra.exists() and ra.stat().st_size:
        return "xong"
    moi = log.read_text("utf-8", "replace")[len(cu):]
    return "het" if re.search(r"hit your usage limit|quota (exceeded|exhausted)|exceeded your .{0,20}quota|RESOURCE_EXHAUSTED", moi, re.I) or (da_dung(ai) or 0) >= DUNG else "hong"


def viec(ai, chi_doc=False):
    for f in sorted((KHO / "cho").glob("*.md")):
        try:
            v = doc_de(f.read_text("utf-8"))
        except (ValueError, OSError) as e:
            (KHO / "hong" / (f.stem + ".ly-do.txt")).write_text(str(e), "utf-8")
            shutil.move(f, KHO / "hong" / f.name)
            continue
        if v[0] == ai and not (chi_doc and v[2]):
            return f, v
    return None


def mot_luot(ai):
    """Làm một việc của ai nếu có và còn hạn mức. Trả về True khi vừa làm xong một việc."""
    x = viec(ai)
    if not x:
        return False
    muc = da_dung(ai)
    if muc is None or muc >= DUNG or ram() < RAM_MB:
        return False
    if muc >= TIET:  # model tiết kiệm bỏ dở cả hai việc viết mã ngày 2027-01-01, nên việc ghi file đợi hạn mức mới
        x = viec(ai, chi_doc=True)
        if not x:
            return False
    f, v = x
    try:
        kq = chay_viec(f, *v)
    except Exception as e:  # thư mục mất, không mở được công cụ: tính là một lần hỏng, không chặn việc sau mãi
        with open(KHO / "loi.log", "a", encoding="utf-8") as l:
            l.write(f"{time.ctime()} {f.stem} {e!r}\n")
        kq = "hong"
    if kq == "het":
        return False
    o = KHO / "dang" / f.stem
    o.mkdir(parents=True, exist_ok=True)
    if kq == "hong":
        n = o / "so-lan-hong"
        lan = int(n.read_text()) + 1 if n.exists() else 1
        n.write_text(str(lan))
        if lan < 3:
            return False
    shutil.move(f, o / "de.md")
    dich = KHO / ("xong" if kq == "xong" else "hong") / f.stem
    if dich.exists():
        dich = dich.with_name(dich.name + time.strftime("-%m%d-%H%M%S"))
    shutil.move(o, dich)
    return True


def trang_thai():
    ten = lambda t: sorted(p.stem if p.is_file() else p.name for p in (KHO / t).iterdir())
    d = [f"# Trạng thái máy, tự ghi lúc {time.strftime('%Y-%m-%d %H:%M')}", ""]
    for ai in MODEL:
        m = da_dung(ai)
        d.append(f"- {ai}: " + ("không đọc được hạn mức" if m is None else f"đã dùng {m}%" + (", đang nghỉ chờ làm mới" if m >= DUNG else "")))
    for t, chu in (("cho", "Đang chờ hoặc đang làm"), ("xong", "Xong, chờ Claude soát"), ("hong", "Hỏng, cần người xem")):
        d.append(f"- {chu}: {', '.join(ten(t)) or 'không có'}")
    for r in (GOC, Path("F:/The-Novent")):
        if r.exists():
            g = lambda *a: lenh(["git", "-C", str(r), *a]).stdout.strip()
            d += ["", f"## {r.name}: nhánh {g('branch', '--show-current')}", "", "```", g("log", "--all", "--since=3 days ago", "-15", "--format=%h %ad %s (%D)", "--date=format:%d/%m %H:%M"), "", g("worktree", "list"), "```"]
    (KHO / "TRANG-THAI.md").write_text("\n".join(d) + "\n", "utf-8")
    return "\n".join(d)


def vong(ai):
    while True:
        try:
            lam = mot_luot(ai)
        except Exception as e:  # một việc lỗi không được làm chết cả hàng chờ
            with open(KHO / "loi.log", "a", encoding="utf-8") as l:
                l.write(f"{time.ctime()} {ai} {e!r}\n")
            lam = False
        time.sleep(2 if lam else 60)


def tu_kiem():
    assert doc_gemini("Gemini Models\tWeekly Limit Remaining\t85%\t2027") == 15 and doc_gemini("") is None
    assert doc_gemini("Remaining 85%\nRemaining 4%") == 96
    assert doc_de("ai: gemini\nthu_muc: F:/x\n---\nđọc")[0::3] == ("gemini", "đọc")
    assert doc_de("ai: codex\nthu_muc: F:/wt/a\nghi: co\n---\nlàm")[2] is True
    for sai in ("ai: codex\nthu_muc: F:/The-Novent\nghi: co\n---\nx", "ai: gemini\nthu_muc: F:/wt/a\nghi: co\n---\nx",
                "ai: codex\nthu_muc: F:/wt/../The-Novent\nghi: co\n---\nx", "ai: codex\nthu_muc: F:/wt/a\nthiếu gạch"):
        try:
            doc_de(sai)
        except ValueError:
            continue
        raise AssertionError(sai)
    print("đạt")


if __name__ == "__main__":
    for t in ("cho", "dang", "xong", "hong", "nhap"):
        (KHO / t).mkdir(parents=True, exist_ok=True)
    cd = sys.argv[1] if len(sys.argv) > 1 else "xem"
    if cd == "tu-kiem":
        tu_kiem()
    elif cd == "xem":
        print(trang_thai())
    elif cd == "chay":
        khoa = socket.socket()
        try:
            khoa.bind(("127.0.0.1", 47813))
        except OSError:
            sys.exit("hàng chờ đang chạy rồi")
        for ai in MODEL:
            threading.Thread(target=vong, args=(ai,), daemon=True).start()
        while True:
            try:
                trang_thai()
            except Exception as e:
                print(e, flush=True)
            time.sleep(600)
    else:
        sys.exit(__doc__)

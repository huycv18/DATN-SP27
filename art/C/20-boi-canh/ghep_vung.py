"""ART-68: đưa bảng đặt hình (dat-vung.json) vào file cảnh của vùng và kho món. python -B -X utf8 ghep_vung.py VG2
Kho: file-craft/PhotoCraft/canh/mon/<tên>.pcraft, bản lật thêm đuôi -l. File vùng: đặt hình thu nhỏ đúng tâm, đúng bề ngang, tên lớp bắt đầu bằng mã trong kho.
Giữ khoa-xuat trước khi chạy: máy chủ Demo tự xuất khi thấy file mới. Muốn đổi cỡ một món thì xóa file của nó trong kho.
Luôn dựng từ bản gốc cất ở goc-canh/, nên chạy lại không chồng hình. Nhóm Hướng dẫn giữ nguyên."""
import json, shutil, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
from PIL import Image

import dat_vung as V

D = V.D
CANH = V.GOC / "file-craft/PhotoCraft/canh"
CLI = str(Path.home() / "AppData/Local/Programs/ArtCraft/PhotoCraft/photocraft-cli.exe")
NHOM = {"L2": "L2 Gần", "L3": "L3 Giữa", "L4": "L4 Xa"}
RONG = {"L2": 1100, "L3": 1000, "L4": 1000}  # px bề ngang của hình trong kho. L3, L4 mờ sương nên khỏi giữ đủ nét
RIENG = {"vg2-nen-cao-2": 970, "vg2-nen-cao-bac": 970, "vg4-nen-tuong": 1400, "vg1-nen-man": 1140, "vg1-cum-man-cua": 850, "vg1-cum-gian-pin": 860, "vg1-cum-gian-pin-trai": 650, "vg1-cum-gian-pin-phai": 650}  # tấm nền đứng ở L2 cần nét hơn, cụm nhỏ thì khỏi thừa px

LO = 0      # px được đặt hẳn ra ngoài giấy, file phủ cả map mới cần


def chay(*l):
    r = subprocess.run([CLI, *map(str, l)], capture_output=True, text=True, encoding="utf8")
    assert r.returncode == 0, r.stderr[-900:]
    return r.stdout


def chia(goc, lenh, ra, t, moi_dot=160):
    """Dòng lệnh Windows dài tối đa 32767 ký tự: chạy từng đợt, đợt sau chọn lại lớp vừa đặt cuối để giữ thứ tự trên dưới."""
    vao, dau, i, n = goc, [], 0, 0
    while i < len(lenh):
        j = i + moi_dot
        j += 4 * (lenh[j:j + 2] == ["--cmd", "layer.setProps"])     # đặt hình và đặt tên phải cùng đợt
        dot, cuoi, i, n = lenh[i:j], j >= len(lenh), j, n + 1
        dich = ra if cuoi else t / f"dot-{n}.pcraft"
        chay("run", vao, *dau, *dot, "--out", dich)
        if not cuoi:
            ten = next(json.loads(v)["name"] for v in reversed(dot) if '"name"' in v)
            lop = next(l for g in json.loads(chay("info", dich))["layers"] for l in g.get("children", []) if l["name"] == ten)
            vao, dau = dich, ["--cmd", "layer.select", "--params", json.dumps({"layer": lop["id"]})]


def main(ma):
    goc = D / "goc-canh" / f"{ma}.pcraft"
    if not goc.exists():
        goc.parent.mkdir(exist_ok=True)
        shutil.copy2(CANH / f"{ma}.pcraft", goc)
    ds = json.loads(V.BANGD.read_text("utf8"))[ma]["mon"]
    _, _, tam, _, px = V.vung(ma)
    info = json.loads(chay("info", goc))
    rong, cao = info["width"], info["height"]
    moc = next(l for l in info["layers"][0]["children"] if l["name"].startswith("Mốc"))
    # điểm trên giấy = mốc + (màn u - màn u của mốc) x px
    gx, gz = (float(v.replace(",", ".")) for v in moc["name"].split(" ")[1].split(";"))
    m0 = np.array(V.man(gx, gz))
    mp = np.array(moc["bounds"][:2]) + 12
    (CANH / "mon").mkdir(exist_ok=True)
    kho, lenh = {}, []
    with tempfile.TemporaryDirectory() as t:
        for nhom in ("L4", "L3", "L2"):
            g = next(l for l in info["layers"] if l["name"] == NHOM[nhom])
            lenh += ["--cmd", "layer.select", "--params", json.dumps({"layer": g["children"][0]["id"]})]
            for i, (ten, lop, x, z, be, lat) in enumerate([d for d in ds if d[1] == nhom], 1):
                m = f"{ten}{'-l' if lat else ''}"
                if m not in kho:
                    im = Image.open(D / "vung/cat" / f"{ten}.png").convert("RGBA")
                    im = im.transpose(Image.FLIP_LEFT_RIGHT) if lat else im
                    r = RIENG.get(ten) or (900 if "-nen-" in ten else max(RONG[d[1]] for d in ds if d[0] == ten))  # tấm nền trải rộng, phóng to nhiều nên giữ nhẹ
                    im = im.resize((min(r, im.width), round(im.height * min(r, im.width) / im.width)), Image.LANCZOS)
                    im.save(Path(t) / f"{m}.png")
                    f = CANH / "mon" / f"{m}.pcraft"
                    # cùng một ảnh lưu hai lần ra hai mã băm, vùng đã xuất sẽ trỏ vào file không còn: chỉ ghi khi tranh mới hơn
                    if not f.exists() or ten.startswith(ma.lower()) and (D / "vung/cat" / f"{ten}.png").stat().st_mtime > f.stat().st_mtime:
                        f.unlink(missing_ok=True)
                        chay("convert", Path(t) / f"{m}.png", f)
                    kho[m] = im
                im = kho[m]
                w = round(be * px)
                nho = Path(t) / f"{m}-{w}.png"
                if not nho.exists():
                    im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(nho)
                c = mp + (np.array(V.man(x, z)) - m0) * px
                assert -w / 2 - LO < c[0] < rong + w / 2 + LO and -w / 2 - LO < c[1] < cao + w / 2 + LO, (m, c)  # lố mép giấy vẫn được, PhotoCraft giữ đủ hình
                lenh += ["--cmd", "file.placeEmbedded", "--params", json.dumps({"path": str(nho), "scale": 100, "smartObject": False, "center": [float(c[0]), float(c[1])]}),
                         "--cmd", "layer.setProps", "--params", json.dumps({"name": f"{m} {nhom}-{i}"})]
        ra = Path(t) / f"{ma}.pcraft"
        chia(goc, lenh, ra, Path(t))
        moi = json.loads(chay("info", ra))
        for nhom in NHOM:
            g = next(l for l in moi["layers"] if l["name"] == NHOM[nhom])
            n = [l["name"] for l in g["children"] if l["visible"]]
            assert len(n) == sum(d[1] == nhom for d in ds), (nhom, n)
        shutil.copy2(ra, CANH / f"{ma}.pcraft")
    print(ma, len(ds), "hình,", len(kho), "món trong kho,", f"{(CANH / f'{ma}.pcraft').stat().st_size / 1e6:.0f} MB")


if __name__ == "__main__":
    main(sys.argv[1])

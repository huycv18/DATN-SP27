"""ART-53 nhóm C: tách bốn Driftlife từ bộ trạng thái ở driftlife/trang-thai (chỉ đọc) thành hình tạm cho Demo web.
Gọi lại các hàm dựng trong dung.py bên đó nhưng chặn chỗ ghi tờ, nên nhánh kia có bản mới thì chạy lại là ra hình mới.
python -X utf8 tach_driftlife.py -> greybox-web/anh/tam-concept/C/*.webp, khai-bao-C.json, to-kiem-C.png"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
sys.dont_write_bytecode = True
C = Path(__file__).resolve().parent; NGUON = C.parent / "16-concept-art-v2/driftlife/trang-thai"; ANH = C.parents[2] / "projects/game-moi/greybox-web/anh"; RA = ANH / "tam-concept/C"
sys.path.insert(0, str(NGUON))
import dung                                                                                              # noqa: E402

U, LE = 216, 4                                                                                           # px mỗi u, mép trong suốt
# mã, hàm dựng, r va chạm (CreatureStats.csv), khóa dáng của flee và attack
LOAI = (("DL-G01", "driftmoth", .4, "bay-di", None), ("DL-G02", "skitter_ray", .5, "luot-chay", None), ("DL-G04", "sting_krill", .35, None, "bao-lao-can"), ("DL-G05", "arc_eel", .7, None, "bao-lao-can"))
TEN = {"DL-G01": "Driftmoth", "DL-G02": "Skitter Ray", "DL-G04": "Sting Krill", "DL-G05": "Arc Eel"}
TT = ("drift", "alert", "flee", "attack", "stasis", "dead")


def cac_dang(ham):
    """Sáu cột của tờ trạng thái: danh sách (khóa, ảnh, lệch x, lệch y, tham số)."""
    kq = []; dung.to_loai = lambda tep, ten, phu, cot, *_: kq.extend(c[5] for c in cot); getattr(dung, ham)(); return kq


def dat(manh):
    """Ghép các mảnh ở 216 px mỗi u lên khung to, tâm khung là trọng tâm hình."""
    to = Image.new("RGBA", (4 * U, 4 * U)); s = 2 * U
    for _, im, lx, ly, m in manh: q = dung.co(im, m["k"] * U); to.alpha_composite(q, (round(s + lx * U * 1.15 - q.width / 2), round(s + ly * U - q.height / 2)))
    a = np.asarray(to).copy(); a[a[..., 3] < 10] = 0; to = Image.fromarray(a); w = a[..., 3].astype(float)
    y, x = np.mgrid[:to.height, :to.width]; return to.transform(to.size, Image.AFFINE, (1, 0, round((w * x).sum() / w.sum()) - s, 0, 1, round((w * y).sum() / w.sum()) - s))


def tach():
    RA.mkdir(parents=True, exist_ok=True); hinh, bang, use = {}, {}, {}
    for ma, ham, r, chay, don in LOAI:
        cot = cac_dang(ham); tim = {p[0]: p for c in cot for p in c}; o = {"drift": [tim["binh-thuong"]], "alert": [tim["canh-giac"]], "stasis": [tim["te-liet"]], "dead": [p for p in cot[5] if p[0] != "khay"]}
        if chay: o["flee"] = [tim[chay]]
        if don: o["attack"] = [tim[don]]
        if ma == "DL-G05": o["attack2"] = [tim["bao-phong-dien"]]                                             # phóng điện quanh thân, bản đỏ, chỉ Arc Eel có
        o = {t: dat(m) for t, m in o.items()}; s = 2 * U; b = [im.getbbox() for im in o.values()]
        ban = [-(-(max(max(s - q[i], q[i + 2] - s) for q in b) + LE) // 2) * 2 for i in (0, 1)]             # nửa khung chung cả loài, nên đổi trạng thái không giật
        for t, im in o.items():
            im = im.crop((s - ban[0], s - ban[1], s + ban[0], s + ban[1])); ten = f"{ma}_{t}"; im.save(RA / f"{ten}.webp", quality=90, method=6); hinh[ma, t] = im
        for t in (*TT, "attack2"):
            f = t if t in o else "alert" if t == "flee" else None                                          # thiếu hình bỏ chạy thì dùng tạm hình cảnh giác
            if f: bang[f"{ma}_{t}"] = {"type": "sprite", "file": f"tam-concept/C/{ma}_{f}.webp", "pxPerU": U, "anchorUp": ban[1], "base": {"r": r}, **({} if t == "drift" else {"state": t}), "nguon": f"art/C/16-concept-art-v2/driftlife/trang-thai/gen, {ham}"}
        use[ma] = [n for n in bang if n.startswith(ma)]
    (RA / "khai-bao-C.json").write_text(json.dumps({"images": bang, "use": use}, ensure_ascii=False, indent=2) + "\n", "utf8"); return hinh, bang


def kiem(hinh, bang):
    for (ma, t), im in hinh.items():
        w, h = im.size; a = np.asarray(im.getchannel("A")); assert w % 4 == h % 4 == 0 and not (a[:LE].any() or a[-LE:].any() or a[:, :LE].any() or a[:, -LE:].any()), (ma, t)
        assert im.size == hinh[ma, "drift"].size and bang[f"{ma}_{t}"]["anchorUp"] * 2 == h
        y, x = np.mgrid[:h, :w]; e = np.hypot((a * x).sum() / a.sum() - w / 2, (a * y).sum() / a.sum() - h / 2) / U; assert e < .02, (ma, t, e)
    nang = {f.name: f.stat().st_size for f in RA.iterdir()}; tong = sum(nang.values()); assert tong < 1.5e6; print(len(hinh), "hình,", round(tong / 1024), "KB,", {m: hinh[m, "drift"].size for m in TEN}); return tong


def to_kiem(hinh, tong):
    """Ba dải: 108 px mỗi u và 83 px mỗi u (camera xa) trên nền game, rồi hai loài nhỏ nhất ở 83 px trên nền sáng."""
    f = dung.f; to = Image.new("RGB", (1920, 1080), "#1E2345"); d = ImageDraw.Draw(to); d.text((40, 14), "Nhóm C. Bốn Driftlife cho Demo web, cỡ thật ở hai khoảng cách camera", font=f(28, True), fill="#F3EFE6"); d.text((1880, 24), "Hình tạm, từ concept AI", font=f(18), fill="#BEBCD8", anchor="ra")
    nen = Image.open(C.parent / "16-concept-art-v2/vanh-dai/canh-v1-1.png").convert("RGB").resize((1920, 1080), Image.LANCZOS).crop((40, 700, 1880, 1072)); viet = Image.open(C.parent / "16-concept-art-v2/nhan-vat/dang/viet-bay-1.png").convert("RGBA"); viet = viet.crop(viet.getbbox())
    dan = lambda q, x, y: to.paste(q, (round(x - q.width / 2), round(y - q.height / 2)), q); y = 92
    for i, t in enumerate(TT): d.text((430 + i * 270, 74), t, font=f(18, True), fill="#F3EFE6", anchor="mm")
    for px, cao in ((108, (80, 112, 80, 134)), (83, (62, 88, 62, 104))):
        to.paste(nen.resize((1920, sum(cao)), Image.LANCZOS), (0, y)); to.paste("#1E2345", (0, y, 190, y + sum(cao))); q = dung.co(viet, px / viet.height); dan(q, 262, y + 8 + px / 2); d.text((262, y + px + 12), f"Việt 1 u, {px} px", font=f(15), fill="#F3EFE6", anchor="ma")
        for ma, h in zip(TEN, cao):
            d.text((24, y + h // 2 - 20), TEN[ma], font=f(19, True), fill="#F3EFE6"); d.text((24, y + h // 2 + 4), f"{ma}, {px} px mỗi u", font=f(14), fill="#BEBCD8")
            for i, t in enumerate(TT):
                if (ma, t) in hinh: dan(dung.co(hinh[ma, t], px / U), 430 + i * 270, y + h / 2)
                else: d.text((430 + i * 270, y + h // 2), "không có đòn" if t == "attack" else "không có hình, tạm alert", font=f(15), fill="#F3EFE6", anchor="mm")
            y += h
        y += 8
    to.paste((232, 230, 225), (0, y, 1920, y + 150)); d.text((24, y + 62), "Nền sáng, 83 px", font=f(17, True), fill="#1E2345")
    for j, ma in enumerate(("DL-G01", "DL-G04")):
        for i, t in enumerate(TT):
            if (ma, t) in hinh: dan(dung.co(hinh[ma, t], 83 / U), 430 + i * 270, y + 38 + j * 74)
    d.text((40, 1048), f"Không có hình flee của Sting Krill và Arc Eel, theo AIProfile.csv hai loài này không bỏ chạy. {len(hinh)} hình, {tong / 1024:.0f} KB. Mỗi loài một khung chung, tâm hình là tâm con vật.", font=f(17), fill="#BEBCD8"); to.save(C / "to-kiem-C.png")


if __name__ == "__main__":
    h, b = tach(); to_kiem(h, kiem(h, b))

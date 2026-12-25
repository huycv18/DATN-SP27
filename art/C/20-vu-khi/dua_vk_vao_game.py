"""ART-69: chép hình vũ khí từ 19-file-ve/vat-pham/xuat vào Demo, sửa khai báo, ghi file bàn giao, đưa vào vùng chờ commit (chỉ dòng của mình). Người chạy giữ khóa xuất và tự commit.
python -B -X utf8 dua_vk_vao_game.py"""
import json
import shutil
import subprocess
from pathlib import Path

H = Path(__file__).resolve().parent
GOC = H.parents[2]
VP = GOC / "art/C/19-file-ve/vat-pham"
ANH = "projects/game-moi/greybox-web/anh"
B = "tam-concept/B"
GIAO = GOC / "projects/game-moi/ban-giao/art/vu-khi-bac-1.md"
SO = json.loads((VP / "vu-khi-b1.json").read_text("utf8"))
CU = {"TOL-601": .40, "TOL-602": .35, "TOL-603": .72, "TOL-604": .45, "TOL-605": .45, "TOL-606": .45, "TOL-401": .35}  # cạnh dài bộ cũ, 17-demo-web/nhom_b.py
B2 = [m for m in CU if m != "TOL-401"]  # Bộ kích nguồn không có bậc 2
so = lambda v: str(v).replace(".", ",")


def sua(ds, nguon):
    """Đổi khai báo bảy món, chèn hình rời ngay sau món của nó."""
    ra = {}
    for k, v in ds.items():
        if k in SO and k not in CU or k.endswith("_b2_icon"):
            continue
        if k in CU:
            v = {**v, "anchorUp": SO[k]["anchorUp"]}
        ma = k.removesuffix("_icon")
        if nguon and ma in CU:
            v = {**v, "nguon": f"C/20-vu-khi/bay-mon/{ma}.png"}
        ra[k] = v
        if k == f"{ma}_icon" and ma in B2:  # gop-anh.mjs đổi thành icons["TOL-60x_b2"]
            ra[f"{ma}_b2_icon"] = {"file": f"{B}/{ma}_b2_icon.webp", "type": "icon", "nguon": f"C/20-vu-khi/bac-2/{ma}_b2.png"}
        if k in CU:
            for r in (r for r in SO if r.startswith(k + "_")):
                ra[r] = {"file": f"{B}/{r}.webp", "type": "sprite", "pxPerU": 216, "anchorUp": SO[r].get("anchorUp", SO[r]["co"][1] // 2), "huong": "trai", **({"nguon": f"C/20-vu-khi/bay-mon/{ma}.png"} if nguon else {})}
    return ra


def sua_icon(ds):
    """Bảng icons: bậc 2 nằm ngay sau bậc 1."""
    ra = {}
    for k, v in ds.items():
        if not k.endswith("_b2"):
            ra[k] = v
        if k in B2:
            ra[f"{k}_b2"] = f"{B}/{k}_b2_icon.webp"
    return ra


def ghi(p, d):
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", "utf8", newline="\n")


def git(*a, **k):
    return subprocess.run(["git", *a], cwd=GOC, check=True, capture_output=True, **k).stdout


if __name__ == "__main__":
    assert not git("diff", "--cached", "--name-only").strip(), "vùng chờ commit đang có việc của phiên khác"
    ten = [*SO, *[f"{m}_icon" for m in CU], "BPR-111", "BPR-112"]
    for t in ten:
        shutil.copy2(VP / "xuat" / f"{t}.webp", GOC / ANH / B / f"{t}.webp")
    for m in B2:
        shutil.copy2(H / "bac-2" / f"{m}_b2_icon.webp", GOC / ANH / B)
    ten += [f"{m}_b2_icon" for m in B2]
    kb, ba = GOC / ANH / B / "khai-bao-B.json", GOC / ANH / "bang-anh.json"
    d = json.loads(kb.read_text("utf8"))
    khoa = "images" if "images" in d else None
    ghi(kb, {**d, khoa: sua(d[khoa], True)} if khoa else sua(d, True))
    d = json.loads(ba.read_text("utf8"))
    ghi(ba, {**d, "images": sua(d["images"], False), "icons": sua_icon(d["icons"])})
    bang = "\n".join(f"| {m} {SO[m]['ten']} | {so(CU[m])} | {so(SO[m]['dai_u'])} | {so(SO[m]['cao_u'])} | {so(-SO[m]['dau_nong_u'])} | {SO[m]['nam_sau_phan_tram'][0]} / {SO[m]['nam_sau_phan_tram'][1]} | "
                     + (f"{SO[m]['nam_truoc_phan_tram'][0]} / {SO[m]['nam_truoc_phan_tram'][1]} | {so(SO[m]['nam_truoc_u'][0])} / {so(SO[m]['nam_truoc_u'][1])} |" if SO[m]["nam_truoc_phan_tram"] else "không, xách một tay | không |") for m in CU)
    t = SO["TOL-606_dia"]["tam_u"]
    bac2 = "\n".join(f"| {m} {SO[m]['ten']} | `{m}_icon.webp` | `{m}_b2_icon.webp` | `{m}_b2` |" for m in B2)
    GIAO.write_text(f"""# Vũ khí bậc 1, dáng mới (ART-69)

Bảy món Lead chốt 2026-12-25. Chỉ có hình vũ khí rời, dáng tay cầm đang hoãn. File này do `art/C/20-vu-khi/dua_vk_vao_game.py` ghi, đừng sửa tay.

Mọi hình 216 px mỗi u, nòng quay trái và chúc xuống 14 độ (Bộ kích nguồn đứng thẳng), giống bộ cũ. **Giữa ảnh là đúng chỗ tay sau nắm**, cả ngang lẫn dọc.

| Món | Cạnh dài cũ (u) | Dài mới (u) | Cao mới (u) | Từ tay sau tới đầu nòng (u) | Tay sau, % rộng / % cao | Tay trước, % rộng / % cao | Tay trước tính từ tay sau, x / y (u) |
|---|---|---|---|---|---|---|---|
{bang}

- Phần trăm tính trên hình đã cắt sát, gốc góc trên bên trái. x âm là về phía nòng, y dương là xuống dưới.
- Điểm bắt đầu của tia trong `dung-cu.mjs` đang là 0,36 u trước tay. Dáng mới dài hơn nên tia mọc ra giữa thân súng, cần lấy theo cột "tới đầu nòng" cộng 0,1 u code đang đẩy hình ra trước.

## Hình rời

| Hình | Dùng làm gì | Cách đặt |
|---|---|---|
| `TOL-606_dia` | Đĩa cưa đủ vòng, 16 răng, để quay | Tâm đĩa cách tay sau {so(t[0])} u ngang, {so(t[1])} u dọc |
| `TOL-606_than` | Thân cưa không có đĩa, cùng khung với `TOL-606` | Vẽ đĩa trước, đè thân này lên |
| `TOL-602_kim` | Kim bắn ra của Stasis Gun | Tâm ảnh là tâm kim, mũi quay trái, chúc 14 độ |

`TOL-606` vẫn có sẵn đĩa đứng yên, nên chưa làm quay thì không phải sửa gì.

## Icon bậc 2 (ART-75)

Món nào trong `EquipmentLevelStats.csv` đang ở Level 2 thì lấy icon có đuôi `_b2`, Level 1 lấy icon cũ. Chỉ có icon, món trên tay là model 3D. TOL-401 không có bậc 2, luôn dùng icon thường.

| EquipmentID | Level 1 | Level 2 | Khóa trong `icons` của `bang-anh.json` |
|---|---|---|---|
{bac2}

Cùng cỡ 128 px và cùng khung với bậc 1, thay thẳng vào chỗ cũ. Dùng ở mọi chỗ hiện món: thanh dụng cụ, Xưởng, Kho.
""", "utf8", newline="\n")
    # bảng hình đang có dòng chưa commit của phiên khác: chỉ đưa dòng của mình lên bản HEAD
    cu = json.loads(git("show", f"HEAD:{ANH}/bang-anh.json"))
    moi = {**cu, "images": sua(cu["images"], False), "icons": sua_icon(cu["icons"])}
    khac = {k for k in {*moi["images"], *cu["images"]} if moi["images"].get(k) != cu["images"].get(k)}
    assert khac <= set(SO), khac
    h = git("hash-object", "-w", "--stdin", input=(json.dumps(moi, ensure_ascii=False, indent=1) + "\n").encode()).decode().strip()
    git("add", *[f"{ANH}/{B}/{t}.webp" for t in ten], f"{ANH}/{B}/khai-bao-B.json", str(GIAO.relative_to(GOC)).replace("\\", "/"))
    git("update-index", "--cacheinfo", f"100644,{h},{ANH}/bang-anh.json")
    print(git("diff", "--cached", "--stat").decode()[-900:])

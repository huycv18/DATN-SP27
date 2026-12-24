"""Lấy lại điểm ảnh gốc của các vật người dùng giữ từ sáu PSD, lưu gon/goc-<n>.pkl và ảnh đầu vào gon/vao-<n>.png."""
import pickle
from pathlib import Path

from PIL import Image
from psd_tools import PSDImage

O = Path(__file__).resolve().parent
TEN = ["1-cong-vom-hanh-tinh", "2-dai-dieu-khien", "3-xuong-canh-tay-may", "4-kho-can-cau", "5-be-da-phat-sang", "6-thac-bac-them"]
BO = {
    1: ["Mũi nhọn", "Vòm đá", "Vành vòm phải", "Hành tinh", "Trời sao", "Dãy tháp mờ"],
    3: ["Thùng trước", "Thùng phải", "Tủ trái", "Cột trái", "Cột ngoài phải", "Cột giữa phải", "Bệ sàn", "Dãy tháp mờ"],
    4: ["Móc cẩu", "Dầm cẩu", "Cáp", "Cáp đầu dầm", "Cột cẩu", "Lan can sàn", "Thùng trên sàn", "Cột phải", "Sàn lửng",
        "Khung dưới sàn", "Vòng cung", "Hành tinh", "Dãy tháp mờ"],
    5: ["Cây trái", "Cây phải", "Tia sáng", "Vòng sáng lớn", "Vòng sáng nhỏ", "Dãy tháp mờ"],
    6: ["Dãy tháp mờ"],
}
for n, ten in enumerate(TEN, 1):
    psd = PSDImage.open(O.parent / f"{ten}.psd")
    vat = []  # từ DƯỚI lên: (nhóm lớn, tên vật, [(tên lớp, ảnh cả khung)])
    for nhom in psd:
        if not nhom.is_group():
            continue
        for v in nhom:
            if n == 2 and v.name not in ("Màn hình trái trên", "Màn hình phải trên", "Màn hình trái dưới", "Màn hình giữa dưới"):
                continue
            if v.name in BO.get(n, []):
                continue
            lop = []
            for l in v:
                if l.width:
                    o = Image.new("RGBA", psd.size)
                    o.paste(l.topil().convert("RGBA"), (l.left, l.top))
                    lop.append((l.name, o))
            vat.append((nhom.name, v.name, lop))
    nen = Image.new("RGBA", psd.size, (249, 247, 250, 255))
    for _, _, lop in vat:
        for _, a in lop:
            nen.alpha_composite(a)
    nen.convert("RGB").save(O / f"vao-{n}.png")
    pickle.dump(vat, open(O / f"goc-{n}.pkl", "wb"))
    print(n, [v[1] for v in vat])

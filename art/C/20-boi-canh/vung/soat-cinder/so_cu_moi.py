"""So khung ghép giữa hình đang dùng và một bản lưu (thư mục có <phòng>.json và <phòng>/). python so_cu_moi.py C6,C7 <bản lưu> <thư mục ra> TEN:x,z[:cửa đóng] ...
Ra mỗi khung một ảnh: trái là bản mới, phải là chỗ khác nhau tô đỏ theo mức lệch."""
import json, sys; from pathlib import Path; import numpy as np, soat as s; from PIL import Image
ds, luu, ra = sys.argv[1].split(","), Path(sys.argv[2]), sys.argv[3]; im, use = dict(s.IM), dict(s.USE); cu_im, cu_use = {k: v for k, v in im.items() if v.get("room") not in ds}, dict(use)
for ma in ds: c = json.loads((luu / f"{ma}.json").read_text("utf8")); cu_im |= {k: v | {"file": str(luu / ma / Path(v["file"]).name)} for k, v in c["images"].items()}; cu_use |= c["use"]
def to_do(a, b, nguong=24):
    """Ảnh b tối đi, chỗ lệch so với a tô đỏ. Trả ảnh và số điểm lệch quá ngưỡng."""
    e = np.abs(a.astype(int) - b.astype(int)).max(2); m = b * .45; m[..., 0] = np.maximum(m[..., 0], np.clip(e * 4, 0, 255) * (e > nguong / 3)); return np.uint8(m), int((e > nguong).sum())
if __name__ == "__main__":
    for t in sys.argv[4:]:
        ten, xz, *d = t.split(":"); d = [d[0][i:i + 2] for i in range(0, len(d[0]), 2)] if d else (); tam = tuple(map(float, xz.split(",")))
        s.IM, s.USE = im, use; b = np.asarray(s.ve(tam, d)); s.IM, s.USE = cu_im, cu_use; a = np.asarray(s.ve(tam, d)); m, n = to_do(a, b); print(ten, "điểm lệch quá 24:", n); Image.fromarray(np.hstack([b, m])).resize((1920, 540), Image.LANCZOS).save(f"{ra}/so-{ten}.jpg", quality=88)

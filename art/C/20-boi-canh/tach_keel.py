"""ART-78: đóng tấm sàn lòng The Keel thành file cảnh KEEL, 72 px mỗi u (tranh gốc 62 px mỗi u nên giữ đủ nét, khổ dưới 4300 px). python -B -X utf8 tach_keel.py <ra.pcraft>
Cả cảnh nằm ở nhóm Sàn: sườn và sống chỉ để nhìn, không va chạm, vật trên map vẽ đè lên."""
import sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw
import dung_keel as K
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parents[2] / "art/tools/file-ve")); import file_ve as FV
a = K.hinh(); x, y = K.W // 2, K.H // 2; mc = Image.new("RGBA", (25, 25)); g = ImageDraw.Draw(mc); g.line((12, 0, 12, 24), fill="#FFFFFF", width=2); g.line((0, 12, 24, 12), fill="#FFFFFF", width=2)
pt = dict(hoa_tron="Pass Through"); kin = lambda: dict(ten="(thả hình vào nhóm này)", anh=mc, x=x - 12, y=y - 12, hien=False); b = a.getbbox()
cay = [dict(ten="Hướng dẫn (không xuất)", khoa=True, con=[dict(ten=f"Mốc 230;34 ({K.PX} px mỗi u)", anh=mc, x=x - 12, y=y - 12, khoa=True)]), dict(ten="Ánh sáng", con=[kin()], **pt), dict(ten="L1 Đồ", con=[kin()], **pt), dict(ten="Sàn", con=[dict(ten="Lòng The Keel", anh=a.crop(b), x=b[0], y=b[1])], **pt)]
with tempfile.TemporaryDirectory() as t: p, q = Path(t) / "a.psd", Path(t) / "a.pcraft"; FV.psd(p, (K.W, K.H), cay); FV.cli("convert", p, q); Path(sys.argv[1]).write_bytes(q.read_bytes())
print((K.W, K.H), Path(sys.argv[1]).stat().st_size // 10 ** 6, "MB")

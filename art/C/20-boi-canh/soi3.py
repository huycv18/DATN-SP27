"""Ghép ba khung của kiem-vung.mjs thành một ảnh để soi. python soi3.py VG3 <ra.jpg>"""
import sys, tempfile, os; from PIL import Image
o = Image.new("RGB", (1300, 2200))
for i in (1, 2, 3): o.paste(Image.open(os.path.join(tempfile.gettempdir(), "novent-kiem", f"{sys.argv[1]}-{i}.jpg")).resize((1300, 731), Image.LANCZOS), (0, 733 * (i - 1)))
o.save(sys.argv[2], quality=88)

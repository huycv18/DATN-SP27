"""Xuất dáng đang dùng làm ảnh đầu vào cho lượt sửa."""
from cu import C, LOAI, cu

for loai in LOAI:
    h = cu(loai)
    h.save(C / f"ref/{loai}-cu.png")
    print(loai, h.size)

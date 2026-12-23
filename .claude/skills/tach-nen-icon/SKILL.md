---
name: tach-nen-icon
description: "Tách nền, bỏ viền khung và khử viền sáng cho ảnh icon/sticker/asset game, xuất WebP lossless nền trong suốt 3 kích thước. Dùng khi user nói xóa phông, tách nền, remove background, bỏ viền ảnh."
---

# Tách nền icon / sticker

Từ một ảnh icon nhỏ (nền phẳng, có thể có khung viền màu và bóng đổ) → **WebP lossless nền trong suốt**, crop sát vật thể, không còn viền sáng.

## Quy tắc

- **Không hỏi lại** nếu yêu cầu đã rõ — chạy script rồi trả file.
- Mặc định **xoá cả bóng đổ**. Chỉ giữ khi user yêu cầu (`--keep-shadow`).
- Mặc định xuất 3 size `_4x` / `_2x` / `_1x` vào `/mnt/user-data/outputs/`.
- Chỉ xuất thêm `.png` / `.psd` khi user hỏi (PSD: `convert out.png PSD:out.psd`).
- **Không hứa điều khiển Photoshop** hay app trên máy user. Nếu họ nói "làm bằng Photoshop": nói thẳng session không chạy được app trên máy họ, xử lý bằng script, kèm các bước Photoshop thủ công để họ tự chỉnh nếu muốn.

## Cách làm

1. `pip install scipy pillow -q --break-system-packages` nếu chưa có.
2. Ghi script dưới đây ra `cutout.py`, chạy:
   `python3 cutout.py <input> [ten_file_ra] [--keep-shadow] [--scale 4]`
3. **Bắt buộc kiểm tra trước khi gửi**: composite kết quả lên **nền đen + nền trắng + nền xanh**, ghép ngang, rồi `Read` ảnh đó. Nền đen là quan trọng nhất — viền sáng chỉ hiện rõ trên nền đen. Soi 3 lỗi: sót màu khung ở góc bo, viền sáng (halo) quanh vật thể, **cắt mất chi tiết mảnh** (râu, đuôi, chân). Nếu nghi ngờ, zoom `NEAREST` vào vùng biên rồi xem lại.
4. `SendUserFile` các file WebP + 1 câu mô tả ngắn.

## Nguyên lý (đừng bỏ bước nào)

1. **Upscale 4x LANCZOS trước khi tách** — icon 160px không đủ pixel để có biên mịn.
2. **Flood-fill từ riía ảnh**, không threshold toàn cục — để giữ màu sáng *bên trong* vật thể (mắt trắng, highlight).
3. **Tự dò màu khung viền** từ riía rồi gom vào nền — **không crop cứng theo số px**, crop cứng sẽ ăn mất râu/chân.
4. **Dilate nền ~1px gốc** để cắt lớp pixel pha nền.
5. **Khử nhiễm màu nền (decontaminate)**: `F = (C - (1-a)*BGC)/a`, với `BGC` là màu nền **sát vật thể** (không phải màu khung viền). Đây mới là thứ xử lý hết viền trắng — blur/erode một mình không đủ.

## Script

```python
#!/usr/bin/env python3
"""Tach nen + bo vien cho anh icon/sticker. Xuat WebP nen trong suot.
Usage: python3 cutout.py <input> [out_basename] [--keep-shadow] [--scale 4]
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

args = [a for a in sys.argv[1:] if not a.startswith('--')]
opts = [a for a in sys.argv[1:] if a.startswith('--')]
def opt(name, default):
    for o in opts:
        if o.startswith('--'+name):
            v = o.split('=')[-1]
            return v if v != o else default
    return default
src = args[0]
base = args[1] if len(args) > 1 else os.path.splitext(os.path.basename(src))[0] + '_nobg'
S = int(opt('scale', 4))
keep_shadow = any(o.startswith('--keep-shadow') for o in opts)

im = Image.open(src).convert('RGBA')
im = im.resize((im.width*S, im.height*S), Image.LANCZOS)          # upscale -> bien mem
a = np.array(im).astype(np.float32)
rgb, alpha0 = a[..., :3], a[..., 3]
h, w, _ = rgb.shape
mx, mn = rgb.max(2), rgb.min(2)
sat = mx - mn

# --- nen: sang & it mau (bao gom bong do), + mau khung vien
thr = 140 if not keep_shadow else 205
bg = ((mn > thr) & (sat < 55)) | (alpha0 < 32)
ring = np.concatenate([rgb[:S*3].reshape(-1, 3), rgb[-S*3:].reshape(-1, 3),
                       rgb[:, :S*3].reshape(-1, 3), rgb[:, -S*3:].reshape(-1, 3)])
bc = np.median(ring, 0)                                            # mau khung vien
if sat.max() > 0 and (bc.max() - bc.min()) > 25:                   # vien co mau -> gom vao nen
    bg |= (np.abs(rgb - bc).max(2) < 60)

# --- chi xoa vung nen NOI VOI ria anh (giu mau sang ben trong vat the: mat, highlight)
lbl, _ = ndimage.label(bg)
edge = set(np.unique(np.concatenate([lbl[0], lbl[-1], lbl[:, 0], lbl[:, -1]]))) - {0}
mask = np.isin(lbl, list(edge))

# --- mau nen THUC tiep giap vat the (de khu vien sang), khong lay mau khung vien
near = ndimage.binary_dilation(~mask, iterations=S*3) & mask
BGC = np.median(rgb[near], 0) if near.any() else np.array([255., 255., 255.])

# --- an vao vat the ~1px goc de cat sach vien lai, roi lam mem bien
grow = ndimage.binary_dilation(mask, iterations=max(int(S*0.9), 1))
al = np.where(grow, 0, 255).astype(np.uint8)
al = np.asarray(Image.fromarray(al).filter(ImageFilter.GaussianBlur(S*0.45)), dtype=np.float32)
al = np.clip((al - 110) * (255/85), 0, 255)

# --- khu nhiem mau nen o bien mem:  C = a*F + (1-a)*BGC  ->  F = (C-(1-a)*BGC)/a
A = (al/255.)[..., None]
rgb = np.clip(np.where(A > 0.03, (rgb - (1-A)*BGC)/np.maximum(A, 0.03), rgb), 0, 255)

img = Image.fromarray(np.dstack([rgb.astype(np.uint8), al.astype(np.uint8)]), 'RGBA')
ys, xs = np.where(al > 8)
m = S*2
img = img.crop((max(xs.min()-m, 0), max(ys.min()-m, 0), min(xs.max()+1+m, w), min(ys.max()+1+m, h)))

out = []
for tag, div in (('_4x', 1), ('_2x', 2), ('_1x', S)):
    o = img if div == 1 else img.resize((round(img.width/div), round(img.height/div)), Image.LANCZOS)
    p = f'/mnt/user-data/outputs/{base}{tag}.webp'
    o.save(p, 'WEBP', lossless=True, quality=100, method=6)
    out.append((p, o.size, os.path.getsize(p)))
for p, s, b in out:
    print(f'{p}  {s[0]}x{s[1]}  {b/1024:.1f} KB')
```

## Kiểm tra (chạy sau khi có file)

```python
from PIL import Image
im = Image.open('/mnt/user-data/outputs/<ten>_4x.webp').convert('RGBA')
ims = []
for bg in [(0,0,0,255), (255,255,255,255), (60,120,200,255)]:
    b = Image.new('RGBA', im.size, bg); b.alpha_composite(im); ims.append(b.convert('RGB'))
W = sum(i.width for i in ims); H = max(i.height for i in ims)
c = Image.new('RGB', (W, H)); x = 0
for i in ims: c.paste(i, (x, 0)); x += i.width
c.save('check.png')
```

## Xử lý khi chưa đạt

| Vấn đề | Sửa |
|---|---|
| Còn viền sáng quanh vật thể | tăng `S*0.9` → `S*1.4`; kiểm tra `BGC` in ra có đúng màu nền không (nếu ra màu khung viền thì `near` sai) |
| Còn sót màu khung | nới ngưỡng `< 60` khi so với `bc` |
| Ăn mất phần sáng của vật thể | hạ `thr` (vd 170) hoặc siết `sat < 40` |
| Mất chi tiết mảnh (râu, chân) | giảm `S*0.9` → `S*0.5`, tăng `scale` lên 6–8 |
| Vật thể màu sáng trên nền sáng | đổi tiêu chí `bg` sang khoảng cách màu tới `bc` thay vì độ sáng |
| Nền không phẳng / ảnh chụp thật | script này không phù hợp — nói rõ với user và đề xuất cách khác |
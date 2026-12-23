"""Kiểm một file ảnh Codex trả về. In 'OK <w>x<h> <mode>' hoặc 'BAD <lý do>', exit 0/1.

Codex từng tự cắt ảnh thành file trong suốt hoàn toàn mà vẫn báo đã lưu, nên phải soi alpha.
Dùng: python -P check_image.py <file.png>
"""
import sys

sys.stdout.reconfigure(encoding="utf-8")


def check(path):
    try:
        from PIL import Image
    except ImportError:
        return "BAD thiếu Pillow (pip install pillow)"
    try:
        with Image.open(path) as im:
            im.load()
            w, h = im.size
            if w < 16 or h < 16:
                return f"BAD ảnh quá nhỏ {w}x{h}"
            if "A" in im.getbands() and im.getchannel("A").getextrema()[1] == 0:
                return f"BAD trong suốt hoàn toàn {w}x{h}"
            if im.convert("L").getextrema()[0] == im.convert("L").getextrema()[1] and "A" not in im.getbands():
                return f"BAD một màu đặc {w}x{h}"
            return f"OK {w}x{h} {im.mode}"
    except FileNotFoundError:
        return "BAD không có file"
    except Exception as e:  # file hỏng, không phải ảnh
        return f"BAD {type(e).__name__}: {e}"


if __name__ == "__main__":
    r = check(sys.argv[1])
    print(r)
    sys.exit(0 if r.startswith("OK") else 1)

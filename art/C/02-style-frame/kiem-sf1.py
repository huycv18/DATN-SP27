"""Kiểm style frame 1 (Vành đai ngoài) bằng máy.
Chạy:
  python art/C/02-style-frame/kiem-sf1.py              kiểm bảng màu SF1 (bước 3)
  python art/C/02-style-frame/kiem-sf1.py anh.png ...  đo diện tích màu rực trên ảnh xuất (bước 16)
Đạt khi thoát mã 0. Sửa màu thì sửa ở MOI_TRUONG, PHAT_SANG, chạy lại, chép bảng vào task-sf1-vanh-dai-ngoai.md.
"""
import colorsys
import sys

sys.stdout.reconfigure(encoding="utf-8")  # console Windows mặc định cp1252

NEN = "#1E1C3D"  # nền tối nhất Vành đai ngoài, đã có trong cau-truc-bang-mau.md
NOOR = "#F26B1D"  # slot 1, đã chốt
LOP_1 = {  # màu cố định toàn game, chép từ 04-bang-mau/kiem-mau.py
    "slot1_cam": NOOR, "slot2_lam_ngoc": "#1FB5D6", "bao_don_vang": "#FFB020", "bao_don_do": "#FF3B30",
    "choang": "#3D7BFF", "nhat_duoc_vien": "#FFF4D6", "hiem3_lam": "#4FA3FF", "hiem4_tim": "#C77DFF",
    "driftlife": "#80C5C8", "wardens_xuong": "#EDEBE0",
}
MOI_TRUONG = {  # phải tối hơn Noor (art-style-chung mục 3: nhân vật sáng thứ hai, nền tối nhất)
    "nen_tinh_van": "#1C2F4A", "nen_giua": "#2A2652", "net_vung": "#100E24", "hau_canh_xa": "#3A3360",
    "may_khi": "#3B3566",
    "vo_kem_sang": "#9C8374", "vo_kem_giua": "#7F6A66", "vo_kem_toi": "#4A3C4C",
    "vo_do_sang": "#9A5544", "vo_do_giua": "#6E3B38", "vo_do_toi": "#3F2431",
    "vo_reu_sang": "#6F816B", "vo_reu_giua": "#4C5B55", "vo_reu_toi": "#2D3343",
    "ri_day": "#8A5A35", "bang_sang": "#7289A0", "bang_giua": "#5F7C99", "bang_toi": "#3E4E74",
    "vung_sang_ember": "#A8551E",
}
PHAT_SANG = {  # đèn, tia, hơi: không được trùng hue với màu lớp 1
    "den_nhay_xac": "#D8E4FF", "tia_dien_loi": "#F0ECFF", "tia_dien_quang": "#9F8CFF", "hoi_ong_xi": "#CFCBD8",
}
CHAP_NHAN = {("den_ember", "slot1_cam"), ("den_ember", "bao_don_vang"), ("den_ember", "nhat_duoc_vien")}
PHAT_SANG["den_ember"] = "#FF9A3C"  # trùng họ cam có chủ đích, xử lý bằng vị trí: chỉ ở mép trái, xa Noor
TRAN_SANG = 0.85  # độ sáng môi trường tối đa so với Noor
TRAN_RUC = 0.10  # diện tích màu rực tối đa (art-style-chung mục 6)


def rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def lum(h):
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in rgb(h)]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def tuong_phan(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def lech_hue(a, b):
    d = abs(colorsys.rgb_to_hls(*rgb(a))[0] - colorsys.rgb_to_hls(*rgb(b))[0]) * 360
    return min(d, 360 - d)


def sac(h):  # độ bão hòa HSV, dưới 0,2 thì hue không có nghĩa
    return colorsys.rgb_to_hsv(*rgb(h))[1]


def la_ruc(r, g, b):  # màu rực: sáng và có sắc, hoặc gần trắng phát sáng
    _, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
    return (v >= 0.75 and s >= 0.3) or v >= 0.92


assert round(tuong_phan("#FFFFFF", "#000000"), 1) == 21.0
assert la_ruc(*(int(x * 255) for x in rgb(NOOR))) and not la_ruc(*(int(x * 255) for x in rgb("#9C8374")))


def kiem_bang_mau():
    loi = 0
    print(f"| Màu môi trường | Hex | Độ sáng so với Noor (trần {TRAN_SANG}) | Tương phản với nền |\n|---|---|---|---|")
    for ten, hx in MOI_TRUONG.items():
        ti = lum(hx) / lum(NOOR)
        loi += ti >= TRAN_SANG
        print(f"| {ten} | `{hx}` | {ti:.2f}{' QUÁ SÁNG' if ti >= TRAN_SANG else ''} | {tuong_phan(hx, NEN):.1f} |")
    print("\n| Màu phát sáng | Hex | Tương phản với nền | Trùng hue lớp 1 (dưới 20 độ) |\n|---|---|---|---|")
    for ten, hx in PHAT_SANG.items():
        trung = [k for k, v in LOP_1.items() if lech_hue(hx, v) < 20 and min(sac(hx), sac(v)) >= 0.2]
        moi = [k for k in trung if (ten, k) not in CHAP_NHAN]
        loi += bool(moi)
        ghi = ", ".join(f"{k} ({lech_hue(hx, LOP_1[k]):.0f}){'' if k in moi else ' chấp nhận'}" for k in trung)
        print(f"| {ten} | `{hx}` | {tuong_phan(hx, NEN):.1f} | {ghi or 'không'}{' LỖI' if moi else ''} |")
    return loi


def kiem_anh(duong_dan):
    from PIL import Image  # chỉ cần khi đo ảnh
    loi = 0
    print(f"| Ảnh | Diện tích màu rực (trần {TRAN_RUC:.0%}) |\n|---|---|")
    for p in duong_dan:
        im = Image.open(p).convert("RGB")
        im.thumbnail((480, 270))  # đo trên bản thu nhỏ cho nhanh, đủ chính xác cho tỉ lệ diện tích
        b = im.tobytes()
        ti = sum(la_ruc(*c) for c in zip(b[0::3], b[1::3], b[2::3])) / (len(b) // 3)
        loi += ti > TRAN_RUC
        print(f"| {p} | {ti:.1%}{' VƯỢT' if ti > TRAN_RUC else ''} |")
    return loi


sys.exit(1 if (kiem_anh(sys.argv[1:]) if sys.argv[1:] else kiem_bang_mau()) else 0)

"""Gom hình đã chốt thành một file da-chot.html, ảnh nhúng sẵn. Chốt thêm hình nào thì thêm dòng vào NHOM rồi chạy lại."""
import base64, io, re
from pathlib import Path
from PIL import Image

O = Path(__file__).parent
C = O.parent / "C/16-concept-art-v2"
N, G, D, U = "nhan-vat/chinh/", "nguoi/chinh/", "driftlife/chinh/", "../08-ui-art/"
P, R, M = "../12-nhan-dien/poster/dien-anh/", "boi-canh-roi/", "boi-canh-moi/"
NHOM = [
    ("poster", "Poster", [("cao", "Poster chính", "Bãi xác tàu, tông xanh tím, brush phấn. Khẩu hiệu: Nhặt từng mảnh, dựng lại đường về.", P + "14b-bai-xac-tau-brush-phan.png")]),
    ("logo", "Logo", [("rong", "Logo The Novent", "Bản gốc của Huy, vàng cam, không đổi màu, không bẻ, không tách.", U + "logo/lead/the-novent-logo.png")]),
    ("bang-cam-tay", "Bảng cầm tay", [("rong", "Việt, Niamh và logo", "Bán thân, nền trời sao tím, viền trắng, tay cầm liền. Cả ba xếp trên một tờ A3.", "../12-nhan-dien/bang-cam-tay/xem-1-to.png")]),
    ("tieu-canh", "Nhân vật có tiểu cảnh", [
        ("", "Niamh", "Cổng vòm đá, cây hồng.", R + "1-cong-vom-hanh-tinh-theo-keo-v2.png"),
        ("", "Việt", "Kho thùng hàng.", R + "4-kho-can-cau-theo-keo-v2.png"),
        ("", "Linh", "Đài điều khiển, màn hình xanh.", R + "2-dai-dieu-khien-theo-keo.png"),
        ("", "Ingrid", "Xưởng, cánh tay máy.", R + "3-xuong-canh-tay-may-theo-keo.png"),
        ("", "Daskel", "Bệ đá phát sáng.", R + "5-be-da-phat-sang-theo-keo.png"),
        ("", "Maro lộ mặt", "Thác nước, bậc thềm.", R + "6-thac-bac-them-theo-keo.png"),
        ("rong", "Sáu nhân vật cùng một thước", "", R + "sau-canh-ti-le-v2.png"),
    ]),
    ("giao-dien", "Giao diện", [
        ("rong", "Chốt 01: Màn Cài đặt", "Khung nét phấn, nền Khoang liên lạc phóng to và làm tối.", U + "cai-dat/cai-dat-v5.png"),
        ("rong", "Chốt 02: Khung trò chuyện, Ingrid ở Xưởng", "Nền tối đi khi đang nói. Viền và vệt phấn trên người, mặt giữ sạch.", U + "hop-thoai/thoai-v4.png"),
        ("rong", "Chốt 03: Menu chính", "Kho giữ Driftlife, tối dần từ trái, lồng ngang tên game. Font Space Grotesk.", U + "menu-chinh/menu-v6.png"),
        ("", "Cài đặt, font Space Grotesk", "Cùng bản chốt 01, đổi font.", U + "cai-dat/cai-dat-v6.png"),
        ("", "Khung trò chuyện, font Space Grotesk", "Cùng bản chốt 02, đổi font.", U + "hop-thoai/thoai-v5.png"),
        ("", "Cài đặt, năm thẻ", "", U + "cai-dat/cai-dat-cac-the-v5.png"),
        ("", "Khung trò chuyện, hai câu khác", "", U + "hop-thoai/thoai-trang-thai-v4.png"),
    ]),
    ("map", "Map", [
        ("rong", "Vương miện đá", "Bản bớt chi tiết, chưa có người.", "boi-canh-moi/n2-vuong-mien-da-v4.png"),
        ("rong", "Bãi xác tàu (tạm lấy)", "Đồ đạc vỡ, lối bay ở giữa để trống.", "boi-canh-moi/n1-bai-xe-v7.png"),
        ("", "Cảng", "Phủ kín màn.", "boi-canh-moi/t3-cang-v4.png"),
        ("", "Xưởng", "Bản phủ kín màn của nền Xưởng đã ok.", "boi-canh-moi/t2-xuong-v4.png"),
        ("", "Khoang máy Cinder, có Scrapmaw", "Cùng độ chi tiết với ba map dưới, sáng giữa tối rìa.", M + "sang/khoang-may-scrapmaw.png"),
        ("", "Kho lạnh", "Sáng giữa tối rìa.", M + "sang/kho-lanh.png"),
        ("", "Buồng ngủ đông", "Sáng giữa tối rìa.", M + "sang/ngu-dong.png"),
        ("", "Khoang neo", "Sáng giữa tối rìa.", M + "sang/khoang-neo.png"),
    ]),
    ("ca-dan", "Cả dàn", [("rong", "So cỡ chung", "Người và quái cùng một tỉ lệ.", "so-co-chung.png")]),
    ("nhan-vat-chinh", "Nhân vật chính", [
        ("cao", "Việt", "Vác thùng, gác chân, ngón cái chỉ vào mình: tự tin, việc gì cũng làm được. Không túi quần.", N + "gen/viet-vac-v6.png"),
        ("cao", "Niamh", "Cúi nhẹ, tay ngoài vén tóc, tay trong chống đùi, nhìn ra người xem. Tóc dài qua gối, đung đưa nhẹ.", N + "gen/niamh-v10-1.png"),
        ("", "Việt, bốn góc", "Dáng đứng này là dáng chuẩn, vác thùng là dáng thêm.", N + "turnaround-viet-v2.png"),
        ("", "Niamh, bốn góc", "", N + "turnaround-niamh-v2.png"),
        ("", "Việt, biểu cảm", "", N + "bieu-cam-viet-v2.png"),
        ("", "Niamh, biểu cảm", "", N + "bieu-cam-niamh-v2.png"),
    ]),
    ("ngoai-tram", "Đồ ngoài trạm", [
        ("rong", "Việt và Niamh, dáng bay", "Chung một mẫu đồng phục, khác màu và ký hiệu. Tay không, khí đẩy xanh lam nhạt sau lưng. Niamh đang chỉnh đồng hồ trên ngực. Đèn ba lô bên phải người, ăng-ten bên trái, một vòi đẩy.", N + "do-ngoai-hai-nguoi-chot-7.png"),
        ("", "Việt ngoài trạm, bốn góc", "", N + "turnaround-viet-ngoai-v2.png"),
        ("", "Niamh ngoài trạm, bốn góc", "Tóc búi thấp trong mũ. Vóc người khớp bản trong trạm.", N + "turnaround-niamh-ngoai-v3-3.png"),
    ]),
    ("npc", "NPC", [
        ("rong", "Ingrid, dáng chính", "Cao 0,95 u, ngoài 50 tuổi, bụng hơi phệ, cờ lê khổng lồ vác vai. Hai túi hộp ở vai.", G + "dang-ingrid-v6.png"),
        ("", "Ingrid, bốn góc", "", G + "turnaround-ingrid-v6.png"),
        ("", "Ingrid, năm biểu cảm", "", G + "bieu-cam-ingrid-v6.png"),
        ("rong", "Linh, dáng chính", "Thông dịch viên, cao 1,05 u. Mặc đồ của trạm viền tím, tai nghe, máy bảng, khăn dệt họa tiết sóng âm.", G + "dang-linh-v6.png"),
        ("", "Linh, bốn góc", "", G + "turnaround-linh-v6.png"),
        ("", "Linh, năm biểu cảm", "", G + "bieu-cam-linh-v6.png"),
    ]),
    ("phan-dien", "Phản diện", [
        ("cao", "Daskel, dáng chính", "Trùm phản diện, cao 2,00 u. Mặt nạ nhẵn nửa lục nửa đen, giáp vai lưỡi dao, áo choàng loang từ tối xuống trắng. Áo dài cài chéo cùng kiểu Maro, cấp cao hơn: viền lục, đai tấm, tà nhiều mũi.", G + "gen/daskel-chot-1.png"),
        ("cao", "Maro lộ mặt, dáng chính", "Gián điệp của Daskel, cao 1,80 u. Áo dài cài chéo trơn, lục chỉ ở cổ và huy hiệu, tay cầm áo cải trang vừa cởi.", G + "gen/maro-lm-nhe-4.png"),
        ("", "Daskel, bốn góc", "", G + "turnaround-daskel-v5.png"),
        ("", "Daskel, năm biểu cảm", "Mặt nạ chỉ nứt khi cuồng tín.", G + "bieu-cam-daskel-v5.png"),
        ("cao", "Maro cải trang, dáng chính", "Giả làm thương nhân, cao 1,70 u. Lưng gù, đầu nhỏ, khúm núm, áo mận chín, cổ quạt xám ngọc.", G + "gen/maro-mau-c-1.png"),
        ("", "Maro cải trang, bốn góc", "", G + "turnaround-maro-cai-trang-v3.png"),
        ("", "Maro lộ mặt, bốn góc", "", G + "turnaround-maro-lo-mat-v4.png"),
        ("", "Maro, tám biểu cảm", "Hàng trên cải trang, hàng dưới lộ mặt.", G + "bieu-cam-maro-v5.png"),
    ]),
    ("quai", "Quái", [
        ("rong", "Driftmoth", "Lúc chết hai cánh chập vào nhau, nằm nghiêng, không vỡ vụn.", D + "trang-thai-driftmoth-v3.png"),
        ("rong", "Sting Krill", "Lao ra màu vàng. Lúc chết thân cong ôm nhẹ.", D + "trang-thai-sting-krill-v3.png"),
        ("rong", "Skitter Ray", "Không ra đòn. Viền sáng mảnh để nổi trên trời tối.", D + "trang-thai-skitter-ray-v3.png"),
        ("rong", "Arc Eel", "Phóng điện màu đỏ, lao cắn màu vàng, quấn từng vòng như lò xo. Lúc tê liệt thân uốn sóng.", D + "trang-thai-arc-eel-v3.png"),
        ("rong", "Ba mức thương tích", "Yếu dần thì rũ, xỉn màu và chậm dần. Rách cánh, gãy càng và vỡ mai, vết dao cắt.", D + "muc-thuong-tich-v3.png"),
    ]),
]
CHUA = [
    ("Font giao diện", "Huy chốt: Montserrat. Đã vẽ: Space Grotesk"),
    ("Cài đặt: thẻ Hình ảnh, mục Ngôn ngữ", "GDD: chưa có. Đã vẽ: có"),
    ("Màu phe The Wardens", "GDD: trắng xương. Đã vẽ: tông tối xanh tím, nhấn lục"),
    ("Áo Maro lúc cải trang", "GDD: xám. Đã vẽ: mận chín"),
    ("Chiều cao Maro lộ mặt", "GDD: 2,00 u. Đã vẽ: 1,80 u"),
    ("Găng, bốt, đai của Niamh ngoài trạm", "GDD: xanh navy. Đã vẽ: xám than, theo màu đồ trong trạm"),
]


def anh(f):
    im = Image.open(C / f)
    if im.mode == "RGBA":  # hình nền trong: logo lót tối, còn lại lót trắng của tờ tiểu cảnh
        le = 60
        im = im.crop(im.getbbox())
        nen = Image.new("RGB", (im.width + 2 * le, im.height + 2 * le), (20, 12, 50) if "logo" in f else (249, 247, 252))
        nen.paste(im, (le, le), im)
        im = nen
    im = im.convert("RGB")
    im.thumbnail((1600, 1400), 3)
    b = io.BytesIO()
    im.save(b, "WEBP", quality=84)
    return f'src="data:image/webp;base64,{base64.b64encode(b.getvalue()).decode()}" width="{im.width}" height="{im.height}"'


css = re.search(r"<style>.*?</style>", (O / "tong-hop.html").read_text(encoding="utf-8"), re.S)[0]
css = css.replace("</style>", ".grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr))}.rong{grid-column:1/-1}h2{scroll-margin-top:48px}</style>")
bang = "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a, b in CHUA)


def trang(ra, tieu_de, nhom, cho=""):
    than = "".join(
        f'<h2 id="{i}">{t}</h2><div class="grid">' + "".join(
            f'<figure class="{k}"><img alt="{ten}" loading="lazy" {anh(f)}><figcaption><h3>{ten}</h3>{f"<p>{mo}</p>" if mo else ""}</figcaption></figure>'
            for k, ten, mo, f in ds) + "</div>" for i, t, ds in nhom)
    nav = "".join(f'<a href="#{i}">{t}</a>' for i, t, _ in nhom) + ('<a href="#con-lai">Chờ Huy duyệt</a>' if cho else "")
    (O / ra).write_text(f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{tieu_de}</title>{css}</head><body><main>
<h1>{tieu_de}</h1>
<p class="mute">Cập nhật 2026-12-25. Concept vẽ bằng AI, chưa phải hình cuối trong game.</p>
<nav>{nav}</nav>{than}{cho}
</main></body></html>''', encoding="utf-8")
    print(ra, round((O / ra).stat().st_size / 1e6, 2), "MB")


trang("da-chot.html", "The Novent - Hình đã chốt", NHOM,
      f'<h2 id="con-lai">Chờ Huy duyệt, vì khác GDD</h2><div class="scroll"><table><tr><th>Phần</th><th>Khác ở đâu</th></tr>{bang}</table></div>')
# bản xem nhanh, chỉ giữ trên máy vì poster có logo Funtap
nhanh = [(i, t, [(k, ten, mo, f.replace("14b-bai-xac-tau-brush-phan", "14c-bai-xac-tau-funtap")) for k, ten, mo, f in ds])
         for i, t, ds in NHOM if i in ("poster", "logo", "tieu-canh", "map", "giao-dien")]
if (C / (P + "14c-bai-xac-tau-funtap.png")).exists():
    trang("chot-dem-25-12.html", "The Novent - Chốt đêm 25/12", nhanh)

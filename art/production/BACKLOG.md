# Bảng việc phòng Art - The Novent

Cập nhật 2026-12-23, Art Leader. **Muốn biết đang làm gì, chờ ai thì xem file này trước.** Nội dung từng mục K ở `ke-hoach-concept-art.md`, asset MVP ở `../projects/game-moi/gdd/sheet/Assets.tsv`.
Trạng thái: `sẵn sàng` / `đang làm` / `chờ duyệt` / `chờ chốt` / `chờ greybox` / `xong`. Chỉ Art Leader đổi trạng thái. Mã `ART-##` tăng dần, không dùng lại. Mã lớn nhất: ART-41.

**Lead 2026-12-26: xong bản 130 thì dừng, chỉ làm bàn giao Unity.** Việc duy nhất đang chạy là ART-84. Mọi việc khác trong bảng này dừng ở trạng thái đang ghi, không vẽ thêm hình cho bản web. Dở dang đáng nhớ: ART-67 (file nhiều lớp: xong Skitter Ray, bảy hòm, 20 vật phẩm, dở Việt), ART-81 (hình đèn nửa cỡ, xong công cụ, chưa dùng), ART-30 (poster chờ Lead chọn phác), ART-60 (dọn danh sách asset theo luật nhân vật 3D). Dáng cầm trong ART-69 đã xong trong model 3D.

**Lead 2026-12-23: nhân vật làm trước.** Đường găng là ART-15, 16, 18, 19, 20, luật ở `projects/the-novent/style-nhan-vat.md`. Duyệt bộ Việt và Niamh xong mới làm sprite, biểu cảm (ART-06). ART-01, 02, 17 làm nốt phần đang dở rồi dừng, ART-03 tạm dừng. Style chung ở `projects/the-novent/style-guide.md`.

**Kết luận:** GDD đổi theo gói bàn giao 22/12 làm 2 nhóm concept đã duyệt phải vẽ lại (dụng cụ, mặt bằng Ember) và 2 nhóm phải sửa một phần (vỏ Ember, Scrapmaw). Camera isometric đã được Lead chốt 2026-12-20, nên SF1 đến SF3 hết vướng camera. Chưa có asset sản xuất nào trên 101 dòng MVP.

## 1. Concept đã duyệt 2026-12-02, soi lại với GDD ngày 2026-12-23

| Mã | Ảnh | Kết quả | Vì sao | Còn dùng được gì |
|---|---|---|---|---|
| K03 | Buồng ngủ đông, hòm | **Giữ** | GDD không đổi | Tất cả |
| K08 | Việt, Niamh | **Sửa đồ trạm** | Lead chốt 2026-12-23: đồ trong trạm mang màu slot, thay nền trắng. Việt và Niamh là hai PC của MVP | Biểu cảm, đồ mang theo, dáng đồ ngoài. Hết hiệu lực: `do-tram-v2-1.png` và hàng đồ trạm trong hai turnaround |
| K09 | 4 Driftlife, dáng báo đòn | **Giữ** | Vẫn đúng 4 loài. Bắt bằng Plasma Tether nên về sau cần thêm dáng Tê liệt, Bị bắt, Chết | Tất cả |
| K02 | Vỏ Ember, Cinder | **Sửa dáng Ember** | D-C1-18: Ember là cụm module ghép quanh trung tâm kết nối, cảng là khu riêng. Ảnh đang là một khối vòm liền | Vật liệu, màu, cánh pin, chảo ăng-ten, vòng cửa khí, nắp tròn |
| K14 | Scrapmaw | **Sửa một phần** | D-C1-10 bỏ cách kết xua đi. D-GDD-07: lõi yếu nằm trong thân nó, sau lớp vỏ trước ngực, khác lõi năng lượng của phòng. Ảnh duyệt chưa có lõi trong thân, pha 2 còn dây nối vào lõi phòng | Dáng con vật, pha 1 quấn lõi phòng, 3 neo |
| K16 | 7 dụng cụ | **Vẽ lại 5 trang bị** | Lao từ, Dùi xung, Súng lưới, Lồng mẫu, Lưới cuộn đã bỏ (khung mục 8b, D-C1-15) | Dáng khoan cho Mining Drill, Bộ kích nguồn, mẫu mũ của Việt |
| K18 | Mặt bằng Ember, bản cắt mái | **Hết hiệu lực** | Hành lang thẳng đổi thành trung tâm kết nối. 3 cửa neo thẳng hàng đổi thành 3 dock chữ U đối diện Fabricator (D-TRADE-22) | Cách vẽ phòng, đồ đạc từng khoang |
| - | `demo-gameplay/bay-ngoai-v6-1920.png` | **Chỉ xem cách xếp lớp sâu** | HUD, Lao từ, Dùi xung, Súng lưới, lưới bắt trong ảnh là luật cũ | Độ tối, độ nhòe từng lớp, bóng rơi |

Cột Kết quả nói về **thiết kế**. Cách vẽ của mọi ảnh trên là style v6 cũ, nên khi lên asset đều vẽ theo style guide mới. Không vẽ lại concept chỉ để đổi style.

K13 Cinder chưa được duyệt, nhưng bản mặt bằng nháp cũng đã cũ: D1 nay mở thẳng vào C5, D2 vào C6, bỏ C8 (`map.md` mục 2.10.1).

## 2. Việc

### Đợt A - làm được ngay, không chờ chốt gì

| ID | Việc | Mục | Dòng Assets | Vai | Trạng thái | Xong khi |
|---|---|---|---|---|---|---|
| **ART-15** | **Thử style trên một cảnh 1920x1080:** Việt đội mũ đang bay, 1 Driftmoth, 1 Plasma Tether, 1 mảnh xác, 1 khối băng. Kèm chân dung Niamh | - | - | art-concept | đang làm, phiên `art-canh-mau`. Dùng bản Niamh và Việt artist đang vẽ, sửa theo `projects/the-novent/review/2026-12-23-wip-niamh-viet.md`. Brief `projects/the-novent/brief-art-15-thu-style.md`. Làm trước mọi việc khác | Lead và artist duyệt trong cảnh thật, không duyệt trên nền trắng |
| ART-16 | Hoàn thiện tranh Niamh đồ trạm artist đang vẽ: ủng, găng, bóng, màu slot. Giữ mặt, dáng, tóc | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Lead và artist xem bản A, B cạnh bản gốc |
| ART-18 | Việt mặc đồ trạm, hoàn thiện từ tranh artist | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Đứng cạnh Niamh nhìn như một người vẽ |
| ART-19 | Niamh mặc EVA và chân dung nửa người | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Cùng mặt với ART-16, cùng mẫu EVA với ART-20 |
| ART-24 | Niamh trong tranh artist, giữ mặt, tóc xõa, dáng bước, thay đồ vũ trụ | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Đặt cạnh tranh gốc thấy cùng một người, cùng tư thế |
| ART-25 | Tạo ảnh Việt, Niamh đồ vũ trụ bằng GPT, làm mẫu trước khi vẽ | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Lead chọn hình. Ảnh AI, chưa phải asset |
| ART-26 | Hình dựng 3D cho Việt và Niamh, bộ EVA trước: ba góc thẳng, đồ rời, mặt phẳng, bảng màu | K08 | - | art-concept | chạy ngay khi Lead gật mẫu đồ ART-38, trước ART-37. Việt rồi Niamh, nối tiếp. Phiên `art-canh-mau`. Brief `projects/the-novent/yeu-cau-art-26-hinh-dung-3d.md` | Đủ 6 mục trong file yêu cầu, ba góc cùng chiều cao |
| ART-27 | GPT mặc đồ vũ trụ cho Niamh và Việt từ tranh của Thơ | K08 | - | art-concept | dừng ở vòng 2, thay bằng ART-28. Phiên `art-canh-mau`. Brief `projects/the-novent/brief-art-27-gpt-tu-tranh-tho.md` | Mặt, tóc, dáng, tỉ lệ như tranh gốc, chỉ khác trang phục |
| ART-28 | Niamh và Việt theo hướng style mới, giữ mặt và dáng của Thơ (GPT) | K08 | - | art-concept | dừng, giữ làm phác tham khảo. Thay bằng ART-31 (vẽ bằng VectorCraft). Brief vòng 2 `projects/the-novent/brief-art-28-vong-2.md`. Phiên `art-canh-mau`. Brief `projects/the-novent/brief-art-28-nhan-vat-style-moi.md` | GD-103. Mặt, dáng, tỉ lệ như tranh gốc, đọc được ở 108 px |
| ART-31 | Niamh: tô màu trên bản nét A đã sửa vai | K08 | - | art-2d | xong, Lead chốt màu 2026-12-23, phiên `art-canh-mau`. Brief `projects/the-novent/brief-art-31-niamh-to-mau.md` | Lead và Artist duyệt dáng, nét, màu |
| ART-32 | Logo The Novent: tách nền ảnh của Lead | - | - | art-2d | xong 2026-12-23, đã giao Tech Lead `C/08-ui-art/logo/lead/the-novent-logo.png`. Ảnh gốc `../projects/game-moi/ban-giao/logo/the-novent-logo-lead.png`. Hai bản vẽ ở `C/08-ui-art/logo/` giữ để tra | PNG nền trong, đặt lại lên nền chàm trùng ảnh gốc, giao Tech Lead |
| ART-33 | Việt: nét rồi màu theo cách của Niamh bản A | K08 | ART-31 (mã màu chung) | art-2d | xong, Lead chốt 2026-12-23. Brief `projects/the-novent/brief-art-33-viet.md` | Lead duyệt nét, rồi duyệt màu |
| ART-34 | Làm thử nền trời, vỏ xác tàu, thiên thạch theo style nhân vật, file gốc nhiều lớp | K08 | ART-31, ART-33 được chốt | art-2d | **thay bằng ART-37 2026-12-23**, Lead chưa duyệt khung `C/06-moi-truong/art-34/ghep-thu.png`. Phiên `art-bai-vo` (nền trời) và `art-trang-bi` (xác tàu, thiên thạch). Brief `projects/the-novent/brief-art-34-lam-thu-map-nen.md` | Lead gật ảnh ghép, Tech Lead gắn được |
| ART-35 | Thử nét manga trên Niamh và Việt, hai mức, lớp riêng | K08 | ART-31, ART-33 | art-2d | xong, Lead chốt cặp 2026-12-23. Gom file nguồn cuối ở ART-36. Brief `projects/the-novent/brief-art-35-net-manga.md` | Lead chọn không có, vừa hay đậm |
| ART-36 | Gom file nguồn cuối của Việt và Niamh, gộp nét manga vào file gốc | K08 | ART-35 | art-2d | chờ duyệt: Lead chọn cổ Việt 20% hay 30%. Phần gom đạt 2026-12-23. Khi chọn xong thì hạ mảng cổ áo trong xanh xám bên trái cho xuôi vai, phiên `art-canh-mau`. Brief `projects/the-novent/brief-art-36-gom-file-nguon.md` | Xuất lại từ file gốc trùng cặp đã chốt, chỉ khác các vạch ngắn đã bỏ của Việt |
| ART-37 | Khung chuẩn map 1920 x 1080 theo nét manga đã chốt: vỏ tàu có chỗ gãy, thiên thạch, vành tàu mẹ, mảnh lớp sâu, một hòm nhặt được | K20 | ART-35 | art-2d | sẵn sàng, chạy sau ART-38 và ART-26 (Lead chọn). Phiên `art-bai-vo`. Brief `projects/the-novent/brief-art-37-khung-chuan-map.md` | GD-108. Thu 480 px, chuyển xám: thấy người, rồi vật nhặt, rồi cấu trúc. Lead gật |
| ART-38 | Đồ ngoài không gian (EVA) cho Việt và Niamh, cùng dáng và nét với cặp đã chốt | K08 | ART-36 | art-2d | chặng 1 có `C/05-nhan-vat/art-38/mau-do.png`, chờ Lead duyệt kiểu đồ. Đang sửa một vòng lỗi vẽ (mặt, tóc, nét Niamh, đai Việt). Phiên `art-canh-mau`. Brief `projects/the-novent/brief-art-38-eva-viet-niamh.md` | Lead gật mẫu đồ, rồi gật bản hoàn thiện |
| ART-39 | Sửa và vẽ nốt Concept Art v2 theo GDD mới | K02, K09, K13, K14, K18, K19 | - | art-concept | C6 xong, đã commit. C1 bản 2 đã duyệt. Đang vẽ lại C3 (chặng 2b). Phiên `art-scrapmaw`. Brief `projects/the-novent/brief-art-39-concept-v2-phan-1.md`. Style và cặp nhân vật theo `README.md`, nên ART-26, 37, 38 ở trên còn trỏ cặp cũ, không chạy theo bản đó |
| ART-40 | Ingrid, Linh, Daskel, Maro: turnaround, tờ so cỡ, biểu cảm | - | - | art-concept | Đủ turnaround và tờ so cỡ, GDM duyệt cả bốn người. Xong, commit `9a2da7f`. Phiên `art-niamh-eva`. GDM duyệt. Brief `projects/the-novent/brief-art-40-bon-nguoi.md` |
| ART-41 | Bốn Driftlife và Scrapmaw đủ trạng thái | - | - | art-concept | Xong, GDM duyệt, commit `9a2da7f`. Phiên `art-scrapmaw`. GDM duyệt. Brief `projects/the-novent/brief-art-41-driftlife-scrapmaw.md` |
| ART-42 | 30 vật phẩm MVP còn thiếu, sửa bộ icon cũ và Tether | K16, K19 | - | art-concept | Xong, GDM duyệt 24/12. Phiên `art-trang-bi`. GDM duyệt. Brief `projects/the-novent/brief-art-42-vat-pham.md` |
| ART-43 | Trang bị mặc trên người bậc 0 và 1 cho Việt, Niamh | - | - | art-concept | Xong, GDM duyệt 24/12. Vòi Thruster bậc 0 chờ Lead. Phiên `art-viet`. GDM duyệt. Brief `projects/the-novent/brief-art-43-trang-bi-mac.md` |
| ART-44 | Map ngoài, bốn phần cố định: Ember Mooring, lối vào Cinder, Recovery Corridor, Rạn vụn | - | - | art-concept | Xong, GDM duyệt cả bốn tờ 24/12, commit `45d435b`, `a7f6a03`. Phiên `art-bai-vo`. GDM duyệt. Brief `projects/the-novent/brief-art-44-map-ngoai-co-dinh.md` |
| ART-45 | Cinder: C2, C5, C7, vách C4 và tờ bảy khu | - | - | art-concept | Xong, GDM duyệt cả bảy khu 24/12. Phiên `art-scrapmaw`. GDM duyệt. Brief `projects/the-novent/brief-art-45-cinder-con-lai.md` |
| ART-46 | Map ngoài: ba khu Gần, Giữa, Xa, ba hazard, tờ tổng thể | - | - | art-concept | Xong 24/12, GDM duyệt. Hạt nóc 1,57 đến 1,59% (Cinder 1,56%). Oxygen Cache ENV-27 GDM duyệt, đã thay lên ba tờ. Brief `projects/the-novent/brief-art-46-ba-khu-va-tong-the.md` |
| ART-47 | Trạm Ember lúc hỏng, đã sửa, phòng Cảng | - | - | art-concept | Xong 24/12, GDM duyệt đủ. Brief `projects/the-novent/brief-art-47-tram-ember.md` |
| ART-48 | Việt, Niamh: bốn mặt còn thiếu, dáng bay và dáng cầm đồ xiên 45 độ | - | - | art-concept | Xong, GDM duyệt cả ba tờ 24/12. Phiên `art-viet`. GDM duyệt. Brief `projects/the-novent/brief-art-48-viet-niamh-dang.md` |
| ART-49 | Tờ thao tác co-op: kéo buồng, Ngạt, chia Oxy | - | - | art-concept | Xong 24/12, GDM duyệt. Brief `projects/the-novent/brief-art-49-thao-tac-co-op.md` |
| ART-50 | Gắn vòi đẩy nhỏ bậc 0 vào các hình mặc đồ ngoài | - | - | art-concept | Xong 24/12, GDM duyệt. Brief `projects/the-novent/brief-art-50-voi-bac-0.md` |
| ART-51 | Bốn tờ map ngoài theo cỡ 480 x 192 u | - | - | art-concept | Xong 24/12, GDM duyệt hình. Tọa độ khóa ở commit `e4af3bf`. Phiên `art-bai-vo`. GDM duyệt. Brief `projects/the-novent/brief-art-51-map-480x192.md` |
| ART-52 | Hình D1 cho Demo web: đá, phao, Beacon, Cache, hazard, Shatterline, dấu hiệu ngách, vật liệu thân tàu | - | - | art-tech | GDM duyệt 24/12. Còn thêm mảng sáng cho đá, phiên đang chờ Lead cho quyền mở trang. Phiên `art-bai-vo`. Brief `projects/the-novent/brief-art-52-demo-d1.md` |
| ART-53 | Hình tạm từ concept cho Demo web: Ember, Cinder nhìn từ ngoài, icon, dụng cụ, điểm khai thác, Driftlife | - | - | art-tech | Nhóm A, B, C GDM duyệt 24/12. Nhóm D: Scrapmaw, sáu phòng Cinder, chân dung xong. Khoang Ember, icon nâng cấp, hai hình nền xong 24/12. Phiên `art-viet` nhóm A, `art-trang-bi` nhóm B, `art-scrapmaw` nhóm C. Brief `projects/the-novent/brief-art-53-demo-concept.md` |
| ART-54 | Bộ đá và mảnh nền L2 riêng cho Demo web: tối, ngả xanh, không viền | - | - | art-tech | Xong 24/12, GDM duyệt. Phiên `art-canh-mau`. GDM yêu cầu sau khi xem D1 trên bản web |
| ART-55 | Bộ hình rời cho màn Cảng của Demo web: máy, quầy, bình, khay, hai tàu Oru | - | - | art-tech | Xong 24/12, Art Lead duyệt. Phiên `art-canh-mau`. Chân dung Tikko chờ GDM giao `feature/artist` |
| ART-56 | Giao diện game theo Concept Art, chặng U1: bộ thành phần co giãn được, năm màn mẫu | - | - | art-ui | Bộ thành phần, dấu, tranh nền xong 24/12. Tech Lead dựng năm màn trên Demo, Lead duyệt hướng. GDM duyệt hướng, gd-ux giữ bố cục. Brief `projects/the-novent/brief-art-56-ui-u1.md` |
| ART-57 | Hình cho các màn U2 và bản giao diện trong FigCraft | - | - | art-ui | Thành phần và tranh xong 24/12, Art Lead duyệt. FigCraft (`art-trang-bi`) chờ Lead mở app FigCraft. Brief `projects/the-novent/brief-art-57-ui-u2.md` |
| ART-58 | Đưa đồ vật về đúng tỉ lệ với người, ưu tiên cao nhất | - | - | art-tech | Xong 24/12, GDM duyệt. Bảng chân đế ở `art/C/17-demo-web/chan-de-moi-*.md`. Trụ cửa khí giữ đỉnh ở mặt phẳng bay, GDM chốt |
| ART-59 | Xoay bộ hình Cảng 45 độ theo phòng hình thoi | - | - | art-tech | Xong 24/12, Art Lead duyệt, hình ở `anh/tam-concept/E/45/`. Phiên `art-viet`. Brief `projects/the-novent/brief-art-59-cang-45.md` |
| ART-60 | Dọn danh sách asset nhân vật theo luật nhân vật 3D: bỏ sprite nhiều hướng, giữ ba góc thẳng, bảng màu, chân dung, tranh thoại | - | - | Art Lead | Chờ ART-58 xong, không gấp. Sửa `art-style-chung.md`, `projects/the-novent/style-guide.md` và các dòng cũ trong file này |
| ART-61 | Đưa bốn Driftlife, Ingrid, Linh, Việt, Niamh bản chốt vào Demo web | - | - | art-tech | Xong 24/12, GDM duyệt, chờ xem trong game. `art-scrapmaw` Driftlife và icon, `art-viet` chân dung, `art-trang-bi` tranh nền có người. Brief `projects/the-novent/brief-art-61-driftlife-ingrid-linh.md` |
| ART-62 | Asset thật: tranh màn kết chương, vẽ Việt và Niamh mặc đồ trạm mới đúng góc nhìn từ trên xuống của phòng | - | - | Artist 2D | Tạm gác: màn kết chương trên Demo dùng tranh động cơ sáng (U2.15), không dùng tranh có hai người. Chỉ làm khi có màn cần tranh này. Mẫu người: `C/16-concept-art-v2/nhan-vat/chinh/turnaround-viet-v2.png`, `turnaround-niamh-v2.png` |
| ART-63 | Lớp cảnh để đi lại trong Station Ember: mặt nạ sàn, lớp che, Ingrid và Linh đứng | - | - | art-tech | Xong phần Art 24/12, chờ xem trong game. Brief `projects/the-novent/brief-art-63-di-trong-tram.md`. GDM nhận Việt 83 px, bán kính 0,3 u. Không thu buồng ngủ đông, đo lại đã đúng cỡ |
| ART-64 | Thay hai người bản cũ bằng đồ ngoài không gian mới trong Demo và Concept Art | - | - | art-tech, artist-2d | Demo và Concept Art xong 24/12, GDM duyệt. Còn texture 3D ở Tech Lead. Lead: "sửa lại hết đi cho đồng bộ". `art-trang-bi` Demo và trang bị, `art-niamh-eva` hình hai người, `art-scrapmaw` các tờ ghép bằng code. Texture 3D chờ Tech Lead. Brief `projects/the-novent/brief-art-64-do-ngoai-moi.md` |
| ART-65 | Toàn bộ UI/UX trong FigCraft, bảy trang, đủ màn MVP | - | - | ui | Xong 24/12, GDM duyệt cả bảy trang. Không ghi vào file nữa khi chưa hỏi GDM, Lead đang sửa tay. Lead: "Update full UI/UX qua FigCart nha". Thay nhóm C của ART-57. Brief `projects/the-novent/brief-art-65-figcraft-toan-bo.md` |
| ART-66 | Ba file vẽ nhiều lớp làm mẫu cho PhotoCraft: Skitter Ray, hòm SLV-111, một thân xác tàu | - | - | art-tech, artist-2d | Hòm và xác tàu GDM duyệt 24/12, hòm là chuẩn cho mọi món. Skitter Ray đang gộp bớt bộ phận. `art-viet` công cụ và Skitter Ray, `art-trang-bi` hòm, `art-bai-vo` xác tàu. Brief `projects/the-novent/brief-art-66-file-ve-mau.md`. Chờ Lead mở thử rồi mới làm loạt |
| ART-67 | File vẽ nhiều lớp loạt 1: nhân vật, đồ vật | - | - | art-tech, artist-2d | Tạm dừng 25/12 để làm ART-68. Xong Skitter Ray, bảy hòm và điểm khai thác, 20 vật phẩm Kho. Bảy dụng cụ rút duyệt. Hai Blueprint phải thay hình súng sau ART-69. Dở: Việt. Lead: "Được, làm loạt". Chuẩn là hòm SLV-111. `art-viet` nhân vật, `art-trang-bi` đồ vật. Tối đa hai phiên, tới 85% hạn mức tuần thì dừng. Brief `projects/the-novent/brief-art-67-file-ve-loat-1.md` |
| ART-68 | Bối cảnh cho map và phòng (GD-113), mẫu Mooring Basin, C1 và đầu C2, Trung tâm và Xưởng | - | - | concept, artist-2d | Xong bản đầy đủ 25/12, GDM duyệt: tám vùng, bảy phòng Cinder, chín phòng Ember hai bản, đều trong Demo. Vách C6 xong 26/12, Art Lead soi trong game đạt, cho bản 117 (`C/20-boi-canh/vung/c6-vach/game-*-sau.png`). C6 nặng 1,27 MB, trần 1,2: lần sau đụng C6 thì nén bớt khoảng 0,1 MB. C2 xong 26/12 cho bản 118, Art Lead soi trong game đạt (`C/20-boi-canh/vung/c2-118/`), nặng 2,50 MB (cũ 2,62), vẫn trên trần 1,2. Danh sách lỗi năm phòng: `C/20-boi-canh/vung/soat-cinder/danh-sach.md`. C3, C5 xong 26/12 cho bản 119, Art Lead soi đạt (`C/20-boi-canh/vung/c3-c5-119/`): C5 1,11 MB, C3 1,28 MB còn trên trần. Vết nhỏ để sau: mẩu ống băng C5 lơ lửng nhìn từ C3 qua cửa D1 mở, vệt mảnh ở mối nối đầu bắc khối sập. C1, C2, C6, C7 đợt cuối xong 26/12 cho bản 120 (`C/20-boi-canh/vung/c1-c2-c6-c7-120/`), đèn hộp khí C7 đã sáng lại. Cinder hết lỗi nặng và vừa. Đèn của vách đã ẩn còn hiện mờ: Tech Lead đã sửa cho bản 120, Art soi lại sau khi 120 đóng, xem cả khối sập nhìn từ C3 (đèn C5_da-1, C5_da-3 giờ ẩn). Nhỏ, để sau: vách thấp C1 cắt ngang bảng màn của C1 khi nhìn từ C2. C6, C7 xong 26/12 cho bản 118, Art Lead soi đạt sau một lần trả lại (`C/20-boi-canh/vung/c6-c7-118/`): C6 1,09 MB, C7 1,33 MB vẫn trên trần. Còn: đèn hộp khí góc nam C7 tối hơn trước vì đã đưa ra khỏi lớp đèn cho khỏi sáng xuyên vách. `tach_c1.py`, `tach_phong.py` vừa đổi và dùng chung với phòng Ember, lần dựng lại phòng Ember đầu tiên phải soi kỹ. Bỏ theo GDM 26/12: vẽ thêm sàn C5 và C7 (đo không trống), lớp trên đầu Cinder (gác tới khi RAM xuống dưới 900 MB). Ghi chú ở cuối `projects/the-novent/brief-art-68-boi-canh.md` |
| ART-69 | Vũ khí và dụng cụ làm lại (GD-114), bước 1 tờ ba hướng cho Lead chọn | - | - | concept | Bậc 1 vào Demo 25/12 (7c6a1a4, icon a24de00), Lead chốt bảy dáng hai tay. Còn, làm sau 29/12: bậc 2. Dáng tay cầm hoãn, chờ Lead chốt bộ nhân vật. Brief `projects/the-novent/brief-art-69-vu-khi-ba-huong.md` |
| ART-70 | Hình cho UI: icon nét Cài đặt, hình xem trước, ảnh thẻ Chơi tiếp | - | - | ui, artist-2d | Đóng 25/12: ba thẻ và ảnh xem trước xong (93b460fb). Bỏ bộ icon Cài đặt vì bản 3 Lead duyệt (GD-115) không dùng icon |
| ART-71 | Đồ trận Scrapmaw trong C6 (GD-118): điểm neo ba trạng thái, xúc tu, trụ lõi phòng | - | - | artist-2d | Xong 25/12 (8ef19c8), chạy đúng trong trận thật, bản 97 |
| ART-72 | Ánh sáng và bóng đổ, ba nơi mẫu (GD-120) | - | - | concept, art-tech | Xong 25/12: bản 106, chỉnh mười chỗ, đèn ngoài trời lượt cuối (47fc76ca). Chưa xem lúc đang bay và ban đêm |
| ART-73 | Tờ dáng cầm vũ khí cho model 3D (GD-122), Rifle và Tether trước | - | - | concept, artist-2d | Đóng 25/12: Tech Lead dựng xong bảy món 3D, Lead duyệt dáng cầm. Tờ Rifle, Tether ở `C/23-dang-cam/` |
| ART-74 | Bảng dáng hiệu ứng nhóm A, bảy dụng cụ (GD-121) | - | - | motion, artist-2d | Xong 25/12: đủ bốn nhóm A, B, C, D, Dev 5 dựng, Art Lead soi |
| ART-75 | Vũ khí bậc 2, chỉ icon (GD-114) | - | - | artist-2d | Xong phần Art 25/12 (e97edc9d, d2553696), icon Rifle bậc 1 đã vá. Art Lead soi trong game 26/12, đạt cả sáu món ở thanh dụng cụ, Cửa khí và Xưởng (`C/20-vu-khi/bac-2/trong-game-*.png`). Danh sách nâng cấp ở Xưởng Tech Lead đã đổi sang hình mới, vào bản 117. Đóng |
| ART-76 | Cảnh Cảng giờ giao thương theo tranh mới (GD-123) | - | - | concept, artist-2d | Xong 25/12, vào bản 110 |
| ART-77 | Ảnh cảnh mở đầu, buồng ngủ đông theo phòng mới | - | - | concept | Xong 25/12 (17962f74, 9278e757) |
| ART-78 | Bên trong bụng tàu xác (GD-113): sàn, vách, đồ sát vách theo nét mới | - | - | concept, artist-2d | Xong 25/12 (b0c21078, 06f670ed), đã nối vào game. Ảnh `art/C/25-long-keel/` |
| ART-79 | Tăng lập lòe, thêm chớp sáng (GD-126) | - | - | concept, art-tech | Đóng 25/12, GDM duyệt chớp (addff642, 4539655a). Viền sáng ở mép đạt (5119fe5d), code dự kiến vào bản 114 |
| ART-80 | Tranh splash cho màn loading (GD-134), ba lớp, có bản mờ | - | - | concept, artist-2d | Xong phần Art 26/12, GDM duyệt màu cả ba: `xac-tau`, `ngu-dong`, `nhin-tren`. Bàn giao `art/C/26-splash/ban-giao.md`. Đóng 26/12: cả ba đã vào bản 121, Art Lead soi ảnh chụp trong trang, đạt. Phiên `art-bai-vo`. Brief `projects/the-novent/brief-art-80-splash.md` |
| ART-84 | Phần hình của gói bàn giao Unity (GD-141): `04_Hinh`, `08_ThamKhao` | - | - | art-tech | Đang làm từ 26/12. Đề `projects/the-novent/brief-art-84-goi-unity.md`. A script và dựng cảnh: art-bai-vo. B model GLB: art-viet. C ảnh màn UI và trạng thái: art-trang-bi |
| ART-85 | Jonas và Mei: số đo, hình phủ 3D, hình màn chọn, Home, dấu bản đồ (GD-144). Ba tờ Maro mặt mới | - | - | Art Lead | Xong 2026-12-29, chờ Dev dựng và GDM soi. Tờ cho Dev `../projects/game-moi/ban-giao/art/jonas-mei.md` | Model dựng thử khớp tranh, test nhân vật đạt |
| ART-86 | Cắt bốn Driftlife và Scrapmaw thành bộ phận có khớp để diễn hoạt (GD-149) | - | - | Art Lead | Xong phần hình 2026-12-29, chờ GDM soi và Dev 1 dựng. Tờ cho Dev `../projects/game-moi/ban-giao/art/khop-sinh-vat.md`, script `C/30-khop-sinh-vat/cat.py` | Ghép lại từ bảng khớp ra đúng tranh gốc, xoay hết khoảng cho phép không hở |
| ART-87 | Bộ hình nửa cỡ cho bản điện thoại (GD-151) | - | - | Art Lead | GDM duyệt chất lượng, Tech Lead chốt khuôn 2026-12-29, file xếp gói và script xong. Còn chờ Dev 2 nối vào bản web. Tờ `../projects/game-moi/ban-giao/art/hinh-dien-thoai.md` | Hình đang mở dưới 180 MB trên điện thoại, nhìn không khác bộ gốc |
| ART-88 | Giao diện điện thoại: hình mẫu túi đồ mở và HUD lúc bay, mảnh rời và khung co giãn (GD-154) | - | - | Art Lead | GDM duyệt hình mẫu, 58 mảnh đã giao Dev 2 ngày 2026-12-29. HUD bay, túi đồ, Kho, Đã về trạm, Xưởng, Shop soi trong game đạt. Thêm hai mảnh nút Chạy cho GD-161, giao Dev 4. Còn Dev 2 đổi hai mảnh thẻ ngang, và Cài đặt chưa làm. Tờ `../projects/game-moi/ban-giao/art/ui-dien-thoai.md` | Ghép từ mảnh ra đúng hình mẫu, chữ từ 14 px, vùng chạm từ 48 px |
| ART-89 | Vẽ nối hai bên tranh Cảng, Home và mép trái bến Ember cho khung 3:1 (GD-155) | - | - | Art Lead | Cảng xong 2026-12-29, GDM duyệt, đã giao Dev 2. Home GDM duyệt. Bến Ember GDM duyệt trên ảnh chụp trong game. Dev 2 đã nối vào game (30fde77d). Cảng và bến đạt trong game, bản nhẹ trong trần. Home đổi mảnh phải, Tech Lead đã thay (b0275fa1), soi trong game đạt. Xong. Trạm mép phải 336 px chưa làm. Tờ `../projects/game-moi/ban-giao/art/khung-rong.md`, script `keo_cang.py`, `keo_ben.py`, `keo_home.py` | Tranh cũ giữ nguyên từng điểm ảnh, không thấy đường nối, bản thường thêm dưới 12 MB, bản nhẹ dưới 3 MB |
| ART-90 | Scrapmaw 3D: bốn góc hai pha, số đo, bảng màu, hoa văn (GD-163) | - | - | Art Lead | Đã giao GDM và Tech Lead 2026-12-29, GDM gật bốn góc pha 1. Thêm trụ lõi thấp `CORE_phong_p1` và ảnh đích góc game, chờ Dev 5 dựng. Tờ `C/33-scrapmaw-3d/README.md` | Bốn góc khớp nhau và khớp số đo, hoa văn lặp không lộ mối, nhìn ra đúng con đã duyệt |
| ART-91 | Scrapmaw phase 2 đủ nét cho cỡ phóng 1,67 lần: tấm khớp, năm hình rời, bản điện thoại (GD-167) | - | - | Art Lead | Đã giao Dev 1 2026-12-29, chờ ảnh trong game. Mục cuối `../projects/game-moi/ban-giao/art/khop-sinh-vat.md` | Dáng và điểm xoay giữ nguyên, 108 px mỗi u ở cỡ mới, xoay không hở khớp |
| ART-92 | Scrapmaw 3D trọn bộ: số đo, hoa văn, ảnh đích phase 2, chấm hình đứng yên hai phase (GD-169) | - | - | Art Lead | ĐẠT hình cả hai phase, dáng chết và cảnh hạ boss trên điện thoại 2026-12-30 (3a88b8db). Lead duyệt clip 2026-12-30 (GDM chuyển lời), bật mặc định ở bản 150 | Hình 3D không kém bản 2D ở cả hai phase, hai cỡ màn |
| ART-93 | Ba hình mở đầu: cảnh sửa neo, tờ Tikko vẽ, bong bóng hình (GD-166) | - | - | Art Lead | Lead và GDM duyệt, đã nối và soi ĐẠT trong game 2026-12-29 ở hai cỡ màn, chờ bản 146. Tờ `projects/game-moi/ban-giao/art/mo-dau.md` | Trong game đúng nhịp `neo-canh.json`, đọc được ở 962 x 325 |
| ART-94 | Đồng hồ buổi ba múi trên HUD trạm (GD-178) | - | - | Art Lead | Lead chọn A 2026-12-29. GDM duyệt, chờ Dev nối vào 147. Tờ `projects/game-moi/ban-giao/art/hud-buoi.md` | Ở 56 px thấy ngay múi nào sáng, soi trong game hai cỡ màn |
| ART-95 | Bảy món bán mới, chỗ hỏng trên tàu, bốn nghề, phác Fizzo (GD-183) | - | - | Art Lead | Lead duyệt 2026-12-29. Bảy món vào 148, tàu vào 149, chờ Dev. Tờ `projects/game-moi/ban-giao/art/hang-ban-moi.md`. Dấu hỏng Lõi lọc khí thay bằng kính mờ trắng, Lead duyệt 2026-12-30, vào bản 150. Còn: dấu Thuốc tê chờ gd-qa, Fizzo lên hình thật khi gd-quan chốt cảnh | Soi trong game hai cỡ màn |
| ART-96 | Ingrid và Linh 3D: dẫn dựng, chấm hình (GD-182) | - | - | Art Lead | Tờ dẫn Ingrid xong 2026-12-29 ở `C/37-ingrid-3d/`, Lead duyệt mẫu Ingrid trong game 2026-12-30 (GDM chuyển lời). Tờ dẫn Linh xong 2026-12-30 (`to-dan-linh.png`, `so-do-linh.json`), Linh ĐẠT hình lượt 2 cùng ngày (lượt 1 trả lại dáng đi, tai nghe, đường đưa tay). Khung máy tính cũng đạt. Dev 1 đã bật mặc định cả hai (544085ff). Dáng ngồi của cả hai đạt hình, vào bản 152 (90ed8281), còn một nhịp chân lơ lửng trên ghế lúc Linh ngồi xuống. Cười ngượng chưa làm. Lead duyệt Linh 2026-12-30 | Khớp tranh ở ba góc, nhận ra ngay cạnh Việt ở 962 x 325 |
| ART-97 | Bốn khối trơn quanh Station Cinder (GD-184, cảnh P4) | - | - | Art Lead | ĐẠT trong game 2026-12-30. Thay ENV-18 V1, V3, V5, V6 và đèn ENV-20, Dev 1 đã dời bốn đèn (5a4937aa). Hai khúc CHEN-4 giữ nguyên vì là bờ map | Xong |
| ART-98 | Icon bản web, ba phương án (GD-191) | - | - | Art Lead | Xong ba phương án 2026-12-30, `C/39-icon-web/so-icon.png`. Lead chọn B, chữ N (GDM chuyển lời). Đã xuất 512, 180, 32 vào `greybox-web/artifact/rieng/`, bản 153 | Đọc được ở 32 và 60 px, nền kín mép |
| ART-99 | Hình màn menu theo bản 6 của Thơ (GD-194) | - | - | Art Lead | Xuất xong 2026-12-30, `C/40-menu-chinh/`, giao Tech Lead cho bản 154. Dev 4 dựng xong, ĐẠT ở ba cỡ màn cùng ngày (382fa54f) | Giống menu-v6 ở 1920 x 1080, không cắt chữ ở 750 x 260 |
| ART-100 | Khách VIP Elonko và Trumbo: chân dung, tàu ở dock, bảng tên ngoài trạm và icon món (GD-195) | - | - | Art Lead | Xuất xong 2026-12-30, đã vào `greybox-web/anh/`. Lead đặt tên, GDM chuyển lời. ĐẠT trong game cùng ngày (f666e21c): chân dung, thoại hai cỡ màn, tàu không ghế, vòng bay đúng hướng, bảng TRUMBO có đèn, icon. Còn chữ trong Kho chờ gd-story. `C/41-khach-vip/` | Cùng chủng với Tikko, nhìn ra chất nhại, biển tên đọc xuôi ở cả hai chiều đậu |
| ART-101 | Lớp để làm động màn menu: nền trống, Driftlife ba mảnh, con ở xa, lớp sáng và tắt đèn (GD-200) | - | - | Art Lead | Xuất xong 2026-12-30 ở `C/40-menu-chinh/xuat-dong/` (b2a1d18b), ĐẠT trong game lượt 2 cùng ngày (Dev 5, bdc33a39), nhắc tăng độ đậm vệt năng lượng |
| ART-102 | Poster bốn nhân vật cho màn Thế giới mới (GD-201) | - | - | Art Lead | Phác xong cả bốn 2026-12-30: `C/42-poster-nguoi/to-phac.png`. Người lấy nguyên hình bay đã duyệt, chỉ nền là GPT vẽ. Lead duyệt cùng ngày, đã hoàn thiện và xuất ở `C/42-poster-nguoi/xuat/`. ĐẠT trong game cùng ngày (Dev 5, d6a1b182), viền neon theo màu người, bỏ dấu tích |
| ART-103 | Bố cục chữ menu chính, hai phương án (GD-202) | - | - | Art Lead | Xong 2026-12-30: `C/40-menu-chinh/bo-cuc/`, Lead chọn A, xin đẩy vào trong và giảm chữ: số lượt 2 ở `a2.css`, ĐẠT trong game cùng ngày (Dev 5, d6a1b182, gồm siêu rộng, tai thỏ, dòng cảnh báo). Chờ Lead xem ảnh |
| ART-104 | Lớp hình menu nét gấp đôi, hết vỡ trên máy thật (GD-203) | - | - | Art Lead | Xuất xong 2026-12-30 ở `C/40-menu-chinh/xuat-dong/`, ĐẠT trong game cùng ngày ở 844 x 390 mật độ 3x và 2560 x 1440 (Dev 5, 8b8a726e, chờ ghép). Nhắc bo mờ hai đầu vệt năng lượng |
| ART-105 | Vệt sáng chỉ đường trong trạm và nút X (GD-205, GD-206) | - | - | Art Lead | Xuất xong 2026-12-30 ở `C/43-chi-duong/`, gửi Tech Lead cho bản 160. ĐẠT trong game cùng ngày (Dev 2 nhánh gd206-duong, Dev 5 ed569cab) |
| ART-106 | Rà nét giống bản nháp (GD-210) | - | - | Art Lead | Tờ liệt kê mười chỗ xong 2026-12-30: `C/44-net-nhap/to-net-nhap.png`. Lead duyệt cả mười cùng ngày. Vẽ kỹ xong ba nhóm ở `C/44-net-nhap/xuat/`, gửi Tech Lead. Chờ ảnh trong game |
| ART-107 | Cổng về trạm, dấu chỉ hướng, chuyển cảnh ra vào (GD-208) | - | - | Art Lead | Lead đổi sang cửa tròn dưới sàn, phác lượt 2 xong 2026-12-30: `C/45-cong-tram/to-tron.png`, kèm đèn dẫn thay phao trắng. Dấu chỉ hướng đã duyệt và vẽ kỹ, kịch bản ở `ban-giao/art/cong-va-chuyen-canh.md`. Thêm chỗ bơm Oxy (GD-211), tờ trình chung `to-trinh.png`. Chờ Lead duyệt mới vẽ kỹ và tách lớp |
| ART-108 | Phao hỏng để bắn thử, dáng thường và dáng vỡ (GD-209) | - | - | Art Lead | Xuất xong 2026-12-30 ở `C/46-phao-tap/xuat/`, ĐẠT trong game cùng ngày (Dev 1, 58427820) |
| ART-109 | Phim mở đầu (GD-207) | - | - | Art Lead | Lead chê lượt 3 "Tệ quá", bỏ. Bước 1 xong 2026-12-30: Ember mới, tờ rà hình có neo, Lead chọn hướng số 9, mười dáng V1 tới V10 ở `C/48-tau-me-dia/to-v.png`, cùng 9A và 9B ở `to-9.png`. 2026-12-31 Lead bỏ khoang thoát hiểm, vẽ lại 9A vành trơn (`9a-tron-bay.png`, `9a-tron-phong.png`), rồi gửi ảnh mẫu mới, vẽ T1 tới T4 ở `to-t.png`. Lead bảo tham khảo trang web rồi vẽ tiếp, thêm M1 tới M6 ở `to-m.png`. Lead chê tàu xấu, vẽ lại từ đầu thành N1 tới N6 ở `to-n.png`. Lead đổi sang dáng cá đuối, D1 tới D4 ở `to-d.png`. Chờ Lead chọn một rồi phác tám cảnh theo brief dot88 |
| ART-110 | Cửa tròn, đèn dẫn, đồ Cửa khí vẽ kỹ (GD-208) | - | - | Art Lead | Xong 2026-12-31, đã giao Tech Lead, ở `C/45-cong-tram/xuat/`. Cửa trên bến và đèn dẫn đã soi trong game ở 077fc3c4 (nhánh gd208-cua-tron), phần hình ĐẠT. Cảnh ra vào Cửa khí ở d55e5f2b (nhánh gd208-chuyen-canh) cũng ĐẠT. Chờ gộp, chưa thử iPhone thật. Trạm bơm vẫn là hình tạm |
| ART-111 | Bỏ neo: KH04, bến Ember, cảnh C1.2 (GD-212) | - | - | Art Lead | Tờ trước và sau ở `C/49-bo-neo/to-bo-neo.png`. GDM duyệt. Đã soi chạy trong game ở abe56c2b (nhánh gd212-hinh), phần hình ĐẠT, chờ gộp vào 162. Lớp xa C1.2 còn dáng tàu mẹ cũ, đổi khi Lead chọn tàu |
| ART-83 | Ingrid và Linh đứng trong trạm (GD-136): hai hướng, thở, một động tác | - | - | concept, artist-2d | Xong phần Art, GDM duyệt 26/12 (`C/29-nguoi-tram/to-duyet.png`). Đóng 26/12: Dev 4 nối vào game (7fc8c600, 51176704), Art Lead soi ảnh trong game đạt. Nhịp động tác chưa xem lúc chạy. Bàn giao ở cuối brief. Phiên `art-trang-bi`, `art-viet`. Brief `projects/the-novent/brief-art-83-nguoi-tram.md` |
| ART-82 | 16 mảnh vỡ trôi tầng giữa (GD-133), thay 17 hình L2 phẳng màu | - | - | artist-2d | Xong phần Art, GDM duyệt đủ 16 mảnh 26/12 (`art/C/28-manh-troi/to-duyet.png`). Dev 1 đưa vào bản 122. Đóng 26/12: Art Lead soi sáu ảnh ban ngày chụp từ mã sau bản 125, ba khu đều đạt. Ban đêm khu Gần đạt, ảnh chụp bản 125. Chi tiết cuối brief. Phiên `art-trang-bi`. Brief `projects/the-novent/brief-art-81-manh-troi.md` |
| ART-81 | Thu nhỏ hình ánh đèn, danh sách hình quá cỡ (GD-135 việc 1, 2, 5) | - | - | art-tech | TẠM GÁC 26/12. Bộ hình và công cụ xong, nhìn không khác, nhưng lúc chơi chỉ giảm 10 trên 263 MB nên không đưa vào 122. Số đo, điều kiện mở lại, lệnh chạy: cuối `projects/game-moi/briefs/dot49-nen-tai-nguyen.md` |
| ART-29 | Bảy ảnh tổng thể map theo hướng style mới (GPT) | K20 | - | art-concept | dừng cách gen. Ảnh từng khu ghép từ asset map sau bước 4 của `xep-viec-map.md`. Phiên `art-bai-vo`. Brief `projects/the-novent/brief-art-29-anh-tong-the-map.md` | GD-103. Đúng bố cục GDD, cùng một thế giới |
| ART-30 | Poster game 40 x 60 cm, nhìn từ dưới lên, ít màu, chấm halftone | - | - | art-marketing | chờ Lead chọn một trong ba phác bố cục vòng 3 do GDM dựng (`C/12-poster/art-30/vong-3/`, vector), thay ba phác GPT vòng 2. Vẽ bản thật sau ART-37, người theo ART-38, xác tàu theo ART-37. Phiên `art-poster`. Brief `projects/the-novent/brief-art-30-poster.md` | Lead chọn một phác, bản in 4724 x 7087 px, chữ vector |
| ART-20 | Việt mặc EVA | K08 | - | art-concept | **bỏ 2026-12-23**, Lead bỏ định hướng cũ. File giữ lại, không dùng làm mẫu | Như ART-19 |
| ART-17 | Ba hình thử môi trường cho greybox web: thiên thạch, mặt trên và mặt bên xác tàu | K20 | 54, 67 | art-concept | Lead duyệt hướng 2026-12-23, xác tàu a, b, c đã lên bản web, Tech Lead đang mời Lead xem. Lỗ lặp và lỗ bị cắt nửa là do code, Dev 1 sửa. Bản đầu đã giao vào `greybox-web/anh/` 2026-12-23. Brief `projects/the-novent/brief-art-17-ba-hinh-thu.md`. Danh sách object đầy đủ GDM gửi sau, chưa xếp việc theo bản viết dở | Lead xem trong greybox web |
| ART-01 | 6 trang bị MVP và Bộ kích nguồn | K16 | 12, 13, 45 | art-concept | đang làm phần bóng đen, phiên `art-trang-bi`, lên màu chờ ART-15. Brief `projects/the-novent/brief-art-01-trang-bi.md` | Tô đen vẫn phân biệt đủ 6 món ở cỡ 108 px mỗi u, artist duyệt |
| ART-02 | Scrapmaw: vỏ ngực đóng, bật ra lộ lõi, khép, vỡ. Neo 3 trạng thái. Bỏ dây nối ở pha 2, bỏ tờ xua đi | K14 | 19, 20, 32 | art-concept | đang làm phần phác, phiên `art-scrapmaw`, lên màu chờ ART-15. Brief `projects/the-novent/brief-art-02-scrapmaw.md` | Người xem chỉ đúng chỗ phải bắn ở từng pha, không nhầm với lõi của phòng |
| ART-03 | Kit bãi vỡ và lớp sâu: 8 mảnh xác L2, 2 mảnh L3, 1 vành tàu mẹ L4, 6 hình thiên thạch | K20 | 54, 66, 67 | art-concept, rồi art-2d | chờ Lead gật khung chuẩn ART-37. ENV-04, 08, 09 chuyển sang ART-37, ENV-02, 05, 06, 10 tạm bỏ. Món và thứ tự ở `projects/the-novent/xep-viec-map.md`, thay số lượng ở cột Việc, phiên `art-bai-vo`, cỡ file theo quy cách nạp hình của Tech Lead. Brief `projects/the-novent/brief-art-03-bai-vo.md`. Lên màu chờ ART-15. Mẫu là ảnh 13 của board. Ở máy công ty có thể còn ảnh nháp của phiên gen-k17, kiểm trước khi làm mới | Ghép thử 1920x1080, vật L1 nổi hơn mọi lớp khác theo trần sáng ở `do-sau-thi-giac.md` mục 3 |
| ART-21 | Recovery Corridor: đèn phao, vệt dẫn | ENV-16, 17 | 60 | art-concept | chờ chốt | GDM chốt rìa map (GD-095) |
| ART-22 | Node và container: mảnh vỡ, quặng, băng, hòm, tấm vỏ | ENV-21 đến 25, 52, 53 | 46 đến 49 | art-concept | chờ, sau nhịp 1A | Tô đen vẫn phân biệt từng loại node |
| ART-23 | Recall Beacon, Oxygen Cache | ENV-26, 27 | 51, 62 | art-concept | chờ, sau nhịp 1A | Đọc được từ xa ở 1280x720 |
| ART-04 | Quy tắc icon, 12 icon mẫu, ký hiệu 4 phẩm cấp mẫu (chết, sống 1 đến 3 sao), độ hiếm | K19, K04 | 38 đến 44, 99 | art-concept, art-ui | chờ ART-15. Ảnh nháp của phiên gen-k19-k04 chưa có trong repo | Phân biệt được khi bỏ màu, ở 48 px [GIẢ ĐỊNH, art-ui chốt cỡ] |

### Đợt B - chờ Lead chốt mục 3

| ID | Việc | Mục | Dòng Assets | Vai | Trạng thái | Chờ |
|---|---|---|---|---|---|---|
| ART-05 | 3 bóng dáng Ember dạng cụm module, chọn 1 rồi lên màu | K02 | 57, 70 | art-concept | chờ chốt | Lead chọn bóng dáng. Phần phác có thể làm trước |
| ART-06 | Nốt K08: đồ trạm màu slot cho Việt và Niamh, idle, 8 mảnh bộ đồ, bản đội mũ | K08 | 1, 4, 5, 10 | art-concept | sẵn sàng phần phác, lên màu chờ ART-15 | ART-15 |
| ART-07 | Thử 3 clip Mang thành phẩm, Kéo vật, Ngạt trên rig chung trước khi vẽ đủ 48 bộ hình | - | 6, 7, 9 | art-motion, art-tech | chờ chốt | Câu 3, ART-06 |

### Đợt C - chờ greybox của phòng Game Designer

| ID | Việc | Mục | Dòng Assets | Vai | Trạng thái | Chờ |
|---|---|---|---|---|---|---|
| ART-08 | Nội thất Ember: trung tâm kết nối, 8 chức năng, Hỏng và Hoạt động | K18 | 70, 71, 72 | art-concept | chờ greybox | TBD-20, ART-05 |
| ART-09 | Cảng chữ U: 3 dock, Fabricator, khu bảo trì | mới | 76, 77, 80 đến 84 | art-concept, art-ui | chờ greybox | TBD-20, TBD-C1-06 |
| ART-10 | Station Cinder 3 khu | K13 | 55, 56, 64 | art-concept | chờ greybox | GD-088 mốc 2 |

### Đợt D - sau khi A và B được duyệt

| ID | Việc | Mục | Vai | Trạng thái | Chờ |
|---|---|---|---|---|---|
| ART-11 | SF1 Vành đai ngoài. Brief cũ còn Lao từ, sửa brief trước | K10 | art-concept | chờ duyệt đợt A | ART-01, 02, 03 |
| ART-12 | SF2 Ember hỏng, SF3 Ember đã sửa. Brief cũ sai trang phục và bố cục trạm | K11, K12 | art-concept | chờ duyệt | ART-05, 08 |
| ART-13 | 3 hazard: Mảnh trôi, Cáp chập, Ống xì | K17 | art-concept | chờ, nhịp 1C. GDM mở lại 2026-12-23 | Người dùng rút khỏi đợt 1 ngày 2026-12-02, nhưng dòng 58 là MVP Highest nên phải mở lại |

### Việc dọn tài liệu

| ID | Việc | Vai | Trạng thái |
|---|---|---|---|
| ART-14 | Sửa tài liệu art còn luật cũ (Lao từ, Súng lưới, Dùi xung, Lồng mẫu, xua đi, top-down 45 độ): `vat-pham-cho-art.md`, `boi-canh-cho-art.md`, `C/11-vu-khi-trang-bi/*.md`, `C/10-vfx/*.md`, `C/02-style-frame/task-sf*.md`. Chỉ sửa file khi đợt vẽ cần tới nó | art-concept, art-motion | sẵn sàng |

Cho tới khi ART-14 xong, file nào trong danh sách trên lệch GDD thì theo GDD.

## 3. Chờ Lead chốt

| # | Câu | Đề xuất của Art Leader | Vì sao |
|---|---|---|---|
| 1 | **Đã chốt 2026-12-23.** Preset thứ hai của MVP | Niamh, thay Jonas | Còn phải xử lý: cặp Việt, Niamh sát ngưỡng mù màu (delta E 10,4, ngưỡng 10), nên tách thêm bằng dáng và hình slot. Kiểm ở ART-15 |
| 2 | **Theo luật đã có, không chờ nữa.** Tỉ lệ người, đồ sạch hay mòn | Sprite 5,5 đầu (Lead chốt 2026-11-26). Chân dung, key art kéo dài. Đồ sạch theo board, Lead xác nhận khi xem ART-15 | GDD đã sửa theo (GD-092). Dáng hông của Niamh cũng hỏi ở ART-15 |
| 3 | Số hướng vẽ nhân vật | **Tạm dừng 2026-12-23**, chưa bỏ. Đề xuất cũ: 2 hướng, lật gương ra 4 | Lead "Thử web trước": so 3D với 2D trên bản web rồi mới chốt cho Unity |
| 4 | Bóng dáng Ember | Chọn trên 3 phác của ART-05 | GDD chỉ chốt là cụm module, chưa chốt hình |
| 5 | **Đã chốt 2026-12-23.** Đồ mặc trong trạm | Màu slot như tranh mới | Ra ngoài không gian mặc bộ EVA trắng có mảng màu slot |

## 4. Rủi ro

| Rủi ro | Mức | Cách giảm |
|---|---|---|
| 101 dòng asset MVP (43 Highest, 36 High, 19 Medium, 3 Low), 1 artist, chưa có mốc ngày | Cao | Sau đợt A đo giờ thật rồi xếp lịch. Nếu không vừa thì trình Lead danh sách cắt |
| Vẽ kỹ rồi luật lại đổi, như K16 và K18 | Cao | Chỉ lên màu khi mục đó LOCKED trong `config/DecisionRegister.csv` hoặc đã có greybox |
| Ingrid lẫn với Linh (3,6) và Niamh (8,3) khi mù màu deutan, ngưỡng 10. Số ở `ho-so-nhan-vat.md` mục 2a | Vừa | Vẽ Ingrid và Linh thì tách bằng dáng: Ingrid thấp rộng vai, đai công cụ lớn. Kiểm ảnh xám trước khi lên màu |
| Bốn PC đều mặc đồ trắng nên lẫn nhau trong co-op | Cao | Màu slot từ 30% diện tích bộ đồ trên sprite, thử ở ART-15 |
| Ảnh concept đều là ảnh AI | Vừa | Không dùng làm asset cuối khi artist chưa duyệt rõ. Ghi lại để khai báo trên Steam |
| Ảnh nháp chưa commit chỉ nằm trên máy đã gen | Vừa | Kiểm máy công ty trước khi làm ART-03, ART-04, ART-10 |

## 5. Cách chạy một việc

1. Art Leader viết brief, đối chiếu từng món với GDD và `config/DecisionRegister.csv`.
2. Vai làm, tự kiểm. Mỗi việc tối đa 4 lần sinh ảnh, quá thì dừng báo Art Leader.
3. `art-critic` chấm, ghi `production/review-log.md`. Không tiêu chí nào dưới 3, trung bình từ 4.
4. Nguyễn Anh Thơ duyệt hình. Chỗ khác luật Lead thì lên mục 3 cho Lead quyết.
5. Art Leader đổi trạng thái ở đây, ghi `production/DECISIONS.md`, báo GDM chỗ GDD cần sửa.

Công cụ theo máy: laptop G15 có Python 3.13, Pillow và Codex (từ 2026-12-24, đường dẫn Codex lấy bằng `find-codex.sh` của skill `gpt-bridge`), numpy, scipy (Lead cho cài), chưa có Node và OpenCV. `tools/asset_gate.py` chạy được, test đạt. Đợt đang chạy: `projects/the-novent/phoi-hop-dot-1.md`.

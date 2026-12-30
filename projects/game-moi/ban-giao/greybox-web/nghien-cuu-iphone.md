# Chơi The Novent trên iPhone (GD-188)

Tra ngày 2026-12-30. Chưa thử trên máy thật. Dòng ghi "chưa xác nhận" là chưa có nguồn hoặc chỉ máy thật mới biết.

## Kết luận

Cách nên làm: đăng bản chạy riêng (GD-187) lên GitHub Pages cạnh wiki, Lead thêm vào màn hình chính từ Safari, mở bằng biểu tượng và cầm ngang. Mất thanh địa chỉ của Chrome và thanh claude.ai. Đổi lại là ai có link cũng chơi được. Repo đã public nên mã và hình vốn đã xem được, đăng Pages chỉ thêm chỗ bấm chơi ngay.

Không muốn công khai: dùng Cloudflare Pages kèm Access, miễn phí, chỉ email được mời mới vào, nhưng phải thử đăng nhập trong bản mở từ màn hình chính trước.

Ván đang chơi trên link claude.ai không tự sang được cách nào. Muốn giữ thì game cần thêm "Chép ván" và "Dán ván".

## So các cách mở

| Cách | Kín màn tới đâu | Ai xem được | Phải làm gì | Tốn bao lâu | Giữ ván cũ |
|---|---|---|---|---|---|
| Link claude.ai trong Chrome (đang dùng) | Còn thanh trình duyệt và thanh claude.ai | Người được mời | Không | 0 | Có |
| Thêm link claude.ai vào màn hình chính | Mất thanh trình duyệt, còn thanh claude.ai (chưa xác nhận), phải đăng nhập lại (chưa xác nhận) | Người được mời, cần tài khoản Claude | Lead bấm Chia sẻ, Thêm vào MH chính | 1 phút | Chưa xác nhận |
| GitHub Pages, mở từ màn hình chính | Không còn thanh nào của trình duyệt | Ai có link | Lead cho phép, GDM đẩy gói, Lead thêm biểu tượng | Vài phút sau khi gói GD-187 xong | Không |
| Cloudflare Pages + Access | Như trên, trừ trang đăng nhập lúc đầu | Email được mời, tối đa 50 | Lead mở tài khoản Cloudflare, đẩy gói, bật Access cho cả `*.pages.dev` | Khoảng nửa giờ | Không |
| Tailscale từ máy công ty | Như GitHub Pages (chưa xác nhận) | Máy trong tailnet, gói miễn phí 6 người, chỉ dùng phi thương mại | Mở tài khoản, cài trên máy tính và iPhone, máy tính luôn bật | Khoảng nửa giờ | Không |
| Server trong Wi-Fi công ty | Như GitHub Pages (chưa xác nhận) | Người cùng Wi-Fi | Chạy server trên máy tính | Vài phút | Không, đổi IP là mất ván |
| GitHub Pages riêng tư | Như GitHub Pages | Người trong tổ chức | Cần GitHub Enterprise Cloud, trả phí | Không nên | Không |

## 1. Mở từ màn hình chính

| Điều | Trả lời |
|---|---|
| iOS 26 trở lên | Mọi trang thêm vào màn hình chính đều mở dạng web app theo mặc định, có công tắc "Open as Web App" để tắt [1] |
| iOS 16.4 tới 18 | Trang phải khai manifest hoặc thẻ `apple-mobile-web-app-capable` thì mới mở không thanh địa chỉ. Gói GD-187 đã khai cả hai |
| iOS 16.0 tới 16.3 | Chỉ Safari thêm được. Từ 16.4 trình duyệt khác cũng được thêm nếu họ hỗ trợ [2] |
| Chrome | Có mục "Thêm vào MH chính" trong menu Chia sẻ [3]. Biểu tượng tạo từ Chrome mở kiểu gì thì chưa xác nhận, nên bảo Lead dùng Safari |
| Khóa xoay ngang | Không. iOS bỏ qua `orientation` trong manifest [2]. Người chơi tự cầm ngang và tắt khóa xoay dọc của máy. Game cần lời nhắc xoay ngang |
| Thanh trạng thái | Đang có lỗi WebKit 301994: thanh trạng thái vẫn hiện ở bản mở từ màn hình chính (iOS 26.1, sửa ở 26.2, mở lại với bản thử iOS 27) [4]. Cầm ngang có hiện không thì phải xem máy thật |
| Vạch Home | Trang web không ẩn được (chưa xác nhận bằng nguồn). Gói đã đặt `viewport-fit=cover`, nút phải chừa `safe-area-inset` |
| Thêm chính link claude.ai | Biểu tượng mở trang claude.ai, game vẫn nằm trong khung của claude.ai nên thanh của Claude còn (chưa xác nhận). Không giải quyết được phàn nàn |

## 2. Cách không đăng công khai

- **Artifact claude.ai** (đang dùng): mời đích danh được, người xem cần tài khoản Claude, tối đa 50 người ngoài tổ chức [5]. Không bỏ được thanh Claude.
- **Cloudflare Pages + Access**: gói miễn phí tối đa 50 người [6]. Mặc định Access chỉ chặn bản xem thử, phải làm thêm bước xóa dấu `*` để chặn cả `*.pages.dev` [7]. Đăng nhập bằng mã gửi email. Đăng nhập trong web app màn hình chính có giữ phiên không: chưa xác nhận.
- **Tailscale**: gói Personal 6 người, chỉ phi thương mại (nguồn bên thứ ba) [8]. Game bán đứt nên chỉ hợp để thử.
- **GitHub Pages riêng tư**: chỉ có ở GitHub Enterprise Cloud [9].

Không mở tài khoản và không cài gì trong đợt này.

## 3. Ván lưu

| Câu | Trả lời |
|---|---|
| Lưu ở đâu | `localStorage`, khóa `novent.choi` (`src/game/index.mjs`) |
| Safari và biểu tượng màn hình chính | Tách nhau: web app không thuộc Safari, đếm ngày riêng [10] |
| Chrome và hai nơi kia | Tách, vì là app khác (chưa xác nhận bằng nguồn) |
| Link claude.ai và trang GitHub Pages | Khác tên miền nên chắc chắn không chung dữ liệu |
| Bao lâu iOS xóa | Trong Safari: sau 7 ngày có dùng Safari mà không chạm vào trang [10] (bài 2020). Web app chỉ đếm ngày chính nó được mở, nên gần như không bị xóa nếu còn chơi |
| Lý do xóa khác | Máy thiếu chỗ hoặc vượt hạn mức, xóa trang lâu không dùng trước. Web app màn hình chính dễ được cấp lưu bền hơn [11] |
| Chrome | Luật 7 ngày có áp cho Chrome iOS không: chưa xác nhận |
| Mang ván cũ sang | Game chưa có cách. Cần hai nút ở Cài đặt: "Chép ván" (chép chuỗi vào bộ nhớ tạm) và "Dán ván" (dán, kiểm phiên bản rồi mới ghi). Việc nhỏ, giao Tech Lead nếu Lead muốn giữ ván |

## Nguồn

1. https://webkit.org/blog/17333/webkit-features-in-safari-26-0/
2. https://firt.dev/notes/pwa-ios/ (ghi chú bên thứ ba, cập nhật 2026-10-13)
3. https://support.google.com/chrome/answer/15085120?co=GENIE.Platform%3DiOS
4. https://bugs.webkit.org/show_bug.cgi?id=301994
5. https://support.claude.com/en/articles/9547008-share-artifacts
6. https://www.cloudflare.com/plans/zero-trust-services/
7. https://developers.cloudflare.com/pages/platform/known-issues/
8. https://tailscale.com/docs/account/manage-plans/free-plans-discounts
9. https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site
10. https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
11. https://webkit.org/blog/14403/updates-to-storage-policy/

## 4. Cử chỉ hệ thống

| Cử chỉ | Game đã chặn chưa (đọc mã) | Ghi chú |
|---|---|---|
| Kéo giật trang, nảy trang | Có: `overscroll-behavior: none`, `touch-action: none` ở `html.cham` | iOS không luôn theo `overscroll-behavior` [12], cần thử máy thật |
| Chạm hai lần, chụm để phóng | Có: `touch-action: none`, vùng cuộn dùng `pan-y` | Chưa xác nhận trên máy |
| Giữ lâu hiện menu, bôi chọn chữ | Có: chặn `contextmenu`, `user-select: none`, `-webkit-touch-callout: none` | |
| Vuốt mép trái để lùi trang | Chưa | Cần trái nằm sát mép trái nên dễ vuốt nhầm. Chặn được bằng `preventDefault` ở `touchstart` sát mép [13]. Bản mở từ màn hình chính có còn cử chỉ này không: chưa xác nhận |
| Vạch Home | Không chặn được (chưa xác nhận bằng nguồn) | Nút đáy đã chừa `safe-area-inset-bottom`, trừ hai chỗ ở bảng lỗi |

## 5. Âm thanh

| Chuyện | Hiện trạng trong mã | Việc |
|---|---|---|
| Khóa tiếng tới cú chạm đầu | Đã xử lý: mở ở `pointerdown`, `pointerup`, `keydown` (`src/am-thanh/index.mjs`) | Không |
| Công tắc im lặng | Không đặt `navigator.audioSession`, nên gạt im lặng là mất tiếng [14] | Đặt `audioSession.type = 'playback'` (Safari 16.4 trở lên). Đổi lại nhạc Lead đang nghe sẽ tắt. Lead chọn |
| Có cuộc gọi, khóa máy rồi quay lại | Cú chạm chỉ `resume()` khi trạng thái là `suspended`. Safari có thể để `interrupted` [14] | Đổi điều kiện thành khác `running`. Một dòng |

Nguồn mục này là ghi chép của lập trình viên, không phải tài liệu WebKit.

## 6. Sức máy

- Apple không công bố trần bộ nhớ một trang. Vượt trần thì Safari giết tiến trình và tải lại trang, lặp nhiều thì báo "A problem repeatedly occurred" [15].
- `greybox-web/anh` có 1612 hình, giải nén hết là khoảng 2,5 GB. Game không giữ hết: kho hình trần 180 MB (150 MB ở mức Nhẹ), `src/render/nong.mjs`. Trần này không tính canvas, tiếng và WebGL của hình 3D.
- Hình 3D bật `antialias` (`src/nhan-vat/index.mjs`), tốn thêm bộ nhớ. Máy tự tải lại thì tắt khử răng cưa trên màn chạm là việc thử đầu tiên.
- Game có bị tải lại trên iPhone hay không: chưa xác nhận, chỉ máy thật mới biết. Chưa đo bộ nhớ.

## Kiểm trong game

Chụp bằng Edge giả lập cảm ứng ở 844x390 và 750x260 (có chừa 47 px hai bên, 21 px đáy như máy tai thỏ) và 667x375 (không chừa). Đây không phải Safari. Trong claude.ai, game nằm trong khung nên lề an toàn có thể khác. Ảnh: `anh-iphone/to-844.jpg`, `to-750.jpg`, `to-667.jpg`, vạch tím là lề an toàn.

Không thấy nút nào dưới 44 px trong các màn đã chụp.

| # | Lỗi | Cỡ | Mức |
|---|---|---|---|
| L1 | Màn mở đầu: "Cách chơi" và "Cài đặt" tụt khỏi đáy màn | 750x260 | Cao |
| L2 | Tạm dừng: "Về màn mở đầu" tụt khỏi đáy màn | 750x260 | Cao |
| L3 | Cảng: cần trái đè lên bảng "Đang chế", danh sách hàng bị cắt đáy | 750x260 | Cao |
| L4 | Cảng: danh sách hàng đè chữ "Ô cất" | 667x375, 844x390 | Vừa |
| L5 | Cài đặt: chỉ thấy một đến hai dòng, nhãn gãy ba bốn hàng | 750x260, 667x375 | Vừa |
| L6 | Báo cáo phiên: tiêu đề bị cắt mép trên | 750x260 | Vừa |
| L7 | Bay: ô mục tiêu dài bốn năm dòng che góc trái trên | 750x260, 667x375 | Vừa |
| L8 | Đồng hồ phiên, bảng "Chờ đơn", nút tạm dừng ở cảng và mép trái World Map lấn vào lề tai thỏ | 844x390, 750x260 | Thấp |
| L9 | Nút "Tiếp tục" ở báo cáo nằm trong vùng vạch Home | 844x390, 750x260 | Thấp |

Chưa chụp: khung thoại với NPC trong trạm (mới chụp câu dẫn cảnh tỉnh dậy), Sổ tay, Kho, Xưởng. Ảnh Cargo và Scrapmaw pha 1 hiện phím bàn phím vì công cụ chụp bấm phím, không tính là lỗi.

## Việc nên làm, xếp theo lợi ích trên công sức

| Thứ tự | Việc | Công sức | Ai |
|---|---|---|---|
| 1 | Đăng bản chạy riêng (GD-187) để mở từ màn hình chính | Nhỏ | GDM, sau khi Lead cho phép |
| 2 | Sửa L1, L2, L3 cho màn thấp dưới 300 px | Vừa | Tech Lead |
| 3 | `resume()` khi tiếng ở trạng thái khác `running` | Một dòng | Tech Lead |
| 4 | Lời nhắc xoay ngang nếu chưa có ở bản mở từ màn hình chính | Nhỏ | Tech Lead |
| 5 | "Chép ván" và "Dán ván" | Nhỏ | Tech Lead, nếu Lead muốn giữ ván |
| 6 | Phát tiếng khi gạt im lặng | Một dòng | Lead chọn |
| 7 | Chặn vuốt mép trái, sửa L4 tới L9 | Nhỏ tới vừa | Tech Lead, sau khi thử máy thật |

## Lead tự thử trên máy

1. Mở trang bằng Safari, bấm Chia sẻ rồi "Thêm vào MH chính", mở bằng biểu tượng và cầm ngang: còn thanh nào ở trên không?
2. Nhìn đáy màn: vạch Home có đè lên nút nào không?
3. Ở màn mở đầu và Tạm dừng: có nút nào bị mất nửa dưới không?
4. Kéo cần trái từ sát mép trái sang phải vài lần: trang có lùi hay trượt đi không?
5. Gạt công tắc im lặng: còn nghe tiếng không?
6. Đang chơi thì khóa máy một phút rồi mở lại và chạm: tiếng có trở lại không?
7. Bay vào Station Cinder đánh Scrapmaw: trang có tự tải lại không?
8. Đóng hẳn rồi mở lại bằng biểu tượng: ván còn không?

## Nguồn thêm

12. https://www.xjavascript.com/blog/how-to-prevent-pull-down-to-refresh-of-mobile-chrome/
13. https://pqina.nl/blog/blocking-navigation-gestures-on-ios-13-4/
14. https://github.com/dirkharrington/chronograph/pull/36
15. https://bugs.webkit.org/show_bug.cgi?id=300782

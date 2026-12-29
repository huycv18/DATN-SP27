# Đợt 73: cheat dịch chuyển trên bản đồ (GD-171)

Slug: `game-moi`. Người giao: GDM, 2026-12-29. Nhánh: main. Lead: "thêm cheat dịch chuyển trên map". Nối tiếp bảng cheat GD-159 (`briefs/dot64-bang-cheat.md`).

## Cách dùng

1. Bảng cheat, thẻ Lúc bay: thêm công tắc **"Dịch chuyển trên bản đồ"**.
2. Bật rồi mở bản đồ lớn, chạm hay bấm chuột vào một điểm: hiện ghim và nút **"Dịch tới đây"**. Bấm nút là tới ngay, bản đồ tự đóng. Một ngón kéo và hai ngón chụm vẫn dời và phóng như cũ.
3. Cạnh công tắc có danh sách bấm là tới: hành lang về trạm, Recall Beacon gần nhất, cửa Station Cinder, buồng của Ingrid, buồng của Linh, cửa phòng Scrapmaw. Đang ở cảnh khác thì game tự chuyển cảnh.

## Luật

- Đáp xuống chỗ trống gần điểm chọn nhất, không kẹt trong vật cản hay ngoài rìa bản đồ. Không tìm được chỗ trong 6 u thì báo một dòng và đứng yên.
- Tới nơi thì vận tốc về 0, camera nhảy theo ngay, không trôi. Không tốn Oxy. Sương mở ở chỗ đáp như bay tới.
- Đang kéo buồng thì buồng đi cùng.
- Dùng được cả chỗ chưa mở sương. Bật công tắc thì bản đồ hiện mờ vật cản lớn ở vùng chưa mở, để biết mà chọn.
- Chỉ chạy trong ván cheat, "Về ván thật" trả lại y như trước. Tắt cheat thì bản đồ không có ghim hay nút.

## Xong khi

- Test: dịch 500 điểm ngẫu nhiên trên hai cảnh, không lần nào kẹt trong vật cản. Ván thật không đổi sau khi về.
- Ảnh bản đồ có ghim và nút ở 962x325 và 1920x1080.

Dev 1 làm ngay sau GD-170 vì cùng `tools/index.mjs`, trước GD-168. Vào cùng bản với GD-170.

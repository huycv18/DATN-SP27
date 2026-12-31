# 6. Số sàn và luật layout cho PC

Dùng khi: chốt độ phân giải tham chiếu, cỡ chữ, vùng bấm, trạng thái control, screen stack và focus cho một màn hay cả UI của game PC; hoặc khi UI vỡ ở ultrawide, Steam Deck, 4K.
Số trong file này là mặc định khi sản phẩm chưa chốt. Sản phẩm trong khung Ahy Studio đã có `projects/<slug>/so-hien-hanh.md` thì số ở đó thắng; muốn đổi thì ghi đề xuất vào `de-xuat/`, không sửa thẳng.

Nhãn: **Có nguồn** (kèm link), **Thứ cấp** (đọc qua trích dẫn, chưa mở trang gốc), **Suy ra** (tính từ công thức, có cách tính), **Quy ước** (thói quen ngành, không có cơ quan nào ra số), **Giả định**, **Chưa biết**. Trước khi nộp chứng nhận (Steam Deck Verified, console) đọc lại trang gốc.

## 1. Độ phân giải phải quét

Chụp mọi màn ở đủ 6 cỡ. Mockup HTML dựng ở 1920x1080 rồi đổi viewport; build Unity thì chạy player ở từng cỡ (`-screen-width`, `-screen-height`).

| Cỡ | Tỉ lệ | Vì sao quét | Soi gì |
|---|---|---|---|
| 1280x720 | 16:9 | Máy yếu, cửa sổ nhỏ | Chữ 18 px tham chiếu còn 12 px thật: còn đọc được không; icon trong nút có vỡ nét không |
| 1920x1080 | 16:9 | Cỡ hay gặp, độ phân giải tham chiếu | Bố cục gốc; mọi số sàn đo ở cỡ này |
| 2560x1440 | 16:9 | Màn 27 inch | Ảnh UI raster có mờ khi phóng 1,33 lần không |
| 3440x1440 | 21:9 | Ultrawide | HUD neo góc có văng ra quá xa mắt không; menu có kéo giãn méo không; nền có lộ mép không |
| 3840x2160 | 16:9 | 4K | Sprite UI có đủ độ phân giải (thiết kế gốc ít nhất 2x hoặc vector); viền 1 px có mất không |
| 1280x800 | 16:10 | Steam Deck | Chiều rộng hụt (xem bảng 2); chữ ở 30 cm; chỉ có tay cầm và màn cảm ứng |

TV (1920x1080 hoặc 3840x2160 qua HDMI) là phụ: thêm một lượt soi vùng an toàn 90% ở mục 3.
## 2. Một chính sách scale cho cả UI

Luật: một độ phân giải tham chiếu, một cách scale, áp cho mọi Canvas và mọi Panel. Không tự scale từng màn.

- **UGUI**: mỗi Canvas gắn `CanvasScaler`, `UI Scale Mode = Scale With Screen Size`, `Reference Resolution = 1920 x 1080`, `Screen Match Mode = Match Width Or Height`. ([Unity docs, CanvasScaler](https://docs.unity3d.com/Packages/com.unity.ugui@2.0/manual/script-CanvasScaler.html))
- **UI Toolkit**: cùng ba thiết lập nằm trên asset `PanelSettings` (`Scale Mode = Scale With Screen Size`, `Reference Resolution`, `Screen Match Mode`, `Match`). Mọi UIDocument dùng chung một asset. ([Unity docs, Panel Settings](https://docs.unity3d.com/Manual/UIE-Runtime-Panel-Settings.html))

Chọn `Match` bằng số, không chọn theo cảm giác. CanvasScaler lấy trung bình log giữa tỉ lệ chiều rộng và chiều cao, nên vùng vẽ tính theo đơn vị tham chiếu như sau (**Suy ra**, tính theo công thức trong docs CanvasScaler):

| Màn thật | Match = 0 (theo rộng) | Match = 0,5 | Match = 1 (theo cao) |
|---|---|---|---|
| Mọi cỡ 16:9 | 1920x1080 | 1920x1080 | 1920x1080 |
| 3440x1440 (21:9) | 1920x804 | 2226x932 | 2580x1080 |
| 2560x1080 (21:9) | 1920x810 | 2217x935 | 2560x1080 |
| 1280x800 (Steam Deck) | 1920x1200 | 1821x1138 | 1728x1080 |

Đọc bảng: ở 21:9, Match 0 và 0,5 làm chiều cao vùng vẽ tụt dưới 1080, layout dọc chồng lên nhau. **Mặc định cho game PC: `Match = 1`**, và layout phải chịu được chiều rộng 1728 (Steam Deck). Game không nhắm Steam Deck vẫn giữ mức 1728 vì cửa sổ 16:10 trên laptop cũng ra số đó. Sản phẩm đã chốt khác thì theo `so-hien-hanh.md`.

**Ultrawide, chọn một trong hai và ghi vào spec màn (`3-spec-man-va-hud.md`):**

| Cách | Làm | Hợp với |
|---|---|---|
| HUD neo góc giãn ra | Phần tử neo vào cạnh, khoảng trống mới nằm giữa | Game chậm, chiến thuật, nhìn cả màn |
| Giữ khung 16:9 cho HUD | HUD nằm trong một khung 16:9 ở giữa, hai bên chỉ có cảnh | Game hành động, mắt dán vào giữa |

Cả hai cách đều nên có setting "độ rộng HUD" (**Quy ước**). Menu và popup luôn nằm trong khung 16:9 ở giữa; chỉ nền giãn ra. UI pixel art phải scale theo bội số nguyên, chọn độ phân giải tham chiếu chia hết cho màn đích.

## 3. Số sàn

**Cỡ chữ** đo theo chiều cao glyph ở màn thật, tăng tuyến tính theo chiều cao màn ([XAG 101](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/101), Thứ cấp):

| Bối cảnh | Sàn | Nguồn |
|---|---|---|
| PC ở 1080p | 18 px (36 px ở 4K) | XAG 101 |
| TV, console ở 1080p | 26 px (52 px ở 4K) | XAG 101 |
| Chữ trong icon, glyph nút | 9 px PC, 13 px console | XAG 101 |
| Steam Deck 1280x800 | Tối thiểu 9 px, nên 12 px, đọc được ở 30 cm | [Steam Deck compatibility](https://partner.steamgames.com/doc/steamdeck/compat), Thứ cấp |
| Scale chữ | Tới 200% không mất nội dung | XAG 101 |

Với `Match = 1`, chữ 18 đơn vị tham chiếu ra 12 px ở 720p và 13,3 px ở Steam Deck, vẫn trên mức 12 px nên dùng (**Suy ra**). Setting cỡ chữ 200% làm vỡ layout cố định, nên thiết kế ô chữ tự giãn ngay từ wireframe (`4-wireframe.md`).

**Tương phản và vùng bấm:**

| Luật | Giá trị | Nguồn |
|---|---|---|
| Chữ thường trên nền | 4,5:1 | [XAG 102](https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/102), WCAG 2.x AA |
| Chữ lớn, phần tử hình quan trọng | 3:1 | XAG 102 |
| Chữ đè lên cảnh chơi | Có tấm nền, viền hoặc bóng để tỉ lệ giữ ở mọi khung hình | Quy ước |
| Vùng bấm chuột tối thiểu | 24x24 px ở 1080p | [WCAG 2.2, 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) |
| Hàng list khi tay cầm là chính | 56 px | Quy ước (ux-design pattern library) |
| Nút khi dùng con trỏ ảo bằng cần analog | 48x48 px ở 1080p | Giả định, chưa đo; chỉnh sau playtest |
| Vùng an toàn TV | 90% bên trong (1728x972 ở 1080p) | SMPTE ST 2046-1, Thứ cấp |

Màu không bao giờ là tín hiệu duy nhất. Colorblind, subtitle, giảm chuyển động và phần accessibility tổng thể: `8-accessibility.md`.

## 4. Trạng thái control

Vẽ đủ 6 trạng thái cho mọi control trước khi gọi màn là xong. Trạng thái normal là trạng thái ít thông tin nhất, không dùng nó để duyệt.

| Trạng thái | Do đâu | Cách vẽ mặc định (Quy ước) |
|---|---|---|
| Normal | Không gì | Nền, chữ, viền gốc |
| Hover | Chuột nằm trên | Sáng hơn khoảng 15%, con trỏ đổi |
| Focus | Phím mũi tên, Tab, D-pad, cần analog | Viền focus 2 px, cách 3 px, tương phản cao; trạng thái mạnh nhất trên màn |
| Pressed | Đang nhấn | Thu nhỏ 0,97 lần, 60-100 ms; tiếng ở lúc nhấn xuống |
| Selected | Đã chọn và giữ (tab đang mở, ô đang trang bị) | Viền dày hoặc dấu chọn; tồn tại cùng lúc với focus ở ô khác |
| Disabled | Không dùng được lúc này | Mờ khoảng 40%, không hover; cần lý do thì vẫn cho focus để hiện tooltip |

Hover khác focus. Chọn một trong hai cách và ghi vào spec:
- Chuột di vào nút nào thì nút đó nhận focus luôn, màn chỉ có một điểm sáng.
- Hover và focus tách riêng; viền focus chỉ hiện khi thiết bị dùng gần nhất là phím hoặc tay cầm (`7-input-va-rebind.md`, mục 3).

Không bao giờ để hai nút sáng ngang nhau. UGUI gọi hover là `Highlighted` và focus là `Selected`; trạng thái "selected" giữ lâu kiểu tab đang mở thì UGUI không có sẵn, phải tự vẽ.

**Tooltip** (Quy ước, theo ux-design pattern library): hiện sau 400 ms khi hover, 300 ms khi focus; rộng tối đa 300 px; tự lật khi sát mép màn; tương phản 4,5:1. Tooltip phải hiện khi focus, không chỉ khi hover, vì người cầm tay cầm không có hover. Thông tin bắt buộc để chơi không được chỉ nằm trong tooltip.

## 5. Screen stack và focus

Luồng màn mô hình hóa bằng một stack, không bằng cờ boolean (`isPaused`, `inSettings`); cờ thứ ba là vỡ. Sơ đồ luồng: `2-luong-man-hinh.md`.

1. Mở overlay (pause, settings, popup xác nhận) là push; Back là pop.
2. Chỉ màn trên cùng nhận input. Màn dưới tắt tương tác: UGUI đặt `CanvasGroup.interactable = false` và `blocksRaycasts = false`; UI Toolkit đặt `SetEnabled(false)` hoặc `pickingMode = Ignore` cho gốc màn dưới.
3. Mỗi màn nhớ ô đang focus lúc bị che. Pop xong thì trả focus đúng ô đó, không về ô đầu.
4. Mở màn là focus ngay một ô: hành động người chơi muốn làm tiếp nhất, không bao giờ là hành động phá hủy. Popup xóa save thì focus mặc định ở Hủy. UGUI: `EventSystem.current.SetSelectedGameObject(...)` trong `OnEnable`; UI Toolkit: `element.Focus()`.
5. Modal bẫy focus: D-pad và Tab không thoát ra màn sau. Navigation trong modal để Explicit nếu Automatic tìm sang màn dưới.
6. Back (Esc, nút B hoặc Circle) luôn chỉ làm "lùi một bước". Màn không cho lùi (bắt buộc chọn) thì Back không làm gì, không điều hướng đi chỗ khác. Ở màn gốc, Back mở hỏi thoát game.
7. Chuột di không được làm mất focus tay cầm. `InputSystemUIInputModule` mặc định bỏ chọn khi click vào nền (`deselectOnBackgroundClick`); tắt đi hoặc tự chọn lại ô gần nhất khi tay cầm bấm hướng.
8. Kiểm bằng máy: script mở lần lượt từng màn, báo lỗi nếu `EventSystem.current.currentSelectedGameObject` là null.

## 6. HUD chạy theo event

HUD nghe event khi giá trị đổi, không đọc trạng thái mỗi frame. Event không phát lại giá trị cũ, nên lúc đăng ký phải tự đặt giá trị ban đầu một lần.

```csharp
using System;
using UnityEngine;
using UnityEngine.UI;

public class Health : MonoBehaviour
{
    public event Action<int, int> Changed;   // current, max
    public int Current { get; private set; } = 100;
    public int Max { get; private set; } = 100;

    public void Damage(int amount)
    {
        Current = Mathf.Max(0, Current - amount);
        Changed?.Invoke(Current, Max);
    }
}

public class HealthBar : MonoBehaviour
{
    [SerializeField] Health health;
    [SerializeField] Image fill;             // Image Type = Filled

    void OnEnable()
    {
        health.Changed += OnChanged;
        OnChanged(health.Current, health.Max); // đặt giá trị ban đầu
    }

    void OnDisable() => health.Changed -= OnChanged;

    void OnChanged(int current, int max) =>
        fill.fillAmount = max > 0 ? Mathf.Clamp01((float)current / max) : 0f;
}
```

Sai: `void Update() { fill.fillAmount = health.Current / (float)health.Max; }`. Chạy kể cả khi không đổi, buộc HUD vào chi tiết của gameplay, và đổi text mỗi frame còn tốn rebuild layout.

## 7. Pause và thời gian

- Pause bằng `Time.timeScale = 0` thì mọi chuyển động của UI phải chạy theo unscaled time: `Animator.updateMode = AnimatorUpdateMode.UnscaledTime`, coroutine dùng `WaitForSecondsRealtime`, tween tự viết dùng `Time.unscaledDeltaTime`. Không thì menu pause đứng hình cùng game. ([Unity docs, Time.timeScale](https://docs.unity3d.com/ScriptReference/Time-timeScale.html))
- Input System đặt `Update Mode = Process Events In Fixed Update` thì khi `timeScale = 0` FixedUpdate không chạy và menu pause không nhận phím. Giữ chế độ Dynamic Update cho game có pause.

## 8. Chữ dài ra khi dịch

| Luật | Giá trị | Nguồn |
|---|---|---|
| Chuỗi dài | Chừa khoảng 30% (tiếng Đức hay dài thêm khoảng 30%) | Quy cho hướng dẫn IBM, Thứ cấp |
| Chuỗi ngắn dưới 10 ký tự | Chừa 100-200% | Như trên |
| Ngân sách làm việc | 40% | Quy ước |
| Tiếng Việt so với tiếng Anh | Dài hơn 25-30%, dấu cần thêm chiều cao dòng | Quy ước |

- Mọi chữ hiển thị đi qua string table ([Unity Localization](https://docs.unity3d.com/Packages/com.unity.localization@1.5/manual/index.html)). Không nướng chữ vào ảnh, không nối chuỗi bằng code.
- Nút và ô chữ tự giãn theo nội dung (`ContentSizeFitter`, Layout Group, hoặc flex trong UI Toolkit); không đặt chiều rộng cố định theo tiếng Anh.
- Icon tách khỏi chữ. Số, ngày, tiền định dạng theo locale.
- Kiểm: mỗi màn chụp một lần với chuỗi dài nhất (giả lập bằng cách nhân đôi chuỗi tiếng Anh hoặc dùng bản tiếng Đức).

## 9. Bẫy hay gặp

| Triệu chứng | Nguyên nhân | Sửa |
|---|---|---|
| UI chồng nhau ở 3440x1440 | `Match` 0 hoặc 0,5, chiều cao vùng vẽ còn 804-932 | `Match = 1`, layout chịu rộng 1728 |
| HUD tràn ra ngoài ở Steam Deck | Neo theo tọa độ cứng thiết kế cho rộng 1920 | Neo vào góc, Layout Group, kiểm ở 1280x800 |
| Tay cầm vào menu mà không có ô nào sáng | Mở màn không gọi focus, hoặc click nền đã bỏ chọn | Mục 5, bước 4 và 7 |
| Focus thoát khỏi popup ra menu sau | Màn dưới còn interactable | `CanvasGroup.interactable = false` |
| Menu pause đứng hình | Animation chạy theo scaled time | Unscaled time, mục 7 |
| Tay cầm không điều khiển được UGUI, hoặc lỗi lúc start | Scene còn `StandaloneInputModule` sau khi bật Input System | Thay bằng `InputSystemUIInputModule` (`7-input-va-rebind.md`) |
| UI pixel art nhòe | Scale lẻ | Bội số nguyên, canvas pixel perfect |
| Chữ bị cắt khi đổi sang tiếng Đức hoặc tiếng Việt | Nút rộng cố định | Tự giãn theo nội dung, mục 8 |
| Tooltip không bao giờ hiện với tay cầm | Chỉ bắt sự kiện hover | Bắt cả focus, mục 4 |

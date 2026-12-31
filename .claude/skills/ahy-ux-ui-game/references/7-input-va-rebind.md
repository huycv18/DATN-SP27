# 7. Input và rebind

Dùng khi: dựng action map, đặt luật chuột + phím song song tay cầm, đổi glyph nút theo thiết bị, làm màn rebind, hold hay toggle, buffer, deadzone; hoặc khi QA cần checklist kiểm input.
Engine của studio là Unity 6 với Input System 1.x. Code ở đây viết cho Unity; Godot, Roblox không nằm trong phạm vi.

## 1. Action map đặt tên theo hành động

Gameplay và UI chỉ đọc action có tên (`Jump`, `Attack`, `Move`, `Interact`), không đọc phím. Phím, nút, cần analog là dữ liệu gắn vào action. Rebind, nhiều thiết bị và phần lớn accessibility của input đều nhờ một tầng gián tiếp này.

- Đặt tên theo ý định: `Interact`, không phải `PressE`. Tên action xuất hiện trong spec màn (`3-spec-man-va-hud.md`), wireframe ghi tên action cạnh nút, không ghi "E".
- Tách map theo ngữ cảnh: `Player` (gameplay), `UI` (điều hướng menu), thêm map riêng cho xe, bản đồ nếu có. Bật map nào thì tắt map kia, để một phím dùng được ở hai ngữ cảnh mà không xung đột.
- Mỗi action có ít nhất một binding chuột + phím và một binding tay cầm. Unity 6 có project-wide actions (`InputSystem.actions`), dùng nó thay cho mỗi scene một asset riêng.
- Kiểm đầu tiên khi nhận một dự án: grep code gameplay tìm `Input.GetKey`, `Keyboard.current.` đọc thẳng. Mỗi chỗ là một chỗ không rebind được; ngoài tool debug thì phải về 0.
- Đọc đúng kiểu: action rời rạc (nhảy, bắn một phát) đọc theo cạnh, `WasPressedThisFrame()`; action liên tục (đi, ngắm) đọc trạng thái, `IsPressed()` hoặc `ReadValue<Vector2>()`. Đọc theo trạng thái cho nhảy thì nhảy lặp mỗi frame.

## 2. Parity chuột + phím và tay cầm

Luật: mọi màn đi hết được bằng chỉ chuột + phím và bằng chỉ tay cầm. Không màn nào bắt buộc chuột.

| Việc | Chuột + phím | Tay cầm |
|---|---|---|
| Di focus | Mũi tên, Tab / Shift+Tab | D-pad, cần trái |
| Xác nhận | Enter, Space, click trái | Nút dưới (A Xbox, Cross PS) |
| Lùi, hủy | Esc, click phải nếu game cho | Nút phải (B Xbox, Circle PS) |
| Đổi tab | Q / E hoặc click tab | LB / RB (L1 / R1) |
| Cuộn list dài | Lăn chuột, Page Up / Page Down | Cần phải, hoặc focus kéo list tự cuộn |
| Slider | Mũi tên trái, phải bước nhỏ; Page Up / Down bước lớn | D-pad trái, phải |
| Nhập chữ | Bàn phím | Bàn phím ảo; Steam Deck dùng bàn phím ảo của Steam |
| Kéo thả | Kéo chuột | Chọn rồi chọn chỗ đặt (hai lần bấm) |

Ghi chú (Quy ước, theo ux-design pattern library): Tab đi theo thứ tự đọc; D-pad đi theo hướng không gian, không nhảy giữa hai vùng không liên quan (thanh tab và nội dung là hai vùng). Nintendo đôi khi dùng B để xác nhận; nhắm Switch thì chốt quy ước và ghi DECISIONS.

Kéo thả, chuột phải, hover là ba thứ tay cầm không có. Mỗi chỗ dùng chúng trong wireframe phải có đường thay bằng tay cầm ghi ngay cạnh (`4-wireframe.md`).

## 3. Glyph nút theo thiết bị dùng gần nhất

- Theo dõi thiết bị gửi input gần nhất. Đổi sang tay cầm thì glyph, chữ hướng dẫn, viền focus đổi theo ngay, không cần khởi động lại. Người chơi có thể cầm tay cầm giữa chừng phiên.
- Unity: dùng `PlayerInput` thì nghe `onControlsChanged` và đọc `currentControlScheme`. Không dùng `PlayerInput` thì nghe `InputSystem.onActionChange` và xem `activeControl.device` của action vừa chạy.
- Lấy chữ hoặc glyph từ binding, không viết cứng: `action.GetBindingDisplayString(bindingIndex, out var layout, out var path)` trả tên hiển thị cùng layout thiết bị và đường dẫn control, dùng cặp này tra bảng sprite glyph. Binding đã rebind thì chữ tự đúng.
- Glyph theo họ tay cầm: kiểm `Gamepad.current is DualShockGamepad` (PlayStation), `XInputController` (Xbox), `SwitchProControllerHID` (Switch). Gán nút theo vị trí (South, East, West, North), rồi chọn bộ icon theo họ.
- Steam Input bật cho một tay cầm thì game thấy một tay cầm kiểu Xbox, glyph sẽ sai với tay PlayStation. Cần đúng thì hỏi Steam loại thật hoặc lấy glyph từ Steam (`GetGlyphPNGForActionOrigin`). ([Steam Input](https://partner.steamgames.com/doc/features/steam_controller))

## 4. Màn rebind

Yêu cầu tối thiểu (Có nguồn, input-systems; cùng ý với [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/)):

| Yêu cầu | Chi tiết |
|---|---|
| Rebind mọi action, cho mọi thiết bị | Chuột + phím và tay cầm là hai cột riêng |
| Kiểm xung đột | Phím đã dùng cho action khác cùng map thì báo, cho chọn Đổi chỗ hoặc Hủy |
| Lối thoát không rebind được | Esc và nút mở menu pause cố định, không cho gán |
| Về mặc định | Một nút reset cả bảng, có popup xác nhận, focus mặc định ở Hủy |
| Lưu ngay | Ghi khi rebind xong, nạp trước frame gameplay đầu tiên |
| Hiện tên phím theo bố cục của người chơi | Xem mục 7 |

Hai action thuộc hai map không bao giờ bật cùng lúc (menu và gameplay) được dùng chung phím; chỉ kiểm xung đột trong cùng map.

```csharp
using UnityEngine.InputSystem;

InputActionRebindingExtensions.RebindingOperation op;

void StartRebind(InputAction action, int bindingIndex)
{
    var previous = action.bindings[bindingIndex].overridePath;
    action.Disable();                               // không rebind action đang bật
    op = action.PerformInteractiveRebinding(bindingIndex)
        .WithControlsExcluding("<Mouse>/position")
        .WithControlsExcluding("<Mouse>/delta")
        .WithCancelingThrough("<Keyboard>/escape")  // Esc không gán được
        .OnMatchWaitForAnother(0.1f)
        .OnCancel(_ => Finish(action))
        .OnComplete(_ =>
        {
            if (HasConflict(action, bindingIndex))
            {
                // trả binding cũ, UI hỏi Đổi chỗ hay Hủy
                if (previous == null) action.RemoveBindingOverride(bindingIndex);
                else action.ApplyBindingOverride(bindingIndex, previous);
                ShowConflict(action, bindingIndex);
            }
            else SaveBindings(action.actionMap.asset);
            Finish(action);
        })
        .Start();
}

void Finish(InputAction action) { op.Dispose(); op = null; action.Enable(); }

bool HasConflict(InputAction action, int bindingIndex)
{
    var path = action.bindings[bindingIndex].effectivePath;
    foreach (var b in action.actionMap.bindings)
        if (b.action != action.name && !b.isComposite && b.effectivePath == path)
            return true;
    return false;
}

void SaveBindings(InputActionAsset asset) =>
    PlayerPrefs.SetString("bindings", asset.SaveBindingOverridesAsJson());

void LoadBindings(InputActionAsset asset)
{
    var json = PlayerPrefs.GetString("bindings", "");
    if (!string.IsNullOrEmpty(json)) asset.LoadBindingOverridesFromJson(json);
}
```

- Cột tay cầm chỉ nhận control tay cầm: thêm `.WithControlsHavingToMatchPath("<Gamepad>")`; cột phím thêm `"<Keyboard>"`.
- Reset về mặc định: `asset.RemoveAllBindingOverrides()` rồi lưu lại.
- `ShowConflict` là UI của dự án. Bản trên không kiểm xung đột giữa các phần trong cùng một composite (WASD của `Move`); cần thì so thêm theo `b.name`.
- Lưu bằng `PlayerPrefs` cho đơn giản; game có hệ save riêng thì ghi chuỗi JSON vào đó. ([Unity docs, interactive rebinding](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/ActionBindings.html#interactive-rebinding))

## 5. Hold hay toggle, buffer, deadzone

**Hold hay toggle.** Action mặc định phải giữ (ngắm, ngồi, chạy nhanh) có setting chuyển sang bấm một lần để bật, bấm lần nữa để tắt. Hold đọc `IsPressed()`; toggle lật cờ khi `WasPressedThisFrame()`. Không bắt bấm hai nút cùng lúc cho action thiết yếu; có đường một nút hoặc bấm lần lượt. Có lựa chọn giữ thay cho bấm liên tục (mash).

**Buffer lệnh** (Có nguồn, input-systems): nhớ một lần bấm đến sớm hơn lúc hợp lệ một chút (đánh khi đang hồi chiêu, xác nhận khi màn đang chuyển) rồi chạy ngay khi được phép.

| Luật | Giá trị |
|---|---|
| Cửa sổ thường dùng | 100-200 ms; combo game đối kháng hẹp hơn, xác nhận menu có thể dài hơn |
| Đơn vị | Giây theo game time (`Time.time`), để cửa sổ đứng yên khi pause và hit-stop |
| Một lần bấm | Chạy đúng một action, chạy xong thì xóa |
| Xóa toàn bộ | Khi chết, đổi scene, cutscene |
| Hai action cùng hợp lệ một lúc | Chọn theo thứ tự ưu tiên cố định |

Cửa sổ dài quá thì nhão và chạy nhầm, ngắn quá thì thấy game không nhận phím. Để cửa sổ là một hằng số chỉnh được từ báo cáo playtest. Số chốt của sản phẩm ghi ở `so-hien-hanh.md`.

**Deadzone.** Dùng deadzone tròn trên độ dài vector, không cắt từng trục; cắt từng trục làm đường chéo bị hút về trục. Unity có sẵn processor `stickDeadzone` (tròn) cho cần analog và `axisDeadzone` cho cò; mặc định `min = 0.125`, `max = 0.925` lấy từ Input Settings ([Unity docs, Processors](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/Processors.html)). Settings cho người chơi chỉnh: deadzone, độ nhạy (hệ số nhân), đường cong phản hồi để riêng với độ nhạy, đảo trục X và Y độc lập.

## 6. Ghi chú Unity Input System

- Bật Input System xong, scene UGUI còn `StandaloneInputModule` thì tay cầm không điều khiển được UI hoặc lỗi lúc start. Thay bằng `InputSystemUIInputModule` (nút "Replace" trên EventSystem). ([Unity docs, UI support](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/UISupport.html))
- `InputSystemUIInputModule` mặc định bỏ chọn khi click nền (`deselectOnBackgroundClick`); làm tay cầm mất focus. Xem `6-so-nen-tang-pc.md`, mục 5.
- Rebind một action đang bật sẽ lỗi; `Disable()` trước, `Enable()` sau như code mục 4.
- `Update Mode = Process Events In Fixed Update` cộng `Time.timeScale = 0` thì menu pause không nhận phím. Giữ Dynamic Update.
- Nạp binding đã lưu trước khi bật action map gameplay lần đầu.

## 7. AZERTY và bố cục phím

- Input System gán phím theo vị trí vật lý theo bố cục US: `<Keyboard>/w` là phím ở vị trí W, trên bàn phím AZERTY là phím Z. Vì vậy WASD vẫn đúng chỗ trên AZERTY, QWERTZ, Dvorak. ([Unity docs, Keyboard](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/Keyboard.html))
- Hiện chữ theo bố cục người chơi: `Keyboard.current.wKey.displayName` trả "Z" trên AZERTY. Glyph và hướng dẫn lấy từ `GetBindingDisplayString` (mục 3) đã theo bố cục.
- Phím gắn với ký tự (gõ chữ, phím tắt kiểu "I mở túi đồ" mà muốn theo chữ) dùng đường dẫn theo ký tự `<Keyboard>/#(i)`. Chọn một kiểu cho mỗi action và ghi vào spec.

## 8. Steam Deck và Steam Input

Steam Deck mặc định chỉ có tay cầm và màn cảm ứng, chạy qua Steam Input. Để đạt Verified: cấu hình tay cầm mặc định chơi được, glyph đúng Deck hoặc Xbox, không có launcher bắt dùng chuột, ô nhập chữ tự mở bàn phím ảo. ([Steam Deck compatibility](https://partner.steamgames.com/doc/steamdeck/compat), Thứ cấp; đọc lại trước khi nộp.)

## 9. Checklist kiểm input cho QA

Không chụp màn hình để xác nhận; ghi theo từng màn: tên màn, thiết bị, bước, kết quả. Mẫu báo lỗi theo `9-review.md`.

1. Rút chuột và bàn phím, cắm tay cầm, chơi từ màn tiêu đề tới hết một vòng chơi và mọi menu (settings, pause, shop, kết quả). Báo màn nào mở lên không có ô nào focus, màn nào focus kẹt hoặc thoát khỏi popup.
2. Làm lại vòng 1 với chỉ bàn phím (không chuột), rồi chỉ chuột + phím như người chơi PC thường.
3. Đang dùng tay cầm thì di chuột, rồi bấm D-pad: focus phải quay lại một ô, không mất.
4. Đổi thiết bị giữa chừng: glyph và chữ hướng dẫn đổi theo trong lúc chơi, không cần vào lại màn.
5. Back (Esc, B) ở mọi màn: lùi đúng một bước, focus trả về ô đã mở màn đó. Ở màn gốc thì hỏi thoát.
6. Popup: focus mặc định ở hành động an toàn; D-pad không ra được màn sau.
7. Rebind một action sang phím khác, một action sang nút tay cầm. Thoát game, mở lại: binding còn nguyên, glyph đúng phím mới.
8. Rebind trùng phím của action khác: có báo xung đột, Hủy trả về binding cũ.
9. Reset về mặc định hoạt động; Esc và nút pause không gán được.
10. Bố cục AZERTY (đổi trong Windows): WASD vẫn ở đúng vị trí, chữ hiện Z Q S D.
11. Tay cầm PlayStation và Xbox: glyph đúng họ. Có Steam Input thì ghi rõ glyph đang thấy.
12. Pause giữa lúc đang nhấn: menu nhận phím, animation menu chạy; thả pause không bắn action đã bấm trước khi pause.
13. Setting hold hay toggle, deadzone, độ nhạy, đảo trục: mỗi cái đổi xong có tác dụng ngay.
14. Steam Deck hoặc cửa sổ 1280x800: chơi hết menu bằng tay cầm, ô nhập chữ mở bàn phím ảo.

Kết luận mỗi lượt kiểm theo luật của qa: ĐẠT hoặc TRẢ LẠI có bước tái hiện. Thiết bị chưa kiểm thì ghi "chưa kiểm", không suy ra từ thiết bị khác.

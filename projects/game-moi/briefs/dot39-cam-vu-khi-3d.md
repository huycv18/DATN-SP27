# GD-122: Vũ khí cầm trên tay thành 3D, dáng cầm hai tay

game-moi. Lead 2026-12-25: "Dáng cầm vũ khí và góc của Vũ khí trông rất hài và không thật".

**Nguyên nhân:** người là model 3D, vũ khí là hình phẳng nhìn ngang, `veTayCam` xoay trên mặt màn hình. Ngắm lên hay xuống màn vẫn thấy mặt bên của súng, lật đột ngột khi đổi bên, luôn chúc 14 độ. Hai tay dang ra và giơ cao, không chạm súng. Plasma Rifle dài 1,45 u trong khi người cao 1,0 u.

**Hướng (PROPOSED):** món đang cầm thuộc về model nhân vật, dựng 3D đơn giản theo đúng tranh đã duyệt (`art/C/20-vu-khi/bay-mon/`), cùng cách tô và nét viền của người. Tranh 2D vẫn dùng cho icon, Xưởng, Shop, Kho, đồ rơi.

| Món | Dài (u) | Lúc chờ | Lúc dùng |
|---|---|---|---|
| Plasma Rifle | 0,80 | Ôm chéo trước ngực, nòng chúc 50 độ, sát thân | Báng tì vai phải, má áp ống ngắm, tay trái đỡ thân trước |
| Stasis Gun | 0,68 | Như Rifle | Báng tì vai, tay trái đỡ bình tím |
| Plasma Tether | 0,58 | Kẹp hông phải | Vác hông, tay trái giữ tay cầm trước, người ngả ra sau khi kéo |
| Mining Drill | 0,43 | Buông trước bụng | Hai tay ghì thẳng tới, vai đẩy theo |
| Thermal Cutter | 0,64 | Vác chéo, lưỡi hướng xuống | Hai tay cầm cán, đưa lưỡi dọc vết cắt |
| Salvage Cutter | 0,55 | Xách thấp bên phải | Tay sau ở cò, tay trước ở quai trên, tì xuống |
| Bộ kích nguồn | 0,26 | Xách một tay | Quỳ hoặc cúi, hai tay đưa hai kẹp vào trụ |

**Yêu cầu dáng:**
- Hai bàn tay khóa đúng hai chỗ nắm trên model, lệch không quá 0,03 u, khuỷu gập tự nhiên, cùi chỏ hạ xuống. Không tay nào dang ngang hay giơ quá vai.
- Súng nằm trong mặt phẳng chơi, chỉ đúng hướng ngắm, thu ngắn theo góc camera như người. Phần sau thân người thì bị người che.
- Thân đứng nghiêng 25 đến 35 độ so với hướng bắn, đầu nhìn theo hướng ngắm. Thân trên xoay theo ngắm trước, quá 70 độ thì hông và chân xoay theo. Xoay êm 720 độ mỗi giây, không lật.
- Bay nhanh và Dash thì ép súng sát thân. Bắn thì lực giật đi qua vai và thân. Đổi món có một nhịp cất và rút 0,2 giây, không cản việc bắn.
- Đầu nòng lấy từ model để VFX và tia bắn ra đúng chỗ. Bỏ bảng `NONG` tính trên hình phẳng.

**Làm theo bước:** 1) Plasma Rifle và Plasma Tether, cả Việt và Niamh, gửi GDM bảng tám hướng, mỗi hướng lúc chờ và lúc bắn, cộng một video 10 giây xoay ngắm. 2) Duyệt rồi làm năm món còn lại.

**Tiêu chí:** test đo khoảng cách bàn tay tới chỗ nắm ở tám hướng, test nòng chỉ đúng hướng ngắm sai không quá 2 độ trong mặt phẳng chơi. Vẽ người không tăng quá 1 ms.

**Phân việc:** Tech Lead dựng model và khớp tay. Art Lead cấp tờ dáng: mỗi món một hình nhìn trước, một hình nhìn ngang của Việt đang cầm, kèm chỗ hai tay nắm. Dev 5 lấy đầu nòng mới cho VFX.

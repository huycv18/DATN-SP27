# 05_AmThanh: âm thanh và nhạc

Có {{DEM}}. Mọi file là WAV 48 kHz, 16 bit. Mọi số là PROPOSED (chưa duyệt bằng tai xong), trừ khi GDD ghi khác.
Chưa đủ: tab AUDIO ASSETS LIST còn {{THIEU}} chưa có file riêng, xem `am-con-thieu.csv`.

| Thư mục | Nội dung |
|---|---|
| `SFX/` | tiếng động, mono. File tên có `_Loop`, và `SFX_Tether_Slip`, lặp liền đầu cuối |
| `Am-nen/` | nền trạm, nền Vành đai ngoài, tiếng thở 4 mức. Lặp liền |
| `Giong/` | 38 câu giọng máy VieNeu-TTS v3 Turbo, giọng Ngọc Huyền (Apache-2.0, dùng thương mại được). Một giọng cho mọi vai, khác cao độ và tốc độ. Câu qua bộ đàm đã lọc sẵn |
| `Nhac/Lop/` | nhạc tách lớp, lặp liền |
| `Nhac/Cau-nhan/` | câu nhấn, mỗi loại 3 bản, chưa có vang |
| `Nhac/Not/`, `Nhac/Not-mau/` | nhạc dạng dữ liệu và nốt mẫu, chỉ cần khi muốn chơi từ nốt |
| `bang-am.csv` | mỗi file một dòng: nghĩa, lúc nào kêu, điều kiện, lặp, mức, nhóm, ưu tiên, giới hạn, đổi cao độ, độ dài |

Cách dựng lại: `tools/am-thanh/xuat-unity.mjs`. Nguồn luật: tab AUDIO ASSETS LIST, `briefs/dot41-am-thanh.md`, `briefs/dot45-giong-vao-game.md` (SFX, giọng), `gdd/he-thong/am-nhac.md` (nhạc).

## 1. Trộn

Đường âm: từng tiếng -> nhóm (nhac, hieuUng, canhBao, giong) -> Tổng -> nén -> loa. Ba nhóm đầu đi qua một nút chung để hạ khi có người nói.

Mức cuối của một tiếng = `muc` trong bảng x mức thêm ghi ở cột điều kiện x mức nhóm x mức Tổng x 2,37 (bù).
Thanh trong Cài đặt đổi ra hệ số bằng (phần trăm / 100) bình phương.

| Nhóm | Thanh mặc định | Hệ số cuối ở mặc định | dB |
|---|---|---|---|
{{THANH}}

Thanh Tổng mặc định 80%. Ở mặc định, hieuUng ra gần đúng độ to của file.

| Luật | Giá trị |
|---|---|
| Nén tổng | ngưỡng -6 dB, knee 4 dB, tỉ số 12:1, attack 2 ms, release 120 ms |
| Có người nói | nhóm nhac, hieuUng, canhBao hạ {{HA}} dB (vào khoảng 60 ms, ra khoảng 250 ms) |
| Trần số tiếng | {{TOI_DA}} tiếng cùng lúc. Hết chỗ thì cắt tiếng một lần có ưu tiên thấp nhất, cùng mức thì cắt tiếng cũ nhất. Tiếng lặp không bị cắt. Tiếng mới kém hơn mọi tiếng đang kêu thì bỏ |
| Cùng một âm | cách nhau ít nhất 30 ms. Chồng tối đa 4 (tiếng thứ 5 cắt tiếng cũ nhất). Đã có 2 tiếng trở lên thì tiếng mới chia căn bậc hai số tiếng |
| Chống tiếng rít | một âm bị gọi quá 8 lần trong 1 giây thì chỉ còn kêu cách nhau 0,5 s, mức x0,5, ghi log một lần |
| Đổi cao độ | ngẫu nhiên +-4% cho tiếng một lần, trừ cảnh báo, giao hàng, bắt được, tàu |
| Âm lặp | gọi mỗi khung với mức đang muốn. Vào, ra mặc định trong khoảng 0,12 s. Đổi bản (tiếng thở) thì chuyển chéo 0,35 s |
| Tiếng nhiều bản | chọn ngẫu nhiên, không lặp đúng bản vừa nghe |

### Bài học: tiếng rít 28 lần mỗi giây

Hôm 2026-12-26 game phát một tiếng rít không dứt. Hai đàn Driftlife ở ranh hai khu bị trùng mã, bộ phát so khung trước với khung này theo mã, nên khung nào cũng thấy "con này vừa đổi trạng thái" và gọi cùng một âm ngắn khoảng 28 lần mỗi giây.

| Lớp chặn | Cách làm ở web | Ở Unity |
|---|---|---|
| Sửa gốc | sinh đàn không còn trùng mã | mã con vật phải duy nhất trong cả chuyến, có phép kiểm |
| Theo dõi đúng con | nhớ trạng thái theo đối tượng, không theo mã (`index.mjs`) | nghe sự kiện của chính con vật, hoặc nhớ theo tham chiếu |
| Chỉ kêu khi có chuyện | tiếng trúng đòn chỉ khi có `creature:damage` và máu giảm | tiếng gắn với sự kiện, không suy từ so sánh mỗi khung |
| Lưới cuối (`may.mjs`) | quá 8 lần gọi mỗi giây thì còn 2 lần, nhỏ một nửa, ghi cảnh báo một lần. Chồng tối đa 4 | làm y hệt trong bộ phát tiếng, mọi tiếng một lần đều đi qua |

## 2. Nhạc

Mỗi bài là một nhóm lớp cùng độ dài. Phát tất cả cùng lúc từ 0, lặp, và chỉ chỉnh âm lượng từng lớp. Không bao giờ phát lẻ một lớp từ giữa chừng.

| Bài | Vòng | Nhịp | Lớp (`Nhac/Lop/`) | Mức trong game |
|---|---|---|---|---|
| Trạm | 68,575 s | 84 BPM, 24 ô 4/4 | `BGM_Station_` phim, phimDu, bass, moc, sao, xat | 0,6 |
| Ngoài không gian | 72 s | không nhịp cố định, đếm theo giây | `BGM_Wake_` nen, chude, giua, xa, nha, nguyhiem | 0,35 |

Giây vào và ra của lớp ngoài: nen 4, chude 2, giua 6, xa 8 (đạt khoảng 95% trong chừng đó giây). Lớp trạm khoảng 2 s.

Sáu lớp trạm bật hết là đúng bản A Huy đã chọn. nen + chude là khu Gần, giua và xa là hai lớp thêm của bản A. nha và nguyhiem chỉ có trong game.

### Lớp theo tình huống

| Tình huống | Lớp bật | Ghi chú |
|---|---|---|
| Trạm, chưa sửa gì | phim | |
| Trạm, sửa dần | thêm bass (Khoang neo), moc (Xưởng), sao (Liên lạc), xat (Cảng), phimDu (Động cơ) | đổi trong khoảng 2 s |
| Ngoài, khu Gần | nen, chude | |
| Ngoài, khu Giữa | nen, chude, giua | ở khu mới quá 3 s mới đổi |
| Ngoài, khu Xa | nen, chude, giua, xa | |
| Oxy còn 50% | bỏ chude | |
| Oxy còn 25% | lọc cả bài ở 600 Hz | nghe như qua nước |
| Oxy còn 10% | mọi lớp x0,12, không có nguyhiem | chỉ nha giữ nguyên |
| Gần cửa Ember | thêm nha | mức theo khoảng cách, xem bảng |
| Đang bị đuổi | thêm nguyhiem | giữ ít nhất 8 s |
| Cinder, trận Scrapmaw, cảnh tỉnh dậy | không có nhạc | bài riêng chưa làm (chặng 3) |
| Cảng | như trạm | bài riêng chưa làm (chặng 3) |

### Thời điểm

| Việc | Cách làm |
|---|---|
| Ra cửa khí | nhạc trạm đục dần (lọc 500 Hz) và tắt trong 1,5 s, lặng 5 tới 8 s, bài ngoài vào từ giây 69,5 của vòng (đủ nền dây) |
| Vào lại trạm | bài ngoài tắt trong 2 s, bài trạm phát từ đầu |
| Vòng trạm | chơi một vòng, tắt đuôi 3 s, nghỉ 15 tới 30 s, phát lại từ đầu |
| Chủ đề ngoài | 72 s có chude, rồi nghỉ 40 tới 90 s (còn nen và lớp khu) |
| Lặng hẳn | cứ hai lần chủ đề thì một lần tắt mọi lớp nền 20 tới 40 s. Đang bị đuổi thì không lặng |
| Chủ đề trở lại sớm | đổi khu, hoặc quay về trong 60 u quanh cửa |
| Tạm dừng | nhạc còn 1/3, lọc 500 Hz |
| Đang có thoại | nhạc x0,5 |
| Thanh Nhạc về 0 | dừng hẳn và giải phóng bộ nhớ |

Chỗ nối: mỗi lớp đã dựng vòng tròn (đuôi nốt và đuôi vang quay về đầu), đặt Loop trong Unity là liền. Import kiểu Vorbis hay ADPCM thì nghe lại chỗ nối. Đừng để Unity cắt lặng đầu cuối.

### Câu nhấn

Phát đè lên nhạc, rơi vào phách gần nhất: trạm theo nửa phách (60/84/2 s), ngoài theo 0,25 s, trễ không quá 0,4 s. Hai câu cùng lúc: sửa khoang hơn bản vẽ, hơn mẫu 3 sao, hơn câu khác.
File khô. Game web cũng phát khô. Muốn có vang thì thêm ở Unity.

### Muốn chơi từ nốt

`Nhac/Not/nhac-a.json`: `tram` và `ngoai`, mỗi bài có `dai` (giây một vòng), `lop.<tên>` là danh sách nốt `[giây, nhạc cụ, mức, lệch trái phải -1..1, gửi vang, ...tham số]`.

| Nhạc cụ | Tham số | Nốt mẫu (`Nhac/Not-mau/`) |
|---|---|---|
| phim, bass, sao | tần số Hz, độ ngân s, lực | `<nhạc cụ>_<midi>.wav` |
| moc, chuong, trong | tần số, lực, độ tắt dần | `<nhạc cụ>_<midi>.wav` |
| men | tần số, độ ngân, lực, độ sáng Hz, vào s, ra s | `men_<midi>_<độ sáng>.wav` |
| xat | độ dài, cắt thấp Hz, cắt cao Hz, lực, vào s | `xat_<thấp>-<cao>_<phần trăm giây>.wav` |

midi = làm tròn(69 + 12 x log2(tần số / 440)). Nốt mẫu dài nhất và lực 1: phát với âm lượng mức x lực, hết độ ngân thì tắt trong khoảng 0,1 s. Cách này chỉ gần giống. Muốn đúng thì dùng WAV từng lớp.

## 3. Gợi ý ánh xạ sang Unity

| Bản web | Unity |
|---|---|
| Nút Tổng và nén | AudioMixer nhóm `Master`, hiệu ứng Compressor |
| Bốn thanh | nhóm con `Music`, `SFX`, `Warning`, `Voice`, mỗi nhóm một tham số expose. dB = 20 x log10(hệ số) |
| Hạ khi có người nói | gom Music, SFX, Warning dưới một nhóm `Bed`, hạ bằng snapshot hoặc Duck Volume nhận tín hiệu từ Voice |
| Lọc khi tạm dừng, Oxy thấp | Lowpass trên nhóm Music, đổi tần số cắt bằng tham số expose |
| Trần 24 tiếng, ưu tiên | pool AudioSource của mình. `AudioSource.priority` của Unity đảo chiều (0 là quan trọng nhất) |
| Lớp nhạc | mỗi lớp một AudioSource, khởi động cùng `PlayScheduled`, chỉ chỉnh volume |
| Câu nhấn đúng phách | `AudioSettings.dspTime` + `PlayScheduled` |
| Import | SFX ngắn: Decompress On Load, PCM hoặc ADPCM. Nhạc và nền: Streaming hoặc Compressed In Memory |

Bản web không đặt tiếng theo vị trí trong không gian (mọi SFX phát giữa). Unity muốn làm 3D thì là quyết định mới, hỏi GDM.

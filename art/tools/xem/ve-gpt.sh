# Chạy nhiều đề ảnh GPT lần lượt. Dùng từ gốc repo: bash art/tools/xem/ve-gpt.sh <thư mục đề> <tên...>
# Mỗi đề: <tên>.txt (tiếng Anh) và <tên>.ref (tên các ảnh tham chiếu, cách nhau dấu cách, không đuôi, nằm cùng thư mục, để trống nếu không có). Ra <tên>.png.
# Thư mục đề phải nằm ngoài OneDrive và đường dẫn không dấu. Chạy tối đa hai lệnh song song.
R=$1; shift
for k in "$@"; do a=(); for r in $(cat "$R/$k.ref"); do a+=(-i "$R/$r.png"); done; bash .claude/skills/gpt-bridge/scripts/codex-img.sh -o "$R/$k.png" "${a[@]}" "$R/$k.txt" >> "$R/$k.out" 2>&1; tail -1 "$R/$k.out"; done

# Đua Xe Toán Học (bản Việt hóa của escape-run)

Trò chơi học toán lớp 1–5 và tiếng Anh cơ bản: bé lái xe vào làn có đáp án đúng.

Nội dung trên bản đồ:
- **Toán lớp 1–2**: đếm số, so sánh, tính nhanh, quy luật, tách gộp số, nhân chia đầu tiên, hình học, chia đều.
- **Toán lớp 3–5** (theo Chương trình GDPT 2018): bảng nhân chia, cộng trừ số lớn, nhân chia số lớn,
  đo lường & hình (chu vi, diện tích, thể tích), phân số, số thập phân & phần trăm & chuyển động.
- **Tiếng Anh**: 7 chủ đề (con vật, màu sắc, số đếm, đồ ăn, đồ dùng học tập, cơ thể, gia đình).
  Bé nghe từ và chọn hình, chỉ nghe rồi chọn hình, nhìn hình chọn từ, rồi dịch Việt sang Anh và điền chữ còn thiếu.

**📝 Phòng thi tiếng Anh** (nút trên màn hình chính, hoặc mở `http://<IP>:8000/exam/`):
52 bài hội thoại tự soạn, chia 4 cấp, mỗi cấp 13 bài: Lớp 1–3 (Pre-A1), Lớp 4–5 (A1), Lớp 6–7 (A2), Lớp 8–10 (B1).
Trong mỗi cấp, bài đầu mở sẵn; con đạt từ 60% thì bài tiếp theo mới mở. Cuối trang có ô **Dành cho bố mẹ** (giải một phép nhân) để mở tất cả bài.
Mỗi bài: nghe hội thoại (giọng đọc tiếng Anh nam/nữ), đóng vai một nhân vật, rồi làm 5–7 câu:
trắc nghiệm nghe hiểu, chọn câu đáp lại, điền từ, sắp xếp hội thoại. Có chấm điểm, xem lại câu sai,
và bảng "Kết quả gần đây" cho bố mẹ. Lớp 1–5 có nút hiện nghĩa tiếng Việt; lớp 6–10 nghe trước khi xem lời.

Lần đầu mở, trò chơi hỏi **con học lớp mấy** để mở sẵn các con đường hợp với lớp. Bố mẹ đổi lại được trong trang **👪 Bố mẹ**.
Các con đường khác tự mở dần khi bé chơi giỏi lên.
Bản này dựa trên [escape-run](https://github.com/abhas9/escape-run) (giấy phép MIT), đã Việt hóa toàn bộ chữ,
và thay giọng đọc tiếng Anh bằng giọng đọc tiếng Việt có sẵn trong điện thoại. Pip còn đọc to từng câu hỏi
cho bé chưa đọc thạo.

## Chạy trên máy tính Windows để bé chơi trên điện thoại

1. Giải nén thư mục này vào máy tính (ví dụ ra Desktop).
2. Nháy đúp file **CHAY-TREN-MAY-TINH.bat**. Cửa sổ đen hiện ra và in địa chỉ dạng `http://192.168.x.x:8000`.
   - Lần đầu Windows có thể hỏi về tường lửa: chọn **Allow** (cho phép) với mạng **Private**.
   - Máy cần có Python (thường đã có). Nếu chưa, cài tại https://www.python.org/downloads/ và tick "Add python.exe to PATH".
3. Điện thoại bắt **cùng mạng Wi-Fi** với máy tính, mở trình duyệt và gõ địa chỉ ở bước 2.
4. Muốn tắt thì đóng cửa sổ đen.

Mẹo:
- Lưu địa chỉ vào màn hình chính điện thoại (Chrome: menu ⋮ → "Thêm vào màn hình chính") để bé mở như app.
- Giọng đọc: trò chơi dùng giọng tiếng Việt để đọc câu hỏi và giọng tiếng Anh để đọc từ tiếng Anh.
  Nếu không nghe thấy tiếng, kiểm tra điện thoại đã có giọng tiếng Việt và tiếng Anh
  (Android: Cài đặt → Chuyển văn bản thành giọng nói; iPhone: Cài đặt → Trợ năng → Nội dung được đọc → Giọng nói).
- Tiến độ của bé lưu trên từng điện thoại. Hai bé dùng hai máy thì có tiến độ riêng.
- Khi truy cập qua địa chỉ `http://192.168...`, trình duyệt không cho chạy offline; máy tính cần bật trong lúc bé chơi.

## Bố mẹ
Vào nút **👪 Bố mẹ** (phải giải một phép cộng) để xem tiến độ từng kỹ năng, chỉnh tốc độ xe, nhắc nghỉ giải lao, bật/tắt giọng đọc.

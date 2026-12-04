# Test notes – Option 1 (Nguyễn Mạnh Quyền – 2A202603518)

Kiểm thử tự động logic giao diện bằng `node test.cjs` (trích xuất trực tiếp `<script>` trong [option-1.html](option-1.html) và chạy trên DOM mô phỏng, không cần cài thêm package).

| Nhóm kiểm thử | Nội dung đã kiểm tra trong `test.cjs` |
|---|---|
| **Fixture dùng chung (5 mục)** | Kiểm tra `MEETING_NOTES` ở Màn hình 1 khớp nguyên văn 5 mục trong `MEETING_NOTES_FIXTURE.md`. |
| **Phân tách bản nháp & Theo dõi** | Chuyển sang Màn hình 2: kiểm tra đủ 3 nhiệm vụ (`Lan`, `Minh`, `Hùng` trạng thái `Chưa rõ`), không tự tạo dòng `Mâu thuẫn`, và tách riêng mục `Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.` |
| **Xem nguồn đa đoạn** | Bấm `Xem nguồn (Đoạn 3, Đoạn 5)` ở dòng Hùng tô sáng đồng thời cả `[Đoạn 3]` và `[Đoạn 5]`. |
| **Kiểm soát & Khôi phục** | Thử `Chấp nhận`, `Sửa` + `Lưu sửa`, `Hoàn tác (Undo)`, `Báo AI trích xuất sai`, ẩn/hiện ghi chú theo dõi và `+ Thêm việc thủ công` (bao gồm chặn ô tên nhiệm vụ rỗng). |
| **Màn hình 3 & Sao chép** | Kiểm tra cảnh báo còn `1` nhiệm vụ `Chưa rõ`, thống kê số mục đánh dấu sai, nút `Sao chép danh sách (Text)` xuất đúng nội dung text, `Xác nhận & Chốt bản nháp (chưa gửi)`, `Undo` ở Màn hình 3 và `Reset về ban đầu`. |

**Lưu ý phạm vi:** Đây là kiểm thử logic JavaScript trên DOM mô phỏng; không thay thế việc mở trực tiếp `option-1.html` trên trình duyệt hoặc kiểm thử với người dùng thật.

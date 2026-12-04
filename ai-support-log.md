# AI Support Log – BanBiu (Lab ngày 19)

Nhật ký ghi lại quá trình sử dụng công cụ AI của nhóm trong Lab ngày 19 và các điểm thành viên tự kiểm tra, chỉnh sửa.

---

## 1. Nguyễn Mạnh Quyền (`2A202603518` – Option 1)

- **Công cụ:** Antigravity / Gemini hỗ trợ cập nhật giao diện [option-1.html](prototypes/option-1-quyen/option-1.html), viết script kiểm thử [test.cjs](prototypes/option-1-quyen/test.cjs) và tổng hợp tài liệu nộp bài.
- **Vai trò của người thực hiện:** Tự thực hiện buổi test 1-1 với Vũ Văn Hảo (02/12/2026), kiểm tra lại luồng giao diện, rà soát nội dung đối chiếu 3 phương án và giữ phần ghi chép đúng với những gì quan sát được.
- **Các điểm đã tự kiểm tra và chỉnh sửa:**
  1. Sửa lại dữ liệu mẫu trong `option-1.html` và `option-1-spec.md` vì bản đầu dùng sai ngày (`04/12`, `05/12`) và tự thêm dòng `Mâu thuẫn` không có trong [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md).
  2. Sửa lỗi nút `Undo` vẫn còn mở sau khi bấm `Reset về ban đầu` từ Màn hình 3 (phát hiện khi chạy `test.cjs`).
  3. Sửa lại các chi tiết mô tả thao tác trong bản nháp ghi chép buổi test cho khớp đúng giao diện thật của 3 Option, và loại bỏ thay đổi format nhầm ở file `prototype-feedback-2A202603599.md` trước khi merge.

---

## 2. Vương Quang Thắng (`2A202603855` – Option 2)

- **Công cụ:** AI (Antigravity / Gemini) hỗ trợ xây dựng prototype Option 2 ([prototypes/option-2-thang](prototypes/option-2-thang/README.md)), đóng gói bản chạy độc lập [option-2.html](prototypes/option-2-thang/option-2.html), và biên tập các tài liệu thiết kế Chặng 2–5.
- **Nguyên tắc sử dụng:** Dùng AI để hỗ trợ triển khai giao diện, kiểm thử kỹ thuật và chuẩn hóa tài liệu/kịch bản thử nghiệm. Chuyển đổi ứng dụng React/Vite sang bản [option-2.html](prototypes/option-2-thang/option-2.html) chạy trực tiếp trên trình duyệt để giảng viên và người thử dễ mở mà không cần cài đặt `npm`.

---

## 3. Nhật ký sử dụng AI của Nguyễn Xuân Hùng (`2A202603599` – Option 3)

- **Công cụ:** ChatGPT/Codex hỗ trợ xây dựng Option 3, kiểm tra mã và viết tài liệu; hỗ trợ xử lý bản ghi Discord, bản chép tự động và dự thảo phiếu phản hồi.
- **Vai trò của người thực hiện:** Nguyễn Xuân Hùng điều phối phiên thử, xác nhận người thử là QA của một công ty game đã tham gia Day 17, tự chỉnh sửa phiếu trên GitHub và xác nhận tester chọn Option 1, đồng thời nhận xét UX/UI cần cải thiện.
- **Giới hạn và chỉnh sửa:** Bản chép tự động không phân biệt chắc chắn người nói và có lỗi nhận dạng; nội dung phiếu diễn đạt lại thay vì giả làm trích dẫn nguyên văn. Phần đánh đổi chưa được tester xác nhận được đánh dấu là suy luận; chức năng gửi và nhắc của Option 3 là mô phỏng.

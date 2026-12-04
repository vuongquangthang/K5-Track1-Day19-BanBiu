# AI Support Log – BanBiu (Lab ngày 19)

> Tài liệu ghi nhận minh bạch quá trình sử dụng công cụ AI hỗ trợ trong quá trình thực hiện bài Lab ngày 19, gồm phần AI đã hỗ trợ và những điểm thành viên tự kiểm tra, chỉnh sửa lại.

---

## 1. Nhật ký sử dụng AI của Nguyễn Mạnh Quyền (`2A202603518` – Option 1)

- **Công cụ đã sử dụng:** Trợ lý AI lập trình trong IDE (Antigravity / Gemini) để hỗ trợ rà soát, cập nhật code giao diện và chuẩn hóa tài liệu.
- **Các khâu AI hỗ trợ hiệu quả:**
  1. Cập nhật dữ liệu mẫu trong [option-1.html](prototypes/option-1-quyen/option-1.html) và [option-1-spec.md](prototypes/option-1-quyen/option-1-spec.md) theo đúng 5 mục Synthetic Meeting Notes dùng chung; hỗ trợ tô sáng đồng thời nhiều đoạn nguồn (`Đoạn 3, Đoạn 5`).
  2. Bổ sung nút `Sao chép danh sách (Text)` ở Màn hình 3 và viết script kiểm thử tự động [test.cjs](prototypes/option-1-quyen/test.cjs) + [TEST_NOTES.md](prototypes/option-1-quyen/TEST_NOTES.md) không phụ thuộc thư viện ngoài.
  3. Chuẩn hóa khung phiếu Chặng 5 ([prototype-feedback-2A202603518.md](prototype-feedback-2A202603518.md)) và tổng hợp các tài liệu nộp bài của repo (`TEAM.md`, `three-option-design-sheet.md`, `prototype-link.md`, `group-feedback-synthesis.md`, `README.md`).
- **Những sai sót / điểm chưa phù hợp của AI mà bản thân đã tự phát hiện và yêu cầu chỉnh sửa:**
  1. **Lệch fixture giữa Option 1 và đề bài chung:** Bản prototype đầu tiên của Option 1 dùng mốc ngày `04/12`, `05/12` và tự thêm một dòng `Mâu thuẫn` (Đoạn 5 về dời lịch kiểm thử) không khớp với 5 mục chuẩn trong [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md). Đã sửa lại toàn bộ `MEETING_NOTES`, `createInitialState()` và spec cho đồng nhất.
  2. **Lỗi đồng bộ trạng thái nút `Undo` khi Reset:** Trong quá trình chạy `test.cjs`, phát hiện khi người dùng bấm `Reset về ban đầu` từ Màn hình 3, nút `btnUndo` chưa tự chuyển lại `disabled = true` trong `render()`. Đã cập nhật trực tiếp trong `render()` của `option-1.html` và kiểm tra lại test đạt `PASS`.
  3. **Ranh giới giữa dữ liệu mô phỏng và dữ liệu kiểm thử thật:** Tách bạch rõ phần nào là bản mô phỏng/kịch bản (phiếu của Thắng) với dữ liệu từ phiên test thực tế với Vũ Văn Hảo (ngày `02/12/2026`), và **tự đối chiếu, chỉnh sửa lại các mô tả thao tác trong nháp ghi chép** (như việc Màn 1 Option 1 hiển thị 5 mục sẵn thay vì ô dán văn bản, cột trái cùng màn hình ở Option 2, nút `Tạo bảng mô phỏng` → `Xem trước` ở Option 3) để khớp đúng giao diện thật của nhóm.
  4. **Tránh gộp nhầm thay đổi của thành viên khác:** Loại bỏ thay đổi định dạng bảng phát sinh ngoài ý muốn ở file `prototype-feedback-2A202603599.md` trước khi tạo PR merge lên `main`.

---

## 2. Nhật ký sử dụng AI của Vương Quang Thắng (`2A202603855` – Option 2)

- *(Để trống để Vương Quang Thắng tự bổ sung chi tiết công cụ và các điểm tự chỉnh sửa trong quá trình dựng Option 2 bằng React/Vite/TypeScript và tổng hợp tài liệu thiết kế.)*

---

## 3. Nhật ký sử dụng AI của Nguyễn Xuân Hùng (`2A202603599` – Option 3)

- **Công cụ:** ChatGPT/Codex hỗ trợ xây dựng Option 3, kiểm tra mã và viết tài liệu; hỗ trợ xử lý bản ghi Discord, bản chép tự động và dự thảo phiếu phản hồi.
- **Vai trò của người thực hiện:** Nguyễn Xuân Hùng điều phối phiên thử, xác nhận người thử là QA của một công ty game đã tham gia Day 17, tự chỉnh sửa phiếu trên GitHub và xác nhận tester chọn Option 1, đồng thời nhận xét UX/UI cần cải thiện.
- **Giới hạn và chỉnh sửa:** Bản chép tự động không phân biệt chắc chắn người nói và có lỗi nhận dạng; nội dung phiếu diễn đạt lại thay vì giả làm trích dẫn nguyên văn. Phần đánh đổi chưa được tester xác nhận được đánh dấu là suy luận; chức năng gửi và nhắc của Option 3 là mô phỏng.

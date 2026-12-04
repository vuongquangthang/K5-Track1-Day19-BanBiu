---
noteId: "b40ebe80eec111f1b47f9f060808cfc4"
tags: []

---

# Đặc tả & Ghi chú kiểm thử – Option 1 (Nguyễn Mạnh Quyền – 2A202603518)

**Prototype chạy trực tiếp:** [option-1.html](option-1.html) (mở bằng trình duyệt, không cần backend)

---

## 1. Bốn trụ cột thiết kế Human–AI (Option 1)

| Trụ cột | Thiết kế áp dụng trong Option 1 |
|---|---|
| **1. Expectation** | Thông báo rõ ngay từ Màn 1 & Màn 2: AI tự phân tích Meeting Notes để tạo **bản nháp**, đánh dấu mục *Chưa rõ / Mâu thuẫn*, và **không tự suy đoán** người phụ trách hay deadline bị thiếu. |
| **2. Role & Agency** | **AI được làm:** phân tích, trích xuất bản nháp, tách riêng hoạt động theo dõi của nhóm trưởng.<br>**AI không được làm:** tự suy đoán người phụ trách/deadline, tự gửi chốt khi người dùng chưa duyệt (**Ask**). |
| **3. Evidence & Uncertainty** | Mỗi dòng có nút **Xem nguồn** để tô sáng đúng đoạn trích trong Meeting Notes gốc. Dùng đúng 3 trạng thái: **Có căn cứ / Chưa rõ / Mâu thuẫn** (không dùng `%` độ tin cậy). |
| **4. Control & Recovery** | Đủ các cơ chế: **Preview**, **Edit** (sửa trực tiếp), **Accept**, **Reject**, **Undo** (hoàn tác nhiều bước), **Thêm việc thủ công**, nút **Báo AI trích xuất sai** (chỉ tác động phiên mô phỏng hiện tại), nút **Sao chép danh sách (Text)** để người dùng tự dán sang nhóm chat (làm rõ hệ thống *chưa gửi*), và nút **Reset về ban đầu**. |

---

## 2. Đối chiếu 5 tình huống kiểm thử (Meeting Notes dùng chung)

1. **Lan có nhiệm vụ và deadline rõ (Đoạn 1):** Trích xuất đúng nhiệm vụ `Thiết kế giao diện trang đăng nhập` và thời hạn `Dự kiến hoàn thành trước ngày 10/12`, trạng thái `Có căn cứ`.
2. **Minh có nhiệm vụ và deadline rõ (Đoạn 2):** Trích xuất đúng nhiệm vụ `Xây dựng API đăng nhập` và thời hạn `Deadline dự kiến ngày 12/12`, trạng thái `Có căn cứ`.
3. **Hùng kiểm thử sau khi hai phần hoàn thành & chưa có ngày bắt đầu (Đoạn 3 & Đoạn 5):** Nhận diện điều kiện phụ thuộc *"Sau khi hai phần hoàn thành"*; đánh dấu `Chưa rõ` ở ngày bắt đầu / deadline (`Chưa rõ (chưa thống nhất ngày bắt đầu; chưa nêu deadline)`), không tự bịa ngày.
4. **Nhóm trưởng kiểm tra tiến độ cuối tuần (Đoạn 4):** Tách sang mục **"Hoạt động theo dõi (không phải task thành viên)"** (`Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.`) để không nhầm với task giao cho thành viên.
5. **Người dùng phát hiện hoặc muốn chỉnh sửa nhiệm vụ (mọi dòng):** Có nút `Sửa`, `Từ chối`, `Hoàn tác (Undo)` và `Báo AI trích xuất sai`.

---

## 3. Prototype Annotation (Ghi chú cho người điều phối khi test)

- **Kỳ vọng hành vi của Tester (We expect the tester to):**
  - Tự đọc Meeting Notes ở Màn 1 và bấm sang Màn 2.
  - Bấm *Xem nguồn* để đối chiếu các dòng gắn nhãn `Chưa rõ` (đặc biệt dòng của Hùng liên kết `Đoạn 3, Đoạn 5`).
  - Tự dùng *Sửa*, *Từ chối*, *Chấp nhận* hoặc *Hoàn tác* trước khi bấm *Xem trước bản chốt*.
- **Điểm nóng cần quan sát (Watch for):**
  - Tester có bấm *Xem nguồn* để kiểm chứng không hay tin luôn bản nháp AI?
  - Khi thấy dòng `Chưa rõ` (Hùng), tester có lúng túng giữa việc *Sửa* và *Từ chối* không?
  - Tester có nhận ra phần *"Hoạt động theo dõi của Nhóm trưởng"* được tách riêng không?
- **Những thứ CẤM giải thích mớm lời (Do not explain):**
  - Không giải thích ý nghĩa 3 nhãn `Có căn cứ / Chưa rõ / Mâu thuẫn`.
  - Không chỉ tay vào nút *Xem nguồn*, *Hoàn tác*, *Báo AI trích xuất sai* hay *Xem trước bản chốt*.

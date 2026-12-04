# Chặng 5 – Tổng hợp kết quả thử nghiệm & Quyết định cải tiến nhóm

> **Dự án:** BanBiu – Case 6: Meeting Notes  
> **Mục đích:** Đối chiếu ba phiếu ghi nhận Chặng 5 của nhóm theo mục 12 trong [CHANG5_TESTING_TRANSCRIPT.md](CHANG5_TESTING_TRANSCRIPT.md), phân tách rõ dữ liệu từ phiên thực tế với bản ghi mô phỏng, và chốt **1 thay đổi ưu tiên dựa trên bằng chứng**.

---

## 1. Phạm vi bằng chứng & Tính hợp lệ của 3 phiếu

| Thành viên | File ghi nhận | Loại phiên & Thời lượng | Điều kiện & Giới hạn hợp lệ |
|---|---|---|---|
| **Nguyễn Xuân Hùng** (`2A202603599`) | [prototype-feedback-2A202603599.md](../prototype-feedback-2A202603599.md) | **Phiên thực tế có ghi âm/màn hình** (Discord, 08 phút 54 giây) với tester là *QA của 1 công ty game* | Thứ tự: Option 1 → Option 2 → Option 3. Người điều phối có thuyết minh và hướng dẫn một số bước (ví dụ bước xem trước ở ~03:30), nên **không chứng minh tester tự hoàn thành 100% không cần trợ giúp**. |
| **Vương Quang Thắng** (`2A202603855`) | [prototype-feedback-2A202603855.md](../prototype-feedback-2A202603855.md) | **Bản ghi mô phỏng** (15 phút, Hoàng Xuân Thiên) | Thứ tự: Option 1 → Option 2 → Option 3. Là kịch bản mô phỏng, dùng để kiểm tra luồng và đối chiếu giao diện, **không dùng làm bằng chứng nhu cầu thị trường**. |
| **Nguyễn Mạnh Quyền** (`2A202603518`) | [prototype-feedback-2A202603518.md](../prototype-feedback-2A202603518.md) | **Bản ghi mô phỏng** (15 phút, `P01`) | Thứ tự: Option 2 → Option 3 → Option 1. Là kịch bản mô phỏng sau khi đồng bộ fixture của Option 1 về 5 mục chuẩn, **không thay thế kiểm thử thực địa**. |

---

## 2. Tổng hợp 4 tầng (Observed / Interpreted / Decided / Still Unproven)

### 2.1. Observed – Những gì quan sát được
- **Từ phiên thực tế (`2A202603599`):**
  - Tester lựa chọn **Option 1** vì thấy phù hợp để giảm thời gian tổng hợp sau họp cho thư ký và giúp thành viên nhìn rõ task mình nhận.
  - Ở Option 1, tester cần hướng dẫn mở bước xem trước (~03:30) và có câu hỏi về cách AI hoạt động/giao diện web-mobile.
  - Ở Option 2, tester và điều phối trao đổi quanh thao tác thêm nhiều mục và mức độ rõ ràng/rối mắt của giao diện kiểm tra.
  - Ở Option 3, tester đọc cảnh báo nhưng không mở nguồn do có điều phối hướng dẫn, và trao đổi về kênh nhận nhắc việc ngoài ứng dụng.
- **Từ đối chiếu giao diện cả 3 prototype (và 2 phiên mô phỏng `2A202603855`, `2A202603518`):**
  - **Option 1:** Trước cập nhật, fixture của Option 1 từng lệch ngày (`04/12`, `05/12`) so với 5 mục chuẩn; ở Màn hình 3, sau khi bấm `Xác nhận & Chốt`, giao diện chưa có nút sao chép nhanh danh sách dạng text và nhãn nút dễ gây băn khoăn là đã gửi đi hay chưa.
  - **Option 2:** Việc nhập tay toàn bộ khiến thao tác chậm khi có nhiều việc; cụm nút mẫu test (`TH1–TH6`) đặt ngay dưới form có nguy cơ gây nhầm với tính năng thật của ứng dụng.
  - **Option 3:** Bảng mặc định có 3 dòng (không hiện dòng của Nhóm trưởng trong bảng chính); phần gửi và nhắc việc là mô phỏng nên người dùng cần dấu hiệu rõ hơn để không nhầm với gửi tin nhắn thật.

### 2.2. Interpreted – Diễn giải ban đầu *(suy luận, không khẳng định tuyệt đối)*
- Người dùng đánh giá cao **tốc độ tạo bản nháp sẵn** (Option 1) hơn việc tự gõ từ đầu (Option 2), nhưng vẫn cần **quyền kiểm duyệt rõ ràng và bước đầu ra tiện dụng** (xem trước / sao chép để tự gửi qua kênh chat quen dùng) trước khi tin tưởng dùng sau cuộc họp.
- Nhãn nút xác nhận ở bước cuối cần nói rõ ranh giới **"bản nháp / chưa gửi"** để tránh hiểu nhầm giữa xác nhận nội dung với hành động gửi thật ra bên ngoài.

### 2.3. Decided – Next Change (Đúng 1 thay đổi ưu tiên đã thực hiện dựa trên bằng chứng)
- **Thay đổi đã chốt & áp dụng cho Option 1 ([option-1.html](../prototypes/option-1-quyen/option-1.html), [option-1-spec.md](../prototypes/option-1-quyen/option-1-spec.md)):**
  1. Đồng bộ bộ `MEETING_NOTES` và trạng thái khởi tạo về đúng **5 mục Synthetic Meeting Notes dùng chung** (bỏ dòng `Mâu thuẫn` tự tạo lệch fixture), đồng thời hỗ trợ tô sáng đồng thời `Đoạn 3, Đoạn 5` khi bấm `Xem nguồn` ở dòng của Hùng.
  2. Ở **Màn hình 3 (Xem trước & Xác nhận)**, bổ sung nút **`📋 Sao chép danh sách (Text)`** và đổi nhãn nút chốt thành **`✓ Xác nhận & Chốt bản nháp (chưa gửi)`** để người dùng vừa có đầu ra sao chép sang nhóm chat, vừa không hiểu nhầm hệ thống tự gửi tin nhắn.

> **Đề xuất giữ lại cho vòng chỉnh sửa tiếp theo (nếu nhóm mở rộng sang Option 2 & Option 3):**
> - **Option 2:** Ẩn/tách cụm nút mẫu `TH1–TH6` khỏi form chính và thêm nút `Sao chép danh sách`.
> - **Option 3:** Làm rõ hơn phân biệt "mô phỏng gửi" và trạng thái của mục `Nhóm trưởng`.

### 2.4. Still Unproven – Những điều chưa thể kết luận
- **Khả năng tự hoàn thành không cần hướng dẫn:** Phiên thực tế duy nhất (`2A202603599`) có sự giải thích của người điều phối, nên chưa chứng minh người dùng mới có thể tự đi hết 3 Option hoàn toàn độc lập trong 3 phút mỗi bản.
- **Sự đánh đổi (Trade-offs) trên mẫu lớn:** Mới có 1 phiên thực tế (không ghi nhận được chi tiết trade-off); chưa đủ dữ liệu định lượng để kết luận tỷ lệ bỏ qua `Xem nguồn` hay mức độ ưu tiên giữa kiểm soát và tự động hóa.
- **Nhu cầu thị trường:** Kết quả thử nghiệm prototype không chứng minh product-market fit.

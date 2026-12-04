# Chặng 5 – Tổng hợp kết quả thử nghiệm & Quyết định cải tiến nhóm

> **Dự án:** BanBiu – Case 6: Meeting Notes  
> **Mục đích:** Đối chiếu ba phiếu ghi nhận Chặng 5 của nhóm theo mục 12 trong [CHANG5_TESTING_TRANSCRIPT.md](CHANG5_TESTING_TRANSCRIPT.md), phân tách rõ dữ liệu từ phiên thực tế với bản ghi mô phỏng, và chốt **1 thay đổi ưu tiên dựa trên bằng chứng**.

---

## 1. Phạm vi bằng chứng & Tính hợp lệ của 3 phiếu

| Thành viên | File ghi nhận | Loại phiên & Thời lượng | Điều kiện & Giới hạn hợp lệ |
|---|---|---|---|
| **Nguyễn Xuân Hùng** (`2A202603599`) | [prototype-feedback-2A202603599.md](../prototype-feedback-2A202603599.md) | **Phiên thực tế có ghi âm/màn hình** (Discord, 08 phút 54 giây) với tester là *QA của 1 công ty game* | Thứ tự: Option 1 → Option 2 → Option 3. Người điều phối có thuyết minh và hướng dẫn một số bước (ví dụ bước xem trước ở ~03:30), nên **không chứng minh tester tự hoàn thành 100% không cần trợ giúp**. |
| **Vương Quang Thắng** (`2A202603855`) | [prototype-feedback-2A202603855.md](../prototype-feedback-2A202603855.md) | **Bản ghi mô phỏng** (15 phút, Hoàng Xuân Thiên) | Thứ tự: Option 1 → Option 2 → Option 3. Là kịch bản mô phỏng, dùng để kiểm tra luồng và đối chiếu giao diện, **không dùng làm bằng chứng nhu cầu thị trường**. |
| **Nguyễn Mạnh Quyền** (`2A202603518`) | [prototype-feedback-2A202603518.md](../prototype-feedback-2A202603518.md) | **Phiên thực tế 1-1 có ghi âm/màn hình** (~25 phút, 02/12/2026, Vũ Văn Hảo – từng phỏng vấn Day 17) | Thứ tự: Option 2 → Option 1 → Option 3. Điều phối viên có giải thích 2 chỗ (`Chưa rõ` ở Option 1 và chế độ mô phỏng ở Option 3), cho thấy giao diện cần tự giải thích rõ hơn. |

---

## 2. Tổng hợp 4 tầng (Observed / Interpreted / Decided / Still Unproven)

### 2.1. Observed – Những gì quan sát được
- **Từ phiên thực tế (`2A202603599`):**
  - Tester lựa chọn **Option 1** vì thấy phù hợp để giảm thời gian tổng hợp sau họp cho thư ký và giúp thành viên nhìn rõ task mình nhận.
  - Ở Option 1, tester cần hướng dẫn mở bước xem trước (~03:30) và có câu hỏi về cách AI hoạt động/giao diện web-mobile.
  - Ở Option 2, tester và điều phối trao đổi quanh thao tác thêm nhiều mục và mức độ rõ ràng/rối mắt của giao diện kiểm tra.
  - Ở Option 3, tester đọc cảnh báo nhưng không mở nguồn do có điều phối hướng dẫn, và trao đổi về kênh nhận nhắc việc ngoài ứng dụng.
- **Từ phiên thực tế của Quyền (`2A202603518`, Vũ Văn Hảo):**
  - Tester chọn **Option 2** (muốn ghép thêm nhắc việc của Option 3 nếu tự chọn được lịch) vì ưu tiên quyền kiểm soát và sợ AI ghi sai deadline.
  - Ở Option 1, tester bỏ qua nút `Xem nguồn`, đọc nhầm *"dự kiến 12/12"* là deadline chốt và tưởng `Chưa rõ` là lỗi hiển thị; sau khi được nhắc mới bấm `Xem nguồn` và tự sửa dòng Hùng trong ~1 phút.
  - Ở Option 2, tester ban đầu tưởng nút `Kiểm tra bằng AI` sẽ tự sửa bảng; sau lần đầu thì tự sửa và kiểm tra lại trơn tru.
  - Ở Option 3, tester đọc kỹ tin nhắn mô phỏng nhưng nhầm ô tick xác nhận là gửi thật, và muốn tự chọn lịch nhắc thay vì nhắn tự động.
- **Từ đối chiếu giao diện & bản ghi mô phỏng (`2A202603855`):**
  - **Option 1:** Đã đồng bộ về 5 mục chuẩn và bổ sung nút `Sao chép danh sách (Text)` ở Màn hình 3, nhưng nút `Xem nguồn` và chữ *"dự kiến"* / `Chưa rõ` cần làm nổi bật hơn nữa.
  - **Option 2:** Việc nhập tay toàn bộ khiến thao tác chậm khi có nhiều việc; cụm nút mẫu test (`TH1–TH6`) đặt ngay dưới form có nguy cơ gây nhầm với tính năng thật của ứng dụng.
  - **Option 3:** Bảng mặc định có 3 dòng (không hiện dòng của Nhóm trưởng trong bảng chính); người dùng dễ hiểu nhầm ô tick xác nhận là gửi thật.

### 2.2. Interpreted – Diễn giải ban đầu *(suy luận, không khẳng định tuyệt đối)*
- Hai phiên thực tế cho thấy **sự đánh đổi rõ rệt theo vai trò**: QA công ty game (`2A202603599`) ưu tiên **tốc độ bản nháp** của Option 1, trong khi nhóm trưởng đồ án (`2A202603518`) ưu tiên **niềm tin & quyền kiểm soát** của Option 2 do lo ngại AI ghi sai deadline. Một kịch bản mô phỏng còn lại (`2A202603855`) chỉ dùng để gợi ý hướng kiểm tra thêm, chưa thể kết luận ưu tiên chung của người dùng.
- Ở Option 1, nút `Xem nguồn` và nhãn `Chưa rõ` / *"dự kiến"* chưa đủ nổi bật nên người dùng dễ đọc lướt thành deadline chốt; ở Option 3, ranh giới mô phỏng ở bước tick xác nhận vẫn có nguy cơ gây hiểu nhầm là gửi thật.

### 2.3. Decided – Next Change (Đúng 1 thay đổi ưu tiên dựa trên bằng chứng)
- **Thay đổi đã chốt & áp dụng cho Option 1 ([option-1.html](../prototypes/option-1-quyen/option-1.html), [option-1-spec.md](../prototypes/option-1-quyen/option-1-spec.md)):**
  1. Đồng bộ bộ `MEETING_NOTES` và trạng thái khởi tạo về đúng **5 mục Synthetic Meeting Notes dùng chung**, hỗ trợ tô sáng đồng thời `Đoạn 3, Đoạn 5` khi bấm `Xem nguồn` ở dòng của Hùng.
  2. Ở **Màn hình 3 (Xem trước & Xác nhận)**, bổ sung nút **`📋 Sao chép danh sách (Text)`** và đổi nhãn nút chốt thành **`✓ Xác nhận & Chốt bản nháp (chưa gửi)`** để làm rõ ranh giới chưa gửi đi.
- **Đề xuất ưu tiên tiếp theo cho toàn bộ 3 Option (rút ra từ phiên thực tế `2A202603518`):**
  - **Option 1:** Làm nổi nút `Xem nguồn` và đánh dấu rõ các ô AI không chắc (`Chưa rõ`, `dự kiến`).
  - **Option 2:** Đổi nhãn `Kiểm tra bằng AI` thành *"Soát lỗi (không tự sửa)"* và tách cụm nút mẫu `TH1–TH6` khỏi form chính.
  - **Option 3:** Ghi rõ *"mô phỏng, chưa gửi thật"* ngay tại ô tick xác nhận và cho phép chọn/bật-tắt lịch nhắc từng lần.

### 2.4. Still Unproven – Những điều chưa thể kết luận
- **Khả năng tự hoàn thành không cần hướng dẫn:** Trong cả 2 phiên thực tế (`2A202603599` và `2A202603518`), điều phối viên đều phải giải thích hoặc xác nhận ít nhất 1 chỗ; chưa chứng minh người dùng mới tự hoàn thành 100% không cần trợ giúp.
- **Sự đánh đổi (Trade-offs) trên mẫu lớn:** Mới có 2 phiên thực tế với 2 lựa chọn đối lập (1 chọn Option 1, 1 chọn Option 2); chưa đo định lượng thời gian hoàn thành giữa 3 Option và chưa kiểm chứng hiệu quả nhắc việc trong thực tế.
- **Nhu cầu thị trường:** Kết quả thử nghiệm prototype không chứng minh product-market fit.

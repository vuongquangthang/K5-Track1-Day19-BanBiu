# Group Feedback Synthesis – BanBiu (Chặng 5–6)

> **Phạm vi bằng chứng hiện có:**
> - **2 phiên thực tế:** [prototype-feedback-2A202603599.md](prototype-feedback-2A202603599.md) (Hùng – bản ghi Discord 08:54 với QA công ty game, có hướng dẫn từ điều phối) và [prototype-feedback-2A202603518.md](prototype-feedback-2A202603518.md) (Quyền – phiên trực tiếp 1-1 khoảng 25 phút với Vũ Văn Hảo, người từng phỏng vấn Day 17).
> - **1 bản ghi mô phỏng:** [prototype-feedback-2A202603855.md](prototype-feedback-2A202603855.md) (Thắng – bản ghi mô phỏng với Hoàng Xuân Thiên).
>
> Không dùng dữ liệu mô phỏng hoặc 2 phiên mẫu nhỏ để khẳng định nhu cầu thị trường.

**Trạng thái đối chiếu:** Những điểm giống nhau trong các kịch bản mô phỏng là giả thuyết để thử tiếp, không phải quy luật quan sát được ở ba người dùng thật. Chưa đủ ba phiên thực địa độc lập theo yêu cầu Chặng 6.

---

## 1. Bảng Tổng Hợp Phản Hồi Toàn Đội (3 Phiếu)

| Nội dung đối chiếu | Feedback 1 – Hùng (`2A202603599`, *phiên thực tế Discord*) | Feedback 2 – Thắng (`2A202603855`, *bản ghi mô phỏng*) | Feedback 3 – Quyền (`2A202603518`, *phiên thực tế 1-1: Vũ Văn Hảo*) | Quy luật lặp lại (Pattern) hoặc Điểm đối lập |
|---|---|---|---|---|
| **Bối cảnh & Thứ tự thử** | Tester Day 17: QA của 1 công ty game · Thứ tự: `Option 1 → 2 → 3` | Tester mô phỏng: Hoàng Xuân Thiên · Thứ tự: `Option 1 → 2 → 3` | Tester Day 17: Vũ Văn Hảo (SV năm 4, nhóm trưởng đồ án) · Thứ tự: `Option 2 → 1 → 3` | Hai phiên thực tế chạy theo thứ tự ngược nhau (`1→2→3` và `2→1→3`), giảm thiên vị thứ tự; phiếu `2A202603855` vẫn là mô phỏng. |
| **First Action (Điểm chạm đầu tiên)** | Mở demo từ file zip, xem bảng và trao đổi về cơ chế bản nháp. | Đọc Meeting Notes Màn 1 (Option 1), cột trái (Option 2), banner mô phỏng (Option 3). | Option 2: gõ tay ngay vào bảng vừa nhìn cột trái; Option 1: đọc lướt 5 mục rồi nhìn cột deadline; Option 3: bấm `Tạo bảng mô phỏng` → `Xem trước`. | Người dùng quen nhìn ghi chú gốc trước rồi tìm nút tạo/nhập hoặc bảng công việc ngay sau đó. |
| **Major Breakdown (Điểm tắc nghẽn lớn nhất)** | Cần điều phối hướng dẫn bước xem trước (~03:30 ở Option 1), trao đổi về giao diện rối mắt (Option 2) và kênh nhận nhắc việc (Option 3). | Option 1: cột nút kiểm soát chật & thiếu nút copy; Option 2: lộ nút mẫu `TH1–TH6`, gõ tay lâu; Option 3: thiếu dòng Nhóm trưởng, Mục 4 ép chọn giờ cứng. | Option 1: **không bấm `Xem nguồn`**, tưởng `Chưa rõ` là lỗi, đọc *"dự kiến 12/12"* như chốt cứng; Option 2: tưởng `Kiểm tra bằng AI` sẽ tự sửa bảng; Option 3: tưởng tick xác nhận là gửi thật. | **Quy luật lặp lại từ 2 phiên thực tế:** Ở Option 1 & 3, người dùng dễ hiểu nhầm ranh giới *bản nháp/dự kiến/mô phỏng* với *đã chốt/gửi thật*, và cả 2 phiên đều cần điều phối giải thích ở ít nhất 1 bước. |
| **Control Taken (Cách lấy lại quyền kiểm soát)** | Tự sửa theo hướng dẫn; mở nguồn ở Option 1 & 2, đọc cảnh báo ở Option 3. | Dùng `Sửa`, `Undo` (Option 1); `Áp dụng gợi ý`, `Tự sửa`, `Kiểm tra lại` (Option 2); `Hoàn tác bảng` (Option 3). | Option 2: tự bổ sung deadline thiếu rồi kiểm tra lại cho hết cảnh báo; Option 1: sau khi được nhắc mới bấm `Xem nguồn` và sửa dòng Hùng trong ~1 phút; Option 3: tick xác nhận rồi gửi mô phỏng. | Khi nhận biết được vấn đề, người dùng sửa lại rất nhanh (~1 phút ở Option 1), nhưng điểm nghẽn nằm ở chỗ nút `Xem nguồn` dễ bị bỏ qua nếu không được nhắc. |
| **Selected Option (Phương án được chọn)** | **Option 1** *(hữu ích để tiết kiệm thời gian cho thư ký sau họp)* | **Option 1** *(hoặc kết hợp Option 1 + soát lỗi Option 2 + copy Option 3)* | **Option 2** *(muốn ghép thêm tính năng nhắc việc có kiểm soát của Option 3)* | **Điểm đối lập có giá trị:** QA công ty game chọn **Option 1** (tiết kiệm thời gian), còn nhóm trưởng đồ án chọn **Option 2** (ưu tiên kiểm soát & sợ gửi sai deadline) — dù sửa ở Option 1 chỉ mất ~1 phút. |
| **Key Trade-off (Sự đánh đổi then chốt)** | Chưa ghi nhận chi tiết trade-off từ bản ghi (`Still Unproven`). | Đánh đổi công sức kiểm tra lại bản nháp AI để không phải nhập tay từ đầu. | Chấp nhận tốn thời gian gõ tay ở Option 2 để đổi lấy độ tin cậy, không lo AI ghi sai người/deadline làm trưởng nhóm bị trách. | **Trục đánh đổi cốt lõi:** *Tốc độ bản nháp (Option 1)* vs. *Độ tin cậy & quyền kiểm soát (Option 2)*, kèm nhu cầu *nhắc việc có kiểm soát lịch (Option 3)*. |

---

## 2. Quyết định hành động tiếp theo (Decided – One Next Change)

- **Đúng MỘT Next Change ưu tiên nhóm chốt cho vòng tiếp theo:**
  > **Tăng độ nổi bật của bằng chứng & nhãn bất định trước khi xác nhận (trọng tâm vào Option 1 và ranh giới mô phỏng):**
  > 1. Trên giao diện AI tạo bản nháp (**Option 1**): làm nổi nút **`Xem nguồn`** và các trạng thái **`Chưa rõ` / `dự kiến`** để người dùng không đọc lướt thành deadline đã chốt và chủ động đối chiếu nguồn trước khi duyệt; đồng thời tách rõ bước xuất kết quả ở Màn hình 3 (*đã triển khai bước đầu nút `📋 Sao chép danh sách (Text)` và nhãn `✓ Xác nhận & Chốt bản nháp (chưa gửi)`*).
  > 2. Ở mức đối chiếu 3 Option: đổi nhãn `Kiểm tra bằng AI` (Option 2) thành `"Soát lỗi (không tự sửa)"` và ghi rõ *"mô phỏng, chưa gửi thật"* ngay tại ô tick xác nhận của Option 3.

- **Dữ kiện thực tế dẫn dắt quyết định này:**
  - Ở phiên thực tế của Quyền (`2A202603518`), tester **Vũ Văn Hảo** bỏ qua hoàn toàn nút `Xem nguồn`, đọc nhầm *"12/12 (dự kiến)"* là deadline cứng, tưởng `Chưa rõ` là lỗi, và nói thẳng không dám dùng Option 1 gửi ngay vì *"lỡ nó ghi sai deadline thì mình bị trách"*; ở Option 3 cũng nhầm bước tick xác nhận là gửi thật.
  - Ở phiên thực tế của Hùng (`2A202603599`), tester ưu tiên tốc độ của Option 1 nhưng vẫn cần người điều phối hướng dẫn tới bước xem trước (~03:30).

---

## 3. Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven)

1. **Tỷ lệ tự hoàn thành hoàn toàn không cần hướng dẫn:** Trong cả 2 phiên thực tế (`2A202603599` và `2A202603518`), người điều phối đều phải giải thích hoặc xác nhận ít nhất 1 chỗ; chưa có phiên nào tester tự đi hết 100% không cần hỏi.
2. **Độ lặp lại theo đối tượng người dùng:** Mới có 2 phiên thực tế với 2 lựa chọn trái ngược nhau (1 chọn Option 1, 1 chọn Option 2); chưa đủ mẫu để kết luận nhóm người dùng nào phù hợp hơn với phương án nào.
3. **Đo lường định lượng thời gian & hiệu quả nhắc việc:** Chưa đo chính xác tổng thời gian hoàn thành task giữa 3 Option và chưa kiểm chứng tính năng nhắc việc có thật sự cải thiện tiến độ làm việc nhóm trong thực tế hay làm thành viên khó chịu.
4. **Phiếu thứ 3 của Thắng (`2A202603855`):** Hiện vẫn là bản ghi mô phỏng, cần phiên test thật với người dùng Day 17 của Thắng để đủ 3 bằng chứng thực địa độc lập.

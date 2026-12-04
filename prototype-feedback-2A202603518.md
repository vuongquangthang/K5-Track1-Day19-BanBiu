# Prototype Testing & Feedback – Chặng 5 & 6 (Option 1, Option 2 & Option 3)

> **Loại phiên:** Phiên kiểm thử thực địa trực tiếp 1-1 (có quay màn hình và ghi âm, đã xin phép người tham gia trước khi bắt đầu).  
> **Người điều phối:** Nguyễn Mạnh Quyền (`2A202603518`)

---

## 1. Thông tin phiên thử nghiệm

| Trường | Thông tin |
|---|---|
| **Dự án / Case** | BanBiu – Case 6: Meeting Notes |
| **Người điều phối** | Nguyễn Mạnh Quyền (`2A202603518`) |
| **Người tham gia (Tester)** | Vũ Văn Hảo – Sinh viên năm 4, trưởng nhóm đồ án môn Công nghệ phần mềm |
| **Liên kết phỏng vấn Ngày 17** | **Có** – là một trong 5 người được phỏng vấn pain ở Day 17 |
| **Ngày & Hình thức** | `02/12/2026`, trực tiếp 1-1, khoảng 25 phút, tester dùng laptop cá nhân |
| **Ghi âm / Quay màn hình** | Có quay màn hình và ghi âm (đã xin phép trước) |
| **Thứ tự trải nghiệm** | Option 2 → Option 1 → Option 3 *(đảo thứ tự để giảm hiệu ứng ưu tiên bản đầu tiên)* |

---

## 2. Phần mở đầu: Xác thực bối cảnh (Relevant Context Question)

- **Câu hỏi bối cảnh:** *"Gần đây bạn có từng gặp khó khăn khi tổng hợp nội dung cuộc họp thành danh sách công việc rõ ràng về nhiệm vụ, người phụ trách và deadline, sau đó phải theo dõi tiến độ của các thành viên không?"*
- **Trả lời của tester:**
  > *"Có, tuần trước họp nhóm 40 phút xong mình phải ngồi gõ lại biên bản. Hai ngày sau có bạn bảo không nhớ mình nhận việc gì, mình lại phải nhắn từng người."*
- **Đã từng gặp bối cảnh tương tự:** **Rồi**, gặp thường xuyên (gần như mỗi tuần họp nhóm).

---

## 3. Ghi chép quan sát khi tester trải nghiệm 3 Option

### A. Option 2 – Người dùng tự nhập, AI kiểm tra khi được gọi
**Prototype:** [prototypes/option-2-thang](prototypes/option-2-thang/README.md)

| Hành vi | Ghi nhận từ phiên |
|---|---|
| **First Action** | Bắt đầu gõ tay dòng việc đầu tiên vào bảng, vừa gõ vừa nhìn ghi chú ở cột trái cùng màn hình. |
| **Hesitation** | Ngập ngừng ở nút `Kiểm tra bằng AI`, hỏi: *"bấm vào thì nó làm gì với bảng của mình?"* |
| **Evidence Read / Ignored** | Đọc kỹ danh sách cảnh báo của AI (thiếu deadline, trùng người phụ trách); bỏ qua gợi ý chia nhỏ việc ở cuối. |
| **Misunderstanding** | Nghĩ nút kiểm tra sẽ tự sửa bảng; không nhận ra AI chỉ đưa ra cảnh báo để mình quyết định. |
| **Help Needed** | Không cần hỗ trợ sau lần bấm đầu tiên. |
| **Correction / Recovery** | Thấy cảnh báo thiếu deadline ở 2 dòng, tự bổ sung và bấm kiểm tra lại; cảnh báo biến mất. |

- **Câu nói nguyên văn đáng chú ý:**
  > *"Cái này mình thấy yên tâm hơn vì mình vẫn là người viết, AI chỉ soi lỗi giúp."*

---

### B. Option 1 – AI tự phân tích & tạo bản nháp
**Prototype:** [option-1.html](prototypes/option-1-quyen/option-1.html) | **Spec:** [option-1-spec.md](prototypes/option-1-quyen/option-1-spec.md)

| Hành vi | Ghi nhận từ phiên |
|---|---|
| **First Action** | Đọc lướt 5 mục trên Màn hình 1 và chuyển sang bảng bản nháp AI đã trích xuất, dừng lại ở các dòng có deadline. |
| **Hesitation** | Dừng khoảng 10 giây ở dòng của Hùng có deadline `Chưa rõ`, hỏi: *"chỗ này là AI không tìm ra hay bị lỗi?"* |
| **Evidence Read / Ignored** | Đọc kỹ 3 dòng đầu của bảng; **không bấm nút `Xem nguồn`** nên không thấy cột trái tô sáng đoạn ghi chú gốc; không tự đối chiếu với ghi chú ban đầu. |
| **Misunderstanding** | Đọc dòng Minh `12/12` (*dự kiến*) như một deadline đã chốt, không để ý chữ *"dự kiến"*; đọc *"trước 10/12"* của Lan như hạn cứng đúng ngày `10/12`. |
| **Help Needed** | Cần giải thích mới hiểu `Chưa rõ` nghĩa là AI không chắc, chứ không phải lỗi hiển thị. |
| **Correction / Recovery** | Sau khi được nhắc, bấm `Xem nguồn`, thấy cột trái tô sáng đoạn gốc và tự sửa lại dòng của Hùng; mất khoảng 1 phút. |

- **Câu nói nguyên văn đáng chú ý:**
  > *"Nhanh thật, nhưng mình không dám gửi cho nhóm ngay, lỡ nó ghi sai deadline thì mình bị trách."*

---

### C. Option 3 – Bảng sẵn, gửi & nhắc việc mô phỏng
**Prototype:** [index.html](prototypes/option-3-hung/index.html)

| Hành vi | Ghi nhận từ phiên |
|---|---|
| **First Action** | Bấm `Tạo bảng mô phỏng` để có bảng việc, sau đó bấm `Xem trước`. |
| **Hesitation** | Dừng ở hộp xem trước tin nhắn nhắc việc, đọc từng chữ trong nội dung; chần chừ trước ô tick xác nhận. |
| **Evidence Read / Ignored** | Đọc nội dung tin nhắn nhắc việc mô phỏng; bỏ qua lịch nhắc (1 ngày trước deadline) vì *"mặc định chắc ổn"*. |
| **Misunderstanding** | Tưởng tick xác nhận là tin nhắn sẽ gửi thật cho các bạn trong nhóm, hơi hoảng trước khi đọc dòng *"chế độ mô phỏng"*. |
| **Help Needed** | Cần người điều phối xác nhận đây là mô phỏng, chưa gửi thật. |
| **Correction / Recovery** | Tick xác nhận để mở nút `Xác nhận gửi mô phỏng` rồi bấm; sau khi hiểu thì thao tác trơn tru. |

- **Câu nói nguyên văn đáng chú ý:**
  > *"Phần nhắc việc này đúng cái mình cần nhất, nhưng mình muốn tự chọn lúc nó nhắc, không muốn nó nhắn tự động."*

---

## 4. Phỏng vấn so sánh & Đánh đổi

| Hạng mục | Ghi nhận từ tester |
|---|---|
| **Selected Option** | **Option 2** (tự nhập, AI kiểm tra khi được gọi), kèm ý muốn có thêm tính năng nhắc việc của Option 3. |
| **Vì sao chọn Option đó** | Giữ được quyền kiểm soát nội dung; AI chỉ hỗ trợ ở khâu soát lỗi nên ít lo bị ghi sai người phụ trách hoặc deadline. |
| **Khâu tự làm vs. giao cho AI** | **Tự làm:** xác định người phụ trách và deadline.<br>**Giao cho AI:** soát thiếu sót, phát hiện trùng lặp, và nhắc việc theo lịch mình đặt. |
| **Trade-offs (Sự đánh đổi)** | Chấp nhận mất thêm thời gian gõ tay đổi lấy độ tin cậy. Tester nói sẽ dùng Option 1 cho cuộc họp ít quan trọng nếu có cách kiểm tra nhanh. |
| **Điểm vẫn thấy lấn cấn nhất** | Lo ngại Option 3 nhắc việc tự động làm bạn bè khó chịu, ảnh hưởng quan hệ trong nhóm. |
| **Counter-evidence** | Tester vẫn chọn Option 2 dù Option 1 nhanh nhất; tuy nhiên ở Option 1 tester sửa kết quả chỉ mất khoảng 1 phút, ít hơn nhiều so với thời gian gõ tay hoàn toàn ở Option 2. |

---

## 5. Đúc kết 4 tầng tư duy sau buổi test (The 4 Cognitive Layers)

| Tầng | Nội dung đúc kết |
|---|---|
| **1. Observed (Quan sát khách quan)** | Tester không bấm `Xem nguồn` ở Option 1, đọc *"dự kiến 12/12"* như deadline chốt, hiểu nhầm `Chưa rõ` là lỗi cho đến khi được giải thích, và nói sẽ không gửi bản nháp ngay. Ở Option 2, tester ban đầu tưởng nút `Kiểm tra bằng AI` sẽ tự sửa bảng nhưng sau lần đầu thì tự dùng được. Ở Option 3, tester đọc kỹ tin nhắn mô phỏng, nhầm bước tick xác nhận là gửi thật, và muốn tự chọn lúc nhắc. |
| **2. Interpreted (Diễn giải nhận định)** | *(Suy luận)* Điểm cản trở lớn nhất của Option 1 là **niềm tin**, không phải tốc độ; nút `Xem nguồn` và nhãn trạng thái chưa đủ nổi bật nên người dùng không tự đối chiếu và dễ đọc lướt chữ *"dự kiến"*. Nhu cầu nhắc việc của Option 3 có thật, nhưng người dùng cần quyền chủ động kiểm soát lịch nhắc và cần thấy rõ trạng thái mô phỏng ngay cạnh thao tác xác nhận. |
| **3. Decided – Next Change (Đề xuất hành động)** | (1) **Option 1:** Làm nổi nút `Xem nguồn` và đánh dấu rõ các ô AI không chắc (`Chưa rõ`, `dự kiến`).<br>(2) **Option 2:** Đổi nhãn `Kiểm tra bằng AI` thành `"Soát lỗi (không tự sửa)"`.<br>(3) **Option 3:** Nêu rõ *"mô phỏng, chưa gửi thật"* ngay tại bước tick xác nhận, và cho người dùng chọn lịch nhắc, bật/tắt từng lần. |
| **4. Still Unproven (Chưa thể chứng minh)** | Chưa biết hành vi này có lặp lại với nhóm tester khác hay không (mới có 1 phiên); chưa đo được thời gian hoàn thành thực tế giữa 3 Option; chưa kiểm chứng việc nhắc việc có thật sự cải thiện tiến độ nhóm. |

- **Giới hạn phiên:** Có 2 điểm người điều phối phải giải thích/xác nhận trong lúc test (`Chưa rõ` ở Option 1 và *"đây là mô phỏng"* ở Option 3), cho thấy bản thân hai giao diện đó chưa tự giải thích trọn vẹn khi không có người hướng dẫn.

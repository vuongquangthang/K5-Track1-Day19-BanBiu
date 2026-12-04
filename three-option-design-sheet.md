# Three-Option Design Sheet – BanBiu (Case 6: Meeting Notes)

> Tài liệu tổng hợp thiết kế 3 phương án theo chuẩn Chặng 2 & Chặng 3, dựa trên [CHANG2_SOLUTION_DESIGN.md](docs/CHANG2_SOLUTION_DESIGN.md), [CHANG3_HUMAN_AI_DESIGN.md](docs/CHANG3_HUMAN_AI_DESIGN.md) và [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md).

---

## 1. Hypothesis Problem (5 thành tố) & Căn cứ từ Ngày 17

- **Phát biểu giả thuyết:**
  > Khi **cuộc họp nhóm online kết thúc và có nhiều nhiệm vụ cần tiếp tục thực hiện** *(Situation)*, **người điều phối hoặc nhóm trưởng chịu trách nhiệm tổng hợp nội dung cuộc họp và đảm bảo các thành viên hiểu nhiệm vụ** *(User)* gặp khó khi **duy trì thông tin thống nhất về nội dung nhiệm vụ, người phụ trách và thời hạn để các thành viên có thể bắt đầu thực hiện** *(Job)* bởi vì **một số yêu cầu được trao đổi bằng lời nói hoặc phân tán qua nhiều kênh, khiến phạm vi công việc chưa rõ và cần xác nhận lại** *(Barrier)*, dẫn đến **người điều phối phải nhắn tin, gọi điện hỏi lại và tổng hợp thủ công, làm tăng thời gian phối hợp và nguy cơ hiểu nhầm hoặc bỏ sót nhiệm vụ** *(Consequence)*.
- **Bằng chứng tham chiếu từ ngày 17 (Working Hypothesis):**
  > *"Có một số nhiệm vụ chưa rõ yêu cầu nên các thành viên phải nhắn tin hỏi lại nhóm trưởng để xác nhận."*
- **Ẩn số then chốt (Unknown):**
  > Người điều phối có thực sự cần AI tự động trích xuất nhiệm vụ, người phụ trách và deadline, hay chỉ cần cơ chế giúp thông tin trình bày rõ ràng, dễ xác nhận và cập nhật?

---

## 2. Comparison Contract (70% Bất biến / 30% Khác biệt)

### 2.1. Thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants)

| Thành phần giữ nguyên | Quyết định thống nhất chung cho cả 3 Option (1 / 2 / 3) |
|---|---|
| **Target User** | Người điều phối hoặc nhóm trưởng chịu trách nhiệm tổng hợp nội dung cuộc họp và đảm bảo thành viên hiểu nhiệm vụ. |
| **Situation** | Cuộc họp nhóm online vừa kết thúc; nhóm đã thảo luận và thống nhất một số đầu việc nhưng vẫn còn thông tin chưa chốt hết. |
| **Task** | Hoàn thiện danh sách công việc sau cuộc họp gồm: nhiệm vụ rõ ràng, người phụ trách, thời hạn hoặc điều kiện thực hiện, và xử lý các thông tin còn thiếu/chưa rõ. |
| **Desired Outcome** | Danh sách công việc thống nhất, minh bạch để các thành viên biết rõ phần việc của mình trước khi bắt đầu. |
| **Content / Data Fixture** | Cùng bộ **Synthetic Meeting Notes – Nhóm phát triển website** gồm 5 mục trong [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md). |

### 2.2. Thành tố BẮT BUỘC PHẢI KHÁC BIỆT (30% Variables)

| Tiêu chí phân kỳ | Option 1 (Nguyễn Mạnh Quyền) | Option 2 (Vương Quang Thắng) | Option 3 (Nguyễn Xuân Hùng) |
|---|---|---|---|
| **Mức tự trị tham chiếu** | Trung bình (Co-creation / Draft & Review) | Thấp (User-led / In-line Check on demand) | Cao hơn về triển khai (Bảng sẵn + Gửi & Nhắc mô phỏng có xác nhận) |
| **Solution Mechanism** | AI chủ động phân tích Meeting Notes để dựng bản nháp danh sách công việc và tách riêng hoạt động theo dõi của nhóm trưởng; người dùng rà soát, đối chiếu nguồn và chốt. | Người dùng tự đọc Meeting Notes và tự nhập danh sách công việc; AI chỉ kiểm tra logic/đối chiếu nguồn khi người dùng chủ động bấm gọi. | AI dựng sẵn bảng công việc, hỗ trợ xem trước tin nhắn gửi nhóm và đặt lịch nhắc việc trước hạn (mô phỏng) dưới sự xác nhận của người điều phối. |
| **User Action** | Xem bản nháp, bấm `Xem nguồn`, chọn `Chấp nhận / Sửa / Từ chối / Báo AI sai`, có thể `Hoàn tác` hoặc thêm việc thủ công trước khi chốt & sao chép text. | Tự nhập từng nhiệm vụ, người phụ trách, deadline, điều kiện; bấm `Kiểm tra bằng AI`; tự sửa hoặc áp dụng/bỏ qua gợi ý và kiểm tra lại. | Rà soát bảng, sửa trực tiếp trên ô bảng hoặc hoàn tác, xem trước nội dung gửi, tick xác nhận trước khi gửi mô phỏng và cấu hình lịch nhắc. |
| **AI Action** | Trích xuất bản nháp từ 5 mục ghi chú, gắn nhãn `Có căn cứ / Chưa rõ`, tách mục nhóm trưởng khỏi task thành viên, không tự điền ngày còn thiếu. | Không tự tạo hay tự sửa dữ liệu; chỉ đối chiếu danh sách người dùng nhập với 5 mục gốc khi được gọi và trả cảnh báo + gợi ý. | Tạo bảng công việc có gắn trạng thái nguồn chưa rõ, tạo bản xem trước nội dung gửi và kiểm tra điều kiện lịch nhắc trước thời hạn. |
| **Trigger** | Người dùng bấm `Phân tích & Tạo bản nháp nhiệm vụ` từ bối cảnh cuộc họp. | Người dùng bấm nút `Kiểm tra bằng AI` sau khi tự tạo danh sách. | Người dùng bấm `Tạo bảng mô phỏng`, sau đó kích hoạt từng bước `Xem trước / Gửi` và `Đặt lịch nhắc`. |
| **Primary Trade-off** | Tiết kiệm thời gian nhập liệu ban đầu, nhưng người dùng phải đọc kỹ và bấm `Xem nguồn` để tránh tin mặc định bản nháp AI. | Kiểm soát tối đa và ít rủi ro AI bịa thông tin, nhưng tốn nhiều công sức và thời gian nhập tay từ đầu. | Hỗ trợ trọn vòng tới bước gửi và nhắc việc, nhưng tăng rủi ro người dùng lo ngại gửi nhầm nếu bước xác nhận/mô phỏng chưa đủ rõ. |

---

## 3. Distance Check (Kiểm tra khoảng cách giải pháp)

- **Option 1 khác Option 2 ở chỗ:** Ở Option 1, AI chủ động phân tích toàn bộ Meeting Notes để tạo sẵn bản nháp công việc cho người dùng rà soát; còn ở Option 2, con người tự khởi tạo danh sách từ đầu và AI chỉ đóng vai công cụ kiểm tra thụ động khi được bấm gọi.
- **Option 2 khác Option 3 ở chỗ:** Option 2 dừng lại ở việc người dùng tự soạn và kiểm tra tính nhất quán của danh sách công việc; còn Option 3 mở rộng sang pha điều phối sau cuộc họp là dựng bảng sẵn, chuẩn bị gửi cho nhóm và đặt lịch nhắc trước hạn có bước xác nhận.
- **Option 1 khác Option 3 ở chỗ:** Option 1 tập trung vào độ tin cậy của việc bóc tách bản nháp từ văn bản (tách riêng việc theo dõi của nhóm trưởng, sửa/từ chối/hoàn tác từng dòng và xuất text thủ công); còn Option 3 tập trung vào tự động hóa quy trình phân phối và nhắc việc sau khi đã có bảng.

---

## 4. Human–AI Decision Table (4 Trụ cột thiết kế)

| Trụ cột thiết kế Human–AI | Option 1 (Quyền) | Option 2 (Thắng) | Option 3 (Hùng) |
|---|---|---|---|
| **1. Expectation** | Thông báo rõ ngay ở Màn 1 & Màn 2: AI chỉ tạo **bản nháp** và **không tự suy đoán** người phụ trách/deadline còn thiếu; nút cuối ghi rõ *Chốt bản nháp (chưa gửi)*. | Nêu rõ người dùng tự nhập danh sách, AI chỉ kiểm tra đối chiếu với Meeting Notes khi được gọi và không tự ghi đè dữ liệu. | Banner mô phỏng ở đầu trang và trong từng khu vực Gửi / Nhắc việc nêu rõ dữ liệu chỉ chạy trong phiên, không gửi tin nhắn thật. |
| **2. Role & Agency** | **Act:** trích xuất bản nháp, tách riêng hoạt động theo dõi của nhóm trưởng.<br>**Ask:** yêu cầu duyệt/chốt từng mục `Chưa rõ`.<br>**Don't:** không tự điền ngày bắt đầu của Hùng, không tự gửi ra ngoài. | **Act:** kiểm tra đối chiếu khi được gọi.<br>**Ask:** đề xuất gợi ý để người dùng tự quyết.<br>**Don't:** không tự tạo danh sách, không tự sửa dữ liệu gốc. | **Act:** dựng bảng mẫu và tạo đoạn text xem trước.<br>**Ask:** bắt buộc tick xác nhận đã kiểm tra trước khi gửi hoặc đặt lịch nhắc.<br>**Don't:** không tự điền deadline Hùng, không gửi khi chưa xem trước. |
| **3. Evidence & Uncertainty** | Gắn nguồn từng dòng (nút `Xem nguồn` tô sáng đúng đoạn trích, gồm cả đa đoạn `Đoạn 3, Đoạn 5` cho Hùng) và 3 nhãn `Có căn cứ / Chưa rõ / Mâu thuẫn` (không dùng `%`). | Thẻ cảnh báo nêu lý do, trích dẫn `[Mục #]`, làm nổi bật dòng nguồn bên trái khi rê chuột, dùng 3 nhãn trạng thái chuẩn. | Mỗi dòng có `<details> Xem nguồn`; dòng của Hùng hiển thị cảnh báo màu cam *"ngày bắt đầu và deadline chưa rõ"* và lặp lại trong bản xem trước. |
| **4. Control & Recovery** | `Chấp nhận`, `Sửa` trực tiếp, `Từ chối`, `Hoàn tác (Undo)` nhiều bước, `+ Thêm việc thủ công`, `Báo AI trích xuất sai`, `Sao chép danh sách (Text)` và `Reset về ban đầu`. | Sửa/xóa công việc bất kỳ lúc nào, `Tự sửa`, `Áp dụng gợi ý`, `Đã xử lý`, `Bỏ qua`, `Kiểm tra lại`, đánh dấu phản hồi Đúng/Chưa phù hợp. | Sửa trực tiếp ô bảng, `Hoàn tác thay đổi bảng`, sửa bảng tự khóa nút gửi bắt `Xem trước` lại, `Tạm dừng` / `Đổi lịch nhắc`. |

### Rà soát Dữ liệu & Phản hồi (Feedback & Data Check)
- Cả 3 prototype chỉ giữ trạng thái và phản hồi (như `Báo AI trích xuất sai` ở Option 1, `Đúng / Chưa phù hợp` ở Option 2, cấu hình mô phỏng ở Option 3) trong phạm vi phiên cục bộ / `localStorage` trình duyệt; không gửi dữ liệu lên server hay dùng để huấn luyện mô hình.

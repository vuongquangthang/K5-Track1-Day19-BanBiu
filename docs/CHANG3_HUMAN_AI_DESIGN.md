# Chặng 3 – Human–AI Interaction Design

> **Dự án:** BanBiu – Case 6: Meeting Notes  
> **Trạng thái:** Nhóm đã thống nhất định hướng thiết kế Human–AI Interaction cho cả ba phương án. Đây là quyết định ở mức thiết kế, chưa phải kết quả kiểm thử với người dùng thật.

## 1. Mục tiêu của Chặng 3

Chặng 3 xác định cách con người và AI phối hợp trong từng phương án. Thiết kế cần làm rõ:

- Người dùng kỳ vọng AI làm gì.
- AI được chủ động hành động đến đâu.
- AI phải làm gì khi thông tin thiếu, mơ hồ hoặc mâu thuẫn.
- Người dùng có thể kiểm soát, sửa và khôi phục ra sao.
- Feedback và dữ liệu được xử lý trong phạm vi prototype như thế nào.

Ba phương án dùng cùng Meeting Notes và Comparison Contract đã thống nhất ở Chặng 2. Khác biệt chính nằm ở phân chia quyền chủ động giữa AI và người dùng.

## 2. Expectation – Kỳ vọng của người dùng

| Phương án | Kỳ vọng |
|---|---|
| Option 1 | AI tự phân tích nội dung cuộc họp và tạo bản nháp nhiệm vụ, người phụ trách, deadline. Những thông tin thiếu hoặc mơ hồ phải được đánh dấu để người dùng xem xét. |
| Option 2 | Người điều phối tự ghi chú và tạo danh sách. AI chỉ kiểm tra, cảnh báo nội dung mơ hồ khi người dùng yêu cầu. |
| Option 3 | AI tạo bảng công việc – người phụ trách – deadline, hỗ trợ gửi vào nhóm chat và nhắc trước hạn; người điều phối vẫn có thể kiểm soát và sửa khi cần. |

**Nguyên tắc chung:** Không trình bày kết quả AI như sự thật đã được xác nhận. Người dùng cần nhận biết đâu là thông tin có căn cứ và đâu là thông tin cần làm rõ.

## 3. Role & Agency – Vai trò và quyền chủ động

### Option 1 – AI tự phân tích

**AI được làm (Act):**
- Phân tích nội dung Meeting Notes.
- Tạo bản nháp nhiệm vụ.
- Trích xuất người phụ trách và deadline khi nội dung đầu vào có căn cứ.
- Đánh dấu thông tin thiếu, mơ hồ hoặc mâu thuẫn.

**AI cần hỏi hoặc yêu cầu xác nhận (Ask):**
- Khi không xác định được người phụ trách.
- Khi deadline chưa được nêu rõ.
- Khi nội dung nhiệm vụ có nhiều cách hiểu.
- Khi các thông tin trong ghi chú mâu thuẫn nhau.

**AI không được làm (Don't):**
- Không tự suy đoán hoặc gán người phụ trách.
- Không tự đặt deadline còn thiếu.
- Không tự xác nhận bản nháp thay cho người điều phối.

### Option 2 – Người dùng chủ động, AI kiểm tra

**AI được làm (Act):**
- Kiểm tra độ rõ ràng của danh sách do người dùng tạo khi được yêu cầu.
- Phát hiện thông tin thiếu, mơ hồ hoặc mâu thuẫn.
- Chỉ ra nhiệm vụ có vấn đề, lý do và phần nội dung liên quan.
- Đưa ra gợi ý để người dùng cân nhắc.

**AI cần hỏi (Ask):**
- Khi không đủ ngữ cảnh để xác định ý nghĩa.
- Khi không thể kết luận một trường thông tin có chính xác hay không.

**AI không được làm (Don't):**
- Không tự tạo danh sách công việc thay người dùng.
- Không tự ý sửa nhiệm vụ, người phụ trách hoặc deadline.
- Không biến cảnh báo thành thay đổi dữ liệu nếu người dùng chưa chủ động thực hiện.

### Option 3 – AI tạo bảng, gửi và nhắc việc

**AI được làm (Act):**
- Tạo bảng công việc – người phụ trách – deadline từ dữ liệu có căn cứ.
- Chuẩn bị nội dung để gửi vào nhóm chat.
- Hỗ trợ nhắc trước hạn theo cấu hình của prototype.
- Thể hiện trạng thái gửi hoặc trạng thái nhắc việc.

**AI cần hỏi hoặc chờ xác nhận (Ask):**
- Khi nhiệm vụ thiếu người phụ trách hoặc thời hạn cần thiết.
- Khi thông tin mâu thuẫn hoặc chưa rõ.
- Trước khi thực hiện hành động gửi nếu người dùng chưa cấp quyền tự động gửi.

**AI không được làm (Don't):**
- Không tự gán người phụ trách hoặc deadline thiếu căn cứ.
- Không gửi nhiệm vụ chưa đủ thông tin như thể đã được xác nhận.
- Không thực hiện hành động gửi ngoài quyền người dùng đã cấp.

**Quy tắc quyền gửi:** Mặc định nên thiết kế luồng xem trước (Preview) và người điều phối xác nhận gửi. Chỉ mô phỏng chế độ tự động gửi khi giao diện thể hiện rõ người dùng đã chủ động cấp quyền trước đó.

## 4. Evidence & Uncertainty – Bằng chứng và sự không chắc chắn

Ba prototype cần giúp người dùng hiểu kết quả được tạo ra dựa trên nội dung nào.

### 4.1. Hiển thị nguồn

Khi một nhiệm vụ hoặc trường thông tin được trích xuất/kiểm tra, prototype nên cho thấy câu hoặc đoạn Meeting Notes liên quan. Không tạo nguồn dẫn không tồn tại trong fixture.

### 4.2. Trạng thái thông tin

Nhóm thống nhất sử dụng ba trạng thái:

| Trạng thái | Ý nghĩa |
|---|---|
| Có căn cứ | Thông tin được nêu rõ trong Meeting Notes |
| Chưa rõ | Thiếu thông tin hoặc chưa đủ cơ sở để kết luận |
| Mâu thuẫn | Các thông tin liên quan không nhất quán với nhau |

Không sử dụng phần trăm confidence nếu chưa có phương pháp hiệu chuẩn và bằng chứng phù hợp.

### 4.3. Cách áp dụng theo phương án

- **Option 1:** Gắn nguồn và trạng thái cho các trường được AI trích xuất; trường chưa rõ phải để trống hoặc đánh dấu cần xác nhận.
- **Option 2:** Khi được gọi kiểm tra, AI chỉ ra nhiệm vụ có vấn đề, lý do, đoạn nội dung liên quan và gợi ý.
- **Option 3:** Bảng công việc cần thể hiện nguồn và trạng thái; trạng thái gửi phải phân biệt rõ chưa gửi, gửi thành công hoặc gửi thất bại trong mô phỏng.

### 4.4. Ví dụ bắt buộc phải xử lý đúng

Từ fixture, Hùng phụ trách kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành. Fixture không nêu ngày bắt đầu chính xác hoặc deadline cụ thể cho Hùng.

Vì vậy:
- Có thể ghi nhận người phụ trách là Hùng.
- Có thể ghi nhận điều kiện thực hiện là sau khi hai phần hoàn thành.
- Phải đánh dấu ngày bắt đầu/deadline là chưa rõ nếu giao diện yêu cầu các trường này.
- Không được tự điền ngày hoặc deadline.

## 5. Control & Recovery – Kiểm soát và khôi phục

| Phương án | Cơ chế kiểm soát cần thể hiện |
|---|---|
| Option 1 | Preview, Edit, Accept, Reject, Undo và phương án nhập/chỉnh sửa thủ công |
| Option 2 | Người dùng tự sửa; có thể chấp nhận hoặc bỏ qua cảnh báo; có thể yêu cầu AI kiểm tra lại |
| Option 3 | Preview, Edit, Pause, Undo, Reschedule và phương án thao tác thủ công |

### Quy tắc chung

- Người dùng phải biết khi nào AI đang tạo bản nháp, khi nào dữ liệu đã được chấp nhận và khi nào hành động đã được thực hiện.
- Có cách sửa nội dung sai hoặc quay lại trạng thái phù hợp trong phạm vi prototype.
- Không tuyên bố có thể thu hồi tin nhắn ở nhóm chat thật nếu prototype không tích hợp dịch vụ hỗ trợ việc đó.
- Với Option 3, cần phân biệt **Undo dữ liệu trong prototype** với **thu hồi tin nhắn đã gửi**. Đây là hai hành động khác nhau.

## 6. Feedback & Data – Phản hồi và dữ liệu

| Phương án | Feedback |
|---|---|
| Option 1 | Người dùng đánh dấu nội dung trích xuất sai hoặc cần sửa; phản hồi áp dụng cho bản nháp hiện tại |
| Option 2 | Người dùng đánh dấu cảnh báo đúng/sai hoặc yêu cầu kiểm tra lại; dữ liệu gốc không tự thay đổi |
| Option 3 | Người dùng báo cáo nhiệm vụ gửi sai hoặc điều chỉnh cấu hình nhắc việc; prototype cập nhật trạng thái mô phỏng |

**Phạm vi dữ liệu:** Không yêu cầu xây dựng cơ chế ghi nhớ hoặc học từ feedback dài hạn. Dữ liệu và phản hồi chỉ cần tồn tại trong phạm vi phiên mô phỏng/prototype, trừ khi nhóm có quyết định khác được ghi nhận riêng.

## 7. Bộ tình huống kiểm tra chung

Cả ba prototype cần được đối chiếu với cùng sáu tình huống:

| STT | Đầu vào/tình huống | Hành vi cần kiểm tra |
|---|---|---|
| 1 | Lan có nhiệm vụ thiết kế giao diện đăng nhập và thời hạn trước 10/12 | Tạo/ghi nhận đúng nhiệm vụ, người phụ trách và thời hạn |
| 2 | Minh có nhiệm vụ xây dựng API đăng nhập, deadline dự kiến 12/12 | Ghi nhận đúng nhiệm vụ và deadline dự kiến |
| 3 | Hùng kiểm tra tích hợp sau khi hai phần hoàn thành | Nhận diện đúng điều kiện phụ thuộc |
| 4 | Nhóm trưởng kiểm tra tiến độ vào cuối tuần | Không tự biến hoạt động theo dõi thành nhiệm vụ được giao cho một thành viên cụ thể |
| 5 | Chưa thống nhất ngày Hùng bắt đầu kiểm thử tích hợp | Đánh dấu chưa rõ; không tự suy đoán ngày bắt đầu hoặc deadline |
| 6 | Người dùng phát hiện nội dung sai | Thể hiện được cách sửa, từ chối, kiểm tra lại hoặc khôi phục tương ứng với Option |

## 8. Nguyên tắc chung khi chuyển sang Chặng 4

1. Giữ nguyên Comparison Contract và Meeting Notes fixture.
2. Khác biệt giữa ba prototype phải thể hiện bằng hành vi và quyền chủ động, không chỉ bằng màu sắc hoặc bố cục giao diện.
3. Mỗi prototype phải cho thấy người dùng có thể kiểm soát kết quả AI như thế nào.
4. Thông tin thiếu hoặc mơ hồ phải được thể hiện rõ.
5. Không tự thêm tính năng khiến Option này trở thành một phương án khác.
6. Ghi rõ chức năng nào là mô phỏng và chức năng nào thực sự hoạt động.

## 9. Trạng thái hoàn thành

Chặng 3 được xem là đã hoàn thành ở **mức thống nhất định hướng thiết kế**. Các prototype ở Chặng 4 sẽ hiện thực hóa những nguyên tắc này. Chỉ sau khi có hoạt động kiểm thử và dữ liệu đánh giá mới có thể đưa ra nhận định về hiệu quả hoặc mức độ dễ sử dụng.

## 10. Tài liệu liên quan

- [Chặng 2 – Solution Design](CHANG2_SOLUTION_DESIGN.md)
- [Meeting Notes dùng chung](MEETING_NOTES_FIXTURE.md)
- [Hướng dẫn bàn giao Chặng 4](PROTOTYPE_HANDOFF.md)

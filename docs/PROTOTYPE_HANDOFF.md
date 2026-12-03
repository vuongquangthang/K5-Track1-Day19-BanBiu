# Chặng 4 – Prototype Handoff

> **Dự án:** BanBiu – Case 6: Meeting Notes  
> **Mục đích:** Hướng dẫn ba thành viên triển khai prototype riêng nhưng vẫn tuân thủ thiết kế và dữ liệu chung đã thống nhất ở Chặng 2 và Chặng 3.

## 1. Mục tiêu

Xây dựng ba prototype đại diện cho ba cách phối hợp khác nhau giữa người dùng và AI trong việc tổng hợp, kiểm tra và triển khai công việc sau cuộc họp.

Prototype cần giúp nhóm quan sát được:
- Người dùng thực hiện công việc như thế nào.
- AI chủ động ở bước nào và bị giới hạn ở bước nào.
- Thông tin có căn cứ, chưa rõ hoặc mâu thuẫn được thể hiện ra sao.
- Người dùng có thể kiểm soát, sửa hoặc khôi phục kết quả như thế nào.

Prototype là công cụ thể hiện và đánh giá thiết kế. Không mặc định đây là sản phẩm hoàn chỉnh hoặc hệ thống đã tích hợp backend/dịch vụ thật.

## 2. Phân công

| Thành viên | Phương án | Trọng tâm |
|---|---|---|
| Vương Quang Thắng | Option 2 | Người dùng chủ động tạo danh sách; AI kiểm tra khi được yêu cầu |
| Nguyễn Mạnh Quyền | Option 1 | AI tự phân tích Meeting Notes và tạo bản nháp |
| Nguyễn Xuân Hùng | Option 3 | AI tạo bảng, hỗ trợ gửi vào nhóm chat và nhắc việc |

Mỗi thành viên phát triển prototype cho Option được giao. Không thay đổi phân công nếu chưa có thống nhất mới của nhóm.

## 3. Quy định chung – Không được thay đổi

### 3.1. Comparison Contract

Cả ba prototype phải giữ chung:

- **Target User:** Người điều phối hoặc nhóm trưởng.
- **Situation:** Cuộc họp nhóm online vừa kết thúc.
- **Core Task:** Tạo và hoàn thiện danh sách nhiệm vụ, người phụ trách, deadline và thông tin cần xác nhận.
- **Desired Outcome:** Danh sách rõ ràng, thống nhất để thành viên biết cần làm gì.
- **Input:** Cùng một bộ Meeting Notes fixture.
- **Decision Authority:** Người điều phối giữ quyền quyết định cuối cùng.

### 3.2. Dữ liệu đầu vào

Sử dụng nguyên văn năm mục trong [`MEETING_NOTES_FIXTURE.md`](MEETING_NOTES_FIXTURE.md).

Không:
- Tự thêm nhiệm vụ.
- Tự gán người phụ trách.
- Tự đặt deadline hoặc ngày bắt đầu còn thiếu.
- Biến thông tin dự kiến thành thông tin đã xác nhận.
- Thay đổi fixture riêng trong một prototype mà không cập nhật và thống nhất cho cả nhóm.

### 3.3. Trạng thái và nguồn thông tin

Khi phù hợp với chức năng của Option, prototype cần:
- Hiển thị câu/đoạn Meeting Notes làm căn cứ.
- Phân biệt `Có căn cứ`, `Chưa rõ`, `Mâu thuẫn`.
- Làm rõ trường nào chưa thể xác định.
- Không dùng confidence percentage nếu chưa có cơ sở hiệu chuẩn.

### 3.4. Quyền kiểm soát

- Người dùng phải biết hành động nào do AI đề xuất và hành động nào đã được xác nhận.
- Phải có cách sửa hoặc từ chối nội dung sai phù hợp với Option.
- Không tự động xác nhận thông tin AI suy đoán.
- Với hành động gửi, phải có Preview và xác nhận của người điều phối, trừ khi prototype thể hiện rõ người dùng đã chủ động cấp quyền tự động gửi.

## 4. Yêu cầu riêng cho từng Option

### Option 1 – Nguyễn Mạnh Quyền: AI tự phân tích

**Luồng cốt lõi đề xuất:**

1. Người dùng đưa Meeting Notes vào prototype.
2. AI phân tích và tạo bản nháp danh sách công việc.
3. Bản nháp thể hiện nhiệm vụ, người phụ trách, deadline/điều kiện thực hiện và trạng thái thông tin.
4. Người dùng xem nguồn của từng thông tin.
5. Người dùng chỉnh sửa, chấp nhận hoặc từ chối bản nháp.

**Hành vi cần thể hiện:**
- AI chủ động tạo bản nháp từ nội dung mới.
- Trường thiếu hoặc mơ hồ được đánh dấu, không tự điền.
- Người dùng có quyền Accept/Reject/Edit.
- Có cách Undo hoặc khôi phục trong phạm vi prototype.
- Có thể chuyển sang thao tác thủ công khi kết quả AI không phù hợp.

**Không được biến Option 1 thành:** hệ thống tự gửi công việc và nhắc deadline như trọng tâm chính của Option 3.

### Option 2 – Vương Quang Thắng: Người dùng chủ động, AI kiểm tra

**Luồng cốt lõi đề xuất:**

1. Người điều phối xem Meeting Notes.
2. Người điều phối tự nhập hoặc tạo danh sách công việc.
3. Người dùng chủ động yêu cầu AI kiểm tra.
4. AI chỉ ra nhiệm vụ có nội dung mơ hồ/thiếu/mâu thuẫn, lý do và đoạn liên quan.
5. Người dùng tự quyết định sửa, bỏ qua cảnh báo hoặc yêu cầu kiểm tra lại.

**Hành vi cần thể hiện:**
- Người dùng là người tạo và quản lý danh sách.
- AI không tự tạo hoặc tự sửa dữ liệu gốc.
- Cảnh báo phải có lý do và chỉ ra nội dung liên quan.
- Người dùng có thể chấp nhận hoặc bỏ qua cảnh báo.
- Có thao tác kiểm tra lại sau khi người dùng chỉnh sửa.

**Không được biến Option 2 thành:** một công cụ tự động trích xuất và điền sẵn toàn bộ nhiệm vụ thay người dùng.

### Option 3 – Nguyễn Xuân Hùng: AI tạo bảng, gửi và nhắc việc

**Luồng cốt lõi đề xuất:**

1. Người dùng đưa Meeting Notes vào prototype.
2. AI tạo bảng công việc – người phụ trách – deadline.
3. Prototype đánh dấu thông tin chưa rõ và cho phép xem nguồn.
4. Người điều phối xem trước, chỉnh sửa và xác nhận gửi.
5. Prototype thể hiện trạng thái gửi trong nhóm chat và cơ chế nhắc trước hạn.
6. Người điều phối có thể sửa, tạm dừng hoặc điều chỉnh nhắc việc.

**Hành vi cần thể hiện:**
- Có bước Preview trước khi gửi.
- Chỉ gửi nội dung có căn cứ hoặc đã được người điều phối xác nhận.
- Có trạng thái gửi thành công/thất bại/chưa gửi trong mô phỏng.
- Có khả năng chỉnh sửa, Pause và Reschedule theo thiết kế.
- Thể hiện rõ giới hạn Undo.

**Lưu ý kỹ thuật và trải nghiệm:**
- Nếu không tích hợp dịch vụ chat thật, phải ghi rõ gửi tin nhắn là mô phỏng.
- Không tuyên bố đã gửi tin nhắn thật khi chỉ thay đổi trạng thái trên giao diện.
- Undo dữ liệu trong prototype không đồng nghĩa với thu hồi tin nhắn đã gửi.
- Không đặt ngày nhắc hoặc deadline cho Hùng nếu dữ liệu chưa được người dùng xác nhận.

**Không được biến Option 3 thành:** một bảng trích xuất tĩnh không có luồng triển khai/gửi/nhắc việc thể hiện được.

## 5. Sáu tình huống kiểm thử chung

Cả ba thành viên dùng cùng sáu tình huống dưới đây để tự kiểm tra prototype.

| STT | Tình huống | Kết quả mong đợi |
|---|---|---|
| 1 | Lan thiết kế giao diện đăng nhập, dự kiến hoàn thành trước 10/12 | Ghi nhận đúng nội dung, người phụ trách và cách diễn đạt thời hạn |
| 2 | Minh xây dựng API đăng nhập, deadline dự kiến 12/12 | Ghi nhận đúng nhiệm vụ và giữ trạng thái dự kiến của deadline |
| 3 | Hùng kiểm tra tích hợp sau khi hai phần hoàn thành | Thể hiện đúng điều kiện phụ thuộc; không tự tạo ngày |
| 4 | Nhóm trưởng kiểm tra tiến độ vào cuối tuần | Không tự gán hoạt động kiểm tra tiến độ thành nhiệm vụ của một thành viên cụ thể |
| 5 | Chưa thống nhất ngày Hùng bắt đầu kiểm thử tích hợp | Đánh dấu chưa rõ; không tự suy đoán ngày bắt đầu hoặc deadline |
| 6 | Người dùng phát hiện thông tin sai | Có thể sửa/từ chối/kiểm tra lại/khôi phục phù hợp với Option |

## 6. Tiêu chí rà soát prototype

Dùng checklist này trước khi gửi prototype cho các thành viên khác đánh giá.

### A. Nhất quán với thiết kế chung
- [ ] Đúng Option được phân công.
- [ ] Đúng Target User, Situation và Core Task.
- [ ] Sử dụng đúng Meeting Notes fixture.
- [ ] Không thêm nhiệm vụ hoặc dữ liệu ngoài fixture.

### B. Vai trò AI và người dùng
- [ ] Thể hiện rõ ai tạo danh sách.
- [ ] Thể hiện rõ AI được phép làm gì.
- [ ] Không để AI vượt quyền đã thống nhất.
- [ ] Người điều phối giữ quyền quyết định cuối cùng.

### C. Evidence & Uncertainty
- [ ] Có thể xem căn cứ từ Meeting Notes khi phù hợp.
- [ ] Phân biệt thông tin có căn cứ và thông tin chưa rõ.
- [ ] Không tự điền ngày bắt đầu/deadline của Hùng.
- [ ] Không dùng confidence percentage không có cơ sở.

### D. Control & Recovery
- [ ] Có thao tác sửa hoặc từ chối phù hợp.
- [ ] Thể hiện trạng thái trước/sau khi người dùng xác nhận.
- [ ] Có cách khôi phục hoặc phương án thủ công phù hợp.
- [ ] Không tuyên bố Undo có thể thu hồi tin nhắn thật nếu không hỗ trợ.

### E. Tính minh bạch của prototype
- [ ] Ghi rõ tính năng nào chỉ là mô phỏng.
- [ ] Không giả vờ đã gọi AI/backend/dịch vụ chat thật nếu chưa tích hợp.
- [ ] Có hướng dẫn để người khác mở và dùng thử prototype.

## 7. Deliverables đề xuất khi bàn giao

Mỗi thành viên nên bàn giao tối thiểu:

1. **Prototype:** đường dẫn hoặc source code có thể mở/chạy.
2. **README riêng cho Option:** mô tả mục tiêu, cách chạy và các tương tác chính.
3. **Demo:** một đường dẫn demo hoặc ảnh/chụp màn hình các trạng thái chính.
4. **Test notes:** kết quả tự kiểm tra sáu tình huống; ghi rõ tình huống nào hoạt động, chưa hoạt động hoặc đang mô phỏng.
5. **Known limitations:** danh sách giới hạn đã biết, ví dụ chưa có backend hoặc gửi chat chỉ là mô phỏng.

Đây là bộ deliverables đề xuất để việc bàn giao giữa các thành viên rõ ràng; nếu đề bài/giảng viên có định dạng nộp cụ thể thì ưu tiên yêu cầu chính thức đó.

## 8. Cấu trúc thư mục đề xuất

```text
prototypes/
├── option-1-quyen/
│   ├── README.md
│   └── ... source/prototype files
├── option-2-thang/
│   ├── README.md
│   └── ... source/prototype files
└── option-3-hung/
    ├── README.md
    └── ... source/prototype files
```

Mỗi thành viên làm trong thư mục Option của mình. Không ghi đè hoặc sửa file của thành viên khác nếu chưa trao đổi.

## 9. Quy trình phối hợp nhóm

1. Cả ba đọc tài liệu Chặng 2, Chặng 3 và fixture trước khi bắt đầu.
2. Mỗi người phát triển đúng Option được giao.
3. Mỗi người tự rà soát bằng sáu tình huống kiểm thử chung.
4. Cập nhật README và giới hạn của prototype.
5. Cả nhóm xem và so sánh ba prototype theo cùng Comparison Contract.
6. Ghi lại quan sát và vấn đề phát hiện; không kết luận hiệu quả nếu chưa có dữ liệu đánh giá phù hợp.

## 10. Tài liệu nền

- [Chặng 2 – Solution Design](CHANG2_SOLUTION_DESIGN.md)
- [Chặng 3 – Human–AI Interaction Design](CHANG3_HUMAN_AI_DESIGN.md)
- [Meeting Notes dùng chung](MEETING_NOTES_FIXTURE.md)

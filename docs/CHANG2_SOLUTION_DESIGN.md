# Chặng 2 – Solution Design

> **Dự án:** BanBiu – Case 6: Meeting Notes  
> **Trạng thái:** Các phương án và Comparison Contract đã được nhóm thống nhất để làm đầu vào cho Chặng 3 và Chặng 4.  
> **Lưu ý:** Đây là tài liệu ghi lại quyết định thiết kế của nhóm; không phải kết quả chứng minh phương án nào hiệu quả nhất.

## 1. Mục tiêu của Chặng 2

Chặng 2 chuyển vấn đề đã xác định ở Chặng 1 thành các hướng giải quyết có thể so sánh và xây dựng prototype. Nhóm thống nhất ba phương án có mức độ chủ động khác nhau giữa người dùng và AI.

Các phương án cần cùng giải quyết một nhu cầu cốt lõi: giúp người điều phối duy trì thông tin thống nhất về nhiệm vụ, người phụ trách và thời hạn sau cuộc họp.

## 2. Cơ sở từ Chặng 1

### Problem Hypothesis – Working Hypothesis

> Khi cuộc họp nhóm online kết thúc và có nhiều nhiệm vụ cần tiếp tục thực hiện (Situation), người điều phối hoặc nhóm trưởng chịu trách nhiệm tổng hợp nội dung cuộc họp và đảm bảo các thành viên hiểu nhiệm vụ (User) gặp khó khăn trong việc duy trì thông tin thống nhất về nội dung nhiệm vụ, người phụ trách và thời hạn để các thành viên có thể bắt đầu thực hiện (Job), bởi vì một số yêu cầu được trao đổi bằng lời nói hoặc phân tán qua nhiều kênh, khiến phạm vi công việc chưa rõ và cần xác nhận lại (Barrier). Điều này dẫn đến việc người điều phối phải nhắn tin, gọi điện hỏi lại và tổng hợp thủ công, làm tăng thời gian phối hợp và nguy cơ hiểu nhầm hoặc bỏ sót nhiệm vụ (Consequence).

**Trạng thái bằng chứng:** Đây là Working Hypothesis, chưa được xác nhận đầy đủ. Một quote được dùng làm căn cứ làm việc là:

> “Có một số nhiệm vụ chưa rõ yêu cầu nên các thành viên phải nhắn tin hỏi lại nhóm trưởng để xác nhận.”

**Điểm cần thận trọng:** Quote trên mô tả thành viên phải hỏi nhóm trưởng. Nó hỗ trợ nhận định về việc thông tin nhiệm vụ chưa rõ, nhưng không tự nó chứng minh toàn bộ trải nghiệm hoặc mức độ khó khăn của người điều phối.

### Unknown quan trọng

Người điều phối có thực sự cần AI tự động trích xuất nhiệm vụ, người phụ trách và deadline, hay chỉ cần cơ chế giúp thông tin trình bày rõ ràng, dễ xác nhận và cập nhật?

Ba phương án dưới đây được thiết kế để khám phá các mức độ hỗ trợ khác nhau đối với câu hỏi này.

## 3. Quy trình đề xuất và lựa chọn ý tưởng

Nhóm thống nhất quy trình làm việc như sau:

1. Mỗi thành viên đề xuất 2–3 phương hướng giải quyết.
2. Mỗi thành viên bình chọn 2 ý tưởng do hai thành viên còn lại đề xuất; không bình chọn ý tưởng của chính mình.
3. Nhóm tổng hợp kết quả bình chọn.
4. Những ý tưởng trùng hoặc có nội dung gần nhau được xem xét gộp lại thành một hướng.
5. Nhóm thống nhất ba phương án để tiếp tục thiết kế.

**Giới hạn ghi nhận:** Tài liệu này ghi lại phương pháp và ba phương án cuối cùng. Không đưa ra số phiếu cụ thể hoặc bảng xếp hạng chi tiết vì số liệu bình chọn chi tiết chưa được lưu trong bộ quyết định hiện có.

## 4. Ba phương án đã chốt

### Option 1 – AI tự phân tích nội dung cuộc họp

AI tự phân tích nội dung cuộc họp mới, trích xuất:

- Nhiệm vụ cần thực hiện.
- Người phụ trách.
- Deadline.

AI đánh dấu những thông tin chưa rõ để người dùng xem xét và xác nhận.

**Trọng tâm:** AI chủ động tạo bản nháp từ Meeting Notes; người điều phối kiểm tra và quyết định chấp nhận, chỉnh sửa hoặc từ chối.

### Option 2 – Người điều phối tự ghi chú, AI hỗ trợ kiểm tra

- Người điều phối tự ghi chú và tạo danh sách công việc.
- AI chỉ kiểm tra và cảnh báo những nhiệm vụ có nội dung mơ hồ khi người dùng yêu cầu.
- Người điều phối giữ quyền chủ động đối với danh sách công việc.

**Trọng tâm:** Người dùng tạo và quản lý danh sách; AI là công cụ kiểm tra theo yêu cầu, không tự ý tạo hoặc sửa danh sách.

### Option 3 – AI tạo bảng, gửi và nhắc việc

- AI tạo bảng công việc – người phụ trách – deadline.
- AI hỗ trợ gửi bảng vào nhóm chat.
- AI nhắc nhở trước hạn.
- Người điều phối có thể sửa hoặc hoàn tác khi có sai sót.

**Trọng tâm:** Ngoài tạo bảng công việc, phương án này khám phá bước triển khai và theo dõi sau cuộc họp. Cần thể hiện quyền kiểm soát của người điều phối trước các hành động gửi hoặc nhắc việc.

## 5. Comparison Contract – Phần chung giữa ba phương án

| Yếu tố | Nội dung nhóm thống nhất |
|---|---|
| Target User | Người điều phối hoặc nhóm trưởng chịu trách nhiệm tổng hợp nội dung cuộc họp và đảm bảo thành viên hiểu nhiệm vụ |
| Situation | Một cuộc họp nhóm online vừa kết thúc; nhóm đã thảo luận và thống nhất một số công việc |
| Core Task | Tạo và hoàn thiện danh sách gồm nội dung nhiệm vụ, người phụ trách, deadline và thông tin chưa rõ cần xác nhận |
| Desired Outcome | Danh sách công việc rõ ràng, thống nhất; thành viên biết cần làm gì |
| Input | Cùng một bộ Synthetic Meeting Notes |
| Decision Authority | Người điều phối giữ quyền quyết định cuối cùng đối với nhiệm vụ, phân công và thời hạn |

### Nguyên tắc 70% giống nhau – 30% khác nhau

**70% giống nhau:** Ba phương án dùng chung người dùng mục tiêu, bối cảnh, mục tiêu cốt lõi, dữ liệu đầu vào và quyền quyết định cuối cùng.

**30% khác nhau:** Khác biệt nằm ở cách phân chia vai trò và mức độ chủ động của con người và AI:

- Option 1: AI chủ động phân tích và tạo bản nháp để người dùng duyệt.
- Option 2: Người dùng chủ động tạo danh sách; AI kiểm tra khi được yêu cầu.
- Option 3: AI tạo bảng và hỗ trợ triển khai gửi, nhắc việc dưới sự kiểm soát của người điều phối.

## 6. Dữ liệu đầu vào dùng chung

Cả ba phương án sử dụng cùng một bộ dữ liệu **Synthetic Meeting Notes – Meeting Notes: Nhóm phát triển website**.

Nội dung và quy tắc sử dụng được lưu riêng tại [`MEETING_NOTES_FIXTURE.md`](MEETING_NOTES_FIXTURE.md).

Đây là dữ liệu giả lập do nhóm sử dụng để xây dựng và so sánh prototype, không phải dữ liệu trích nguyên văn từ đề bài hoặc phỏng vấn thực tế.

## 7. Phân công thành viên

| Thành viên | Phương án phụ trách |
|---|---|
| Vương Quang Thắng | Option 2 – Người dùng chủ động, AI hỗ trợ kiểm tra |
| Nguyễn Mạnh Quyền | Option 1 – AI tự phân tích nội dung cuộc họp |
| Nguyễn Xuân Hùng | Option 3 – AI tạo bảng, gửi và nhắc việc |

## 8. Quyết định và giới hạn cần giữ

- Ba prototype phải dùng đúng cùng một Meeting Notes fixture.
- Không tự thêm nhiệm vụ hoặc tự suy đoán người phụ trách/deadline chưa có căn cứ.
- Người điều phối giữ quyền quyết định cuối cùng.
- Không biến ba phương án thành ba sản phẩm có mục tiêu khác nhau; chúng chỉ khác nhau về cách phân chia vai trò và mức độ chủ động giữa AI và người dùng.
- Không kết luận phương án nào tốt hơn trước khi có hoạt động đánh giá phù hợp.
- Các tính năng gửi tin nhắn, nhắc việc hoặc hoàn tác trong prototype cần được ghi rõ là mô phỏng nếu chưa kết nối dịch vụ thật.

## 9. Tài liệu liên quan

- [Chặng 3 – Human–AI Interaction Design](CHANG3_HUMAN_AI_DESIGN.md)
- [Meeting Notes dùng chung](MEETING_NOTES_FIXTURE.md)
- [Hướng dẫn bàn giao Chặng 4](PROTOTYPE_HANDOFF.md)

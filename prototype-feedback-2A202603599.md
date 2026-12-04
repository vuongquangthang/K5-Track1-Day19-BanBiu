# Phiếu ghi nhận kiểm thử ba phương án – Chặng 6

## 1. Thông tin phiên thử nghiệm

| Trường | Thông tin |
|---|---|
| Dự án / Case | BanBiu – Case 6: Meeting Notes |
| Người điều phối | Nguyễn Xuân Hùng (2A202603599) |
| Tester | **QA của 1 công ty game** |
| Liên hệ với Day 17 | Là người đã được Nguyễn Xuân Hùng phỏng vấn ở Day 17. |
| Ngày thử nghiệm | 03/12/2026 |
| Hình thức | Trực tuyến qua Discord; có bản ghi màn hình và âm thanh |
| Thứ tự thảo luận | Option 1 → Option 2 → Option 3 |
| Thời lượng bản ghi | 08 phút 54 giây |

**Cách lập phiếu:** Đối chiếu bản chép tự động từ âm thanh gốc, bản chép sau khi tăng âm những đoạn nhỏ và các khung hình trích theo mốc 15 giây. Bản chép không gắn nhãn người nói và có lỗi nhận dạng tiếng Việt; các ý dưới đây được diễn đạt lại, không phải trích dẫn nguyên văn. Không thể từ khung hình đơn lẻ xác định ai cầm chuột hoặc người thử có đọc một nội dung hay không.

## 2. Bối cảnh và nhiệm vụ

- **00:08–00:43:** Người điều phối hỏi về việc tham gia họp gần đây và khó khăn sau họp. Cuộc trao đổi nhắc đến việc thư ký ghi lại thông tin chính; khó khăn nhất là chia task và cách nhận biết nhiệm vụ của mình.
- **00:43–01:04:** Có giới thiệu về nhu cầu lưu ghi chú sau họp và ứng dụng dạng danh sách công việc. Các prototype sử dụng Meeting Notes giả lập của nhóm.
- **Nhiệm vụ:** Trải nghiệm các phương án hỗ trợ xử lý công việc sau họp; trao đổi về cách tạo, kiểm tra và triển khai danh sách.

## 3. Option 1 — AI tạo bản nháp mô phỏng

### Diễn biến

- **00:00–01:23:** Màn hình ghi hình đã hiển thị bảng ba công việc; sau phần mở đầu có giới thiệu khả năng tạo bản nháp và chấp nhận hoặc từ chối. Vì bảng đã xuất hiện từ đầu bản ghi, tester nhận được file zip demo và giải nén ra, tự mở product lên và test.
- **01:27–02:00:** Có câu hỏi về công nghệ AI sử dụng và giao diện trên web/mobile. Đây là nội dung trao đổi, không chứng minh prototype đã kết nối model hay có ứng dụng mobile thật.
- **02:35–03:40:** Thảo luận về bản nháp do AI tạo, quyền kiểm duyệt, tiết kiệm thời gian và khả năng AI làm chưa tốt. Người điều phối có hướng dẫn bước xem trước. Ở khung hình khoảng **03:30**, phần xem trước danh sách xuất hiện.

### Ghi nhận hành vi

Tester nhận tệp demo, giải nén và tự mở để dùng thử. Tester có mở và đọc nguồn. Người điều phối đã giải thích cơ chế, hướng dẫn bước xem trước và ghi nhận năm lần yêu cầu mở và đọc các bước; tester tự sửa theo hướng dẫn. Chưa đủ căn cứ để xác định cụ thể điểm do dự hoặc hiểu nhầm của tester.

## 4. Option 2 — Người dùng tạo danh sách, AI kiểm tra theo yêu cầu

### Diễn biến

- **03:44–04:26:** Chuyển sang Option 2. Có giải thích rằng người dùng tự ghi công việc rồi yêu cầu AI kiểm tra; bản chép cũng thể hiện lời chỉ dẫn về các mẫu có sẵn, thêm mục và nút kiểm tra.
- **04:30–05:00:** Các khung hình lần lượt cho thấy danh sách công việc và vùng kết quả kiểm tra. Từ các khung hình lấy mẫu không thể khẳng định tester hay người điều phối là người bấm.
- **05:00–06:07:** Trao đổi về mức hữu ích của việc kiểm tra mâu thuẫn và tính rõ ràng của giao diện. Có câu hỏi liệu giao diện có rối mắt hay không, sau đó có phản hồi liên quan đến việc đọc, hiểu các nhiệm vụ và kết quả kiểm tra. Bản chép chưa đủ chắc để gắn nguyên văn hoặc xác định toàn bộ lượt nói.

### Ghi nhận hành vi

Sau Option 1, tester được giới thiệu Option 2 và thử chức năng khác. Hai bên trao đổi về việc thêm nhiều mục và vai trò kiểm tra của AI, nhưng không xác định được thời gian do dự hay lời chính xác của từng người. Vùng giải thích và kết quả kiểm tra xuất hiện trong các khung hình khoảng **05:00–06:00**; theo ghi nhận của người điều phối, tester đã đọc nguồn và tự thao tác chỉnh sửa. Người điều phối có thuyết minh, chỉ dẫn và hỗ trợ nhiều lần.

## 5. Option 3 — Tạo bảng, gửi và nhắc việc mô phỏng

### Diễn biến

- **06:07–06:34:** Giới thiệu Option 3 và khu vực xem trước, gửi và nhắc việc. Ở khung hình **06:15**, giao diện gửi và nhắc mô phỏng hiển thị cùng bảng công việc.
- **06:34–06:52:** Có trao đổi về việc nhắc hạn chỉ trong ứng dụng và khả năng nhắc ở nơi khác. Trong hội thoại có mô tả về thông báo trên app; **bản prototype hiện tại chỉ mô phỏng và không tạo thông báo thật**, vì vậy không xem lời mô tả đó là bằng chứng tính năng đã hoạt động.
- **07:14–08:10:** Trao đổi về cải thiện giao diện, cách tổ chức ba option và lịch; sau đó có nhắc rằng bản demo chưa thể thao tác chi tiết tất cả nút. Một số câu chưa rõ người nói hoặc nội dung chính xác, nên chưa quy thành yêu cầu cụ thể của tester.

### Ghi nhận hành vi

Tester đã có tệp Option 3 và tự thao tác. Trong phiên có trao đổi về nơi nhận nhắc việc; không ghi nhận lỗi khi nhận việc. Tester đọc cảnh báo nhưng không mở nguồn khi có người điều phối hỗ trợ. Người điều phối giới thiệu và giải thích khu vực gửi, nhắc việc; không có số lần hỏi đáng tin cậy. Theo ghi nhận của người điều phối, tester đã tự thao tác với các chức năng sửa, hoàn tác, tạm dừng hoặc đổi lịch; bản ghi chưa đủ rõ để xác định chi tiết từng thao tác.

## 6. Lựa chọn và đánh đổi

Người điều phối xác nhận tester chọn **Option 1 vì thấy hữu ích**. Theo thông tin người điều phối cung cấp, công ty của tester có nhu cầu hỗ trợ sau họp: tiết kiệm thời gian ghi chép cho thư ký và giúp mỗi người biết rõ công việc được giao.

**Đánh đổi suy luận:** Để tiết kiệm thời gian nhờ bản nháp do AI tạo, người dùng vẫn cần dành thời gian kiểm tra nguồn, rà soát và sửa các nhiệm vụ trước khi chốt, vì AI có thể tách thiếu ý hoặc ghi sai. Đây là phân tích của người điều phối, chưa phải đánh đổi được tester xác nhận trực tiếp.

## 7. Tổng hợp và giới hạn

| Phương án | Ghi nhận từ phiên thử |
|---|---|
| **Option 1** | Tester chọn phương án này vì thấy hữu ích; đã mở và đọc nguồn, có hướng dẫn khi xem trước và tự sửa theo hướng dẫn. |
| **Option 2** | Tester đọc nguồn, tự thao tác và chỉnh sửa; quá trình thử có thuyết minh, chỉ dẫn và nhiều lần hỗ trợ. Có trao đổi về việc đọc, hiểu nhiệm vụ và kết quả kiểm tra. |
| **Option 3** | Tester tự thao tác và đọc cảnh báo; có trao đổi về nơi nhận nhắc việc và cải thiện giao diện. Chức năng gửi và nhắc hiện chỉ là mô phỏng. |

| Tầng | Nội dung |
|---|---|
| **Observed** | Video thể hiện cuộc trao đổi về cả ba option; có phần hướng dẫn thao tác, thảo luận về kiểm tra công việc và nơi nhận nhắc việc. Tester tự đánh giá rằng UX/UI cần được cải thiện. Các khung hình cho thấy trạng thái giao diện tại các mốc được nêu ở trên. |
| **Interpreted** | Nhận xét của tester cho thấy trải nghiệm và giao diện cần được xem xét cải thiện. Cần tìm hiểu cụ thể những điểm gây khó khăn và kênh nhận nhắc phù hợp; một cuộc trao đổi không đủ để khái quát nhu cầu của người dùng. |
| **Decided – Next Change** | Đề xuất cho Option 3: làm rõ thứ tự các bước tạo bảng, xem trước, gửi và nhắc việc trên giao diện để người dùng dễ theo dõi hơn. Đây là đề xuất từ phiên thử, chưa phải quyết định chung của nhóm; cần đối chiếu ba phiếu và thử lại với người dùng. |
| **Still Unproven** | Tester có thực sự chấp nhận đánh đổi được suy luận ở trên hay không; khả năng người dùng tự hoàn thành ba luồng khi không có hướng dẫn; mức độ lặp lại ở các phiên khác và giá trị thị trường. |

**Dữ kiện trái kỳ vọng:** Phiên thử cần nhiều sự hướng dẫn, trong khi mục tiêu là để người dùng tự khám phá giao diện. Điều này gợi ý cần kiểm tra lại tính dễ hiểu của các bước; chưa đủ căn cứ xác định chính xác thành phần giao diện gây khó khăn.

**Giới hạn phiên:** Người điều phối có thuyết minh cách dùng và đặt một số câu hỏi hướng đến tính hữu ích hoặc giao diện. Vì vậy không coi phiên này là bằng chứng rằng người thử đã tự hiểu và tự hoàn thành mọi thao tác. Phiếu ghi nhận vai trò tester là QA của một công ty game; bản ghi gốc được giữ riêng, không đưa vào repo.

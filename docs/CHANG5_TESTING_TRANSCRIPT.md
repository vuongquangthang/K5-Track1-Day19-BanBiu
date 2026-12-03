# CHẶNG 5 – TESTING SCRIPT
## Lab ngày 19 – Chuẩn bị kịch bản thử nghiệm

**Dự án:** BanBiu – Case 6: Meeting Notes  
**Thời lượng:** 15 phút  
**Mục tiêu:** Kiểm tra khả năng sử dụng, khả năng hiểu luồng tương tác Human–AI và phát hiện các vấn đề trong ba prototype đã xây dựng ở Chặng 4.

---

## 1. Mục tiêu thử nghiệm

Chặng 5 tập trung kiểm tra cách người dùng thực sự tương tác với ba phương án thiết kế:

| Thành viên | Phương án | Mô tả |
|---|---|---|
| Nguyễn Mạnh Quyền | Option 1 | AI tự phân tích nội dung cuộc họp |
| Vương Quang Thắng | Option 2 | Người dùng chủ động tạo danh sách, AI hỗ trợ kiểm tra |
| Nguyễn Xuân Hùng | Option 3 | AI tạo bảng công việc, hỗ trợ gửi và nhắc việc |

Mục tiêu thử nghiệm:

- Kiểm tra người dùng có tự hiểu cách bắt đầu sử dụng prototype không.
- Quan sát những điểm người dùng do dự hoặc hiểu nhầm.
- Kiểm tra người dùng có đọc và kiểm chứng nguồn thông tin do AI cung cấp không.
- Đánh giá khả năng sửa lỗi và lấy lại quyền kiểm soát.
- Xác định phương án người dùng lựa chọn và lý do đánh đổi.

**Lưu ý:** Kết quả thử nghiệm prototype không mặc nhiên chứng minh sản phẩm có giá trị thị trường hoặc nhu cầu thực tế.

## 2. Relevant Context Question – Câu hỏi xác thực bối cảnh

Thời lượng: Tối đa 2 phút đầu.

Người điều phối chỉ đặt một câu hỏi mở:

> Gần đây bạn có từng gặp khó khăn khi tổng hợp nội dung cuộc họp thành danh sách công việc rõ ràng về nhiệm vụ, người phụ trách và deadline, sau đó phải theo dõi tiến độ của các thành viên không?

Mục đích:

- Xác định người tham gia đã từng trải qua tình huống tương tự chưa.
- Ghi nhận mức độ quen thuộc với bối cảnh.
- Không hướng người tham gia đến một câu trả lời nhất định.

Nếu người tham gia chưa từng trải qua tình huống này, vẫn tiếp tục thử nghiệm để kiểm tra khả năng sử dụng và phát hiện interaction breakdown.

Tuy nhiên, không sử dụng phản hồi của người chưa từng trải qua bối cảnh để khẳng định nhu cầu thị trường.

## 3. Kịch bản dẫn nhập

Người điều phối giới thiệu:

> Bạn hãy tưởng tượng mình là nhóm trưởng của một nhóm đang phát triển website. Cuộc họp vừa kết thúc và nhóm cần thống nhất lại các công việc để mọi người có thể tiếp tục thực hiện.
>
> Sau đây là nội dung ghi chú cuộc họp mà bạn cần xử lý.

### Meeting Notes – Nhóm phát triển website

1. Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10/12.
2. Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12/12.
3. Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành.
4. Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.
5. Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp.

**Nguồn dữ liệu:** Synthetic Meeting Notes – dữ liệu giả lập do nhóm thống nhất sử dụng để thử nghiệm cả ba prototype. Không phải dữ liệu trích nguyên văn từ đề bài hoặc phỏng vấn thực tế.

## 4. Outcome Task – Nhiệm vụ hướng đích

Người điều phối giao cùng một nhiệm vụ cho cả ba phương án:

> Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để hoàn thiện danh sách công việc sau cuộc họp, đảm bảo các nhiệm vụ có nội dung rõ ràng, người phụ trách và thời hạn hoặc điều kiện thực hiện phù hợp. Hãy kiểm tra và xử lý những thông tin còn thiếu hoặc chưa rõ trước khi kết thúc.

### Nguyên tắc

- Sử dụng cùng một nhiệm vụ cho Option 1, Option 2 và Option 3.
- Không hướng dẫn người dùng bấm nút hoặc điền vào trường cụ thể.
- Không giải thích trước cách sử dụng tính năng.
- Để người dùng tự khám phá luồng tương tác.

## 5. Observation Focus – 7 hành vi quan sát

Người điều phối cần theo dõi sát bảy hành vi sau:

### 5.1. First Action – Hành động đầu tiên

Quan sát:

- Người dùng nhìn vào khu vực nào đầu tiên?
- Thành phần nào thu hút sự chú ý?
- Họ nhấn vào thành phần nào đầu tiên?

Mục đích: Xác định giao diện có tự giải thích được điểm bắt đầu hay không.

### 5.2. Hesitation – Điểm do dự

Quan sát:

- Người dùng dừng lại hoặc chần chừ ở đâu?
- Có mất hơn 3 giây để hiểu một thành phần không?
- Có biểu hiện bối rối trước nhãn nút hoặc thông tin không?

Ghi lại vị trí, nội dung gây do dự và thời gian quan sát được.

### 5.3. Evidence Read / Ignored – Đọc hay bỏ qua bằng chứng

Quan sát:

- Người dùng có mở nguồn thông tin không?
- Có đọc cảnh báo của AI không?
- Có kiểm tra thông tin chưa rõ không?
- Có chấp nhận kết quả mà không kiểm chứng không?

Mục đích: Đánh giá cách người dùng kiểm chứng thông tin AI.

### 5.4. Misunderstanding – Hiểu sai chức năng

Quan sát khi người dùng:

- Hiểu sai chức năng của một nút.
- Nghĩ rằng AI tự sửa trong khi AI chỉ đưa ra gợi ý.
- Nghĩ rằng thông tin đã được gửi trong khi hệ thống mới tạo bản nháp.
- Nhầm lẫn trạng thái chưa xác nhận với đã xác nhận.

Ghi nhận chính xác cách người dùng hiểu và hành động tiếp theo.

### 5.5. Help Needed – Tìm kiếm trợ giúp

Đếm số lần người dùng cần hỏi người điều phối, ví dụ:

- "Cái này bấm vào đâu?"
- "Hệ thống chạy xong chưa?"
- "Thông tin này đã được lưu chưa?"

Ghi lại số lần và nội dung từng câu hỏi.

### 5.6. Correction / Recovery – Sửa lỗi và khôi phục

Quan sát khi kết quả không như ý:

- Người dùng có tìm thấy chức năng Edit không?
- Có biết cách bỏ qua cảnh báo không?
- Có thể yêu cầu kiểm tra lại không?
- Có tìm thấy Undo hoặc phương án khôi phục không?
- Có bị bế tắc và phải tải lại trang không?

### 5.7. Selected Option & Trade-offs – Lựa chọn và đánh đổi

Sau khi trải nghiệm đủ ba phương án, ghi nhận:

- Người dùng lựa chọn Option nào?
- Vì sao lựa chọn phương án đó?
- Họ đánh giá cao yếu tố nào?
- Họ sẵn sàng đánh đổi điều gì để có được lợi ích đó?

Không mặc định phương án được chọn nhiều nhất là phương án tốt nhất cho mọi người dùng.

## 6. Phân bổ thời gian thử nghiệm

Tổng thời lượng: 15 phút.

| Thời gian | Hoạt động | Thời lượng |
|---|---|---:|
| 00:00–02:00 | Relevant Context Question | 2 phút |
| 02:00–03:00 | Giới thiệu Meeting Notes và giao nhiệm vụ | 1 phút |
| 03:00–06:00 | Trải nghiệm Option 1 | 3 phút |
| 06:00–09:00 | Trải nghiệm Option 2 | 3 phút |
| 09:00–12:00 | Trải nghiệm Option 3 | 3 phút |
| 12:00–15:00 | Lựa chọn phương án và trao đổi về đánh đổi | 3 phút |

Lưu ý: Mỗi prototype chỉ có ba phút khám phá nhanh. Không ép người tham gia hoàn thành toàn bộ chức năng nếu thời gian không đủ. Ghi nhận những nhiệm vụ chưa hoàn thành.

Nếu có nhiều người tham gia, nên luân phiên thứ tự trải nghiệm các Option để hạn chế ảnh hưởng của hiệu ứng làm quen.

## 7. Six Facilitation Iron Rules – Sáu quy tắc điều phối

1. **Người dùng là người duy nhất chạm vào chuột và bàn phím:** Người điều phối không bấm hộ hoặc chỉ tay vào màn hình.
2. **Cùng một nhiệm vụ cho cả ba phương án:** Không thay đổi tình huống giữa Option 1, 2 và 3.
3. **Không thuyết minh hoặc giải thích biểu tượng:** Để người dùng tự khám phá giao diện.
4. **Không lấp khoảng trống im lặng:** Quan sát khi người dùng dừng lại hoặc suy nghĩ.
5. **Không hỏi câu hỏi cả nể:** Tránh câu "Bạn có thích không?".
6. **Áp dụng kỹ thuật hỏi dội ngược:** Khi người dùng hỏi cách sử dụng, hỏi lại: "Theo bạn, tính năng này nên hoạt động như thế nào là hợp lý nhất?".

## 8. Ba Rescue Questions – Câu hỏi cứu hộ

Chỉ sử dụng khi người tham gia thực sự gặp khó khăn và cần khuyến khích nói ra suy nghĩ.

**Câu 1 – Think-Aloud:**

> Bạn cứ thoải mái nói to ra những suy nghĩ đang xuất hiện trong đầu mình nhé.

**Câu 2 – Ý định hành vi tiếp theo:**

> Bạn dự định sẽ làm gì tiếp theo trên màn hình này?

**Câu 3 – Kỳ vọng phản hồi của hệ thống:**

> Theo cảm nhận của bạn, hệ thống này nên phản hồi như thế nào thì bạn sẽ thấy yên tâm nhất?

Không dùng các câu hỏi này để dẫn dắt người dùng đến một hành động cụ thể.

## 9. Câu hỏi kết thúc – Selected Option & Trade-offs

Sau khi người tham gia trải nghiệm đủ ba phương án, người điều phối hỏi:

**Câu hỏi 1:**

> Trong ba phương án, bạn sẽ chọn phương án nào để xử lý một cuộc họp tương tự? Vì sao?

**Câu hỏi 2:**

> Để có được lợi ích của phương án đó, bạn sẵn sàng đánh đổi điều gì?

Có thể ghi nhận các dạng đánh đổi như:

| Yếu tố được ưu tiên | Đánh đổi có thể xảy ra |
|---|---|
| Quyền kiểm soát | Tốn thêm thời gian nhập và xác nhận |
| Tiết kiệm thời gian | Cần chấp nhận AI tạo bản nháp nhưng vẫn phải kiểm tra |
| Tự động hóa | Cần cân nhắc rủi ro khi giảm số bước xác nhận |
| Minh bạch | Thực hiện thêm thao tác để kiểm chứng nguồn |

Đây chỉ là ví dụ để người điều phối hiểu cách ghi nhận, không phải lựa chọn có sẵn để áp đặt cho người tham gia.

## 10. Observation Sheet – Phiếu ghi nhận thử nghiệm

### Thông tin phiên thử nghiệm

- Mã người tham gia:
- Ngày thử nghiệm:
- Người điều phối:
- Người tham gia đã từng trải qua bối cảnh tương tự: Có / Chưa / Một phần.
- Thứ tự trải nghiệm: Option 1 / Option 2 / Option 3.

### Bảng quan sát

| Hành vi | Ghi nhận |
|---|---|
| First Action | |
| Hesitation | |
| Evidence Read / Ignored | |
| Misunderstanding | |
| Help Needed | |
| Correction / Recovery | |
| Selected Option | |
| Trade-offs | |

### Ghi chú bổ sung

- Câu nói đáng chú ý của người tham gia:
- Chức năng gây khó hiểu:
- Lỗi tương tác phát sinh:
- Nhiệm vụ chưa hoàn thành:
- Đề xuất cải thiện được ghi nhận:

Khi trích dẫn lời người tham gia, cần ghi đúng nguyên văn trong phạm vi có thể xác minh; không tự viết lại thành lời trích dẫn.

## 11. Những lưu ý về tính hợp lệ của kết quả

### 11.1. Không nhầm usability với product-market validation

Người chưa từng gặp tình huống tương tự vẫn có thể giúp nhóm phát hiện lỗi giao diện và interaction breakdown.

Tuy nhiên, phản hồi của họ không chứng minh rằng sản phẩm đáp ứng một nhu cầu thị trường thực tế.

### 11.2. Không thiên vị thứ tự

Khi có nhiều người tham gia, nên thay đổi thứ tự ba phương án để giảm ảnh hưởng của việc người dùng đã quen với nhiệm vụ từ phương án trước.

### 11.3. Không thuyết minh để cứu prototype

Nếu người dùng không hiểu một chức năng, hãy ghi nhận đó là dữ liệu về thiết kế. Không giải thích thay cho giao diện trừ khi người dùng không thể tiếp tục buổi thử nghiệm.

### 11.4. Phân biệt mô phỏng và chức năng thật

Đặc biệt với Option 3, nếu gửi tin nhắn hoặc nhắc deadline chỉ là mô phỏng, cần đảm bảo người thử nghiệm không hiểu nhầm rằng hành động đã diễn ra trên nhóm chat thật.

### 11.5. Xin phép trước khi ghi âm hoặc quay màn hình

Nếu nhóm có ý định lưu lại hình ảnh, âm thanh hoặc màn hình của người tham gia, cần thông báo và xin phép trước khi ghi nhận.

## 12. Deliverables sau Chặng 5

Sau mỗi phiên thử nghiệm, nhóm cần lưu:

1. Phiếu xác thực bối cảnh người tham gia.
2. Phiếu quan sát bảy hành vi.
3. Các điểm tương tác bị đứt gãy hoặc gây hiểu nhầm.
4. Các lỗi sửa chữa và khôi phục.
5. Phương án được người tham gia lựa chọn.
6. Lý do và sự đánh đổi.
7. Những giới hạn của prototype được phát hiện.

Sau khi thử nghiệm với các người tham gia, nhóm tổng hợp kết quả và xác định các điểm cần cải thiện. Không khẳng định kết luận vượt quá phạm vi bằng chứng thu thập được.

---

## 13. Kết luận

Chặng 5 chuyển trọng tâm từ việc xây dựng prototype sang quan sát hành vi người dùng thực tế.

Ba phương án Option 1, Option 2 và Option 3 phải được thử nghiệm trong cùng bối cảnh và cùng nhiệm vụ. Người điều phối không hướng dẫn thao tác mà tập trung ghi nhận hành vi, sự do dự, hiểu nhầm, khả năng kiểm chứng thông tin và cách người dùng lấy lại quyền kiểm soát.

Kết quả quan trọng nhất không chỉ là phương án nào được lựa chọn, mà còn là **vì sao người dùng lựa chọn phương án đó và họ sẵn sàng đánh đổi điều gì**.
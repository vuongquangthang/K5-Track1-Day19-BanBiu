# Shared Meeting Notes Fixture

> **Tên fixture:** Meeting Notes – Nhóm phát triển website  
> **Loại dữ liệu:** Synthetic Meeting Notes (dữ liệu cuộc họp giả lập)  
> **Mục đích:** Dùng chung làm đầu vào cho cả ba prototype ở Chặng 4 để so sánh các phương án trên cùng một tình huống.

## 1. Nội dung fixture đã chốt

**Meeting Notes – Nhóm phát triển website**

1. Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10/12.
2. Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12/12.
3. Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành.
4. Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.
5. Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp.

## 2. Nguồn gốc và giới hạn sử dụng

Đây là **dữ liệu giả lập do trợ lý đề xuất và nhóm thống nhất sử dụng chung** để cả ba thành viên xây dựng, so sánh prototype.

Fixture này:
- Không phải dữ liệu trích nguyên văn từ đề bài.
- Không phải transcript hoặc biên bản của một cuộc họp thực tế đã được xác minh.
- Không phải dữ liệu phỏng vấn người dùng.
- Không được dùng làm bằng chứng cho kết luận rằng người dùng thực tế đã nói hoặc đã gặp các tình huống nêu trong fixture.

Khi đưa vào báo cáo, có thể mô tả là:

> Nhóm xây dựng một bộ Synthetic Meeting Notes gồm năm thông tin giả lập về công việc của nhóm phát triển website. Bộ dữ liệu được sử dụng thống nhất làm đầu vào cho ba prototype nhằm đảm bảo các phương án được so sánh trong cùng một bối cảnh.

## 3. Quy tắc bắt buộc khi sử dụng

1. Cả Option 1, Option 2 và Option 3 phải sử dụng đúng năm nội dung trong fixture này.
2. Không tự thêm nhiệm vụ, người phụ trách, deadline hoặc ngày bắt đầu ngoài nội dung đã nêu.
3. Không suy đoán deadline của Hùng.
4. Không tự chuyển các điều kiện phụ thuộc thành một ngày cụ thể.
5. Thông tin còn thiếu hoặc chưa thống nhất phải được đánh dấu để người điều phối xác nhận.
6. Có thể trình bày lại nội dung để phù hợp giao diện, nhưng không được làm thay đổi ý nghĩa.
7. Nếu cần bổ sung hoặc sửa fixture, cả nhóm phải thống nhất và cập nhật file này trước khi dùng phiên bản mới trong các prototype.

## 4. Diễn giải dữ liệu được phép

| Nội dung | Có thể ghi nhận | Không được tự suy diễn |
|---|---|---|
| Công việc của Lan | Thiết kế giao diện trang đăng nhập | Thêm các màn hình hoặc hạng mục thiết kế khác |
| Người phụ trách Lan | Lan | Đổi người phụ trách |
| Thời hạn của Lan | Dự kiến hoàn thành trước 10/12 | Tự thêm giờ hoặc năm nếu nguồn không nêu |
| Công việc của Minh | Xây dựng API đăng nhập | Thêm API/chức năng khác |
| Người phụ trách Minh | Minh | Đổi người phụ trách |
| Thời hạn của Minh | Deadline dự kiến 12/12 | Tự thêm giờ hoặc năm nếu nguồn không nêu |
| Công việc của Hùng | Kiểm tra tích hợp frontend và backend | Thêm nhiệm vụ kiểm thử khác |
| Người phụ trách Hùng | Hùng | Đổi người phụ trách |
| Điều kiện thực hiện của Hùng | Sau khi hai phần hoàn thành | Tự quy đổi thành ngày bắt đầu |
| Ngày bắt đầu của Hùng | Chưa thống nhất/chưa rõ | Tự đặt ngày |
| Deadline của Hùng | Fixture không nêu | Tự gán deadline |
| Nhóm trưởng | Kiểm tra tiến độ vào cuối tuần | Tự gán một thành viên cụ thể hoặc thêm một deadline khác |

**Lưu ý về cụm “trước ngày 10/12”:** Giữ nguyên cách diễn đạt “trước ngày 10/12”; không tự đổi thành “ngày 10/12”.

**Lưu ý về cụm “deadline dự kiến ngày 12/12”:** Giữ trạng thái dự kiến, không thể hiện như một deadline đã được xác nhận chắc chắn.

## 5. Cách thể hiện trạng thái thông tin trong prototype

Nhóm sử dụng ba nhãn chung:

- **Có căn cứ:** Nội dung được nêu rõ trong fixture.
- **Chưa rõ:** Fixture chưa cung cấp đủ thông tin để kết luận.
- **Mâu thuẫn:** Chỉ sử dụng khi đầu vào thực sự chứa các thông tin không nhất quán. Không tự tạo tình huống mâu thuẫn trong fixture hiện tại.

Ví dụ với nhiệm vụ của Hùng:

| Trường | Giá trị được phép hiển thị | Trạng thái |
|---|---|---|
| Nhiệm vụ | Kiểm tra tích hợp frontend và backend | Có căn cứ |
| Người phụ trách | Hùng | Có căn cứ |
| Điều kiện thực hiện | Sau khi hai phần hoàn thành | Có căn cứ |
| Ngày bắt đầu chính xác | Chưa thống nhất | Chưa rõ |
| Deadline | Chưa được nêu | Chưa rõ |

## 6. Sử dụng fixture theo từng Option

- **Option 1:** AI phân tích đúng năm nội dung và tạo bản nháp; đánh dấu các trường chưa rõ để người điều phối xác nhận.
- **Option 2:** Người điều phối chủ động nhập/tạo danh sách từ fixture; AI chỉ kiểm tra khi được gọi và phải chỉ ra nội dung chưa rõ.
- **Option 3:** AI tạo bảng công việc từ fixture; trước khi gửi, người điều phối xem trước và xác nhận. Không gửi thông tin tự suy đoán như thể đã được thống nhất.

## 7. Phiên bản fixture

- Tên: `Meeting Notes – Nhóm phát triển website`
- Số mục: 5
- Phạm vi: Dùng chung cho ba prototype Chặng 4
- Trạng thái: Đã được nhóm chốt
- Quy tắc thay đổi: Chỉ cập nhật khi nhóm thống nhất; mọi prototype phải dùng cùng một phiên bản.

## 8. Tài liệu liên quan

- [Chặng 2 – Solution Design](CHANG2_SOLUTION_DESIGN.md)
- [Chặng 3 – Human–AI Interaction Design](CHANG3_HUMAN_AI_DESIGN.md)
- [Hướng dẫn bàn giao Chặng 4](PROTOTYPE_HANDOFF.md)

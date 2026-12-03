# Test notes – Option 3

Kiểm thử logic bằng `node test.cjs` với Node.js v22.14.0 và DOM mô phỏng; kết quả thực tế: **PASS**. Đây không phải kiểm thử trình duyệt hay đánh giá với người dùng thật.

| Tình huống | Kiểm tra tự động |
|---|---|
| Lan: giao diện đăng nhập, dự kiến trước 10/12 | Kiểm tra người phụ trách và cách ghi thời hạn |
| Minh: API đăng nhập, deadline dự kiến 12/12 | Kiểm tra người phụ trách và thời hạn dự kiến |
| Hùng: tích hợp sau khi hai phần hoàn thành | Kiểm tra điều kiện phụ thuộc |
| Nhóm trưởng kiểm tra cuối tuần | Kiểm tra không gán nhiệm vụ cho thành viên cụ thể |
| Ngày bắt đầu và deadline Hùng chưa rõ | Kiểm tra nhãn chưa rõ, không tạo ngày |
| Người dùng phát hiện thông tin sai | Sửa và hoàn tác một trường |

Script cũng kiểm tra xem trước, xác nhận, gửi thất bại/thành công mô phỏng, đặt/tạm dừng/đổi lịch và từ chối thời gian nhắc không trước hạn.

**Chưa chạy:** kiểm thử hiển thị, tương tác thật trên trình duyệt và ảnh/demo. Công cụ trình duyệt của phiên từ chối mở URL `file:` theo chính sách. Cần mở `index.html` trên máy để kiểm tra trực quan trước khi nộp.

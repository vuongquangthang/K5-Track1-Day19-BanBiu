# Option 3 – Bảng công việc, gửi và nhắc việc

Prototype cho người điều phối sau cuộc họp. Mở `index.html` trong trình duyệt có bật JavaScript; không cần cài thư viện hoặc backend. Dữ liệu chỉ tồn tại trong phiên trang, tải lại sẽ mất thay đổi.

1. Nhấn **Tạo bảng mô phỏng** để nạp dữ liệu mẫu. Chọn **Xem nguồn** ở từng dòng; sửa trực tiếp và rời ô để lưu thay đổi. Có thể hoàn tác thay đổi bảng gần nhất.
2. Chọn **Xem trước**, kiểm tra cả thông tin chưa rõ, đánh dấu xác nhận và chọn gửi. Có thể chọn mô phỏng thất bại rồi thử lại. Chỉnh bảng sẽ yêu cầu xem trước lại.
3. Chọn công việc, nhập và xác nhận thời hạn, rồi nhập thời gian nhắc trước hạn. Chọn đặt, tạm dừng hoặc đổi lịch. Thời hạn nhập ở đây chỉ phục vụ kiểm tra lịch nhắc, không tự sửa bảng.

## Giới hạn

- Năm ghi chú là fixture giả lập của nhóm. Bảng dựng sẵn cho fixture này; không phân tích văn bản khác và không gọi AI.
- Gửi và nhắc là mô phỏng: không tích hợp chat, backend hay thông báo. Undo chỉ khôi phục bảng, không thu hồi tin nhắn đã gửi.
- Chỉ một lịch nhắc được mô phỏng tại một thời điểm. Người điều phối tự xác nhận thời hạn; hệ thống kiểm tra thời gian nhắc phải trước thời hạn đó. Thời hạn của Hùng không tự được điền.
- Ghi chú của nhóm trưởng được giữ trong nguồn đầu vào, không tự gán thành nhiệm vụ cho thành viên cụ thể.
- Chưa kiểm thử giao diện trên trình duyệt trong phiên này; xem `TEST_NOTES.md`.

## Kiểm tra logic

Với Node.js v22.14.0 đã dùng trong phiên này, chạy từ thư mục prototype: `node test.cjs`. Không cần cài package.

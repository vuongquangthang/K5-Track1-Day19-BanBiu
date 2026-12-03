---
noteId: "ac74d140ee4f11f1abefd70d39ef51b1"
tags: []

---

# BanBiu – Option 2: User-led + AI hỗ trợ kiểm tra

**Người phụ trách:** Vương Quang Thắng (2A202603855)  
**Case:** Case 6 – Meeting Notes  
**Cuộc họp:** Nhóm phát triển website

## 1. Hướng dẫn cài đặt và chạy

Yêu cầu: Node.js >= 18 và npm.

```bash
cd prototypes/option-2-thang
npm install
npm run dev
```

Mở trình duyệt tại địa chỉ được Vite hiển thị (mặc định `http://localhost:5173`).

Để build bản production:

```bash
npm run build
```

## 2. Hướng dẫn sử dụng các chức năng

1. **Xem Meeting Notes gốc:** Tham khảo 5 mục ghi chú cuộc họp ở cột bên trái.
2. **Tự tạo danh sách công việc:** Nhập tên nhiệm vụ, người phụ trách, ngày bắt đầu (nếu có), deadline, điều kiện/ghi chú và trạng thái, sau đó nhấn **Thêm công việc**. Có thể chỉnh sửa hoặc xóa bất kỳ lúc nào.
   - *Lưu ý:* Có thanh **Điền nhanh dữ liệu mẫu** để kiểm thử nhanh 6 tình huống bắt buộc (người dùng vẫn phải chủ động nhấn Thêm).
3. **Kiểm tra bằng AI (theo yêu cầu):** Nhấn nút **Kiểm tra bằng AI** ở cột bên phải. AI sẽ đối chiếu từng công việc với Meeting Notes và trả về 3 trạng thái: `Có căn cứ`, `Chưa rõ`, hoặc `Mâu thuẫn`.
4. **Kiểm soát kết quả AI:** Với mỗi cảnh báo, người dùng có thể xem lý do, xem nguồn Meeting Notes, tự sửa nhiệm vụ, áp dụng gợi ý (tùy chọn), đánh dấu đã xử lý, bỏ qua cảnh báo hoặc nhấn **Kiểm tra lại**.
5. **Feedback:** Đánh dấu cảnh báo **Đúng** hoặc **Không phù hợp** kèm ghi chú phản hồi.

## 3. Các chức năng đang mô phỏng

- **AI Checker:** Sử dụng logic rule-based mô phỏng (`src/utils/aiChecker.ts`) đối chiếu trực tiếp với 5 mục trong `MEETING_NOTES_FIXTURE`, không kết nối LLM API hoặc backend thật.
- **Lưu trữ dữ liệu:** Sử dụng `localStorage` của trình duyệt (`banbiu_option2_tasks_v1`) để giữ danh sách công việc khi tải lại trang.
- **Feedback:** Chỉ lưu trong state của phiên làm việc hiện tại, không gửi về server hay dùng để huấn luyện mô hình.

## 4. Known Limitations

- AI Checker mô phỏng được tối ưu cho bộ 5 mục Meeting Notes của nhóm; nếu nhập nhiệm vụ hoàn toàn khác ngữ cảnh, AI sẽ đánh dấu `Chưa rõ` vì không tìm thấy cơ sở trong biên bản.
- Chưa hỗ trợ đồng bộ đa người dùng hoặc lưu trữ backend.

# Prototype Testing & Feedback – Chặng 5 (Option 1, Option 2 & Option 3)

> **Ghi chú:** Đây là **bản ghi mô phỏng** buổi dùng thử 3 prototype của nhóm BanBiu do **Nguyễn Mạnh Quyền (`2A202603518`)** điều phối với một người tham gia giả lập (**Minh Anh – P01**, sinh viên năm 4 CNTT, từng làm nhóm trưởng đồ án), bám theo quy trình Chặng 5 trong [CHANG5_TESTING_TRANSCRIPT.md](docs/CHANG5_TESTING_TRANSCRIPT.md) và bộ 5 ghi chú chuẩn trong [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md). Không dùng dữ liệu mô phỏng này để khẳng định nhu cầu thị trường thực tế.

---

## 1. Thông tin phiên thử nghiệm

| Trường | Thông tin |
|---|---|
| **Dự án / Case** | BanBiu – Case 6: Meeting Notes |
| **Người điều phối** | Nguyễn Mạnh Quyền (`2A202603518`) |
| **Mã / Vai trò người tham gia** | `P01` – Minh Anh (sinh viên năm 4 CNTT, từng làm nhóm trưởng đồ án) |
| **Ngày thử nghiệm** | 03/12/2026 (phiên mô phỏng) |
| **Hình thức** | Trực tiếp; có xin phép ghi chú màn hình và thao tác: Có |
| **Đã từng trải qua bối cảnh tương tự** | Có (thường ghi đầu việc sau họp vào Google Docs rồi nhắc lại trên nhóm Zalo) |
| **Thứ tự trải nghiệm** | Option 2 → Option 3 → Option 1 (đảo thứ tự để hạn chế thiên vị cho Option 1) |
| **Thời lượng** | 15 phút (theo đúng khung 2 – 1 – 3 – 3 – 3 – 3 phút) |

---

## 2. Phần mở đầu: Xác thực bối cảnh & Giao nhiệm vụ (00:00 – 03:00)

### 2.1. Relevant Context Question (00:00 – 02:00)
- **Quyền:** *"Gần đây bạn có từng gặp khó khăn khi tổng hợp nội dung cuộc họp thành danh sách công việc rõ ràng về nhiệm vụ, người phụ trách và deadline, sau đó phải theo dõi tiến độ của các thành viên không?"*
- **P01:** *"Có chứ. Mấy lần họp đồ án xong mình hay note nhanh vào Google Docs rồi quăng link vào nhóm Zalo, nhưng nhiều lúc nói miệng chưa chốt ngày bắt đầu nên đến giữa tuần hỏi lại mới biết bạn tưởng chưa phải làm."*

### 2.2. Kịch bản dẫn nhập & Outcome Task (02:00 – 03:00)
- **Quyền:** *"Bạn hãy tưởng tượng mình là nhóm trưởng của một nhóm đang phát triển website. Cuộc họp vừa kết thúc và nhóm cần thống nhất lại các công việc để mọi người có thể tiếp tục thực hiện. Dưới đây là 5 ghi chú cuộc họp: (1) Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10/12; (2) Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12/12; (3) Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành; (4) Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần; (5) Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp."*
- **Outcome Task:** *"Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để hoàn thiện danh sách công việc sau cuộc họp, đảm bảo các nhiệm vụ có nội dung rõ ràng, người phụ trách và thời hạn hoặc điều kiện thực hiện phù hợp. Hãy kiểm tra và xử lý những thông tin còn thiếu hoặc chưa rõ trước khi kết thúc. Mình sẽ không chỉ chỗ bấm, bạn cứ tự khám phá và nói to suy nghĩ của mình nhé."*

---

## 3. Trải nghiệm Option 2 – Người dùng tự tạo, AI kiểm tra khi được yêu cầu (3 phút)

**Prototype:** [prototypes/option-2-thang](prototypes/option-2-thang/README.md)

### Diễn biến
- **[00:00 – 01:05]** P01 đọc 5 mục ở cột `1. Meeting Notes gốc` bên trái, sau đó gõ tay việc của Lan (`Thiết kế giao diện trang đăng nhập`, `Lan`, `10/12`) và bấm `Thêm công việc`. P01 lướt qua cụm nút mẫu `TH1–TH6` bên dưới form nhưng không bấm.
- **[01:05 – 02:05]** P01 nhập tiếp việc của Minh (`Xây dựng API đăng nhập`, `Minh`, `12/12`) và Hùng (`Kiểm tra tích hợp frontend và backend`, `Hùng`, để trống ngày bắt đầu và deadline).
- **[02:05 – 03:00]** P01 tìm và bấm `Kiểm tra bằng AI` ở góc trên cột phải. Thẻ của Lan báo `Mâu thuẫn` vì ghi `10/12` thay vì *"trước ngày 10/12"*, còn Hùng báo `Chưa rõ`. P01 bấm `Áp dụng gợi ý` cho thẻ của Lan rồi hết giờ trước khi kịp nhập việc của Nhóm trưởng và bấm `Kiểm tra lại`.

### Observation Sheet – Option 2
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc cột `1. Meeting Notes gốc` bên trái, rồi nhập vào form ở cột giữa. |
| **Hesitation** | **~5 giây** khi tìm nút `Kiểm tra bằng AI` ở cột phải; **~4 giây** khi thấy thẻ Lan bị báo `Mâu thuẫn` dù đã ghi `10/12`. |
| **Evidence Read / Ignored** | Có đọc lý do và nguồn đối chiếu trên thẻ cảnh báo; chưa để ý hiệu ứng sáng dòng bên trái khi rê chuột. |
| **Misunderstanding** | Ban đầu tưởng ghi `10/12` là đủ rõ, hơi bất ngờ khi bị đánh dấu `Mâu thuẫn` với *"trước ngày 10/12"*. |
| **Help Needed** | 0 lần hỏi người điều phối. |
| **Correction / Recovery** | Dùng được `Áp dụng gợi ý` cho Lan, nhưng sau khi áp dụng không rõ có cần bấm `Kiểm tra lại` ngay không. |

---

## 4. Trải nghiệm Option 3 – AI tạo bảng, xem trước gửi & nhắc việc mô phỏng (3 phút)

**Prototype:** [index.html](prototypes/option-3-hung/index.html)

### Diễn biến
- **[00:00 – 00:50]** P01 đọc banner thông báo mô phỏng ở đầu trang, bấm `Tạo bảng mô phỏng`. Bảng hiện 3 dòng (Lan, Minh, Hùng). P01 nhận xét: *"Ủa, không thấy dòng Nhóm trưởng kiểm tra cuối tuần trong bảng nhỉ."*
- **[00:50 – 01:55]** P01 bấm mở `<details> Xem nguồn` ở dòng của Hùng, thử sửa trực tiếp ô trong bảng rồi bấm `Hoàn tác thay đổi bảng` để trả về ban đầu.
- **[01:55 – 03:00]** P01 xuống phần `Xem trước`, đọc đoạn text danh sách, tick ô xác nhận và dừng ~5 giây trước nút `Xác nhận gửi mô phỏng`: *"Nút này bấm là gửi mô phỏng thôi đúng không, không bắn tin nhắn thật đâu nhỉ?"* Quyền áp dụng quy tắc hỏi dội ngược: *"Theo bạn, nút này nên thể hiện thế nào để bạn thấy yên tâm nhất?"* P01 bấm gửi mô phỏng, chưa kịp thao tác hết phần `Nhắc việc` thì hết 3 phút.

### Observation Sheet – Option 3
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc banner mô phỏng đầu trang rồi bấm `Tạo bảng mô phỏng`. |
| **Hesitation** | **~5 giây** trước nút `Xác nhận gửi mô phỏng` do ngại bấm nhầm gửi thật. |
| **Evidence Read / Ignored** | Có mở `Xem nguồn` ở dòng của Hùng; không mở nguồn ở dòng Lan và Minh. |
| **Misunderstanding** | Thắc mắc vì sao dòng của Nhóm trưởng không có trong bảng; hơi phân vân nút gửi mô phỏng. |
| **Help Needed** | 1 lần hỏi: *"Nút này bấm là gửi mô phỏng thôi đúng không?"* (đáp bằng câu hỏi dội ngược). |
| **Correction / Recovery** | Dùng được `Hoàn tác thay đổi bảng`; thấy cảnh báo bắt xem trước lại sau khi sửa bảng. |

---

## 5. Trải nghiệm Option 1 – AI tự phân tích nội dung cuộc họp (3 phút)

**Prototype:** [option-1.html](prototypes/option-1-quyen/option-1.html) | **Spec:** [option-1-spec.md](prototypes/option-1-quyen/option-1-spec.md)

### Diễn biến
- **[00:00 – 00:40]** Ở Màn hình 1 (`1. Bối cảnh chung`), P01 đọc nhanh 5 đoạn `Meeting Notes dùng chung` (đã khớp 100% với bộ 5 ghi chú chuẩn) rồi bấm `Phân tích & Tạo bản nháp nhiệm vụ →`, chỉ đọc lướt khung `Kỳ vọng & Giới hạn của AI`.
- **[00:40 – 02:10]** Sang Màn hình 2 (`2. Rà soát bản nháp AI`), bảng hiển thị 3 dòng (Lan `Có căn cứ`, Minh `Có căn cứ`, Hùng `Chưa rõ`) và khung `Hoạt động theo dõi (không phải task thành viên)` cho Nhóm trưởng bên dưới.
  - P01 bấm `Xem nguồn (Đoạn 3, Đoạn 5)` ở dòng của Hùng; thấy cả `[Đoạn 3]` và `[Đoạn 5]` bên cột trái sáng vàng.
  - P01 dừng ~4 giây ở cột `Kiểm soát` vì thấy 4 nút (`✓ Chấp nhận`, `✎ Sửa`, `✕ Từ chối`, `Báo AI sai`) xếp gần nhau.
  - P01 bấm `✎ Sửa` ở dòng của Hùng để giữ nguyên điều kiện *"Sau khi hai phần hoàn thành"* và ghi rõ deadline *"Chờ chốt ngày bắt đầu sau khi Lan & Minh xong"*, rồi bấm `Lưu sửa`. Với Lan và Minh, P01 bấm `✓ Chấp nhận` (không mở `Xem nguồn` của Minh).
  - P01 nhìn xuống mục `Hoạt động theo dõi (không phải task thành viên)` và nhận xét: *"Tách Nhóm trưởng ra riêng thế này hợp lý, đỡ bị lẫn vào task của member."*
- **[02:10 – 03:00]** P01 bấm `Xem trước bản chốt (Preview) →`. Ở Màn hình 3, P01 đọc bảng xem trước rồi bấm `✓ Xác nhận & Chốt danh sách`. P01 hỏi: *"Chốt xong rồi có nút copy nhanh gửi qua Zalo cho nhóm không?"*

### Observation Sheet – Option 1
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc 5 đoạn `Meeting Notes dùng chung` ở Màn hình 1 rồi bấm `Phân tích & Tạo bản nháp nhiệm vụ →`. |
| **Hesitation** | **~4 giây** ở cột `Kiểm soát` Màn hình 2 khi nhìn cụm 4 nút xếp gần nhau (`✓ Chấp nhận`, `✎ Sửa`, `✕ Từ chối`, `Báo AI sai`). |
| **Evidence Read / Ignored** | Có bấm `Xem nguồn (Đoạn 3, Đoạn 5)` ở dòng Hùng (`Chưa rõ`) và đối chiếu cả 2 đoạn sáng vàng bên trái; bỏ qua `Xem nguồn` ở dòng Minh (`Có căn cứ`). |
| **Misunderstanding** | Không hiểu nhầm Màn hình 2 là bản chốt; nhận biết rõ mục `Hoạt động theo dõi` tách riêng khỏi task thành viên. |
| **Help Needed** | 1 câu hỏi ở cuối Màn hình 3: *"Chốt xong rồi có nút copy nhanh gửi qua Zalo không?"* |
| **Correction / Recovery** | Dùng được `✎ Sửa` + `Lưu sửa` và thấy nút `↶ Hoàn tác (Undo)` sẵn sàng; chưa cần dùng `Báo AI sai` hay `Reset`. |
| **Counter-evidence** | Khác kỳ vọng ban đầu rằng người dùng sẽ kiểm tra nguồn cho mọi dòng, tester bỏ qua `Xem nguồn` ở các dòng gắn nhãn `Có căn cứ` (như dòng Minh) và chỉ kiểm tra dòng `Chưa rõ`. |

### Ghi chú bổ sung – Option 1
- **Câu nói đáng chú ý:** *"Tách Nhóm trưởng ra riêng thế này hợp lý, đỡ bị lẫn vào task của member."*
- **Chức năng gây khó hiểu / lỗi tương tác:** Cụm 4 nút hành động ở cột `Kiểm soát` hơi chật; sau khi bấm `✓ Xác nhận & Chốt danh sách` chưa có nút `Sao chép danh sách` để dán sang nhóm chat.
- **Nhiệm vụ chưa hoàn thành trong 3 phút:** Không kiểm chứng lại nguồn của dòng Minh; chưa thử nút `↶ Hoàn tác (Undo)` và `+ Thêm việc thủ công`.

---

## 6. Kết thúc: Lựa chọn phương án & Đánh đổi (12:00 – 15:00)

- **Câu hỏi 1:** *"Trong ba phương án, bạn sẽ chọn phương án nào để xử lý một cuộc họp tương tự? Vì sao?"*
  - **Selected Option:** **Option 1** (muốn kết hợp thêm nút copy/xem trước dạng text của Option 3).
  - **Lý do người tham gia nêu:** *"Option 1 trích xuất sẵn ra bảng giúp tiết kiệm thời gian sau họp, lại tách riêng phần theo dõi của Nhóm trưởng và bấm Xem nguồn sáng đúng 2 đoạn của Hùng nên kiểm tra rất nhanh."*
- **Câu hỏi 2:** *"Để có được lợi ích của phương án đó, bạn sẵn sàng đánh đổi điều gì?"*
  - **Yếu tố được ưu tiên:** Tiết kiệm thời gian nhưng vẫn giữ quyền kiểm soát và kiểm chứng nguồn.
  - **Sự đánh đổi chấp nhận:** *"Chấp nhận mất thêm 1–2 phút rà soát, bấm Xem nguồn ở các dòng Chưa rõ và tự sửa lại trước khi chốt, chứ không dám bấm chốt ngay mà không đọc."*

---

## 7. Tổng hợp Deliverables sau Chặng 5

| Tầng tổng hợp | Nội dung ghi nhận (trong phạm vi phiên mô phỏng) |
|---|---|
| **Observed (Quan sát trực tiếp)** | Ở Option 1, P01 tự đi hết 3 màn hình trong 3 phút, bấm `Xem nguồn (Đoạn 3, Đoạn 5)` ở dòng Hùng (`Chưa rõ`), tự `Sửa` dòng Hùng, nhận ra mục `Hoạt động theo dõi` tách riêng, khựng ~4 giây ở cụm 4 nút cột `Kiểm soát`, và hỏi nút copy ở cuối Màn hình 3. Ở Option 2, tốn nhiều thời gian gõ tay nên chưa xử lý hết cảnh báo trong 3 phút. Ở Option 3, khựng ~5 giây trước nút `Xác nhận gửi mô phỏng` và chưa làm hết phần `Nhắc việc`. |
| **Interpreted (Diễn giải ban đầu)** | *(Suy luận)* Việc P01 chỉ mở nguồn ở dòng `Chưa rõ` (Hùng) mà bỏ qua dòng `Có căn cứ` (Minh) cho thấy nhãn `Chưa rõ` giúp kéo sự chú ý vào điểm rủi ro, nhưng cũng dễ làm người dùng tin mặc định các dòng `Có căn cứ`. Cụm 4 nút xếp sát nhau làm tăng tải nhận thức ban đầu ở Màn hình 2. |
| **Decided – Next Change (Đề xuất thay đổi ưu tiên)** | 1) **Option 1:** Thêm nút `Sao chép danh sách (Text)` sau khi chốt ở Màn hình 3; tách hoặc thu gọn nút `Báo AI sai` khỏi 3 nút quyết định chính (`Chấp nhận / Sửa / Từ chối`) để cột `Kiểm soát` thoáng hơn. 2) **Nhóm:** Đối chiếu thêm với phiếu của Hùng (`2A202603599`) và Thắng (`2A202603855`) để chốt 1–2 cải tiến chung. |
| **Still Unproven (Chưa thể kết luận)** | Đây là phiên mô phỏng với 1 hồ sơ người dùng giả lập nên chưa thể kết luận tỷ lệ thành công trên người dùng thật, mức độ bỏ qua `Xem nguồn` ở nhóm ít kinh nghiệm, hay giá trị thị trường của sản phẩm. |

- **Giới hạn phiên:** Phiên này là **bản ghi mô phỏng** phục vụ hoàn thiện cấu trúc báo cáo Chặng 5 cho Nguyễn Mạnh Quyền; không thay thế dữ liệu phỏng vấn/kiểm thử thực địa nếu nhóm thực hiện thêm buổi test với người dùng thật.

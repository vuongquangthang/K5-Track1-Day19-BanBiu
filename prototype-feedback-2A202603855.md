# Prototype Testing & Feedback – Chặng 5 (Option 1, Option 2 & Option 3)

> **Ghi chú:** Bản ghi mô phỏng buổi dùng thử 3 prototype của nhóm BanBiu giữa **Vương Quang Thắng** (điều phối) và **Hoàng Xuân Thiên** (người tham gia dùng thử lần đầu), bám theo quy trình Chặng 5 trong [CHANG5_TESTING_TRANSCRIPT.md](docs/CHANG5_TESTING_TRANSCRIPT.md).

---

## 1. Thông tin phiên thử nghiệm

| Trường | Thông tin |
|---|---|
| **Dự án / Case** | BanBiu – Case 6: Meeting Notes |
| **Người điều phối** | Vương Quang Thắng (`2A202603855`) |
| **Người tham gia** | Hoàng Xuân Thiên |
| **Ngày thử nghiệm** | 03/12/2026 |
| **Đã từng gặp bối cảnh tương tự** | Có (hay ghi đầu việc trên Google Docs rồi gửi link qua Messenger) |
| **Thứ tự thử nghiệm** | Option 1 (Quyền) → Option 2 (Thắng) → Option 3 (Hùng) |

---

## 2. Phần mở đầu: Hỏi bối cảnh & Giao tình huống

- **Thắng:** *"Thiên ơi, gần đây lúc họp nhóm xong, bạn có hay bị vướng đoạn tổng hợp đầu việc, người làm với deadline để gửi cho mọi người làm tiếp không?"*
- **Thiên:** *"Cũng bình thường, mấy việc rõ rồi thì ghi Google Docs xong gửi qua Messenger thôi. Chỉ có hôm trước phần giao diện nói hơi chung chung nên họp xong mình nhắn hỏi lại bạn kia mất tầm 5 phút. Với có lần trước bạn làm database bị trễ do bận ôn thi dù deadline ghi rõ rồi."*
- **Thắng:** *"Ừ, giờ bạn dùng thử 3 bản này giúp mình nha. Tình huống chung là bạn làm nhóm trưởng team web vừa họp xong, có 5 ý ghi chú (Lan làm giao diện đăng nhập trước 10/12; Minh làm API đăng nhập dự kiến 12/12; Hùng kiểm tra tích hợp sau khi hai phần xong; Nhóm trưởng kiểm tra tiến độ cuối tuần; Chưa chốt ngày Hùng bắt đầu). Bạn cứ thử từng bản để ra danh sách việc rõ ràng, chỗ nào thiếu hay chưa rõ thì xử lý luôn. Mình không chỉ chỗ bấm đâu, có gì bạn cứ nói ra nhé."*
- **Thiên:** *"Ừ, để mình xem."*

---

## 3. Thử nghiệm Option 1 – AI tự phân tích & tạo bản nháp (3 phút)

**Prototype:** [option-1.html](prototypes/option-1-quyen/option-1.html)

### Diễn biến
- **[00:00 – 00:35]** Thiên đọc Màn hình 1 (`1. Bối cảnh chung`), dừng lại vài giây ở khung Meeting Notes.
  - **Thiên:** *"Ủa Thắng, trong màn hình này ghi 04/12 với 05/12, khác với 5 ý vừa nãy bạn đọc à?"*
  - *(Thắng ghi nhận lại, không giải thích hộ, bảo Thiên cứ bấm tiếp.)*
  - Thiên bấm `Phân tích & Tạo bản nháp nhiệm vụ →`.
- **[00:35 – 02:00]** Sang Màn hình 2 (`2. Rà soát bản nháp AI`), bảng hiện sẵn 3 dòng (Lan, Minh, Hùng) và khung `Hoạt động theo dõi` cho Nhóm trưởng bên dưới.
  - **Thiên:** *"Này nó tách sẵn ra bảng luôn rồi. Dòng của Hùng nó cũng ghi chưa chốt ngày."*
  - Thiên bấm `Xem nguồn` ở dòng của Hùng, nhìn cột bên trái thấy bôi vàng đoạn 3 và đoạn 5.
  - **Thiên:** *"Cái cột nút bấm bên phải hơi nhiều nút quá, nhìn hơi rối mắt. Chấp nhận, Sửa, Từ chối rồi Báo AI sai xếp sát nhau."*
  - Thiên bấm thử `Sửa` rồi bấm `↶ Hoàn tác (Undo)`.
- **[02:00 – 03:00]** Thiên bấm `Xem trước bản chốt (Preview) →`, xem bảng chốt rồi bấm `✓ Xác nhận & Chốt danh sách`.
  - **Thiên:** *"Chốt xong rồi nhưng không có chỗ copy text gửi nhóm luôn nhỉ."*

### Observation Sheet – Option 1
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc khung Meeting Notes ở Màn hình 1 rồi bấm `Phân tích & Tạo bản nháp nhiệm vụ →`. |
| **Hesitation** | - **~4 giây** ở Màn hình 1 vì thấy nội dung Meeting Notes lệch ngày (`04/12`, `05/12`) so với đề bài.<br>- **~3 giây** ở cột `Kiểm soát` Màn hình 2 do nhiều nút xếp gần nhau. |
| **Evidence Read / Ignored** | Có bấm `Xem nguồn` ở dòng của Hùng để kiểm tra phần chưa chốt ngày. |
| **Misunderstanding** | Không hiểu nhầm; nhận biết rõ Màn hình 2 là bản nháp cần rà soát trước khi chốt. |
| **Help Needed** | 1 lần hỏi về việc Meeting Notes trên màn hình khác với nội dung vừa nghe. |
| **Correction / Recovery** | Dùng được `Sửa`, `Hoàn tác (Undo)` và nút quay lại chỉnh sửa. |

---

## 4. Thử nghiệm Option 2 – Người dùng tự tạo, AI kiểm tra khi được yêu cầu (3 phút)

**Prototype:** [prototypes/option-2-thang](prototypes/option-2-thang/README.md)

### Diễn biến
- **[00:00 – 00:50]** Thiên nhìn thanh 3 bước trên cùng, đọc cột trái rồi nhìn vào form ở cột giữa.
  - **Thiên:** *"Này là mình đọc bên trái xong tự gõ từng việc vào giữa hả."*
  - Kéo xuống thấy hàng nút `TH1: Lan...`, `TH2: Minh...`, Thiên khựng ~4 giây rồi bấm thử `TH1`.
  - **Thiên:** *"À, mấy nút này điền chữ mẫu thôi chứ không tự thêm. Nhưng để ngay dưới ô nhập nhìn hơi giống chức năng của app."*
- **[00:50 – 01:35]** Thiên tự gõ việc của Lan (`Thiết kế giao diện trang đăng nhập`, `Lan`, `Trước ngày 10/12`), việc của Minh (`Xây dựng API đăng nhập`, `Minh`, `Dự kiến ngày 12/12`). Đến việc của Hùng, Thiên dừng ~5 giây nhìn 3 ô `Ngày bắt đầu`, `Deadline`, `Điều kiện thực hiện / Ghi chú`.
  - **Thiên:** *"Chỗ Hùng chưa chốt ngày thì chắc để trống hoặc ghi điều kiện. Thôi mình gõ thử `11/12` với `15/12` xem bên AI kiểm tra kiểu gì."*
  - Thiên nhập thêm việc `Kiểm tra tiến độ vào cuối tuần` cho `Nhóm trưởng`.
- **[01:35 – 02:20]** Thiên bấm `Kiểm tra bằng AI` ở cột phải. Kết quả hiện Lan, Minh, Nhóm trưởng là `Có căn cứ`; Hùng báo 2 thẻ `Mâu thuẫn` (`11/12` và `15/12`). Khi rê chuột vào thẻ cảnh báo, dòng #3 và #5 bên trái sáng vàng.
  - **Thiên:** *"Nó báo sai 2 ngày này do mục 5 chưa thống nhất. Cũng được cái nó không tự xóa chữ mình vừa gõ."*
- **[02:20 – 03:00]** Thiên bấm `Áp dụng gợi ý` ở thẻ `Ngày bắt đầu`, sau đó bấm `Tự sửa` ở thẻ `Deadline` để xóa `15/12` trên form đầu cột giữa, lưu lại rồi bấm `Kiểm tra lại` → `0 cảnh báo`.
  - Thiên nhìn quanh màn hình ~4 giây: *"Xong hết rồi thì sao nữa, không có nút copy danh sách gửi nhóm à?"*
  - **Thắng (hỏi dội ngược):** *"Theo bạn thì đoạn này nên làm thêm gì cho tiện?"*
  - **Thiên:** *"Thêm nút copy danh sách thành đoạn chữ ngắn để dán qua Messenger là được."*

### Observation Sheet – Option 2
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc thanh 3 bước, nhìn cột `1. Meeting Notes gốc` rồi gõ vào form cột giữa. |
| **Hesitation** | - **~4 giây** ở hàng nút `TH1–TH6` dưới form.<br>- **~5 giây** khi nhập điều kiện của Hùng.<br>- **~4 giây** ở cuối khi đạt `0 cảnh báo` nhưng không thấy nút copy danh sách. |
| **Evidence Read / Ignored** | Có đọc trích dẫn `[Mục 3]`, `[Mục 5]` và để ý dòng bên trái sáng lên khi rê chuột. |
| **Misunderstanding** | Hiểu đúng AI không tự sửa dữ liệu; chỉ hơi phân vân lúc đầu về cụm nút `TH1–TH6`. |
| **Help Needed** | Không hỏi cách bấm; chỉ hỏi ở cuối về nút copy danh sách. |
| **Correction / Recovery** | Dùng được `Áp dụng gợi ý`, `Tự sửa`, `Kiểm tra lại`. Bất tiện nhỏ là form `Tự sửa` mở ở đầu cột giữa và chưa có `Undo` khi lỡ xóa task. |

---

## 5. Thử nghiệm Option 3 – AI tạo bảng, xem trước gửi & đặt nhắc việc (3 phút)

**Prototype:** [index.html](prototypes/option-3-hung/index.html)

### Diễn biến
- **[00:00 – 00:35]** Thiên đọc thông báo mô phỏng ở đầu trang, bấm `Tạo bảng mô phỏng` ở mục 1.
  - **Thiên:** *"Nó ra bảng 3 dòng Lan, Minh, Hùng. Không thấy dòng của Nhóm trưởng đâu."*
- **[00:35 – 01:25]** Ở mục 2, Thiên bấm vào ô trong bảng sửa trực tiếp, mở thử `Xem nguồn` ở dòng của Hùng rồi sửa thử deadline của Hùng thành `15/12`.
  - **Thiên:** *"Sửa thẳng trong ô thế này nhanh. Nhưng mình gõ bừa `15/12` vào nó chỉ ghi là 'Đã sửa thủ công; cần người điều phối kiểm tra' chứ không báo sai với ghi chú."*
  - Thiên bấm `Hoàn tác thay đổi bảng` để trả lại dữ liệu cũ.
- **[01:25 – 02:10]** Ở mục 3, Thiên bấm `Xem trước`, đọc đoạn text danh sách. Nhìn thấy checkbox `Mô phỏng gửi thất bại` bên cạnh, Thiên khựng ~3 giây.
  - **Thiên:** *"Đoạn text xem trước này gọn, dễ nhìn. Còn cái ô tick 'Mô phỏng gửi thất bại' chắc là để test thôi chứ bình thường ai tick làm gì."*
  - Thiên tick xác nhận đã kiểm tra và bấm `Xác nhận gửi mô phỏng`.
- **[02:10 – 03:00]** Xuống mục 4 (`Nhắc việc`), Thiên chọn công việc của Hùng ở dropdown, nhìn 2 ô chọn ngày giờ `datetime-local` rồi khựng ~5 giây.
  - **Thiên:** *"Chọn Hùng ở đây nhưng Hùng chưa có ngày giờ thì không đặt lịch được. Phải chọn sang Minh mới điền ngày 12/12 vào được."*
  - Thiên điền thử lịch cho Minh, tick xác nhận, bấm `Đặt / đổi lịch mô phỏng` rồi bấm `Tạm dừng`.

### Observation Sheet – Option 3
| Hành vi | Ghi nhận |
|---|---|
| **First Action** | Đọc lưu ý mô phỏng ở đầu trang rồi bấm `Tạo bảng mô phỏng`. |
| **Hesitation** | - **~3 giây** ở checkbox `Mô phỏng gửi thất bại`.<br>- **~5 giây** ở Mục 4 khi chọn việc của Hùng nhưng form bắt nhập ngày giờ cụ thể. |
| **Evidence Read / Ignored** | Có bấm mở `<details> Xem nguồn` ở dòng của Hùng, nhưng mặc định đóng nên dễ bỏ qua nếu làm nhanh. |
| **Misunderstanding** | Thắc mắc dòng Nhóm trưởng không có trong bảng, và ban đầu tưởng chỉnh thời hạn ở Mục 4 sẽ cập nhật luôn bảng ở Mục 2. |
| **Help Needed** | Không cần hỏi cách thao tác. |
| **Correction / Recovery** | `Hoàn tác thay đổi bảng` hoạt động rõ; sửa bảng tự khóa nút gửi bắt xem trước lại giúp tránh gửi nhầm. |

---

## 6. Kết thúc: Lựa chọn phương án & Đánh đổi

- **Thắng:** *"Thử xong cả 3 cái rồi, nếu dùng cho nhóm bạn sau khi họp thì bạn nghiêng về cái nào nhất? Vì sao?"*
- **Thiên:** *"Chắc chọn **Option 1** hoặc kiểu ghép của cả 3: lấy tạo bản nháp sẵn như Option 1, thêm phần kiểm tra lỗi mâu thuẫn của Option 2 với nút xem trước gửi của Option 3. Tại họp xong nhiều việc mà gõ tay hết như Option 2 thì hơi lâu, nhưng Option 2 lại bắt lỗi kỹ hơn."*
- **Thắng:** *"Nếu chọn kiểu AI tạo bản nháp sẵn như Option 1 thì bạn phải đánh đổi cái gì?"*
- **Thiên:** *"Phải tự đọc kỹ lại với bấm xem nguồn kiểm tra từng dòng xem AI có tách thiếu ý nào không, chứ không bấm chốt ngay được. Còn dùng Option 2 thì đỡ lo AI bịa thông tin nhưng tốn công gõ từ đầu."*

---

## 7. Tổng hợp so sánh & Đề xuất chỉnh sửa cho Option 2

| Tiêu chí | Option 1 (Quyền) | Option 2 (Thắng) | Option 3 (Hùng) |
|---|---|---|---|
| **Điểm được** | Tạo bản nháp nhanh, tách riêng phần theo dõi của Nhóm trưởng, có Undo và Preview. | Kiểm soát hoàn toàn, bắt mâu thuẫn/thiếu thông tin kỹ và sáng dòng nguồn bên trái. | Sửa trực tiếp trên bảng nhanh; có đoạn Preview dễ copy và phần nhắc việc. |
| **Điểm vướng** | Meeting Notes bị lệch ngày (`04/12`, `05/12`); cột nút bấm hơi chật; thiếu nút copy. | Lộ cụm nút mẫu `TH1–TH6` dưới form; phải gõ tay hết; thiếu nút copy lúc xong; thiếu Undo khi xóa. | Thiếu dòng Nhóm trưởng; không báo mâu thuẫn khi sửa sai; lộ checkbox `Mô phỏng gửi thất bại`; Mục 4 ép chọn giờ cứng. |

### Đề xuất cải thiện ưu tiên cho Option 2
1. **Tách cụm `TH1–TH6` khỏi form chính:** Đưa vào nút nhỏ ở góc trên để người dùng thật không bị nhầm.
2. **Thêm nút `Sao chép danh sách`:** Cho phép copy nhanh danh sách công việc ra dạng text sau khi kiểm tra xong.
3. **Thêm `Hoàn tác (Undo)` khi xóa task hoặc áp dụng gợi ý.**
4. **Thu gọn dòng Feedback trên từng thẻ:** Chỉ mở ô nhập ghi chú khi người dùng bấm chọn đánh giá.

# K5-Track1-Day19-BanBiu

> **Báo cáo nhóm BanBiu – Lab ngày 19** (`Three Prototypes, One Next Change`)  
> Danh sách thành viên xem tại [TEAM.md](TEAM.md) · Liên kết prototype xem tại [prototype-link.md](prototype-link.md).

---

## 1. Case của nhóm

- **Case:** Case 6 – Meeting Notes (hỗ trợ người điều phối tổng hợp và thống nhất danh sách công việc sau cuộc họp nhóm online).
- **Bối cảnh dữ liệu:** Nhóm giữ nguyên hướng nghiên cứu từ ngày 17 và chuẩn hóa bộ 5 ghi chú giả lập dùng chung tại [MEETING_NOTES_FIXTURE.md](docs/MEETING_NOTES_FIXTURE.md) (*Synthetic Meeting Notes – Nhóm phát triển website*) để so sánh khoa học cả 3 prototype.

---

## 2. Hypothesis Problem

> Khi **cuộc họp nhóm online kết thúc và có nhiều nhiệm vụ cần tiếp tục thực hiện** *(Situation)*, **người điều phối hoặc nhóm trưởng chịu trách nhiệm tổng hợp nội dung cuộc họp và đảm bảo các thành viên hiểu nhiệm vụ** *(User)* gặp khó khi **duy trì thông tin thống nhất về nội dung nhiệm vụ, người phụ trách và thời hạn để các thành viên có thể bắt đầu thực hiện** *(Job)* bởi vì **một số yêu cầu được trao đổi bằng lời nói hoặc phân tán qua nhiều kênh, khiến phạm vi công việc chưa rõ và cần xác nhận lại** *(Barrier)*, dẫn đến **người điều phối phải nhắn tin, gọi điện hỏi lại và tổng hợp thủ công, làm tăng thời gian phối hợp và nguy cơ hiểu nhầm hoặc bỏ sót nhiệm vụ** *(Consequence)*.

- **Căn cứ tham chiếu từ ngày 17 (Working Hypothesis):** *"Có một số nhiệm vụ chưa rõ yêu cầu nên các thành viên phải nhắn tin hỏi lại nhóm trưởng để xác nhận."*
- **Ẩn số then chốt (Unknown):** Người điều phối có thực sự cần AI tự động trích xuất nhiệm vụ, người phụ trách và deadline, hay chỉ cần cơ chế giúp thông tin trình bày rõ ràng, dễ xác nhận và cập nhật?

---

## 3. Three Solution Options

Chi tiết Comparison Contract (70/30), Distance Check và Human–AI Decision Table xem tại [three-option-design-sheet.md](three-option-design-sheet.md).

| Phương án | Cơ chế cốt lõi (30% khác biệt) | Link trải nghiệm & Tài liệu |
|---|---|---|
| **Option 1 – AI tự phân tích** *(Nguyễn Mạnh Quyền)* | AI chủ động phân tích Meeting Notes để tạo bản nháp danh sách công việc, gắn nhãn `Có căn cứ / Chưa rõ`, tách riêng hoạt động theo dõi của nhóm trưởng; người dùng xem nguồn, `Chấp nhận / Sửa / Từ chối / Hoàn tác`, chốt bản nháp và sao chép text. | [option-1.html](prototypes/option-1-quyen/option-1.html) · [Spec](prototypes/option-1-quyen/option-1-spec.md) · [Tests](prototypes/option-1-quyen/TEST_NOTES.md) |
| **Option 2 – User chủ động, AI kiểm tra** *(Vương Quang Thắng)* | Người điều phối tự đọc Meeting Notes và tự nhập danh sách công việc; AI chỉ kiểm tra đối chiếu khi được bấm gọi, chỉ ra mục `Chưa rõ / Mâu thuẫn` kèm trích dẫn nguồn để người dùng tự quyết định sửa hay bỏ qua. | [prototypes/option-2-thang](prototypes/option-2-thang/README.md) |
| **Option 3 – AI tạo bảng, gửi & nhắc việc** *(Nguyễn Xuân Hùng)* | AI dựng sẵn bảng công việc từ ghi chú, hỗ trợ xem trước nội dung gửi nhóm chat và cấu hình nhắc việc trước hạn (mô phỏng) với bước tick xác nhận và khả năng sửa/hoàn tác/tạm dừng. | [index.html](prototypes/option-3-hung/index.html) · [README](prototypes/option-3-hung/README.md) · [Tests](prototypes/option-3-hung/TEST_NOTES.md) |

---

## 4. Đóng góp của từng thành viên

- **Nguyễn Mạnh Quyền (`2A202603518`) — Option 1:**
  - Thiết kế và xây dựng micro-prototype **Option 1** ([option-1.html](prototypes/option-1-quyen/option-1.html), [option-1-spec.md](prototypes/option-1-quyen/option-1-spec.md)) thể hiện đủ 4 trụ cột *Expectation / Role & Agency / Evidence / Control & Recovery* (tô sáng nguồn trích xuất từng dòng và đa đoạn `Đoạn 3, Đoạn 5`, tách riêng mục theo dõi của nhóm trưởng, hỗ trợ `Edit / Accept / Reject / Undo / Thêm việc thủ công / Báo AI sai / Reset`).
  - Đóng góp phần hoàn thiện chuẩn hóa repo nộp bài: đồng bộ Option 1 về đúng 5 mục Synthetic Meeting Notes dùng chung, xây dựng bộ kiểm thử tự động [test.cjs](prototypes/option-1-quyen/test.cjs) + [TEST_NOTES.md](prototypes/option-1-quyen/TEST_NOTES.md), triển khai cải tiến nút `Sao chép danh sách (Text)` ở Màn hình 3, lập phiếu [prototype-feedback-2A202603518.md](prototype-feedback-2A202603518.md) và tổng hợp các tài liệu cấu trúc repo (`TEAM.md`, `three-option-design-sheet.md`, `prototype-link.md`, `group-feedback-synthesis.md`, `ai-support-log.md`).

- **Vương Quang Thắng (`2A202603855`) — Option 2:**
  - Thiết kế và xây dựng prototype **Option 2** bằng React/Vite/TypeScript tại [prototypes/option-2-thang](prototypes/option-2-thang/README.md) với cơ chế người dùng tự tạo danh sách và AI kiểm tra theo yêu cầu.
  - Tham gia soạn thảo bộ tài liệu thiết kế chung Chặng 2–5 (`docs/CHANG2_SOLUTION_DESIGN.md`, `docs/CHANG3_HUMAN_AI_DESIGN.md`, `docs/MEETING_NOTES_FIXTURE.md`, `docs/PROTOTYPE_HANDOFF.md`, `docs/CHANG5_TESTING_TRANSCRIPT.md`) và lập phiếu [prototype-feedback-2A202603855.md](prototype-feedback-2A202603855.md). *(Có thể bổ sung thêm phần hỗ trợ đồng đội cụ thể nếu cần.)*

- **Nguyễn Xuân Hùng (`2A202603599`) — Option 3:**
  - Thiết kế và xây dựng prototype **Option 3** ([prototypes/option-3-hung](prototypes/option-3-hung/index.html)) kèm bộ kiểm thử tự động [test.cjs](prototypes/option-3-hung/test.cjs) và [TEST_NOTES.md](prototypes/option-3-hung/TEST_NOTES.md).
  - Thực hiện phiên kiểm thử qua Discord (08 phút 54 giây với QA công ty game) và lập phiếu [prototype-feedback-2A202603599.md](prototype-feedback-2A202603599.md). *(Có thể bổ sung thêm phần hỗ trợ đồng đội cụ thể nếu cần.)*

---

## 5. Dữ liệu kiểm thử & Bài học

- **Các phiếu kiểm thử đã lưu:**
  - [prototype-feedback-2A202603599.md](prototype-feedback-2A202603599.md) (Hùng – *phiên thực tế có ghi âm Discord, 08 phút 54 giây*; tester là QA công ty game, chọn **Option 1**).
  - [prototype-feedback-2A202603518.md](prototype-feedback-2A202603518.md) (Quyền – *phiên thực tế trực tiếp 1-1, ~25 phút*; tester là Vũ Văn Hảo từ Day 17, chọn **Option 2** kèm mong muốn nhắc việc của Option 3).
  - [prototype-feedback-2A202603855.md](prototype-feedback-2A202603855.md) (Thắng – *bản ghi mô phỏng*).
- **Tổng hợp 3 phiên, Next Change & Still Unproven:** Xem chi tiết bảng đối chiếu toàn đội tại [group-feedback-synthesis.md](group-feedback-synthesis.md) (và [CHANG5_SYNTHESIS.md](docs/CHANG5_SYNTHESIS.md)).
  - **Next Change ưu tiên:** Tăng độ nổi bật của nút `Xem nguồn` và các nhãn bất định (`Chưa rõ`, `dự kiến`) trước khi chốt ở Option 1 (đã triển khai bước đầu nút `📋 Sao chép danh sách (Text)` và nhãn `✓ Xác nhận & Chốt bản nháp (chưa gửi)` ở Màn hình 3); đồng thời đổi nhãn nút kiểm tra Option 2 thành *"Soát lỗi (không tự sửa)"* và ghi rõ *"mô phỏng, chưa gửi thật"* ngay bước tick xác nhận ở Option 3.
  - **Still Unproven:** Cả 2 phiên thực tế đều có bước cần điều phối giải thích nên chưa chứng minh khả năng tự hoàn thành 100% không cần trợ giúp; mới có 2 phiên thực tế với lựa chọn trái ngược nhau; chưa đo định lượng thời gian và hiệu quả nhắc việc; chưa chứng minh nhu cầu thị trường.

---

## 6. AI Support Log

Chi tiết đầy đủ xem tại [ai-support-log.md](ai-support-log.md).

- **Nguyễn Mạnh Quyền (`2A202603518`):** Dùng trợ lý AI (Antigravity / Gemini) hỗ trợ cập nhật `option-1.html`, viết script test `test.cjs`, và chuẩn hóa tài liệu Chặng 5–6; đã tự phát hiện và sửa lỗi lệch fixture (`04/12`, `05/12` và dòng `Mâu thuẫn` tự tạo), sửa lỗi trạng thái nút `Undo` khi bấm Reset ở Màn hình 3, và đối chiếu chỉnh sửa ghi chép phiên test thật với Vũ Văn Hảo cho khớp đúng giao diện của nhóm.
- **Nguyễn Xuân Hùng (`2A202603599`):** Dùng ChatGPT/Codex hỗ trợ prototype Option 3, kiểm tra và dự thảo phiếu từ bản ghi; tự điều phối phiên thử, chỉnh sửa và xác nhận thông tin tester. Bản chép tự động có lỗi nên phiếu phân biệt nội dung đã xác nhận với suy luận.
- **Vương Quang Thắng (`2A202603855`):** Mục nhật ký cá nhân còn chờ thành viên bổ sung để đảm bảo đúng thực tế.

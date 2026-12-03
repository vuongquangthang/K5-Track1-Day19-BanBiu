'use strict';
const lines = [
  'Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10/12.',
  'Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12/12.',
  'Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành.',
  'Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.',
  'Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp.'
];
const $ = id => document.getElementById(id);
const copy = value => JSON.parse(JSON.stringify(value));
let rows = [], history = [], previewText = '', reminder = null;
lines.forEach(line => { const li = document.createElement('li'); li.textContent = line; $('notes').append(li); });
function invalidate() {
  previewText = ''; $('message').textContent = 'Bảng đã thay đổi; hãy xem trước lại.';
  $('reviewed').checked = false; $('send').disabled = true;
  $('status').textContent = 'Bảng đã thay đổi; hãy xem trước lại.';
}
function render() {
  const root = $('table'); root.replaceChildren();
  if (!rows.length) { root.textContent = 'Chưa có công việc.'; $('task').replaceChildren(); return; }
  const table = document.createElement('table'); const head = table.createTHead().insertRow();
  ['Công việc', 'Người phụ trách', 'Thời hạn / điều kiện', 'Nguồn và trạng thái'].forEach(text => { const th = document.createElement('th'); th.textContent = text; th.scope = 'col'; head.append(th); });
  const body = table.createTBody();
  rows.forEach((row, i) => {
    const tr = body.insertRow();
    [['work','Công việc'],['owner','Người phụ trách'],['due','Thời hạn hoặc điều kiện']].forEach(([key,label]) => {
      const td = tr.insertCell(), input = document.createElement('input'); input.value = row[key]; input.placeholder = 'Chưa rõ'; input.setAttribute('aria-label', `${label} ${i+1}`);
      input.addEventListener('change', () => { history.push(copy(rows)); row[key] = input.value.trim(); row.edited = true; invalidate(); render(); }); td.append(input);
    });
    const td = tr.insertCell(), details = document.createElement('details'), summary = document.createElement('summary'), source = document.createElement('p'), state = document.createElement('p');
    summary.textContent = 'Xem nguồn'; source.textContent = row.source.map(n => lines[n]).join(' '); state.className = 'state';
    state.textContent = row.edited ? 'Đã sửa thủ công; cần người điều phối kiểm tra.' : row.uncertain ? 'Có căn cứ về công việc và điều kiện; ngày bắt đầu và deadline chưa rõ.' : 'Có căn cứ; thời hạn là dự kiến.';
    details.append(summary, source); td.append(details,state);
  }); root.append(table);
  const selected = $('task').value; $('task').replaceChildren(); rows.forEach((r,i) => { const option = document.createElement('option'); option.value = i; option.textContent = r.work || `Công việc ${i+1}`; $('task').append(option); });
  if (selected && Number(selected) < rows.length) $('task').value = selected;
}
$('generate').addEventListener('click', () => {
  if (rows.length && !confirm('Tạo lại bảng sẽ thay thế các chỉnh sửa hiện tại. Tiếp tục?')) return;
  history.push(copy(rows)); rows = [
    {work:'Thiết kế giao diện trang đăng nhập', owner:'Lan', due:'Dự kiến trước ngày 10/12', source:[0]},
    {work:'Xây dựng API đăng nhập', owner:'Minh', due:'Deadline dự kiến ngày 12/12', source:[1]},
    {work:'Kiểm tra tích hợp frontend và backend', owner:'Hùng', due:'Sau khi hai phần hoàn thành; ngày bắt đầu và deadline chưa rõ', source:[2,4], uncertain:true}
  ]; invalidate(); render();
});
$('undo').addEventListener('click', () => { if (!history.length) { $('status').textContent = 'Không có thay đổi để hoàn tác.'; return; } rows = history.pop(); invalidate(); render(); });
$('preview').addEventListener('click', () => {
  if (!rows.length) { $('status').textContent = 'Hãy tạo bảng trước.'; return; }
  previewText = rows.map(r => `• ${r.work || 'Chưa rõ công việc'} — ${r.owner || 'Chưa rõ người phụ trách'} — ${r.due || 'Chưa rõ thời hạn / điều kiện'}`).join('\n');
  $('message').textContent = `DANH SÁCH CÔNG VIỆC\n${previewText}\n\nThông tin chưa rõ cần tiếp tục xác nhận.`;
  $('reviewed').checked = false; $('send').disabled = true;
});
$('reviewed').addEventListener('change', () => { $('send').disabled = !previewText || !$('reviewed').checked; });
$('send').addEventListener('click', () => {
  if (!previewText || !$('reviewed').checked) return;
  $('sent').textContent = $('fail').checked ? 'Gửi thất bại (mô phỏng). Có thể thử lại.' : 'Gửi thành công (mô phỏng); không có tin nhắn thật.';
  if (!$('fail').checked) $('send').disabled = true;
});
$('schedule').addEventListener('click', () => {
  if (!rows.length || !$('when').value || !$('deadline').value || !$('deadlineConfirmed').checked) { $('reminder').textContent = 'Chọn công việc, nhập thời hạn, thời gian nhắc và xác nhận thời hạn.'; return; }
  if ($('when').value >= $('deadline').value) { $('reminder').textContent = 'Thời gian nhắc phải trước thời hạn đã xác nhận.'; return; }
  reminder = {task: rows[Number($('task').value)].work, when: $('when').value};
  $('reminder').textContent = `Đã đặt lịch mô phỏng: ${reminder.task} — ${reminder.when.replace('T',' ')}. Không có thông báo thật.`;
});
$('pause').addEventListener('click', () => { $('reminder').textContent = reminder ? `Đã tạm dừng nhắc mô phỏng: ${reminder.task}.` : 'Chưa có lịch nhắc để tạm dừng.'; });
$('task').addEventListener('change', () => { $('deadlineConfirmed').checked = false; $('deadline').value = ''; });
$('deadline').addEventListener('change', () => { $('deadlineConfirmed').checked = false; });
render();

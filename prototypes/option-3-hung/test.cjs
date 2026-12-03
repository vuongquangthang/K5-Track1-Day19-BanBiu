// Lightweight DOM harness: exercises the prototype's event handlers without a browser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
class Element {
  constructor(tag='div') { this.tag=tag; this.children=[]; this.listeners={}; this.value=''; this.checked=false; this.disabled=false; this.textContent=''; }
  append(...items) { this.children.push(...items); if (this.tag==='select' && this.children.length===1) this.value=this.children[0].value; }
  replaceChildren(...items) { this.children=[]; this.append(...items); if (!items.length && this.tag==='select') this.value=''; }
  setAttribute() {}
  addEventListener(name,fn) { this.listeners[name]=fn; }
  fire(name) { if (this.listeners[name]) this.listeners[name](); }
  createTHead() { const e=new Element('thead'); this.append(e); return e; }
  createTBody() { const e=new Element('tbody'); this.append(e); return e; }
  insertRow() { const e=new Element('tr'); this.append(e); return e; }
  insertCell() { const e=new Element('td'); this.append(e); return e; }
}
const ids=['notes','table','task','message','reviewed','send','status','generate','undo','preview','fail','sent','when','deadline','deadlineConfirmed','schedule','reminder','pause'];
const elements=Object.fromEntries(ids.map(id => [id,new Element(id==='task'?'select':'div')]));
const context={document:{getElementById:id=>elements[id],createElement:tag=>new Element(tag)},confirm:()=>true};
vm.runInNewContext(fs.readFileSync(__dirname+'/app.js','utf8'),context);
const click=id=>elements[id].fire('click');
const rows=()=>elements.table.children[0].children[1].children;
const val=(i,j)=>rows()[i].children[j].children[0].value;
click('generate');
assert.equal(rows().length,3);
assert.equal(val(0,1),'Lan'); assert.match(val(0,2),/Dự kiến trước ngày 10\/12/);
assert.equal(val(1,1),'Minh'); assert.match(val(1,2),/dự kiến ngày 12\/12/);
assert.match(val(2,2),/Sau khi hai phần hoàn thành/); assert.match(val(2,2),/ngày bắt đầu và deadline chưa rõ/);
assert.ok(!rows().some(r=>r.children[1].children[0].value==='Nhóm trưởng'));
const field=rows()[0].children[0].children[0]; field.value='Sửa nội dung'; field.fire('change'); assert.equal(val(0,0),'Sửa nội dung'); click('undo'); assert.equal(val(0,0),'Thiết kế giao diện trang đăng nhập');
click('preview'); assert.equal(elements.send.disabled,true); assert.match(elements.message.textContent,/deadline chưa rõ/);
elements.reviewed.checked=true; elements.reviewed.fire('change'); assert.equal(elements.send.disabled,false); elements.fail.checked=true; click('send'); assert.match(elements.sent.textContent,/thất bại/);
elements.fail.checked=false; click('send'); assert.match(elements.sent.textContent,/thành công.*mô phỏng/);
elements.when.value='2026-12-09T10:00'; click('schedule'); assert.match(elements.reminder.textContent,/xác nhận/);
elements.deadline.value='2026-12-08T10:00'; elements.deadlineConfirmed.checked=true; click('schedule'); assert.match(elements.reminder.textContent,/phải trước/);
elements.deadline.value='2026-12-10T10:00'; click('schedule'); assert.match(elements.reminder.textContent,/Đã đặt lịch mô phỏng/); click('pause'); assert.match(elements.reminder.textContent,/tạm dừng/);
elements.when.value='2026-12-08T09:00'; click('schedule'); assert.match(elements.reminder.textContent,/2026-12-08 09:00/);
console.log('PASS: 6 fixture scenarios, preview and confirmation, send failure/success, reminder schedule/pause/reschedule, edit and undo.');

// Lightweight DOM harness: extracts and exercises the <script> inside option-1.html without external packages.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

class ClassList {
  constructor(initial = []) {
    this.set = new Set(initial);
  }
  add(...names) {
    names.forEach(n => this.set.add(n));
  }
  remove(...names) {
    names.forEach(n => this.set.delete(n));
  }
  toggle(name, force) {
    if (force === undefined) {
      if (this.set.has(name)) this.set.delete(name);
      else this.set.add(name);
      return;
    }
    if (force) this.set.add(name);
    else this.set.delete(name);
  }
  contains(name) {
    return this.set.has(name);
  }
}

class MockElement {
  constructor(id = "", dataset = {}, initialClasses = []) {
    this.id = id;
    this.dataset = dataset;
    this.classList = new ClassList(initialClasses);
    this._innerHTML = "";
    this.textContent = "";
    this.value = "";
    this.disabled = false;
    this.style = {};
    this.listeners = {};
  }
  get className() {
    return Array.from(this.classList.set).join(" ");
  }
  set className(val) {
    this.classList.set = new Set(String(val).split(/\s+/).filter(Boolean));
  }
  get innerHTML() {
    return this._innerHTML;
  }
  set innerHTML(html) {
    this._innerHTML = String(html);
    if (this.id === "draftTableBody") {
      syncDynamicInputs(this._innerHTML);
    }
  }
  addEventListener(event, fn) {
    this.listeners[event] = fn;
  }
  click() {
    if (this.disabled) return;
    if (this.listeners.click) this.listeners.click();
  }
  focus() {}
  select() {}
}

const staticIds = [
  "screen1", "screen2", "screen3",
  "commonNotesScreen1", "referenceNotes", "draftTableBody", "monitoringBox",
  "previewAlert", "previewTableBody", "feedbackSummaryBox", "confirmedBanner", "copyFeedbackBox",
  "btnReset", "btnAnalyze", "btnUndo", "btnAddManual", "btnBackTo1", "btnToPreview",
  "btnBackTo2", "btnUndoScreen3", "btnCopyList", "btnConfirmFinal",
  "manualModal", "mTask", "mAssignee", "mDeadline", "mDep", "btnCancelManual", "btnSaveManual"
];

const elements = Object.fromEntries(
  staticIds.map(id => [
    id,
    new MockElement(id, {}, ["screen2", "screen3", "confirmedBanner", "copyFeedbackBox", "manualModal"].includes(id) ? ["hidden"] : [])
  ])
);

const stepElements = [
  new MockElement("", { step: "1" }, ["step", "active"]),
  new MockElement("", { step: "2" }, ["step"]),
  new MockElement("", { step: "3" }, ["step"])
];

const dynamicElements = {};
function syncDynamicInputs(html) {
  Object.keys(dynamicElements).forEach(k => delete dynamicElements[k]);
  const inputRegex = /<(?:input|select)\b[^>]*\bid="([^"]+)"[^>]*>/g;
  let m;
  while ((m = inputRegex.exec(html)) !== null) {
    const tag = m[0];
    const id = m[1];
    const valMatch = tag.match(/\bvalue="([^"]*)"/);
    const el = new MockElement(id);
    el.value = valMatch ? valMatch[1] : "";
    dynamicElements[id] = el;
  }
}

let copiedText = null;
const context = {
  document: {
    getElementById(id) {
      if (elements[id]) return elements[id];
      if (dynamicElements[id]) return dynamicElements[id];
      elements[id] = new MockElement(id);
      return elements[id];
    },
    querySelectorAll(selector) {
      if (selector === "#stepIndicator .step") return stepElements;
      return [];
    },
    createElement() {
      return new MockElement();
    },
    body: {
      appendChild() {},
      removeChild() {}
    },
    execCommand(cmd) {
      if (cmd === "copy") return true;
      return false;
    }
  },
  isSecureContext: true,
  navigator: {
    clipboard: {
      writeText(text) {
        copiedText = text;
        return Promise.resolve();
      }
    }
  },
  console,
  Date,
  Promise,
  setTimeout
};
context.window = context;

const html = fs.readFileSync(path.join(__dirname, "option-1.html"), "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, "Expected inline <script> in option-1.html");

vm.runInNewContext(match[1], context);

async function runTests() {
  // 1. Initial Screen 1 & 5 shared fixture items
  assert.equal(elements.screen1.classList.contains("hidden"), false);
  assert.equal(elements.screen2.classList.contains("hidden"), true);
  assert.match(elements.commonNotesScreen1.innerHTML, /Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10\/12\./);
  assert.match(elements.commonNotesScreen1.innerHTML, /Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12\/12\./);
  assert.match(elements.commonNotesScreen1.innerHTML, /Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành\./);
  assert.match(elements.commonNotesScreen1.innerHTML, /Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần\./);
  assert.match(elements.commonNotesScreen1.innerHTML, /Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp\./);

  // 2. Navigate to Screen 2: verify 3 tasks + separated monitoring note (no fabricated Mâu thuẫn)
  elements.btnAnalyze.click();
  assert.equal(elements.screen1.classList.contains("hidden"), true);
  assert.equal(elements.screen2.classList.contains("hidden"), false);
  assert.match(elements.draftTableBody.innerHTML, /Lan/);
  assert.match(elements.draftTableBody.innerHTML, /Minh/);
  assert.match(elements.draftTableBody.innerHTML, /Hùng/);
  assert.match(elements.draftTableBody.innerHTML, /Chưa rõ/);
  assert.doesNotMatch(elements.draftTableBody.innerHTML, /badge-err">Mâu thuẫn/);
  assert.match(elements.monitoringBox.innerHTML, /Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần\./);

  // 3. Multi-source highlight for Hùng (Đoạn 3 & Đoạn 5)
  context.highlightSource("Đoạn 3, Đoạn 5");
  const highlightedMatches = elements.referenceNotes.innerHTML.match(/note-line highlighted/g) || [];
  assert.equal(highlightedMatches.length, 2, "Expected both Đoạn 3 and Đoạn 5 to be highlighted");
  assert.match(elements.referenceNotes.innerHTML, /note-line highlighted"><span class="note-id">\[Đoạn 3\]/);
  assert.match(elements.referenceNotes.innerHTML, /note-line highlighted"><span class="note-id">\[Đoạn 5\]/);

  // 4. Decision (Accept / Reject / Toggle), Edit + Undo, Flag Wrong, Toggle Monitoring
  context.setDecision("t1", "accepted");
  assert.match(elements.draftTableBody.innerHTML, /Đã chấp nhận/);
  assert.equal(elements.btnUndo.disabled, false);

  context.startEdit("t3");
  assert.ok(dynamicElements["edit-task-t3"], "Expected edit inputs for t3");
  dynamicElements["edit-task-t3"].value = "Kiểm tra tích hợp frontend và backend";
  dynamicElements["edit-dep-t3"].value = "Sau khi Lan và Minh hoàn thành";
  dynamicElements["edit-assignee-t3"].value = "Hùng";
  dynamicElements["edit-deadline-t3"].value = "Thứ Hai tuần sau (đã chốt)";
  dynamicElements["edit-status-t3"].value = "Có căn cứ";
  context.saveEdit("t3");
  assert.match(elements.draftTableBody.innerHTML, /Thứ Hai tuần sau \(đã chốt\)/);

  // Undo edit on t3
  elements.btnUndo.click();
  assert.match(elements.draftTableBody.innerHTML, /Chưa rõ \(chưa thống nhất ngày bắt đầu; chưa nêu deadline\)/);

  // Cancel edit keeps original values
  context.startEdit("t2");
  assert.ok(dynamicElements["edit-task-t2"]);
  context.cancelEdit();
  assert.equal(dynamicElements["edit-task-t2"], undefined);

  // Flag AI wrong + hide monitoring
  context.toggleWrong("t2");
  context.toggleMonitoring();
  assert.match(elements.monitoringBox.innerHTML, /Hiện lại ghi chú/);
  context.toggleMonitoring();
  assert.match(elements.monitoringBox.innerHTML, /Ẩn ghi chú này/);

  // 5. Manual Add modal: ignore empty task, add valid task
  elements.btnAddManual.click();
  assert.equal(elements.manualModal.classList.contains("hidden"), false);
  elements.mTask.value = "   ";
  elements.btnSaveManual.click();
  assert.equal(elements.manualModal.classList.contains("hidden"), false, "Empty task must not close modal");

  elements.mTask.value = "Chuẩn bị dữ liệu test đăng nhập";
  elements.mAssignee.value = "Lan";
  elements.mDeadline.value = "09/12";
  elements.mDep.value = "";
  elements.btnSaveManual.click();
  assert.equal(elements.manualModal.classList.contains("hidden"), true);
  assert.match(elements.draftTableBody.innerHTML, /Chuẩn bị dữ liệu test đăng nhập/);

  // Reject manual task and verify Screen 3 excludes it
  const manualIdMatch = elements.draftTableBody.innerHTML.match(/setDecision\('(m-\d+)',\s*'accepted'\)/);
  assert.ok(manualIdMatch, "Expected manually added task ID in draft table");
  context.setDecision(manualIdMatch[1], "rejected");

  elements.btnToPreview.click();
  assert.equal(elements.screen3.classList.contains("hidden"), false);
  assert.doesNotMatch(elements.previewTableBody.innerHTML, /Chuẩn bị dữ liệu test đăng nhập/);
  assert.match(elements.previewAlert.innerHTML, /Hiện còn <strong>1<\/strong> nhiệm vụ/);
  assert.match(elements.feedbackSummaryBox.innerHTML, /Số mục người dùng đánh dấu AI trích xuất sai: <strong>1<\/strong>/);

  // 6. Copy plain text list + Confirm draft + Undo on Screen 3
  elements.btnCopyList.click();
  await new Promise(r => setTimeout(r, 0));
  assert.ok(copiedText, "Expected clipboard text to be written");
  assert.match(copiedText, /\[Lan\] Thiết kế giao diện trang đăng nhập/);
  assert.match(copiedText, /\[Hùng\] Kiểm tra tích hợp frontend và backend/);
  assert.match(copiedText, /Theo dõi tiến độ: Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần\./);
  assert.equal(elements.copyFeedbackBox.classList.contains("hidden"), false);

  elements.btnConfirmFinal.click();
  assert.equal(elements.confirmedBanner.classList.contains("hidden"), false);
  elements.btnUndoScreen3.click();
  assert.equal(elements.confirmedBanner.classList.contains("hidden"), true);

  // 7. Reset returns cleanly to Screen 1 & clears copy banner
  elements.btnReset.click();
  assert.equal(elements.screen1.classList.contains("hidden"), false);
  assert.equal(elements.copyFeedbackBox.classList.contains("hidden"), true);
  assert.equal(elements.btnUndo.disabled, true);

  console.log("PASS: Option 1 fixture (5 items), multi-source highlight, Edit/Undo, Manual Add, Screen 3 Preview, Copy Text, Confirm, and Reset.");
}

runTests().catch(err => {
  console.error(err);
  process.exit(1);
});

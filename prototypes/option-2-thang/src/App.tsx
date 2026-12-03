import { useEffect, useState } from 'react';
import { Check, FileText, ListTodo, Plus } from 'lucide-react';
import { AICheckerPanel } from './components/AICheckerPanel';
import { TaskForm } from './components/TaskForm';
import { TaskList } from './components/TaskList';
import { MEETING_NOTES_FIXTURE, MEETING_TITLE } from './data/meetingFixture';
import { AIFinding, FeedbackRating, TaskItem } from './types';
import { runSimulatedAICheck } from './utils/aiChecker';

const STORAGE_KEY = 'banbiu_option2_tasks_v1';

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TaskItem[]) : [];
    } catch {
      return [];
    }
  });

  const [editingTask, setEditingTask] = useState<TaskItem | null>(null);
  const [isComposerOpen, setIsComposerOpen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? (JSON.parse(saved) as TaskItem[]) : [];
      return parsed.length === 0;
    } catch {
      return true;
    }
  });
  const [findings, setFindings] = useState<AIFinding[]>([]);
  const [hasChecked, setHasChecked] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isStale, setIsStale] = useState(false);
  const [highlightedNotes, setHighlightedNotes] = useState<number[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore storage quota errors
    }
  }, [tasks]);

  function handleSaveTask(data: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) {
    const now = new Date().toISOString();
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id ? { ...t, ...data, updatedAt: now } : t
        )
      );
      setEditingTask(null);
      setIsComposerOpen(false);
    } else {
      const newTask: TaskItem = {
        ...data,
        id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: now,
        updatedAt: now,
      };
      setTasks((prev) => [...prev, newTask]);
    }
    if (hasChecked) setIsStale(true);
  }

  function handleDeleteTask(taskId: string) {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    setFindings((prev) => prev.filter((f) => f.taskId !== taskId));
    if (editingTask?.id === taskId) {
      setEditingTask(null);
      setIsComposerOpen(false);
    }
    if (hasChecked) setIsStale(true);
  }

  function handleRunCheck() {
    if (tasks.length === 0) return;
    setIsChecking(true);
    setTimeout(() => {
      const results = runSimulatedAICheck(tasks);
      setFindings(results);
      setHasChecked(true);
      setIsStale(false);
      setIsChecking(false);
    }, 300);
  }

  function handleStartEdit(task: TaskItem) {
    setEditingTask(task);
    setIsComposerOpen(true);
  }

  function handleEditFromFinding(taskId: string) {
    const found = tasks.find((t) => t.id === taskId);
    if (found) {
      handleStartEdit(found);
    }
  }

  function handleResolveFinding(findingId: string) {
    setFindings((prev) =>
      prev.map((f) => (f.id === findingId ? { ...f, resolution: 'resolved' } : f))
    );
  }

  function handleIgnoreFinding(findingId: string) {
    setFindings((prev) =>
      prev.map((f) => (f.id === findingId ? { ...f, resolution: 'ignored' } : f))
    );
  }

  function handleApplySuggestion(finding: AIFinding) {
    if (!finding.suggestedPatch) return;
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((t) =>
        t.id === finding.taskId
          ? { ...t, ...finding.suggestedPatch, updatedAt: now }
          : t
      )
    );
    setFindings((prev) =>
      prev.map((f) => (f.id === finding.id ? { ...f, resolution: 'resolved' } : f))
    );
  }

  function handleFeedback(
    findingId: string,
    rating: FeedbackRating,
    comment?: string
  ) {
    setFindings((prev) =>
      prev.map((f) =>
        f.id === findingId
          ? { ...f, feedbackRating: rating, feedbackComment: comment }
          : f
      )
    );
  }

  const activeWarningsCount = findings.filter(
    (f) => f.verdict !== 'Có căn cứ' && f.resolution === 'pending'
  ).length;

  const step1Done = tasks.length > 0;
  const step2Done = hasChecked && !isStale;
  const step3Done = hasChecked && activeWarningsCount === 0 && !isStale;

  return (
    <div className="workbench">
      <header className="topbar">
        <div className="topbar-row">
          <div className="brand-group">
            <span className="brand-mark">B</span>
            <h1 className="brand-title">BanBiu</h1>
            <div className="meeting-context">
              <span>Cuộc họp:</span>
              <strong>{MEETING_TITLE}</strong>
            </div>
          </div>
          <span className="role-pill">
            Option 2 · Bạn tự tạo việc, AI chỉ kiểm tra khi được yêu cầu
          </span>
        </div>

        <div className="flow-strip" aria-label="Quy trình làm việc Option 2">
          <div className={`flow-step ${step1Done ? 'is-done' : 'is-active'}`}>
            <span className="step-num">
              {step1Done ? <Check size={13} strokeWidth={2} /> : '1'}
            </span>
            <div>
              <p className="step-title">Xem Meeting Notes gốc</p>
              <p className="step-desc">5 ghi chú tham chiếu ở cột trái</p>
            </div>
          </div>

          <div
            className={`flow-step ${
              step2Done ? 'is-done' : tasks.length > 0 || !step1Done ? 'is-active' : ''
            }`}
          >
            <span className="step-num">
              {step2Done ? <Check size={13} strokeWidth={2} /> : '2'}
            </span>
            <div>
              <p className="step-title">
                Tự tạo danh sách việc ({tasks.length})
              </p>
              <p className="step-desc">Bạn chủ động nhập, sửa hoặc xóa</p>
            </div>
          </div>

          <div
            className={`flow-step ${
              step3Done ? 'is-done' : hasChecked ? 'is-active' : ''
            }`}
          >
            <span className="step-num">
              {step3Done ? <Check size={13} strokeWidth={2} /> : '3'}
            </span>
            <div>
              <p className="step-title">
                Kiểm tra bằng AI{' '}
                {hasChecked ? `(${activeWarningsCount} cảnh báo)` : '(Chưa chạy)'}
              </p>
              <p className="step-desc">Rà soát điểm mơ hồ và tự quyết định sửa</p>
            </div>
          </div>
        </div>
      </header>

      <main className="workspace-grid">
        <section className="pane pane-sticky" aria-label="Meeting Notes gốc">
          <div className="pane-header">
            <div>
              <h2 className="pane-title">
                <FileText size={16} strokeWidth={1.5} />
                1. Meeting Notes gốc
              </h2>
              <p className="pane-subtitle">
                Nguồn đối chiếu khi tạo và kiểm tra công việc
              </p>
            </div>
          </div>

          <ol className="notes-list">
            {MEETING_NOTES_FIXTURE.map((note) => {
              const isHighlighted = highlightedNotes.includes(note.id);
              return (
                <li
                  key={note.id}
                  className={`note-item ${isHighlighted ? 'is-highlighted' : ''}`}
                >
                  <span className="note-index">#{note.id}</span>
                  <span>{note.text}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="pane" aria-label="Danh sách công việc của bạn">
          <div className="pane-header">
            <div>
              <h2 className="pane-title">
                <ListTodo size={16} strokeWidth={1.5} />
                2. Công việc của bạn ({tasks.length})
              </h2>
              <p className="pane-subtitle">
                Mọi chỉnh sửa đều do bạn chủ động thực hiện
              </p>
            </div>
            {!isComposerOpen && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setEditingTask(null);
                  setIsComposerOpen(true);
                }}
              >
                <Plus size={15} strokeWidth={1.5} />
                Thêm công việc
              </button>
            )}
          </div>

          {isComposerOpen && (
            <TaskForm
              editingTask={editingTask}
              onSave={handleSaveTask}
              onCancel={() => {
                setEditingTask(null);
                setIsComposerOpen(false);
              }}
            />
          )}

          <TaskList
            tasks={tasks}
            editingTaskId={editingTask?.id}
            findings={findings}
            onEdit={handleStartEdit}
            onDelete={handleDeleteTask}
          />
        </section>

        <AICheckerPanel
          tasks={tasks}
          findings={findings}
          hasChecked={hasChecked}
          isChecking={isChecking}
          isStale={isStale}
          onRunCheck={handleRunCheck}
          onEditTask={handleEditFromFinding}
          onResolveFinding={handleResolveFinding}
          onIgnoreFinding={handleIgnoreFinding}
          onApplySuggestion={handleApplySuggestion}
          onFeedback={handleFeedback}
          onHoverNotes={setHighlightedNotes}
        />
      </main>
    </div>
  );
}

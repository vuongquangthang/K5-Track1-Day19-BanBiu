import React, { useEffect, useState } from 'react';
import { Plus, Save, X } from 'lucide-react';
import { SCENARIO_PRESETS } from '../data/meetingFixture';
import { TaskItem, TaskStatus } from '../types';

interface TaskFormProps {
  editingTask: TaskItem | null;
  onSave: (data: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

const STATUS_OPTIONS: TaskStatus[] = [
  'Chưa bắt đầu',
  'Đang thực hiện',
  'Chờ điều kiện',
  'Hoàn thành',
];

export const TaskForm: React.FC<TaskFormProps> = ({
  editingTask,
  onSave,
  onCancel,
}) => {
  const [title, setTitle] = useState('');
  const [assignee, setAssignee] = useState('');
  const [startDate, setStartDate] = useState('');
  const [deadline, setDeadline] = useState('');
  const [conditionOrNote, setConditionOrNote] = useState('');
  const [status, setStatus] = useState<TaskStatus>('Chưa bắt đầu');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setAssignee(editingTask.assignee);
      setStartDate(editingTask.startDate);
      setDeadline(editingTask.deadline);
      setConditionOrNote(editingTask.conditionOrNote);
      setStatus(editingTask.status);
      setError('');
    } else {
      resetForm();
    }
  }, [editingTask]);

  function resetForm() {
    setTitle('');
    setAssignee('');
    setStartDate('');
    setDeadline('');
    setConditionOrNote('');
    setStatus('Chưa bắt đầu');
    setError('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Vui lòng nhập tên nhiệm vụ.');
      return;
    }

    onSave({
      title: title.trim(),
      assignee: assignee.trim(),
      startDate: startDate.trim(),
      deadline: deadline.trim(),
      conditionOrNote: conditionOrNote.trim(),
      status,
    });

    if (!editingTask) {
      resetForm();
    }
  }

  function applyPreset(presetId: string) {
    const preset = SCENARIO_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setTitle(preset.task.title);
    setAssignee(preset.task.assignee);
    setStartDate(preset.task.startDate);
    setDeadline(preset.task.deadline);
    setConditionOrNote(preset.task.conditionOrNote);
    setStatus(preset.task.status);
    setError('');
  }

  return (
    <div className="task-composer">
      <div className="composer-title">
        <span>{editingTask ? 'Đang chỉnh sửa công việc' : 'Nhập công việc mới'}</span>
        {editingTask && (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={onCancel}
            aria-label="Đóng khung chỉnh sửa"
          >
            <X size={14} strokeWidth={1.5} />
            Hủy
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group full">
            <label className="form-label" htmlFor="task-title">
              Tên nhiệm vụ *
            </label>
            <input
              id="task-title"
              className="form-input"
              type="text"
              placeholder="Ví dụ: Thiết kế giao diện trang đăng nhập"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError('');
              }}
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-assignee">
              Người phụ trách
            </label>
            <input
              id="task-assignee"
              className="form-input"
              type="text"
              placeholder="Lan, Minh, Hùng, Nhóm trưởng"
              value={assignee}
              onChange={(e) => setAssignee(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-status">
              Trạng thái
            </label>
            <select
              id="task-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-start">
              Ngày bắt đầu (nếu có)
            </label>
            <input
              id="task-start"
              className="form-input"
              type="text"
              placeholder="Để trống nếu chưa chốt"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-deadline">
              Deadline
            </label>
            <input
              id="task-deadline"
              className="form-input"
              type="text"
              placeholder="Trước ngày 10/12, Dự kiến 12/12..."
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="form-group full">
            <label className="form-label" htmlFor="task-note">
              Điều kiện thực hiện / Ghi chú
            </label>
            <textarea
              id="task-note"
              className="form-textarea"
              rows={2}
              placeholder="Ví dụ: Sau khi hai phần hoàn thành"
              value={conditionOrNote}
              onChange={(e) => setConditionOrNote(e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingTask ? <Save size={15} strokeWidth={1.5} /> : <Plus size={15} strokeWidth={1.5} />}
            {editingTask ? 'Lưu thay đổi' : 'Thêm vào danh sách'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Đóng
          </button>
        </div>
      </form>

      {!editingTask && (
        <div className="preset-drawer">
          <span className="preset-label">
            Hoặc điền nhanh dữ liệu mẫu cho 6 tình huống (bạn vẫn bấm Thêm để đưa vào danh sách):
          </span>
          <div className="preset-pills">
            {SCENARIO_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                className="preset-pill"
                title={preset.description}
                onClick={() => applyPreset(preset.id)}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

import React from 'react';
import { Calendar, Clock, Edit2, Trash2, User } from 'lucide-react';
import { AIFinding, TaskItem } from '../types';

interface TaskListProps {
  tasks: TaskItem[];
  editingTaskId?: string | null;
  findings: AIFinding[];
  onEdit: (task: TaskItem) => void;
  onDelete: (taskId: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  editingTaskId,
  findings,
  onEdit,
  onDelete,
}) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-guide">
        <strong>Danh sách công việc đang trống</strong>
        Đọc 5 mục Meeting Notes ở cột bên trái, sau đó tự nhập công việc vào khung phía trên. Khi xong, nhấn “Kiểm tra bằng AI” ở cột bên phải để rà soát.
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => {
        const taskWarnings = findings.filter(
          (f) => f.taskId === task.id && f.resolution === 'pending' && f.verdict !== 'Có căn cứ'
        );
        const taskGrounded = findings.filter(
          (f) => f.taskId === task.id && f.verdict === 'Có căn cứ'
        );

        return (
          <div
            key={task.id}
            className={`task-card ${taskWarnings.length > 0 ? 'has-warning' : ''} ${
              editingTaskId === task.id ? 'is-editing' : ''
            }`}
          >
            <div className="task-top">
              <h3 className="task-title">{task.title}</h3>
              <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn btn-ghost"
                  title="Chỉnh sửa công việc"
                  aria-label={`Chỉnh sửa công việc ${task.title}`}
                  onClick={() => onEdit(task)}
                >
                  <Edit2 size={14} strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  title="Xóa công việc"
                  aria-label={`Xóa công việc ${task.title}`}
                  onClick={() => onDelete(task.id)}
                >
                  <Trash2 size={14} strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="task-details">
              <div className="task-detail-row">
                <User size={13} strokeWidth={1.5} />
                <span>{task.assignee || <em>Chưa xác định người</em>}</span>
              </div>
              <div className="task-detail-row">
                <Clock size={13} strokeWidth={1.5} />
                <span>Deadline: {task.deadline || <em>Trống</em>}</span>
              </div>
              {task.startDate && (
                <div className="task-detail-row">
                  <Calendar size={13} strokeWidth={1.5} />
                  <span>Bắt đầu: {task.startDate}</span>
                </div>
              )}
            </div>

            {task.conditionOrNote && (
              <div className="task-note">
                <strong>Điều kiện / Ghi chú:</strong> {task.conditionOrNote}
              </div>
            )}

            <div className="task-footer">
              <span className="status-chip">{task.status}</span>
              {taskWarnings.length > 0 ? (
                <span className="verdict-badge verdict-unclear">
                  {taskWarnings.length} điểm cần xem xét
                </span>
              ) : taskGrounded.length > 0 ? (
                <span className="verdict-badge verdict-grounded">Có căn cứ</span>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

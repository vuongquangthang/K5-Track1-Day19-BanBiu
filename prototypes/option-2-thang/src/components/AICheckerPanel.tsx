import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Edit2,
  EyeOff,
  HelpCircle,
  Loader2,
  RefreshCw,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { AIFinding, FeedbackRating, TaskItem } from '../types';

interface AICheckerPanelProps {
  tasks: TaskItem[];
  findings: AIFinding[];
  hasChecked: boolean;
  isChecking: boolean;
  isStale: boolean;
  onRunCheck: () => void;
  onEditTask: (taskId: string) => void;
  onResolveFinding: (findingId: string) => void;
  onIgnoreFinding: (findingId: string) => void;
  onApplySuggestion: (finding: AIFinding) => void;
  onFeedback: (findingId: string, rating: FeedbackRating, comment?: string) => void;
  onHoverNotes: (noteIds: number[]) => void;
}

export const AICheckerPanel: React.FC<AICheckerPanelProps> = ({
  tasks,
  findings,
  hasChecked,
  isChecking,
  isStale,
  onRunCheck,
  onEditTask,
  onResolveFinding,
  onIgnoreFinding,
  onApplySuggestion,
  onFeedback,
  onHoverNotes,
}) => {
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  function renderVerdictBadge(verdict: AIFinding['verdict']) {
    if (verdict === 'Có căn cứ') {
      return (
        <span className="verdict-badge verdict-grounded">
          <CheckCircle2 size={13} strokeWidth={1.5} />
          Có căn cứ
        </span>
      );
    }
    if (verdict === 'Chưa rõ') {
      return (
        <span className="verdict-badge verdict-unclear">
          <HelpCircle size={13} strokeWidth={1.5} />
          Chưa rõ
        </span>
      );
    }
    return (
      <span className="verdict-badge verdict-contradiction">
        <AlertTriangle size={13} strokeWidth={1.5} />
        Mâu thuẫn
      </span>
    );
  }

  return (
    <section className="pane pane-sticky">
      <div className="pane-header">
        <div>
          <h2 className="pane-title">
            <Sparkles size={16} strokeWidth={1.5} />
            3. Kiểm tra bằng AI
          </h2>
          <p className="pane-subtitle">
            Đối chiếu danh sách của bạn với Meeting Notes gốc
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          disabled={tasks.length === 0 || isChecking}
          onClick={onRunCheck}
        >
          {isChecking ? (
            <>
              <Loader2 size={15} strokeWidth={1.5} className="spin" />
              Đang kiểm tra
            </>
          ) : hasChecked ? (
            <>
              <RefreshCw size={15} strokeWidth={1.5} />
              Kiểm tra lại
            </>
          ) : (
            <>
              <Sparkles size={15} strokeWidth={1.5} />
              Kiểm tra bằng AI
            </>
          )}
        </button>
      </div>

      <div className="ai-rule-box">
        <strong>Nguyên tắc Option 2:</strong> AI Checker mô phỏng (rule-based) chỉ chạy khi bạn nhấn nút, không tự tạo việc và không tự sửa dữ liệu gốc.
      </div>

      {isStale && hasChecked && (
        <div
          className="ai-rule-box"
          style={{
            background: 'var(--warning-bg)',
            borderColor: 'var(--warning-border)',
            color: 'var(--warning)',
          }}
        >
          Danh sách công việc vừa thay đổi. Nhấn <strong>Kiểm tra lại</strong> để cập nhật kết quả đối chiếu.
        </div>
      )}

      <div aria-live="polite">
        {!hasChecked ? (
          <div className="empty-guide">
            <strong>{tasks.length === 0 ? 'Chờ tạo công việc' : 'Sẵn sàng kiểm tra'}</strong>
            {tasks.length === 0
              ? 'Sau khi bạn tự thêm ít nhất 1 công việc ở cột giữa, nút “Kiểm tra bằng AI” sẽ sẵn sàng.'
              : `Bạn đã tạo ${tasks.length} công việc. Nhấn “Kiểm tra bằng AI” ở góc trên để phát hiện thông tin thiếu, mơ hồ hoặc mâu thuẫn.`}
          </div>
        ) : findings.length === 0 ? (
          <div className="empty-guide">Không có kết quả kiểm tra nào.</div>
        ) : (
          <div className="task-list">
            {findings.map((finding) => {
              const isWarning = finding.verdict !== 'Có căn cứ';
              return (
                <div
                  key={finding.id}
                  className={`finding-card ${
                    finding.resolution === 'ignored'
                      ? 'is-ignored'
                      : finding.resolution === 'resolved'
                      ? 'is-resolved'
                      : ''
                  }`}
                  onMouseEnter={() => onHoverNotes(finding.sourceNoteIds)}
                  onMouseLeave={() => onHoverNotes([])}
                >
                  <div className="task-top">
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600 }}>
                        {finding.taskTitle}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>
                        Trường: <strong>{finding.field}</strong>
                      </div>
                    </div>
                    {renderVerdictBadge(finding.verdict)}
                  </div>

                  <div style={{ fontSize: 13 }}>{finding.reason}</div>

                  {finding.sourceQuotes.length > 0 && (
                    <div className="finding-source">
                      <strong>Nguồn đối chiếu (rê chuột để làm nổi bật ở cột trái):</strong>
                      {finding.sourceQuotes.map((q, idx) => (
                        <div key={idx} style={{ marginTop: 3 }}>
                          {q}
                        </div>
                      ))}
                    </div>
                  )}

                  {finding.suggestion && finding.resolution === 'pending' && (
                    <div className="finding-suggestion">
                      <span>
                        <strong>Đề xuất (do bạn quyết định):</strong> {finding.suggestion}
                      </span>
                      {finding.suggestedPatch && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onApplySuggestion(finding)}
                        >
                          Áp dụng gợi ý
                        </button>
                      )}
                    </div>
                  )}

                  {isWarning && (
                    <div className="finding-controls">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => onEditTask(finding.taskId)}
                      >
                        <Edit2 size={13} strokeWidth={1.5} />
                        Tự sửa
                      </button>
                      {finding.resolution !== 'resolved' && (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => onResolveFinding(finding.id)}
                        >
                          <CheckCircle2 size={13} strokeWidth={1.5} />
                          Đã xử lý
                        </button>
                      )}
                      {finding.resolution !== 'ignored' && (
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          onClick={() => onIgnoreFinding(finding.id)}
                        >
                          <EyeOff size={13} strokeWidth={1.5} />
                          Bỏ qua
                        </button>
                      )}
                    </div>
                  )}

                  <div className="feedback-row">
                    <span>Phản hồi:</span>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        finding.feedbackRating === 'helpful' ? 'btn-primary' : 'btn-ghost'
                      }`}
                      onClick={() =>
                        onFeedback(finding.id, 'helpful', commentInputs[finding.id])
                      }
                    >
                      <ThumbsUp size={12} strokeWidth={1.5} />
                      Đúng
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${
                        finding.feedbackRating === 'inappropriate' ? 'btn-primary' : 'btn-ghost'
                      }`}
                      onClick={() =>
                        onFeedback(finding.id, 'inappropriate', commentInputs[finding.id])
                      }
                    >
                      <ThumbsDown size={12} strokeWidth={1.5} />
                      Chưa phù hợp
                    </button>
                    <input
                      type="text"
                      className="form-input"
                      style={{ padding: '4px 8px', fontSize: 12, flex: 1, minWidth: 120 }}
                      placeholder="Ghi chú thêm..."
                      value={commentInputs[finding.id] ?? finding.feedbackComment ?? ''}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({
                          ...prev,
                          [finding.id]: e.target.value,
                        }))
                      }
                      onBlur={() => {
                        if (finding.feedbackRating) {
                          onFeedback(
                            finding.id,
                            finding.feedbackRating,
                            commentInputs[finding.id]
                          );
                        }
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

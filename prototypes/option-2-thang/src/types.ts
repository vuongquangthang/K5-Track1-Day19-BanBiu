export type TaskStatus = 'Chưa bắt đầu' | 'Đang thực hiện' | 'Chờ điều kiện' | 'Hoàn thành';

export interface TaskItem {
  id: string;
  title: string;
  assignee: string;
  startDate: string;
  deadline: string;
  conditionOrNote: string;
  status: TaskStatus;
  createdAt: string;
  updatedAt: string;
}

export type FindingVerdict = 'Có căn cứ' | 'Chưa rõ' | 'Mâu thuẫn';

export type WarningResolution = 'pending' | 'resolved' | 'ignored';

export type FeedbackRating = 'helpful' | 'inappropriate' | null;

export interface AIFinding {
  id: string;
  taskId: string;
  taskTitle: string;
  field: string;
  verdict: FindingVerdict;
  reason: string;
  sourceNoteIds: number[];
  sourceQuotes: string[];
  suggestion?: string;
  suggestedPatch?: Partial<Pick<TaskItem, 'title' | 'assignee' | 'startDate' | 'deadline' | 'conditionOrNote'>>;
  resolution: WarningResolution;
  feedbackRating: FeedbackRating;
  feedbackComment?: string;
}

export interface MeetingNoteItem {
  id: number;
  text: string;
}

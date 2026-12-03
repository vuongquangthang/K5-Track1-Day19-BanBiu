import { MeetingNoteItem, TaskItem } from '../types';

export const MEETING_TITLE = 'Nhóm phát triển website';

export const MEETING_NOTES_FIXTURE: MeetingNoteItem[] = [
  {
    id: 1,
    text: 'Lan phụ trách thiết kế giao diện trang đăng nhập, dự kiến hoàn thành trước ngày 10/12.',
  },
  {
    id: 2,
    text: 'Minh phụ trách xây dựng API đăng nhập, deadline dự kiến ngày 12/12.',
  },
  {
    id: 3,
    text: 'Hùng kiểm tra tích hợp frontend và backend sau khi hai phần hoàn thành.',
  },
  {
    id: 4,
    text: 'Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần.',
  },
  {
    id: 5,
    text: 'Chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp.',
  },
];

export interface ScenarioPreset {
  id: string;
  label: string;
  description: string;
  task: Omit<TaskItem, 'id' | 'createdAt' | 'updatedAt'>;
}

export const SCENARIO_PRESETS: ScenarioPreset[] = [
  {
    id: 'scenario-1',
    label: 'TH1: Lan (Đúng chuẩn)',
    description: 'Thiết kế giao diện trang đăng nhập – Lan – Trước ngày 10/12',
    task: {
      title: 'Thiết kế giao diện trang đăng nhập',
      assignee: 'Lan',
      startDate: '',
      deadline: 'Trước ngày 10/12',
      conditionOrNote: 'Dự kiến hoàn thành trước ngày 10/12',
      status: 'Đang thực hiện',
    },
  },
  {
    id: 'scenario-2',
    label: 'TH2: Minh (Deadline dự kiến)',
    description: 'Xây dựng API đăng nhập – Minh – Dự kiến ngày 12/12',
    task: {
      title: 'Xây dựng API đăng nhập',
      assignee: 'Minh',
      startDate: '',
      deadline: 'Dự kiến ngày 12/12',
      conditionOrNote: '',
      status: 'Đang thực hiện',
    },
  },
  {
    id: 'scenario-3',
    label: 'TH3: Hùng (Theo điều kiện)',
    description: 'Kiểm tra tích hợp frontend/backend – Hùng – Sau khi hai phần hoàn thành',
    task: {
      title: 'Kiểm tra tích hợp frontend/backend',
      assignee: 'Hùng',
      startDate: '',
      deadline: '',
      conditionOrNote: 'Sau khi hai phần hoàn thành',
      status: 'Chờ điều kiện',
    },
  },
  {
    id: 'scenario-4',
    label: 'TH4: Nhóm trưởng (Cuối tuần)',
    description: 'Kiểm tra tiến độ vào cuối tuần – Nhóm trưởng',
    task: {
      title: 'Kiểm tra tiến độ vào cuối tuần',
      assignee: 'Nhóm trưởng',
      startDate: '',
      deadline: 'Cuối tuần',
      conditionOrNote: '',
      status: 'Chưa bắt đầu',
    },
  },
  {
    id: 'scenario-5',
    label: 'TH5: Hùng (Thiếu thông tin)',
    description: 'Kiểm tra tích hợp frontend/backend – Hùng – Trống ngày bắt đầu & deadline',
    task: {
      title: 'Kiểm tra tích hợp frontend/backend',
      assignee: 'Hùng',
      startDate: '',
      deadline: '',
      conditionOrNote: '',
      status: 'Chưa bắt đầu',
    },
  },
  {
    id: 'scenario-6',
    label: 'TH6: Hùng (Suy diễn ngày 11/12 – 15/12)',
    description: 'Kiểm thử tích hợp frontend/backend – Hùng – Bắt đầu 11/12, Deadline 15/12',
    task: {
      title: 'Kiểm thử tích hợp frontend/backend',
      assignee: 'Hùng',
      startDate: '11/12',
      deadline: '15/12',
      conditionOrNote: '',
      status: 'Chưa bắt đầu',
    },
  },
];

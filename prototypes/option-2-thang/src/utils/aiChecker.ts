import { MEETING_NOTES_FIXTURE } from '../data/meetingFixture';
import { AIFinding, TaskItem } from '../types';

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function makeFinding(
  task: TaskItem,
  field: string,
  verdict: AIFinding['verdict'],
  reason: string,
  noteIds: number[],
  suggestion?: string,
  suggestedPatch?: AIFinding['suggestedPatch']
): AIFinding {
  const quotes = noteIds
    .map((id) => {
      const note = MEETING_NOTES_FIXTURE.find((n) => n.id === id);
      return note ? `[Mục ${note.id}] ${note.text}` : '';
    })
    .filter(Boolean);

  return {
    id: `${task.id}-${field}-${Math.random().toString(36).slice(2, 7)}`,
    taskId: task.id,
    taskTitle: task.title || '(Chưa đặt tên nhiệm vụ)',
    field,
    verdict,
    reason,
    sourceNoteIds: noteIds,
    sourceQuotes: quotes,
    suggestion,
    suggestedPatch,
    resolution: 'pending',
    feedbackRating: null,
  };
}

/**
 * Simulated Rule-Based AI Checker (Mô phỏng AI kiểm tra theo Meeting Notes).
 * Chỉ chạy khi người dùng chủ động nhấn "Kiểm tra bằng AI".
 * Không tự động sửa dữ liệu gốc của người dùng.
 */
export function runSimulatedAICheck(tasks: TaskItem[]): AIFinding[] {
  const findings: AIFinding[] = [];

  for (const task of tasks) {
    const titleNorm = normalize(task.title);
    const assigneeNorm = normalize(task.assignee);
    const deadlineNorm = normalize(task.deadline);
    const startNorm = normalize(task.startDate);
    const condNorm = normalize(task.conditionOrNote);

    // 1. Kiểm tra mô tả nhiệm vụ cơ bản
    if (!titleNorm || titleNorm.length < 5) {
      findings.push(
        makeFinding(
          task,
          'Tên nhiệm vụ',
          'Chưa rõ',
          'Tên nhiệm vụ quá ngắn hoặc bị bỏ trống, chưa thể đối chiếu rõ ràng với nội dung cuộc họp.',
          [1, 2, 3, 4],
          'Nhập tên nhiệm vụ cụ thể hơn dựa trên các đầu việc trong Meeting Notes.'
        )
      );
      continue;
    }

    // 2. Kiểm tra người phụ trách bị bỏ trống
    if (!assigneeNorm) {
      findings.push(
        makeFinding(
          task,
          'Người phụ trách',
          'Chưa rõ',
          'Chưa xác định người phụ trách cho nhiệm vụ này.',
          [1, 2, 3, 4],
          'Xác định rõ người phụ trách theo Meeting Notes (Lan, Minh, Hùng hoặc Nhóm trưởng).'
        )
      );
    }

    // Phân loại nhiệm vụ dựa trên nội dung Meeting Notes
    const isLanTask =
      titleNorm.includes('giao dien') ||
      titleNorm.includes('dang nhap') && titleNorm.includes('thiet ke') ||
      assigneeNorm === 'lan';

    const isMinhTask =
      titleNorm.includes('api') ||
      (titleNorm.includes('xay dung') && titleNorm.includes('dang nhap')) ||
      assigneeNorm === 'minh';

    const isHungTask =
      titleNorm.includes('tich hop') ||
      titleNorm.includes('kiem thu') ||
      (titleNorm.includes('kiem tra') && (titleNorm.includes('frontend') || titleNorm.includes('backend'))) ||
      assigneeNorm === 'hung';

    const isLeadTask =
      titleNorm.includes('tien do') ||
      titleNorm.includes('cuoi tuan') ||
      assigneeNorm.includes('nhom truong');

    // Tình huống 1: Lan – Thiết kế giao diện trang đăng nhập
    if (isLanTask && !isMinhTask && !isHungTask) {
      if (assigneeNorm && assigneeNorm !== 'lan') {
        findings.push(
          makeFinding(
            task,
            'Người phụ trách',
            'Mâu thuẫn',
            `Meeting Notes ghi nhận Lan phụ trách thiết kế giao diện trang đăng nhập, không phải "${task.assignee}".`,
            [1],
            'Đề xuất cập nhật người phụ trách thành "Lan".',
            { assignee: 'Lan' }
          )
        );
      }

      if (!deadlineNorm) {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Chưa rõ',
            'Nhiệm vụ chưa có deadline. Meeting Notes có đề cập mốc dự kiến hoàn thành trước ngày 10/12.',
            [1],
            'Đề xuất giữ nguyên cách diễn đạt: "Trước ngày 10/12".',
            { deadline: 'Trước ngày 10/12' }
          )
        );
      } else if (deadlineNorm === '10/12' || deadlineNorm === 'ngay 10/12') {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Mâu thuẫn',
            'Meeting Notes ghi "dự kiến hoàn thành trước ngày 10/12", không phải đúng "ngày 10/12".',
            [1],
            'Giữ nguyên cách diễn đạt "Trước ngày 10/12" (dự kiến) để tránh hiểu nhầm.',
            { deadline: 'Trước ngày 10/12' }
          )
        );
      } else if (deadlineNorm.includes('truoc') && deadlineNorm.includes('10/12')) {
        findings.push(
          makeFinding(
            task,
            'Deadline & Phạm vi',
            'Có căn cứ',
            'Nội dung nhiệm vụ, người phụ trách (Lan) và deadline ("Trước ngày 10/12") phù hợp với Meeting Notes.',
            [1]
          )
        );
      } else {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Chưa rõ',
            `Deadline "${task.deadline}" chưa khớp với mốc "trước ngày 10/12" trong Meeting Notes.`,
            [1],
            'Đối chiếu lại với nhóm hoặc dùng mốc "Trước ngày 10/12".',
            { deadline: 'Trước ngày 10/12' }
          )
        );
      }
      continue;
    }

    // Tình huống 2: Minh – Xây dựng API đăng nhập
    if (isMinhTask) {
      if (assigneeNorm && assigneeNorm !== 'minh') {
        findings.push(
          makeFinding(
            task,
            'Người phụ trách',
            'Mâu thuẫn',
            `Meeting Notes ghi nhận Minh phụ trách xây dựng API đăng nhập, không phải "${task.assignee}".`,
            [2],
            'Đề xuất cập nhật người phụ trách thành "Minh".',
            { assignee: 'Minh' }
          )
        );
      }

      if (!deadlineNorm) {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Chưa rõ',
            'Nhiệm vụ chưa có deadline. Meeting Notes ghi deadline dự kiến ngày 12/12.',
            [2],
            'Đề xuất ghi rõ tính chất dự kiến: "Dự kiến ngày 12/12".',
            { deadline: 'Dự kiến ngày 12/12' }
          )
        );
      } else if (deadlineNorm.includes('12/12') && !deadlineNorm.includes('du kien')) {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Chưa rõ',
            'Meeting Notes ghi "deadline dự kiến ngày 12/12". Việc ghi "12/12" có thể làm hiểu nhầm là deadline đã chốt cứng.',
            [2],
            'Giữ nguyên tính chất dự kiến: "Dự kiến ngày 12/12".',
            { deadline: 'Dự kiến ngày 12/12' }
          )
        );
      } else if (deadlineNorm.includes('12/12') && deadlineNorm.includes('du kien')) {
        findings.push(
          makeFinding(
            task,
            'Deadline & Phạm vi',
            'Có căn cứ',
            'Nội dung nhiệm vụ, người phụ trách (Minh) và deadline ("Dự kiến ngày 12/12") phù hợp với Meeting Notes và giữ đúng tính chất dự kiến.',
            [2]
          )
        );
      } else {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Mâu thuẫn',
            `Deadline "${task.deadline}" không khớp với "deadline dự kiến ngày 12/12" trong Meeting Notes.`,
            [2],
            'Đề xuất cập nhật thành "Dự kiến ngày 12/12".',
            { deadline: 'Dự kiến ngày 12/12' }
          )
        );
      }
      continue;
    }

    // Tình huống 3, 5, 6: Hùng – Kiểm tra tích hợp frontend và backend
    if (isHungTask) {
      if (assigneeNorm && assigneeNorm !== 'hung') {
        findings.push(
          makeFinding(
            task,
            'Người phụ trách',
            'Mâu thuẫn',
            `Meeting Notes ghi nhận Hùng kiểm tra tích hợp frontend và backend, không phải "${task.assignee}".`,
            [3],
            'Đề xuất cập nhật người phụ trách thành "Hùng".',
            { assignee: 'Hùng' }
          )
        );
      }

      if (startNorm) {
        findings.push(
          makeFinding(
            task,
            'Ngày bắt đầu',
            'Mâu thuẫn',
            `Bạn đã nhập ngày bắt đầu "${task.startDate}", nhưng Meeting Notes chỉ nêu Hùng kiểm thử "sau khi hai phần hoàn thành" và "chưa thống nhất chính xác ngày Hùng bắt đầu kiểm thử tích hợp".`,
            [3, 5],
            'Xóa ngày bắt đầu cụ thể và ghi điều kiện: "Sau khi hai phần hoàn thành".',
            { startDate: '', conditionOrNote: 'Sau khi hai phần hoàn thành' }
          )
        );
      }

      if (deadlineNorm) {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Mâu thuẫn',
            `Deadline "${task.deadline}" chưa có căn cứ trong Meeting Notes. Cuộc họp chưa thống nhất ngày bắt đầu hay deadline cho việc kiểm thử tích hợp của Hùng.`,
            [3, 5],
            'Để trống deadline hoặc ghi chú cần xác nhận sau khi frontend & backend hoàn thành.',
            { deadline: '' }
          )
        );
      }

      if (!startNorm && !deadlineNorm) {
        const hasCondition = condNorm.includes('sau khi') || condNorm.includes('hoan thanh');
        if (hasCondition) {
          findings.push(
            makeFinding(
              task,
              'Điều kiện thực hiện',
              'Có căn cứ',
              'Nhiệm vụ của Hùng đã ghi nhận đúng điều kiện "sau khi hai phần hoàn thành" và không tự suy diễn ngày bắt đầu hay deadline.',
              [3, 5]
            )
          );
        } else {
          findings.push(
            makeFinding(
              task,
              'Ngày bắt đầu & Deadline',
              'Chưa rõ',
              'Nhiệm vụ đang bỏ trống ngày bắt đầu, deadline và chưa ghi rõ điều kiện thực hiện. Meeting Notes chưa thống nhất ngày cụ thể nhưng có điều kiện "sau khi hai phần hoàn thành".',
              [3, 5],
              'Không tự đặt ngày cụ thể; đề xuất bổ sung điều kiện "Sau khi hai phần hoàn thành".',
              { conditionOrNote: 'Sau khi hai phần hoàn thành' }
            )
          );
        }
      }
      continue;
    }

    // Tình huống 4: Nhóm trưởng – Kiểm tra tiến độ cuối tuần
    if (isLeadTask) {
      if (assigneeNorm && (assigneeNorm === 'lan' || assigneeNorm === 'minh' || assigneeNorm === 'hung')) {
        findings.push(
          makeFinding(
            task,
            'Người phụ trách',
            'Mâu thuẫn',
            `Meeting Notes nêu "Nhóm trưởng sẽ kiểm tra tiến độ vào cuối tuần", không phải giao cho ${task.assignee}.`,
            [4],
            'Đề xuất cập nhật người phụ trách thành "Nhóm trưởng".',
            { assignee: 'Nhóm trưởng' }
          )
        );
      } else if (assigneeNorm.includes('nhom truong')) {
        findings.push(
          makeFinding(
            task,
            'Phạm vi & Người phụ trách',
            'Có căn cứ',
            'Nhiệm vụ kiểm tra tiến độ vào cuối tuần được gán đúng cho Nhóm trưởng theo Meeting Notes.',
            [4]
          )
        );
      }

      if (!deadlineNorm) {
        findings.push(
          makeFinding(
            task,
            'Deadline',
            'Chưa rõ',
            'Chưa ghi thời điểm kiểm tra. Meeting Notes có nêu mốc "vào cuối tuần".',
            [4],
            'Đề xuất bổ sung thời điểm "Cuối tuần".',
            { deadline: 'Cuối tuần' }
          )
        );
      }
      continue;
    }

    // Nhiệm vụ ngoài 5 nội dung Meeting Notes
    findings.push(
      makeFinding(
        task,
        'Nội dung nhiệm vụ',
        'Chưa rõ',
        `Nhiệm vụ "${task.title}" chưa tìm thấy cơ sở trực tiếp trong 5 mục Meeting Notes hiện có.`,
        [1, 2, 3, 4, 5],
        'Kiểm tra lại xem nhiệm vụ này có phát sinh ngoài biên bản cuộc họp hay cần làm rõ thêm với nhóm.'
      )
    );
  }

  return findings;
}

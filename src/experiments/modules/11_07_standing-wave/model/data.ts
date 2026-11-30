import type { ExperimentModuleMeta, ExperimentPhaseDefinition } from '../../../core/types'

export const moduleMeta: ExperimentModuleMeta = {
  sourceCode: '11_07', slug: 'standing-wave', grade: 11, chapterSlug: 'song',
  topic: 'Sóng', title: "Sóng dừng trên dây và ống khí",
  description: "Khảo sát điều kiện cộng hưởng, nút và bụng sóng.", accent: 'teal',
}

export const modulePhases = [
  { id: 'intro', label: '1. Giới thiệu', title: 'Giới thiệu' },
  { id: 'preparation', label: '2. Chuẩn bị', title: 'Chuẩn bị' },
  { id: 'practice', label: '3. Thực hành', title: 'Thực hành' },
  { id: 'conclusion', label: '4. Kết luận', title: 'Kết luận' },
  { id: 'quiz', label: '5. Luyện tập', title: 'Luyện tập' },
  { id: 'report', label: '6. Báo cáo', title: 'Báo cáo' },
] as const satisfies readonly ExperimentPhaseDefinition[]

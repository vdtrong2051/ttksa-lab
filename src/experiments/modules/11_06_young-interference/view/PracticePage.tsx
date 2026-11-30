import ExperimentPracticeWorkspace from '../../../core/ExperimentPracticeWorkspace'
import ExperimentPracticeDock from '../../../core/ExperimentPracticeDock'
import { useYoungInterferenceSession } from '../context'
export default function PracticePage() {
  const { controller, navigation } = useYoungInterferenceSession()
  return <ExperimentPracticeWorkspace toolbar={null} dock={
    <ExperimentPracticeDock status="GĐ1 · Kiểm thử" statusTone="neutral"
      metrics={[{ id: 'diagnostic', label: 'State', value: String(controller.state.diagnosticCount) }]}
      actions={[
        { id: 'previous', label: 'Chuẩn bị', onClick: navigation.previous },
        { id: 'record', label: 'Ghi giá trị kiểm thử', onClick: controller.recordDiagnostic },
        { id: 'next', label: 'Kết luận', primary: true, onClick: navigation.next },
      ]} />
  } />
}

import { useYoungInterferenceSession } from '../context'
export default function FoundationPhase({ title }: { title: string }) {
  const { controller, navigation } = useYoungInterferenceSession()
  return <section className="wave-gd1-phase">
    <h2>{title} – kiểm thử nền tảng</h2>
    <p>GĐ1: chưa tích hợp nội dung thí nghiệm, UI hoặc mô hình 3D từ ZIP.</p>
    <p>Giá trị kiểm thử phiên: <strong>{controller.state.diagnosticCount}</strong> (không phải số liệu vật lý).</p>
    <div className="wave-gd1-actions">
      <button type="button" className="experiment-lab-button" disabled={!navigation.canGoPrevious} onClick={navigation.previous}>Bước trước</button>
      <button type="button" className="experiment-lab-button" disabled={!navigation.canGoNext} onClick={navigation.next}>Bước tiếp</button>
    </div>
  </section>
}

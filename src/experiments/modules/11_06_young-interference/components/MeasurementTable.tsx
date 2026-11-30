import type { Observation } from '../model/types'
import {modeLabels} from '../model/constants'
export default function MeasurementTable({rows}:{rows:Observation[]}){
  if(!rows.length)return <p>Chưa có phép đo. Hãy chọn hai vân sáng trong phần Thực hành.</p>
  return <div className="yi-table-wrap"><table className="yi-table">
    <thead><tr><th>Nguồn</th><th>a (mm)</th><th>D (m)</th><th>λ (nm)</th><th>x₁ / x₂ (mm)</th><th>N</th><th>i đo (mm)</th><th>i LT (mm)</th><th>Lệch (%)</th></tr></thead>
    <tbody>{rows.map((r,index)=><tr key={index}>
      <td>{modeLabels[r.mode]}</td><td>{r.a}</td><td>{r.D}</td><td>{r.wavelengths[r.channel]}</td>
      <td>{r.first.toFixed(2)} / {r.second.toFixed(2)}</td><td>{r.intervals}</td>
      <td>{r.measured.toFixed(3)}</td><td>{r.predicted.toFixed(3)}</td><td>{r.errorPercent.toFixed(1)}</td>
    </tr>)}</tbody>
  </table></div>
}

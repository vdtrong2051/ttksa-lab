import {useYoungInterferenceSession} from '../context'
import {modeLabels} from '../model/constants'
import {wavelengthToRGB,rgbToHex,getColorName,measure,whiteProbe} from '../model/physics'
import type {LightMode} from '../model/types'
import Analyzer from '../components/Analyzer'
import MeasurementTable from '../components/MeasurementTable'

interface RangeProps {
  name:string; label:string; value:number; min:number; max:number; step:number; unit:string
  onChange:(value:number)=>void
}
function Range({name,label,value,min,max,step,unit,onChange}:RangeProps){
  return <div className="yi-range">
    <label htmlFor={name}>{label}</label><output>{value} {unit}</output>
    <input id={name} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(Number(e.target.value))}/>
  </div>
}
export default function PracticePage(){
  const {controller:c,navigation,attachPractice}=useYoungInterferenceSession()
  const {cfg,optics,profile,probe,first,second,intervals,channel,rows,patch}=c
  const nm=[cfg.lambda1,cfg.lambda2,cfg.lambda3].slice(0,cfg.mode==='single'?1:cfg.mode==='double'?2:3)
  const observation=first!==null&&second!==null?measure(cfg,first,second,intervals,channel):null
  const brightWhite=cfg.mode==='white'&&cfg.isPowerOn?whiteProbe(cfg,probe):[]
  const measuring=cfg.isPowerOn&&cfg.mode!=='white'
  const step=!cfg.isPowerOn?1:cfg.mode==='white'?2:first===null?2:second===null?3:4
  const guide = !cfg.isPowerOn
    ? 'Bật nguồn sáng bằng nút bên dưới hoặc công tắc trên thiết bị.'
    : cfg.mode==='white'
      ? 'Quan sát vân trung tâm và màu sắc hai phía. Muốn đo khoảng vân, chọn một, hai hoặc ba màu.'
      : first===null
        ? 'Di chuyển đầu dò đến tâm một vân sáng, sau đó đánh dấu vị trí 1.'
        : second===null
          ? 'Di chuyển đầu dò đến tâm một vân sáng khác cùng màu, đánh dấu vị trí 2.'
          : 'Đếm số khoảng giữa hai vân đã chọn, rồi ghi kết quả.'
  const whiteText = probe===0 ? 'O: mọi bước sóng cùng bậc 0.'
    : `Tại đầu dò: ${brightWhite.length} bước sóng có cực đại giao thoa lý thuyết. ` +
      brightWhite.slice(0,5).map(n=>`${n.toFixed(0)} nm`).join(' · ') + (brightWhite.length>5?' …':'')
  const orderText = `Bậc vân x/i: ${optics.spacings.map((i,j)=>`λ${j+1}: ${(probe/i).toFixed(2)}`).join(' · ')}`
  return <div className="yi-practice" ref={attachPractice}>
    <div className="yi-left">
      <div className="yi-scene-overlay">
        <div className="yi-scene-top">
          <div className="yi-hud"><small>Mô hình thiết bị</small><strong>{cfg.isPowerOn?'Nguồn đang bật':'Nguồn đang tắt'}</strong><small>Khe Young • Màn E</small></div>
          <button onClick={c.resetView}>Đặt lại góc nhìn</button>
        </div>
        <div className="yi-scene-bottom"><p>Kéo vùng trống để xoay • Cuộn để thu phóng</p></div>
      </div>
      <section className="yi-diagram">
        <header><h3>Màn quan sát và thước đo</h3><p>Di chuyển chuột hoặc dùng thanh đầu dò. Vạch xanh là vị trí đang đọc; vạch vàng đứt là vân trùng lý thuyết.</p></header>
        {cfg.mode!=='white'&&cfg.mode!=='single'&&<div className="yi-legend">{nm.map((n,i)=><span key={i} style={{color:rgbToHex(wavelengthToRGB(n))}}>λ{i+1} = {n} nm</span>)}<span>Dải dưới: tổng hợp</span></div>}
        <Analyzer profile={profile} width={cfg.viewWidthMm} probe={probe} onProbe={c.setProbe}
          markers={cfg.showMarkers} coincidence={optics.coincidence} first={first} second={second} power={cfg.isPowerOn}/>
        {cfg.isPowerOn&&<p>{cfg.mode==='white'?whiteText:orderText}</p>}
        <div className="yi-probe-buttons">
          <button disabled={!measuring} onClick={()=>{c.setFirst(probe);c.setSecond(null)}}>Đánh dấu vị trí 1</button>
          <button disabled={!measuring||first===null} onClick={()=>c.setSecond(probe)}>Đánh dấu vị trí 2</button>
          <button onClick={c.clearMarks}>Xóa dấu</button>
        </div>
        <p>Vị trí 1: {first===null?'—':`${first.toFixed(2)} mm`} · Vị trí 2: {second===null?'—':`${second.toFixed(2)} mm`}</p>
      </section>
      <section className="yi-observations"><h3>Kết quả đã ghi ({rows.length})</h3><MeasurementTable rows={rows}/></section>
    </div>
    <aside className="yi-controls">
      <header><h2>Giao thoa ánh sáng</h2><p>Đo khoảng vân bằng hai vị trí trên màn.</p></header>
      <div className="yi-steps">{['Bật nguồn','Chọn vân 1','Chọn vân 2','Ghi kết quả'].map((s,i)=><span key={s} aria-current={step===i+1?'step':undefined}>{i+1}. {s}</span>)}</div>
      <div className="yi-guide"><strong>Bước {step}</strong><p>{guide}</p></div>
      <section className="yi-card">
        <button className="yi-primary" onClick={c.togglePower}>{cfg.isPowerOn?'Tắt nguồn sáng':'Bật nguồn sáng'}</button>
        <label htmlFor="yi-mode">Loại ánh sáng</label>
        <select id="yi-mode" value={cfg.mode} onChange={e=>patch({mode:e.target.value as LightMode})}>
          {Object.entries(modeLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}
        </select>
        {cfg.mode!=='white'&&nm.map((n,i)=><div key={i} className="yi-wavelength">
          <Range name={`yi-lambda-${i}`} label={`Bước sóng ${i+1} · ${getColorName(n)}`} value={n} min={380} max={760} step={5} unit="nm"
            onChange={value=>patch(i===0?{lambda1:value}:i===1?{lambda2:value}:{lambda3:value})}/>
          <span style={{background:rgbToHex(wavelengthToRGB(n))}}/>
        </div>)}
      </section>
      <section className="yi-card">
        <strong>Thông số thí nghiệm</strong>
        <Range name="yi-a" label="Khoảng cách hai khe (a)" value={cfg.a} min={.1} max={2} step={.05} unit="mm" onChange={a=>patch({a})}/>
        <Range name="yi-D" label="Từ khe đến màn (D)" value={cfg.D} min={.5} max={3} step={.1} unit="m" onChange={D=>patch({D})}/>
        <details><summary>Tùy chỉnh màn quan sát</summary>
          <Range name="yi-width" label="Bề rộng màn" value={cfg.viewWidthMm} min={6} max={60} step={2} unit="mm" onChange={viewWidthMm=>patch({viewWidthMm})}/>
          <label className="yi-check"><input type="checkbox" checked={cfg.showMarkers} onChange={e=>patch({showMarkers:e.target.checked})}/> Hiện mốc O và vân trùng</label>
          <label className="yi-check"><input type="checkbox" checked={cfg.showDiffraction} onChange={e=>patch({showDiffraction:e.target.checked})}/> Hiện ảnh hưởng nhiễu xạ khe hẹp</label>
          <small>Mô hình khe rộng b = a/8. Thu hẹp màn quan sát khi các vân quá sát nhau.</small>
        </details>
      </section>
      <section className="yi-card">
        <strong>Ghi phép đo khoảng vân</strong>
        {cfg.mode==='white'?<p>Ánh sáng trắng: bề rộng phổ bậc 1 theo lý thuyết là {optics.whiteWidth.toFixed(3)} mm.</p>:<>
          <label htmlFor="yi-channel">Dải màu đang đo</label>
          <select id="yi-channel" value={channel} onChange={e=>{c.setChannel(Number(e.target.value));c.clearMarks()}}>{nm.map((n,i)=><option key={i} value={i}>λ{i+1} = {n} nm</option>)}</select>
          <label htmlFor="yi-intervals">Số khoảng giữa hai vân (N)</label>
          <input id="yi-intervals" type="number" min={1} max={100} step={1} value={intervals} onChange={e=>c.setIntervals(Number(e.target.value))}/>
          <p>Ví dụ: hai vân sáng liên tiếp có N = 1; năm vân liên tiếp có N = 4.</p>
          {observation&&<p className="yi-result">i đo = {observation.measured.toFixed(3)} mm</p>}
          <button className="yi-primary" disabled={!observation||rows.length>=20} onClick={c.record}>Ghi kết quả</button>
          <details><summary>Đối chiếu với lý thuyết</summary>
            {optics.spacings.map((i,j)=><p key={j}>i{j+1} = {i.toFixed(3)} mm</p>)}
            {optics.coincidence!==null&&<p>Khoảng vân trùng chung: {optics.coincidence.toFixed(3)} mm</p>}
            {optics.pairs.map(p=><p key={p.label}>Vân trùng cặp {p.label}: {p.value.toFixed(3)} mm</p>)}
          </details>
        </>}
        <p role="status">{rows.length>=20?'Bảng đã đủ 20 phép đo. Xuất báo cáo trước khi xóa.':c.message}</p>
        <button disabled={rows.length===0} onClick={()=>{if(window.confirm('Xóa toàn bộ số liệu đã lưu?'))c.clearRows()}}>Xóa số liệu đã lưu</button>
      </section>
      <footer><button onClick={navigation.previous}>Chuẩn bị</button><button className="yi-primary" onClick={navigation.next}>Kết luận</button></footer>
    </aside>
  </div>
}

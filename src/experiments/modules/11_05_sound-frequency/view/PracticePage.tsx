import { Hammer, Volume2, VolumeX, Power, Pause, Play, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react'
import { useSoundFrequencySession } from '../context'
import { FORK_OPTIONS } from '../model/constants'

export default function PracticePage() {
  const {controller:c,navigation,setScopeCanvas}=useSoundFrequencySession()
  const complete=c.trials.length===3
  const recordedCurrent=c.trials.some(t=>t.strikeId===c.strikeCount)
  const validHold=c.isHeld&&c.heldEstimate!==null
  const step=complete?4:!c.strikeCount||recordedCurrent||!c.isPowerOn?1:c.isHeld?3:2
  const canRecord=!complete&&c.isPowerOn&&validHold&&!recordedCurrent
  const guidance=complete?'Đã đủ 3 lần đo. Xem giá trị trung bình rồi sang Kết luận.':step===1?'Chọn âm thoa và gõ để tạo sóng âm.':step===2?'Quan sát sóng, rồi giữ dạng sóng trước khi âm yếu dần.':validHold?'Đọc chu kì T, tần số f và ghi kết quả vào bảng.':'Sóng chưa rõ. Về điều kiện chuẩn và gõ lại.' 
  return (
    <div className="sf-practice">
      <div className="sf-left">
        <section className="sf-scene-overlay" aria-label="Mô hình thí nghiệm 3D">
          <div className="sf-scene-top">
            <div className="sf-scene-info"><span>Tần số ghi trên âm thoa (tham chiếu)</span><strong>{c.fork.label}</strong><small>Micro cách âm thoa {c.distanceCm} cm</small></div>
            <div className="sf-scene-switches">
              <button type="button" onClick={c.resetView}><RotateCcw size={16}/> Đặt lại góc nhìn</button>
              <button type="button" aria-pressed={c.soundEnabled} onClick={()=>c.setSoundEnabled(!c.soundEnabled)}>{c.soundEnabled?<Volume2 size={17}/>:<VolumeX size={17}/>}<span>Loa {c.soundEnabled?'bật':'tắt'}</span></button>
              <button type="button" aria-pressed={c.isPowerOn} onClick={()=>c.setIsPowerOn(!c.isPowerOn)}><Power size={17}/><span>Máy {c.isPowerOn?'bật':'tắt'}</span></button>
            </div>
          </div>
          <div className="sf-scene-bottom">
            <div className="sf-scene-hint">Búa làm âm thoa rung, micro thu âm.<br/><small>Bấm búa hoặc âm thoa để gõ; kéo để xoay, cuộn để phóng to.</small></div>
            <button type="button" className="sf-strike" onClick={c.handleStrike}><Hammer size={20}/> {c.strikeCount?'Gõ lại âm thoa':'Gõ âm thoa'}</button>
          </div>
        </section>
        <section className="sf-scope" aria-label="Dao động kí">
          <div className="sf-scope-display">
            <div className="sf-scope-heading"><strong>Dao động kí</strong><span className={c.isHeld?'sf-scope-held':''}>{!c.isPowerOn?'ĐÃ TẮT':c.isHeld?'ĐANG GIỮ':'ĐANG QUÉT'}</span></div>
            <canvas ref={setScopeCanvas} width={560} height={200} aria-label="Dạng sóng âm thu từ micro" />
            <small className="sf-scope-caption">Trục ngang: thời gian. Trục dọc: điện áp tín hiệu từ micro.</small>
          </div>
          <div className="sf-scope-tools">
            <div className="sf-segments"><span>Thời gian mỗi ô ngang <small>(TIME/DIV · ms)</small></span><div>{[0.5,1,2,5].map(v=><button key={v} type="button" aria-pressed={c.timeDivMs===v} disabled={c.isHeld} onClick={()=>c.setTimeDivMs(v)}>{v}</button>)}</div></div>
            <div className="sf-segments"><span>Điện áp mỗi ô dọc <small>(VOLTS/DIV · V)</small></span><div>{[0.5,1,2].map(v=><button key={v} type="button" aria-pressed={c.voltsDiv===v} onClick={()=>c.setVoltsDiv(v)}>{v}</button>)}</div></div>
            <button type="button" className="sf-hold" aria-pressed={c.isHeld} disabled={!c.isPowerOn||!c.strikeCount} onClick={c.handleToggleHold}>{c.isHeld?<Play size={17}/>:<Pause size={17}/>} {c.isHeld?'Tiếp tục quét':'Giữ dạng sóng (HOLD)'}</button>
          </div>
        </section>
      </div>
      <aside className="sf-controls" aria-label="Điều khiển thí nghiệm">
        <header className="sf-control-header"><span>Thực hành · Bài 10</span><h2>Đo tần số âm</h2><p>Đo ba lần với cùng một âm thoa.</p>
          <div className="sf-steps" aria-label="Tiến trình đo">
            {['Gõ âm thoa','Giữ sóng','Ghi kết quả'].map((label,i)=><div key={label} aria-current={step===i+1?'step':undefined} className={step===i+1?'sf-step-active':step>i+1?'sf-step-done':''}><span>{i+1}</span>{label}</div>)}
          </div>
          <div className="sf-guidance" role="status" aria-live="polite"><strong>{complete?'Hoàn thành':`Lần đo ${c.trials.length+1} · Bước ${step}/3`}</strong><p>{guidance}</p></div>
          {!complete&&(step===1||step===3&&!validHold?<button type="button" className="sf-strike sf-next-action" onClick={c.handleStrike}><Hammer size={17}/> Gõ âm thoa</button>:step===2?<button type="button" className="sf-strike sf-next-action" onClick={c.handleToggleHold}><Pause size={17}/> Giữ dạng sóng (HOLD)</button>:<button type="button" className="sf-strike sf-next-action" disabled={!canRecord} onClick={c.handleRecordTrial}>Ghi kết quả lần {c.trials.length+1}</button>)}
        </header>
        <div className="sf-control-body">
          <section className="sf-control-section">
            <label htmlFor="sf-fork">Chọn âm thoa · Bảng 10.2</label>
            <select id="sf-fork" value={c.selectedForkId} onChange={e=>{if(c.trials.length&&!window.confirm('Đổi âm thoa sẽ xóa các số liệu đang có. Tiếp tục?'))return;c.handleSelectFork(e.target.value)}}>{FORK_OPTIONS.map(f=><option key={f.id} value={f.id}>{f.label}</option>)}</select>
          </section>
          {c.isHeld&&<section className="sf-control-section sf-reading" aria-label="Đọc dạng sóng">
            <h3>Đọc sóng đã giữ</h3>
            {c.heldEstimate?<><div className="sf-reading-values"><div><span>Chu kì T</span><strong>{c.heldEstimate.periodMs.toFixed(2)} ms</strong></div><div><span>Tần số f</span><strong>{c.heldEstimate.frequencyHz.toFixed(1)} Hz</strong></div></div><p>Một chu kì tương ứng khoảng {(c.heldEstimate.periodMs/c.timeDivMs).toFixed(2)} ô ngang. Đổi T sang giây rồi tính f = 1/T (hay 1000/T nếu T tính bằng ms).</p></>:<><p>Sóng quá yếu hoặc quá nhiễu để đọc chu kì. Thử điều kiện chuẩn, sau đó gõ lại.</p><button type="button" className="sf-clear" onClick={c.restoreSettings}>Về điều kiện chuẩn</button></>}
          </section>}
          <section className="sf-control-section sf-measurements">
            <div className="sf-section-head"><h3>Bảng 10.1 · Kết quả đo</h3><span>{c.trials.length}/3</span></div>
            <div className="sf-measure-progress" role="progressbar" aria-label="Số lần đo" aria-valuenow={c.trials.length} aria-valuemin={0} aria-valuemax={3}>{[0,1,2].map(i=><span key={i} className={c.trials.length>i?'sf-measured':''}/>)}</div>
            <div className="sf-table-wrap"><table><thead><tr><th scope="col">Đại lượng</th>{[1,2,3].map(n=><th scope="col" key={n}>{n}</th>)}<th scope="col">TB</th></tr></thead><tbody><tr><th scope="row">T (ms)</th>{[0,1,2].map(i=><td key={i}>{c.trials[i]?.T_ms.toFixed(2)??'—'}</td>)}<td>{c.trials.length?c.avgT_ms.toFixed(2):'—'}</td></tr><tr><th scope="row">f (Hz)</th>{[0,1,2].map(i=><td key={i}>{c.trials[i]?.f_hz.toFixed(1)??'—'}</td>)}<td>{c.trials.length?c.avgF.toFixed(1):'—'}</td></tr></tbody></table></div>
            {complete&&<p className="sf-result">f = {c.avgF.toFixed(1)} ± {c.deltaF.toFixed(1)} Hz</p>}
            <div className="sf-measure-actions"><button type="button" className="sf-record" disabled={!canRecord} onClick={c.handleRecordTrial}>{complete?'Đã đủ 3 lần đo':`Ghi kết quả lần ${c.trials.length+1}`}</button><button type="button" className="sf-clear" disabled={!c.trials.length} onClick={()=>{if(window.confirm('Xóa toàn bộ ba lần đo hiện có?'))c.clearTrials()}} title="Xóa số liệu"><RotateCcw size={16}/> Xóa</button></div>
          </section>
          <details className="sf-control-section sf-advanced">
            <summary>Tùy chỉnh nâng cao</summary><p>Không cần chỉnh khi mới bắt đầu. Thử thay đổi sau khi đã đo được tần số.</p>
            <label className="sf-range-label" htmlFor="sf-distance">Khoảng cách micro <strong>{c.distanceCm} cm</strong></label>
            <input id="sf-distance" type="range" min="5" max="50" step="5" value={c.distanceCm} onChange={e=>c.setDistanceCm(Number(e.target.value))}/>
            <label className="sf-range-label" htmlFor="sf-noise">Nhiễu môi trường <strong>{Math.round(c.noiseLevel*100)}%</strong></label>
            <input id="sf-noise" type="range" min="0" max="0.8" step="0.05" value={c.noiseLevel} onChange={e=>c.setNoiseLevel(Number(e.target.value))}/>
            <button type="button" className="sf-clear" onClick={c.restoreSettings}>Về điều kiện chuẩn</button>
          </details>
          <p className="sf-feedback" role="status" aria-live="polite">{c.feedback||'Chọn âm thoa, sau đó bấm Gõ âm thoa để bắt đầu.'}</p>
        </div>
        <footer className="sf-navigation"><button type="button" onClick={navigation.previous}><ArrowLeft size={16}/> Chuẩn bị</button><button type="button" disabled={!complete} onClick={navigation.next}>Kết luận <ArrowRight size={16}/></button></footer>
      </aside>
    </div>
  )
}

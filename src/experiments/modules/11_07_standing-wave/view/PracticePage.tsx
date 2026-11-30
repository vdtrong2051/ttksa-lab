import { useStandingWaveSession } from '../context';
import { frequencyBounds } from '../model/physics';
import { SYSTEM_LABELS } from '../model/constants';
import type { WaveSystem } from '../model/types';
export default function PracticePage() {
    const { controller: c, navigation: n, attachPractice, attachDiagram } = useStandingWaveSession();
    const { cfg, metrics: m, rows, record, clearRows } = c;
    const { min: minFreq, max: maxFreq } = frequencyBounds(cfg);
    const recorded = rows.some(r => r.system === cfg.system && r.mode === m.modeNumber && r.L === cfg.L && r.v === cfg.v);
        return <div ref={attachPractice} className="sw-practice">
            <div className="sw-left">
                <div className="sw-scene-overlay">
                    <div className="sw-scene-top">
                        <div className="sw-hud">
                            <small>{SYSTEM_LABELS[cfg.system]}</small>
                            <strong>{cfg.f.toFixed(1)} Hz</strong>
                            <span>{m.isResonant ? 'Gần cộng hưởng' : 'Chưa cộng hưởng'}</span>
                        </div>
                        <div className="sw-switches">
                            <button type="button" onClick={c.resetView}>Đặt lại góc nhìn</button>
                            <button type="button" onClick={c.listen}>Nghe âm</button>
                            <button type="button" aria-pressed={!cfg.isPlaying} onClick={() => c.patch({ isPlaying: !cfg.isPlaying })}>{cfg.isPlaying ? 'Tạm dừng' : 'Chạy tiếp'}</button>
                        </div>
                    </div>
                    <div className="sw-scene-bottom">
                        <p> Kéo chuột để xoay, cuộn để thu phóng. <small>Chuyển động đã làm chậm để dễ quan sát.{c.audioStatus ? ' ' + c.audioStatus : ''}</small>
                        </p>
                    </div>
                </div>
                <section className="sw-diagram">
                    <header>
                        <strong>Dạng sóng và vị trí nút, bụng</strong>
                        <small>Đỏ: nút lý thuyết · Vàng: bụng lý thuyết khi gần cộng hưởng</small>
                    </header>
                    <canvas ref={attachDiagram} width={860} height={180} aria-label="Đồ thị li độ sóng dừng"/>
                    <div className="sw-switches">
                        <button type="button" aria-pressed={cfg.showMarkers} onClick={() => c.patch({ showMarkers: !cfg.showMarkers })}>Nút / bụng {cfg.showMarkers ? 'bật' : 'tắt'}</button>
                        <button type="button" aria-pressed={cfg.showEnvelope} onClick={() => c.patch({ showEnvelope: !cfg.showEnvelope })}>Đường bao {cfg.showEnvelope ? 'bật' : 'tắt'}</button>
                        <button type="button" aria-pressed={cfg.slowMo} onClick={() => c.patch({ slowMo: !cfg.slowMo })}>Quay chậm {cfg.slowMo ? 'bật' : 'tắt'}</button>
                    </div>
                </section>
            </div>
            <aside className="sw-controls">
                <header>
                    <small>Thực hành · Sóng dừng</small>
                    <h2>Khảo sát nút và bụng sóng</h2>
                    <p>Thay đổi tần số để quan sát khi nào sóng dừng hình thành.</p>
                </header>
                <section className="sw-card">
                    <strong>1. Chọn đối tượng</strong>
                    <select aria-label="Đối tượng khảo sát" value={cfg.system} onChange={e => c.switchSystem(e.target.value as WaveSystem)}>{Object.entries(SYSTEM_LABELS).map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
                    <details>
                        <summary>Mẫu nhạc cụ</summary>
                        <div className="sw-presets">
                            <button onClick={() => c.applyPreset('lab')}>Dây thí nghiệm</button>
                            <button onClick={() => c.applyPreset('guitar')}>Guitar 330 Hz</button>
                            <button onClick={() => c.applyPreset('flute')}>Sáo 436 Hz</button>
                            <button onClick={() => c.applyPreset('clarinet')}>Thổi chai 500 Hz</button>
                        </div>
                    </details>
                </section>
                <section className="sw-card">
                    <strong>2. Tìm cộng hưởng</strong>
                    <label className="sw-row" htmlFor="sw-frequency">Tần số kích thích <b>{cfg.f.toFixed(1)} Hz</b>
                    </label>
                    <input id="sw-frequency" type="range" min={minFreq} max={maxFreq} step="any" value={cfg.f} onChange={e => c.patch({ f: Number(e.target.value) })}/>
                    <div className="sw-adjust">
                        <button onClick={() => c.patch({ f: Math.max(minFreq, cfg.f - 0.5) })}>−0,5 Hz</button>
                        <button onClick={() => c.patch({ f: Math.min(maxFreq, cfg.f + 0.5) })}>+0,5 Hz</button>
                    </div>
                    <progress value={m.resAmplitude} max={1} aria-label="Mức đáp ứng cộng hưởng"/>
                    <small>{m.isResonant ? 'Đã gần cộng hưởng. Hãy đếm nút và bụng lý thuyết.' : 'Tăng hoặc giảm tần số để tìm biên độ lớn.'}</small>
                    <details>
                        <summary>Chọn nhanh họa âm để đối chiếu</summary>
                        <div className="sw-presets">{m.allowedModes.map(k => <button key={k} aria-pressed={m.isResonant && m.modeNumber === k} onClick={() => c.selectMode(k)}>Bậc {k}</button>)}</div>
                        <button onClick={() => c.selectMode(m.modeNumber)}>Đặt đúng tần số gần nhất: {m.fResonant.toFixed(1)} Hz</button>
                    </details>
                    <details>
                        <summary>Điều kiện thí nghiệm nâng cao</summary>
                        <label className="sw-row" htmlFor="sw-length">Chiều dài L <b>{cfg.L.toFixed(2)} m</b>
                        </label>
                        <input id="sw-length" type="range" min="0.15" max="2" step="0.01" value={cfg.L} onChange={e => c.patch({ L: Number(e.target.value) })}/>
                        <label className="sw-row" htmlFor="sw-speed">Vận tốc v <b>{cfg.v} m/s</b>
                        </label>
                        <input id="sw-speed" type="range" min="20" max="500" step="1" value={cfg.v} onChange={e => c.patch({ v: Number(e.target.value) })}/>
                    </details>
                </section>
                <section className="sw-card">
                    <strong>3. Quan sát và ghi số liệu</strong>
                    <div className="sw-metrics">
                        <div>Nút<strong>{m.isResonant ? m.nodePositions.length : '—'}</strong>
                        </div>
                        <div>Bụng<strong>{m.isResonant ? m.antiPositions.length : '—'}</strong>
                        </div>
                        <div>λ = v/f<strong>{m.lambda.toFixed(3)} m</strong>
                        </div>
                    </div>
                    <small>{m.isResonant ? `Họa âm lý thuyết gần bậc ${m.modeNumber}; hai nút kề nhau cách λ/2 = ${(m.modalLambda / 2).toFixed(3)} m; nút đến bụng kề cách λ/4 = ${(m.modalLambda / 4).toFixed(3)} m.` : 'Chưa dùng các công thức đếm nút, bụng của họa âm lý tưởng.'}</small>
                    <button className="sw-primary" disabled={!m.isResonant} onClick={() => record()}>{recorded ? 'Cập nhật quan sát' : 'Ghi kết quả quan sát'}</button>
                    <p role="status">{c.message}</p>
                    <div className="sw-row">
                        <span>Đã lưu {rows.length} quan sát</span>
                        <button disabled={rows.length === 0} onClick={() => { if (window.confirm('Xóa các quan sát đã ghi?'))
        clearRows(); }}>Xóa</button>
                        </div>
                        <small>Thử dây hai đầu cố định với bậc 1–4 ở cùng L và v để điền bảng báo cáo.</small>
                    </section>
                    <footer>
                        <button onClick={n.previous}>Chuẩn bị</button>
                        <button className="sw-primary" onClick={n.next}>Kết luận</button>
                    </footer>
                </aside>
            </div>;
}

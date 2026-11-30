import {useSoundSpeedSession} from '../context'
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function ConclusionPage() {
  const {controller, navigation}=useSoundSpeedSession();
  const onNext=navigation.next, onPrev=navigation.previous;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-4xl w-full space-y-6 my-auto">
        <div className="text-center">
          <span className="text-purple-400 text-xs font-black uppercase tracking-[0.2em]">
            Tổng kết Bài 15
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            Xử Lí Kết Quả &amp; Sai Số Phép Đo
          </h2>
        </div>

        <section className="ss-conclusion-data"><h3>Số liệu của bạn · {controller.freq} Hz</h3>{controller.summary.complete?<p>l₁ = {controller.summary.l1?.toFixed(2)} cm · l₂ = {controller.summary.l2?.toFixed(2)} cm · d = {controller.summary.d?.toFixed(2)} cm<br/>v = {controller.summary.v?.toFixed(1)} ± {controller.summary.deltaV?.toFixed(1)} m/s (ước lượng sai số trong mô phỏng; f được coi là chính xác)</p>:<p>Chưa đủ 3 lần đo l₁ và 3 lần đo l₂ ở tần số này. Quay lại Thực hành để hoàn thành.</p>}</section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-800/80 border border-purple-500/30 p-6 rounded-2xl space-y-3">
            <h3 className="text-purple-400 font-black uppercase text-sm">1. Công thức tính tốc độ &amp; sai số</h3>
            <div className="text-fuchsia-300 bg-slate-950/60 rounded-xl py-2 px-3">
              <BlockMath math={String.raw`d = l_2 - l_1 = \frac{\lambda}{2} \implies v = \lambda f = 2df`} />
            </div>
            <div className="text-slate-300 text-sm space-y-1.5 leading-relaxed">
              <p>
                • Sai số tỉ đối: <InlineMath math={String.raw`\delta v = \delta d + \delta f = \frac{\Delta d}{\bar{d}} + \frac{\Delta f}{\bar{f}}`} />
              </p>
              <p>
                • Sai số tuyệt đối: <InlineMath math={String.raw`\Delta v = \bar{v} \cdot \delta v`} />
              </p>
              <p>
                • Viết kết quả: <InlineMath math={String.raw`v = \bar{v} \pm \Delta v\ (\text{m/s})`} />
              </p>
            </div>
          </div>

          <div className="bg-slate-800/80 border border-sky-500/30 p-6 rounded-2xl space-y-3">
            <h3 className="text-sky-400 font-black uppercase text-sm">2. Tại sao phải dùng d = l₂ - l₁?</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Trong thực tế, bụng sóng không nằm chính xác tại mép dưới của ống trụ mà hơi lệch ra ngoài một đoạn nhỏ <InlineMath math="\Delta l_0" /> (gọi là <b>hiệu chỉnh đầu hở</b>):
            </p>
            <div className="bg-slate-950/60 rounded-xl p-3 text-xs font-mono text-sky-300 space-y-1">
              <div>l₁ + Δl₀ = λ / 4</div>
              <div>l₂ + Δl₀ = 3λ / 4</div>
              <div className="text-amber-300 font-bold">⇒ l₂ - l₁ = λ / 2 (triệt tiêu hoàn toàn Δl₀!)</div>
            </div>
            <p className="text-xs text-slate-400">
              Nhờ lấy hiệu <InlineMath math="l_2 - l_1" />, ta loại bỏ được sai số hệ thống ở đầu hở gần loa, giúp phép đo chính xác hơn nhiều.
            </p>
          </div>
        </div>

        <div className="flex gap-4 justify-center pt-2">
          <button
            onClick={onPrev}
            className="px-6 py-3 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700 transition-colors"
          >
            ← Quay lại
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(147,51,234,0.45)] hover:bg-purple-500 transition-all"
          >
            Luyện tập Vận dụng ➔
          </button>
        </div>
      </div>
    </div>
  );
}
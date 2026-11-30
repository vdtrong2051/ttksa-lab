import { useYoungInterferenceSession } from '../context'
import MeasurementTable from '../components/MeasurementTable'
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function ConclusionPage() {
  const {navigation, controller} = useYoungInterferenceSession();
  const onPrev = navigation.previous;
  const onNext = navigation.next;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-5xl w-full space-y-6 my-auto">
        <div className="yi-conclusion"><MeasurementTable rows={controller.rows}/></div>
        <div className="text-center">
          <span className="text-indigo-400 text-xs font-black uppercase tracking-[0.2em]">
            Tổng kết kiến thức trọng tâm
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            Giao Thoa Ánh Sáng Qua Khe Young
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-slate-800/80 border border-indigo-500/30 p-6 rounded-2xl space-y-3">
            <h3 className="text-indigo-400 font-black uppercase text-sm">1. Công thức khoảng vân &amp; tọa độ</h3>
            <div className="text-cyan-300 bg-slate-950/60 rounded-xl py-2 px-3">
              <BlockMath math={String.raw`i = \frac{\lambda D}{a}`} />
            </div>
            <ul className="text-slate-300 text-sm space-y-2 leading-relaxed">
              <li>
                • Vị trí <b>vân sáng</b> bậc <InlineMath math="k" />: <InlineMath math={String.raw`x_s = k\cdot i = k\frac{\lambda D}{a}`} /> (<InlineMath math={String.raw`k \in \mathbb{Z}`} />)
              </li>
              <li>
                • Vị trí <b>vân tối</b>: <InlineMath math={String.raw`x_t = \left(k + \frac{1}{2}\right)i`} /> (<InlineMath math={String.raw`k \in \mathbb{Z}`} />)
              </li>
              <li>
                • Đo bước sóng ánh sáng: <InlineMath math={String.raw`\lambda = \frac{a \cdot i}{D}`} />
              </li>
            </ul>
          </div>

          <div className="bg-slate-800/80 border border-amber-500/30 p-6 rounded-2xl space-y-3">
            <h3 className="text-amber-400 font-black uppercase text-sm">2. Vân trùng &amp; Ánh sáng trắng</h3>
            <ul className="text-slate-300 text-sm space-y-2.5 leading-relaxed">
              <li>
                • <b>Vân sáng trùng (2–3 bức xạ):</b>{' '}
                <InlineMath math={String.raw`x_{\text{trùng}} = k_1 i_1 = k_2 i_2\ (= k_3 i_3) \iff k_1 \lambda_1 = k_2 \lambda_2\ (= k_3 \lambda_3)`} />.
              </li>
              <li>
                • <b>Khoảng vân trùng:</b> <InlineMath math={String.raw`i_{\text{trùng}} = \text{BCNN}(i_1, i_2, \dots)`} /> (tính theo tỉ số tối giản của các bước sóng).
              </li>
              <li>
                • <b>Ánh sáng trắng:</b> Vân trung tâm màu <b>trắng</b>; hai bên là các dải quang phổ bậc <InlineMath math="k" /> có bề rộng{' '}
                <InlineMath math={String.raw`\Delta x_k = k(i_{\text{đỏ}} - i_{\text{tím}})`} />, tím ở trong, đỏ ở ngoài.
              </li>
            </ul>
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
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.45)] hover:bg-indigo-500 transition-all"
          >
            Luyện tập Vận dụng ➔
          </button>
        </div>
      </div>
    </div>
  );
}
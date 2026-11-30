import {useSoundFrequencySession} from '../context'
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function ConclusionPage() {
  const {controller, navigation}=useSoundFrequencySession();
  const onNext=navigation.next; const onPrev=navigation.previous;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 md:p-12 overflow-y-auto"
    >
      <div className="max-w-4xl w-full space-y-8 my-auto">
        <div className="text-center">
          <span className="text-sky-400 text-xs font-black uppercase tracking-[0.2em]">
            Tổng kết kiến thức
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            Kết Luận Thực Hành
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-800/70 border border-sky-500/30 p-6 rounded-2xl space-y-4">
            <h3 className="text-sky-400 font-black uppercase text-sm">
              1. Công thức xử lí số liệu
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Từ số ô ngang <InlineMath math="n" /> ứng với 1 chu kì trên dao động kí và hệ số thời gian mỗi ô{' '}
              <InlineMath math="k_t" /> (<InlineMath math={String.raw`\text{TIME/DIV}`} />):
            </p>
            <div className="text-cyan-300 bg-slate-950/60 rounded-xl py-2">
              <BlockMath math={String.raw`T = n \cdot k_t \quad \Longrightarrow \quad f = \frac{1}{T}`} />
            </div>
            <div className="text-slate-300 text-xs leading-loose space-y-2 pt-1">
              <p>
                Giá trị trung bình qua 3 lần đo:{' '}
                <InlineMath math={String.raw`\displaystyle \bar{f} = \frac{f_1 + f_2 + f_3}{3}`} />
              </p>
              <p>
                Sai số tuyệt đối trung bình:{' '}
                <InlineMath
                  math={String.raw`\displaystyle \overline{\Delta f} = \frac{|\bar{f} - f_1| + |\bar{f} - f_2| + |\bar{f} - f_3|}{3}`}
                />
              </p>
            </div>
          </div>

          <div className="bg-slate-800/70 border border-emerald-500/30 p-6 rounded-2xl space-y-4">
            <h3 className="text-emerald-400 font-black uppercase text-sm">
              2. Em đã học &amp; Em có thể
            </h3>
            <ul className="space-y-3 text-slate-300 text-sm leading-relaxed">
              <li className="flex gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Đo được <b>tần số sóng âm</b> bằng cách sử dụng dao động kí điện tử kết hợp micro và bộ khuếch đại tín hiệu.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Xác nhận tần số đo được trùng khớp (trong giới hạn sai số) với tần số chuẩn ghi trên thân âm thoa.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>
                  Ứng dụng thực tế: Sử dụng phần mềm phân tích tần số trên điện thoại thông minh (Guitar Tuner) để{' '}
                  <b>chỉnh dây đàn ghita</b> đúng cao độ.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-800/70 border border-sky-500/30 p-4 rounded-2xl text-slate-200 text-sm" aria-live="polite">{controller.trials.length ? <>Số liệu phiên: {controller.trials.length}/3 lần đo · T trung bình = {controller.avgT_ms.toFixed(3)} ms · f trung bình = {controller.avgF.toFixed(2)} Hz · Độ lệch tuyệt đối trung bình = {controller.deltaF.toFixed(2)} Hz</> : 'Chưa ghi số liệu thực hành.'}</div>
        <div className="flex gap-4 justify-center pt-4">
          <button
            onClick={onPrev}
            className="px-6 py-3 bg-slate-800 text-slate-300 font-bold rounded-xl hover:bg-slate-700 transition-colors"
          >
            ← Quay lại
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-sky-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(2,132,199,0.45)] hover:bg-sky-500 transition-all"
          >
            Luyện tập Vận dụng ➔
          </button>
        </div>
      </div>
    </div>
  );
}
import {useStandingWaveSession} from '../context'
import ObservationSummary from '../components/ObservationSummary'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function ConclusionPage() {
  const {navigation, controller} = useStandingWaveSession();
  const onPrev = navigation.previous;
  const onNext = navigation.next;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-900 flex flex-col items-center justify-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-5xl w-full space-y-6 my-auto"><ObservationSummary rows={controller.rows}/>
        <div className="text-center">
          <span className="text-teal-400 text-xs font-black uppercase tracking-[0.2em]">
            Bảng tổng hợp cốt lõi
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white mt-2">
            So Sánh Sóng Dừng Trên Dây &amp; Ống Sáo
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-700 bg-slate-800/80 shadow-xl">
          <table className="w-full text-left border-collapse text-sm text-slate-200">
            <thead>
              <tr className="bg-slate-950/70 text-teal-300 border-b border-slate-700">
                <th className="p-4">Hệ / Nhạc cụ</th>
                <th className="p-4">Điều kiện <InlineMath math="L" /></th>
                <th className="p-4">Tần số phát ra</th>
                <th className="p-4">Số Nút – Số Bụng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/70">
              <tr>
                <td className="p-4 font-bold text-white">Dây 2 đầu cố định<br /><span className="text-xs text-slate-400 font-normal">Guitar, Piano, Violin</span></td>
                <td className="p-4"><InlineMath math={String.raw`L = k\frac{\lambda}{2}`} /></td>
                <td className="p-4"><InlineMath math={String.raw`f_k = k\frac{v}{2L}`} /> (mọi <InlineMath math="k \ge 1" />)</td>
                <td className="p-4">Bụng: <b>k</b> • Nút: <b>k + 1</b></td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Ống sáo hở 2 đầu<br /><span className="text-xs text-slate-400 font-normal">Sáo trúc, Organ hở</span></td>
                <td className="p-4"><InlineMath math={String.raw`L = k\frac{\lambda}{2}`} /></td>
                <td className="p-4"><InlineMath math={String.raw`f_k = k\frac{v}{2L}`} /> (đủ chẵn &amp; lẻ)</td>
                <td className="p-4">Nút: <b>k</b> • Bụng: <b>k + 1</b></td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Dây 1 đầu tự do / Ống 1 đầu kín<br /><span className="text-xs text-slate-400 font-normal">Clarinet, Thổi miệng chai</span></td>
                <td className="p-4"><InlineMath math={String.raw`L = (2k+1)\frac{\lambda}{4}`} /></td>
                <td className="p-4"><InlineMath math={String.raw`f_m = m\frac{v}{4L}`} /> (chỉ <InlineMath math="m" /> lẻ)</td>
                <td className="p-4">Nút = Bụng = <b>k + 1</b></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-teal-950/50 border border-teal-500/30 p-5 rounded-2xl text-sm text-teal-100 leading-relaxed">
          <b>Kết luận thực tiễn:</b> Muốn âm thanh phát ra <b>cao hơn</b> (tần số <InlineMath math="f" /> lớn hơn), ta làm <b>ngắn chiều dài</b> <InlineMath math="L" /> (bấm phím đàn, mở lỗ sáo gần miệng thổi, rót thêm nước vào chai) hoặc <b>tăng sức căng dây</b> (làm tăng tốc độ truyền sóng <InlineMath math="v" />).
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
            className="px-8 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(13,148,136,0.45)] hover:bg-teal-500 transition-all"
          >
            Luyện tập Tính toán ➔
          </button>
        </div>
      </div>
    </div>
  );
}
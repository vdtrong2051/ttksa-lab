import {useSoundSpeedSession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const MEDIA_SPEEDS = [
  { medium: 'Không khí', speed: '340 m/s' },
  { medium: 'Nước', speed: '1500 m/s' },
  { medium: 'Gỗ', speed: '3400 m/s' },
  { medium: 'Thủy tinh', speed: '5500 m/s' },
  { medium: 'Thép', speed: '6100 m/s' },
];

export default function IntroPage() {
  const {navigation}=useSoundSpeedSession();
  const onNext=navigation.next;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-[#020617] flex items-center justify-center p-6 md:p-10 font-sans relative overflow-y-auto"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#9333ea_0%,transparent_60%)] opacity-25 pointer-events-none" />

      <div
        className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-8 my-auto"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-purple-500/40 text-purple-300 text-xs font-bold uppercase tracking-[0.2em]">
            Bài 15 • Chương II – Sóng • Vật Lí 11
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Thực Hành:{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-fuchsia-400 to-sky-400">
              Đo Tốc Độ Truyền Âm
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Âm thanh truyền trong không khí với tốc độ xác định. Bằng hiện tượng <b>sóng dừng trong cột khí</b>, ta có thể đo trực tiếp nửa bước sóng <InlineMath math={String.raw`d = l_2 - l_1 = \frac{\lambda}{2}`} /> để tính chính xác tốc độ truyền âm <InlineMath math="v = 2df" />.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl space-y-3">
            <h3 className="text-purple-400 font-black uppercase text-xs tracking-widest">
              Nguyên tắc đo bằng sóng dừng
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Loa nhỏ phát sóng âm có tần số <InlineMath math="f" /> đã biết vào ống trụ có pít-tông di động. Khi dịch chuyển pít-tông, tại hai vị trí liên tiếp nghe âm to nhất (<InlineMath math="l_1" /> và <InlineMath math="l_2" />), trong cột khí xảy ra cộng hưởng sóng dừng, khoảng cách giữa hai vị trí này đúng bằng <InlineMath math="\frac{\lambda}{2}" />.
            </p>
            <div className="pt-1 flex flex-wrap gap-2 text-xs font-mono text-fuchsia-300">
              <span className="px-3 py-1 rounded-lg bg-purple-950 border border-purple-800">d = l₂ - l₁ = λ/2</span>
              <span className="px-3 py-1 rounded-lg bg-purple-950 border border-purple-800">v = λ·f = 2·d·f</span>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-sky-400 font-black uppercase text-xs tracking-widest mb-3">
              Bảng 15.2: Tốc độ truyền âm trong một số môi trường
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
              {MEDIA_SPEEDS.map((m) => (
                <div key={m.medium} className="bg-slate-800/80 border border-slate-700 rounded-xl p-2.5">
                  <div className="text-xs font-bold text-white">{m.medium}</div>
                  <div className="text-[11px] text-sky-400 font-mono mt-1">{m.speed}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3 italic">
              Tốc độ truyền âm phụ thuộc vào bản chất và nhiệt độ của môi trường: <InlineMath math={String.raw`v_{\text{rắn}} > v_{\text{lỏng}} > v_{\text{khí}}`} />.
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="px-10 py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white font-black rounded-2xl text-lg transition-all shadow-[0_0_25px_rgba(147,51,234,0.45)] hover:scale-105 active:scale-95"
        >
          Chuẩn bị Dụng cụ &amp; Phương án ➔
        </button>
      </div>
    </div>
  );
}
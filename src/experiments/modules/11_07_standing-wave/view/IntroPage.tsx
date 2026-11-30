import {useStandingWaveSession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function IntroPage() {
  const {navigation} = useStandingWaveSession();
  const onNext = navigation.next;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-[#020617] flex items-center justify-center p-6 md:p-10 font-sans relative overflow-y-auto"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0d9488_0%,transparent_60%)] opacity-25 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,#f59e0b_0%,transparent_55%)] opacity-15 pointer-events-none" />

      <div
        className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-8 my-auto"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-teal-500/40 text-teal-300 text-xs font-bold uppercase tracking-[0.2em]">
            Chương II – Sóng • Vật Lí 11
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Sóng Dừng Trên Dây &amp;{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-amber-300">
              Âm Học Nhạc Cụ
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Sự giao thoa giữa sóng tới và sóng phản xạ trên cùng một phương truyền tạo ra các điểm luôn đứng yên gọi là{' '}
            <b className="text-rose-400">nút sóng</b> và các điểm dao động cực đại gọi là{' '}
            <b className="text-amber-300">bụng sóng</b> — nền tảng tạo nên tiếng đàn, tiếng sáo và kèn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-teal-400 font-black text-xs uppercase tracking-wider">1. Dây đàn (2 đầu cố định)</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Dây đàn Guitar, Piano hay Violin tạo sóng dừng với hai đầu là 2 nút sóng cố định:{' '}
              <InlineMath math={String.raw`L = k\frac{\lambda}{2}`} />. Bấm phím làm ngắn dây sẽ tăng tần số phát âm.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-cyan-400 font-black text-xs uppercase tracking-wider">2. Ống sáo (2 đầu hở)</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Cột không khí dao động với 2 đầu hở là 2 bụng sóng:{' '}
              <InlineMath math={String.raw`L = k\frac{\lambda}{2}`} />. Phát đầy đủ cả họa âm bậc chẵn và bậc lẻ.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-amber-400 font-black text-xs uppercase tracking-wider">3. Kèn &amp; Ống 1 đầu kín</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Kèn Clarinet hoặc thổi ngang miệng chai có đáy kín là nút, miệng hở là bụng:{' '}
              <InlineMath math={String.raw`L = (2k+1)\frac{\lambda}{4}`} />, chỉ phát các họa âm bậc lẻ.
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="px-10 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-black rounded-2xl text-lg transition-all shadow-[0_0_25px_rgba(20,184,166,0.45)] hover:scale-105 active:scale-95"
        >
          Tìm hiểu Cấu tạo &amp; Điều kiện ➔
        </button>
      </div>
    </div>
  );
}
import {useSoundFrequencySession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const MUSICAL_NOTES = [
  { note: 'Đô (C)', freq: 262 },
  { note: 'Rê (D)', freq: 294 },
  { note: 'Mi (E)', freq: 330 },
  { note: 'Pha (F)', freq: 349 },
  { note: 'Son (G)', freq: 392 },
  { note: 'La (A)', freq: 440 },
  { note: 'Si (B)', freq: 494 },
];

export default function IntroPage() {
  const {navigation}=useSoundFrequencySession();
  const onNext=navigation.next;
  return (
    <div className="w-full h-full bg-[#020617] flex items-center justify-center p-6 md:p-10 font-sans relative overflow-y-auto">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#0284c7_0%,transparent_65%)] opacity-25 pointer-events-none" />

      <div
        className="sf-intro-enter relative z-10 w-full max-w-5xl flex flex-col items-center gap-8 my-auto"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-sky-500/30 text-sky-400 text-xs font-bold uppercase tracking-[0.2em]">
            Chương II – Sóng • Vật Lí 11
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Thực Hành Đo Tần Số <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">Sóng Âm</span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Chuyển đổi sóng âm vô hình thành tín hiệu điện trên màn hình dao động kí điện tử để đo trực tiếp chu kì <InlineMath math="T" />, từ đó xác định chính xác tần số <InlineMath math="f = \frac{1}{T}" /> của nguồn âm.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-md space-y-3">
            <h3 className="text-sky-400 font-bold uppercase text-xs tracking-widest">Nguyên tắc đo</h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Khi gõ búa cao su vào nhánh âm thoa, sóng âm truyền qua không khí đến <b>micro</b>. Micro biến đổi dao động cơ học của sóng âm thành dòng điện xoay chiều có <b>cùng tần số</b>, đi qua bộ khuếch đại và hiển thị dưới dạng đồ thị hình sin trên <b>dao động kí điện tử</b>.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-cyan-300 font-semibold">
              <span className="px-3 py-1 rounded-lg bg-cyan-950 border border-cyan-800">Âm thoa → Micro</span>
              <span>→</span>
              <span className="px-3 py-1 rounded-lg bg-cyan-950 border border-cyan-800">Khuếch đại</span>
              <span>→</span>
              <span className="px-3 py-1 rounded-lg bg-cyan-950 border border-cyan-800">Dao động kí</span>
            </div>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
            <h3 className="text-amber-400 font-bold uppercase text-xs tracking-widest mb-3">
              Bảng 10.2: Tần số các nốt nhạc cơ bản (Hz)
            </h3>
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center">
              {MUSICAL_NOTES.map((item) => (
                <div key={item.note} className="bg-slate-800/80 border border-slate-700 rounded-xl p-2">
                  <div className="text-xs font-bold text-white">{item.note.split(' ')[0]}</div>
                  <div className="text-[11px] text-sky-400 font-mono mt-0.5">{item.freq}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 mt-3 italic">
              Mỗi âm thoa chuẩn ứng với một cao độ xác định. Với các quãng tám khác nhau, tần số nốt nhạc sẽ thay đổi theo bội số.
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="px-10 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white font-black rounded-2xl text-lg transition-all shadow-[0_0_25px_rgba(14,165,233,0.45)] hover:scale-105 active:scale-95"
        >
          Chuẩn bị Dụng cụ ➔
        </button>
      </div>
    </div>
  );
}
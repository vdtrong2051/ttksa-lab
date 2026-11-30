import { useYoungInterferenceSession } from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

export default function IntroPage() {
  const {navigation} = useYoungInterferenceSession();
  const onNext = navigation.next;
  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-[#020617] flex items-center justify-center p-6 md:p-10 font-sans relative overflow-y-auto"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,#4f46e5_0%,transparent_60%)] opacity-25 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,#ec4899_0%,transparent_55%)] opacity-15 pointer-events-none" />

      <div


        className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-8 my-auto"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-indigo-500/40 text-indigo-300 text-xs font-bold uppercase tracking-[0.2em]">
            Chương II – Sóng • Vật Lí 11
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            Thí Nghiệm Young Về{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-sky-400 to-rose-400">
              Giao Thoa Ánh Sáng
            </span>
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Năm 1801, Thomas Young thực hiện thí nghiệm hai khe hẹp tạo ra hệ vân sáng tối xen kẽ đều đặn trên màn quan sát, khẳng định bản chất sóng của ánh sáng và mở ra phương pháp đo chính xác bước sóng <InlineMath math="\lambda" />.
          </p>
        </div>

        {/* Dải quang phổ khả kiến trang trí */}
        <div className="w-full max-w-3xl space-y-1.5">
          <div
            className="h-4 w-full rounded-full shadow-[0_0_25px_rgba(99,102,241,0.4)] border border-white/15"
            style={{
              background:
                'linear-gradient(90deg, #6d28d9 0%, #3b82f6 20%, #06b6d4 38%, #22c55e 56%, #eab308 72%, #f97316 84%, #dc2626 100%)',
            }}
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 px-1">
            <span>Tím (380 nm)</span>
            <span>Lam (470 nm)</span>
            <span>Lục (530 nm)</span>
            <span>Vàng (580 nm)</span>
            <span>Đỏ (760 nm)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-indigo-400 font-black text-xs uppercase tracking-wider">1. Giao thoa đơn sắc</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Thay đổi trực tiếp bước sóng <InlineMath math="\lambda" />, khoảng cách hai khe <InlineMath math="a" /> và khoảng cách màn <InlineMath math="D" /> để kiểm chứng công thức <InlineMath math="i = \frac{\lambda D}{a}" />.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-amber-400 font-black text-xs uppercase tracking-wider">2. Giao thoa 2–3 bức xạ</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Tách lớp từng hệ vân song song với hệ vân tổng hợp, tự động bắt tọa độ vân trùng <InlineMath math="k_1\lambda_1 = k_2\lambda_2 (= k_3\lambda_3)" />.
            </p>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-5 rounded-2xl space-y-2">
            <div className="text-rose-400 font-black text-xs uppercase tracking-wider">3. Giao thoa ánh sáng trắng</div>
            <p className="text-slate-300 text-sm leading-relaxed">
              Quan sát vân sáng trung tâm màu trắng cùng các dải quang phổ cầu vồng bậc 1, bậc 2, bậc 3 chồng lấn hai bên.
            </p>
          </div>
        </div>

        <button
          onClick={onNext}
          className="px-10 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-black rounded-2xl text-lg transition-all shadow-[0_0_25px_rgba(99,102,241,0.45)] hover:scale-105 active:scale-95"
        >
          Tìm hiểu Cấu tạo Thí nghiệm ➔
        </button>
      </div>
    </div>
  );
}
import {useStandingWaveSession} from '../context'
import { useState } from 'react';
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const SYSTEMS = [
  {
    icon: '🎸',
    title: 'Dây 2 đầu cố định (Thí nghiệm dây & Dây đàn)',
    boundary: 'Hai đầu đều là NÚT sóng',
    condition: String.raw`L = k\frac{\lambda}{2}\quad (k = 1, 2, 3, \dots)`,
    freq: String.raw`f_k = k\frac{v}{2L}`,
    count: 'Số bụng = k  |  Số nút = k + 1',
  },
  {
    icon: '🪢',
    title: 'Dây 1 đầu cố định – 1 đầu tự do',
    boundary: '1 đầu NÚT, 1 đầu BỤNG sóng',
    condition: String.raw`L = (2k+1)\frac{\lambda}{4} = m\frac{\lambda}{4}\quad (m = 1, 3, 5, \dots)`,
    freq: String.raw`f_m = m\frac{v}{4L}`,
    count: 'Số bụng = Số nút = (m + 1) / 2',
  },
  {
    icon: '🪈',
    title: 'Ống sáo hở 2 đầu (Sáo trúc, Organ hở)',
    boundary: 'Hai đầu hở đều là BỤNG dao động khí',
    condition: String.raw`L = k\frac{\lambda}{2}\quad (k = 1, 2, 3, \dots)`,
    freq: String.raw`f_k = k\frac{v}{2L}\quad (v \approx 340\ \text{m/s})`,
    count: 'Số nút = k  |  Số bụng = k + 1',
  },
  {
    icon: '🎷',
    title: 'Ống 1 đầu kín – 1 đầu hở (Clarinet, Thổi miệng chai)',
    boundary: 'Đầu kín là NÚT, đầu hở là BỤNG dao động khí',
    condition: String.raw`L = (2k+1)\frac{\lambda}{4} = m\frac{\lambda}{4}\quad (m = 1, 3, 5, \dots)`,
    freq: String.raw`f_m = m\frac{v}{4L}\quad (v \approx 340\ \text{m/s})`,
    count: 'Số bụng = Số nút = (m + 1) / 2',
  },
];

export default function PreparationPage() {
  const {navigation} = useStandingWaveSession();
  const onPrev = navigation.previous;
  const onNext = navigation.next;
  const [showTip, setShowTip] = useState(false);

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-5xl w-full space-y-7 pb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-teal-500 pb-3 inline-block">
            Phân Loại 4 Hệ Sóng Dừng &amp; Quy Tắc Đếm Nhanh
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SYSTEMS.map((s) => (
            <div key={s.title} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{s.icon}</span>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm md:text-base">{s.title}</h3>
                  <div className="text-xs font-semibold text-teal-600">{s.boundary}</div>
                </div>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-1.5 text-sm">
                <div>
                  Điều kiện chiều dài: <InlineMath math={s.condition} />
                </div>
                <div>
                  Tần số cộng hưởng: <InlineMath math={s.freq} />
                </div>
                <div className="text-xs font-bold text-amber-700 pt-0.5">{s.count}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Ghi nhớ vàng tính nhanh */}
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <span className="px-3 py-1 bg-teal-600 text-white font-black rounded-lg text-xs uppercase">
              Mẹo tính cực nhanh khoảng cách
            </span>
            <button
              onClick={() => setShowTip(!showTip)}
              className="text-xs font-bold text-teal-800 underline hover:text-teal-950"
            >
              {showTip ? 'Ẩn quy tắc' : 'Xem quy tắc nhớ 5 giây'}
            </button>
          </div>
          <p className="text-sm text-slate-700">
            Dù là dây đàn hay ống sáo, khoảng cách hình học giữa các điểm đặc biệt trên sóng dừng luôn cố định theo bước sóng <InlineMath math="\lambda" />.
          </p>
          {showTip && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-sm">
              <div className="bg-white p-3 rounded-xl border border-teal-200">
                <div className="font-bold text-rose-600 mb-1">2 Nút liên tiếp</div>
                <InlineMath math={String.raw`d_{NN} = \frac{\lambda}{2}`} /> (1 bó sóng)
              </div>
              <div className="bg-white p-3 rounded-xl border border-teal-200">
                <div className="font-bold text-amber-600 mb-1">2 Bụng liên tiếp</div>
                <InlineMath math={String.raw`d_{BB} = \frac{\lambda}{2}`} />
              </div>
              <div className="bg-white p-3 rounded-xl border border-teal-200">
                <div className="font-bold text-teal-700 mb-1">1 Nút &amp; 1 Bụng kề nhau</div>
                <InlineMath math={String.raw`d_{NB} = \frac{\lambda}{4}`} /> (nửa bó sóng)
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-4 justify-end">
          <button
            onClick={onPrev}
            className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-colors"
          >
            ← Quay lại
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg shadow-teal-600/25 hover:bg-teal-700 transition-all"
          >
            Vào Phòng Thí Nghiệm 3D ➔
          </button>
        </div>
      </div>
    </div>
  );
}
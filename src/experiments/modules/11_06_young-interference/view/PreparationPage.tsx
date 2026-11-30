import { useYoungInterferenceSession } from '../context'
import { useState } from 'react';
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const COMPONENTS = [
  {
    code: 'K',
    name: 'Nguồn điện một chiều',
    desc: 'Cấp nguồn ổn định cho đèn laze bán dẫn hoặc bóng đèn dây tóc phát ánh sáng trắng.',
  },
  {
    code: 'S',
    name: 'Nguồn phát ánh sáng (Laze / Đèn trắng)',
    desc: 'Phát chùm tia sáng chiếu đồng thời vào hai khe hẹp F₁, F₂ để tạo ra hai nguồn sáng kết hợp.',
  },
  {
    code: 'P',
    name: 'Màn chắn chứa 2 khe hẹp F₁, F₂',
    desc: 'Khoảng cách giữa hai tâm khe là a (các khe chuẩn trên bộ thí nghiệm: 0,10 mm; 0,15 mm; 0,50 mm; 1,00 mm...).',
  },
  {
    code: 'E',
    name: 'Màn quan sát E (trượt theo thanh ray)',
    desc: 'Đặt song song và cách mặt phẳng hai khe một khoảng D, hứng hệ vân giao thoa để đo khoảng vân i.',
  },
];

export default function PreparationPage() {
  const {navigation} = useYoungInterferenceSession();
  const onPrev = navigation.previous;
  const onNext = navigation.next;
  const [showHint, setShowHint] = useState(false);

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-5xl w-full space-y-8 pb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-indigo-600 pb-3 inline-block">
            Bố Trí Thí Nghiệm (Hình 12.3 &amp; 12.4)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {COMPONENTS.map((c) => (
            <div key={c.code} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex gap-4">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-700 font-black text-lg flex items-center justify-center shrink-0">
                {c.code}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-base">{c.name}</h3>
                <p className="text-slate-600 text-sm mt-1 leading-relaxed">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Câu hỏi thảo luận trong SGK */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <span className="px-3 py-1 bg-amber-500 text-white font-black rounded-lg text-xs uppercase">
              Câu hỏi đặt vấn đề (SGK trang 50)
            </span>
            <button
              onClick={() => setShowHint(!showHint)}
              className="text-xs font-bold text-amber-800 underline hover:text-amber-950"
            >
              {showHint ? 'Ẩn lời giải' : 'Xem lời giải dự đoán'}
            </button>
          </div>
          <p className="text-slate-800 font-bold text-base">
            Trong thí nghiệm trên, nếu thay nguồn sáng laze bằng bóng đèn dây tóc phát ánh sáng trắng thì vân sáng chính giữa <InlineMath math="O" /> sẽ có màu gì?
          </p>
          {showHint && (
            <div className="p-4 bg-white/80 rounded-xl border border-amber-200 text-sm text-slate-700 leading-relaxed">
              Vân sáng chính giữa <InlineMath math="O" /> (tại <InlineMath math="x = 0" />, hiệu đường đi <InlineMath math="d_2 - d_1 = 0" />) là vị trí cho <b>vân sáng bậc 0 của tất cả các ánh sáng đơn sắc</b> từ đỏ đến tím. Sự chồng chập đồng thời mọi màu đơn sắc tại <InlineMath math="O" /> tạo ra <b>vân sáng màu trắng</b>. Hai bên vân trắng trung tâm là các dải màu như cầu vồng, tím ở trong và đỏ ở ngoài.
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
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 transition-all"
          >
            Vào Phòng Thí Nghiệm Quang Học 3D ➔
          </button>
        </div>
      </div>
    </div>
  );
}
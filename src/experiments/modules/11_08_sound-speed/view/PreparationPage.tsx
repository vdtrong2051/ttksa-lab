import {useSoundSpeedSession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const EQUIPMENT = [
  { num: '(1)', name: 'Ống trụ thủy tinh hữu cơ trong suốt', desc: 'Đường kính trong 40 mm, dài 670 mm, có vạch chia độ từ 0 ÷ 660 mm.' },
  { num: '(2)', name: 'Pít-tông thép bọc nhựa có vạch dấu', desc: 'Nối với dây kéo và ròng rọc ở đỉnh ống, di chuyển nhẹ nhàng dọc theo ống.' },
  { num: '(3)', name: 'Máy phát tần số dạng sin', desc: 'Phát tín hiệu điện xoay chiều hình sin có tần số điều chỉnh được (thực hành đặt 500 Hz).' },
  { num: '(4)', name: 'Một loa nhỏ', desc: 'Ghép sát đầu dưới của ống trụ để phát sóng âm vào cột khí (có thể thay bằng âm thoa La).' },
  { num: '(5)', name: 'Giá đỡ ống trụ', desc: 'Giữ ống trụ dựng đứng chắc chắn trên mặt bàn thí nghiệm.' },
];

const DESIGN_QA = [
  {
    q: 'a) Khi pít-tông di chuyển dần ra xa loa, độ to của âm thanh nghe được thay đổi như thế nào?',
    a: 'Độ to của âm thanh nghe được thay đổi tuần hoàn: lúc tăng lên đạt cực đại (nghe to nhất do cộng hưởng sóng dừng trong cột khí), lúc giảm xuống nhỏ nhất.',
  },
  {
    q: 'b) Khoảng cách giữa hai vị trí liên tiếp của pít-tông mà âm thanh nghe được to nhất cho phép xác định đại lượng nào của sóng âm?',
    a: 'Tại pít-tông là nút sóng. Hai vị trí liên tiếp của pít-tông cho âm to nhất tương ứng với hai nút sóng liên tiếp, nên khoảng cách d = l₂ - l₁ cho phép xác định nửa bước sóng (λ/2), từ đó suy ra bước sóng λ = 2d.',
  },
  {
    q: 'c) Cần đo đại lượng nào để tính được tốc độ truyền âm?',
    a: 'Cần đo chiều dài cột khí tại hai vị trí cộng hưởng liên tiếp (l₁ và l₂) và đọc tần số f trên máy phát tần số. Sau đó tính v = λ·f = 2(l₂ - l₁)·f.',
  },
];

export default function PreparationPage() {
  const {controller, navigation}=useSoundSpeedSession();
  const onNext=navigation.next, onPrev=navigation.previous;
  const {openIdx,setOpenIdx}=controller;

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-5xl w-full space-y-7 pb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-purple-600 pb-3 inline-block">
            I. Dụng cụ &amp; II. Thiết kế phương án (Hình 15.1)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EQUIPMENT.map((item) => (
            <div key={item.num} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-purple-300 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-purple-100 text-purple-700 font-black text-xs">{item.num}</span>
                <h3 className="font-bold text-slate-800 text-sm">{item.name}</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Các bước tiến hành theo SGK */}
        <div className="bg-purple-50 border border-purple-200 rounded-2xl p-5 space-y-2">
          <div className="font-black text-purple-800 text-xs uppercase tracking-wider">
            III. Quy trình tiến hành thí nghiệm (SGK trang 58–59)
          </div>
          <ol className="text-sm text-slate-700 list-decimal pl-5 space-y-1.5">
            <li>Điều chỉnh máy phát tần số đến giá trị <InlineMath math="f = 500\text{ Hz}" /> và bật nguồn.</li>
            <li>Dùng dây kéo pít-tông di chuyển chậm trong ống cho đến lúc nghe âm thanh <b>to nhất lần 1</b>. Đọc chiều dài cột khí <InlineMath math="l_1" /> ghi vào Bảng 15.1 (lặp lại 3 lần).</li>
            <li>Tiếp tục kéo pít-tông lên cao cho đến lúc nghe âm thanh <b>to nhất lần 2</b>. Đọc chiều dài cột khí <InlineMath math="l_2" /> ghi vào Bảng 15.1 (lặp lại 3 lần).</li>
          </ol>
        </div>

        {/* Câu hỏi thiết kế phương án */}
        <div className="space-y-2.5">
          <h3 className="font-black text-slate-700 uppercase text-sm tracking-wider">
            Câu hỏi định hướng (Bấm để xem gợi ý)
          </h3>
          {DESIGN_QA.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-5 py-3.5 text-left flex justify-between items-center gap-4 hover:bg-slate-50"
              >
                <span className="font-bold text-slate-800 text-sm">{item.q}</span>
                <span className="text-purple-600 font-bold text-xs shrink-0">
                  {openIdx === idx ? 'Ẩn ▲' : 'Gợi ý ▼'}
                </span>
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-4 pt-1 text-sm text-slate-600 border-t border-slate-100 bg-purple-50/40 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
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
            className="px-8 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-lg shadow-purple-600/25 hover:bg-purple-700 transition-all"
          >
            Vào Phòng Thí Nghiệm 3D ➔
          </button>
        </div>
      </div>
    </div>
  );
}
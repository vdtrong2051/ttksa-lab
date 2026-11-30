import {useSoundFrequencySession} from '../context'
import { useState } from 'react';

const EQUIPMENT = [
  { num: '(1)', name: 'Dao động kí điện tử và dây đo', desc: 'Hiển thị đồ thị dao động điện theo thời gian để đo trực tiếp chu kì T.' },
  { num: '(2)', name: 'Micro', desc: 'Thu sóng âm từ không khí và chuyển đổi thành tín hiệu điện có cùng tần số.' },
  { num: '(3)', name: 'Bộ khuếch đại tín hiệu', desc: 'Tăng cường độ tín hiệu điện rất nhỏ từ micro để dao động kí đọc rõ nét.' },
  { num: '(4)', name: 'Âm thoa và búa cao su', desc: 'Nguồn phát sóng âm chuẩn có tần số ổn định khi gõ nhẹ bằng búa cao su.' },
  { num: '(5)', name: 'Giá đỡ và kẹp giữ âm thoa', desc: 'Cố định âm thoa và micro đúng vị trí (cách nhau khoảng 20 cm).' },
];

const DESIGN_QUESTIONS = [
  {
    q: '1. Sóng âm truyền tới dao động kí như thế nào?',
    a: 'Âm thoa dao động phát ra sóng âm truyền qua không khí đến màng micro. Micro chuyển dao động âm thành tín hiệu điện dao động, truyền qua bộ khuếch đại và theo dây đo đưa vào cổng tín hiệu của dao động kí điện tử.',
  },
  {
    q: '2. Tại sao tần số dao động của tín hiệu đưa vào dao động kí lại bằng tần số dao động của âm thoa?',
    a: 'Vì màng micro thực hiện dao động cưỡng bức dưới tác dụng của sóng âm do âm thoa phát ra. Tần số của dao động cưỡng bức luôn bằng tần số của ngoại lực tuần hoàn (tần số âm thoa), nên dòng điện cảm ứng tạo ra cũng có cùng tần số đó.',
  },
  {
    q: '3. Thiết kế phương án thí nghiệm đo tần số sóng âm với các dụng cụ trên.',
    a: 'Cố định âm thoa trên giá đỡ, đặt micro hướng vào âm thoa cách khoảng 20 cm. Nối micro → bộ khuếch đại → cổng tín hiệu vào của dao động kí. Chỉnh TRIGGER MODE về AUTO, chỉnh VOLTS/DIV và TIME/DIV phù hợp. Gõ nhẹ búa cao su vào âm thoa, đo chu kì T trên màn hình 3 lần, tính giá trị trung bình rồi suy ra f = 1/T.',
  },
  {
    q: '4. Làm thế nào để giảm ảnh hưởng của tiếng ồn bên ngoài đến phép đo?',
    a: 'Tiến hành thí nghiệm trong phòng yên tĩnh (đóng cửa, hạn chế nói chuyện), đặt micro đủ gần nguồn âm (khoảng 20 cm) và hướng trực tiếp đầu thu về phía nhánh âm thoa để tỉ lệ tín hiệu/nhiễu (SNR) đạt lớn nhất.',
  },
];

export default function PreparationPage() {
  const {navigation}=useSoundFrequencySession();
  const onNext=navigation.next; const onPrev=navigation.previous;
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto">
      <div className="max-w-5xl w-full space-y-8 pb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-sky-500 pb-3 inline-block">
            1. Dụng cụ & Thiết kế phương án thí nghiệm
          </h2>
        </div>

        {/* Danh sách dụng cụ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EQUIPMENT.map((item) => (
            <div key={item.num} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-sky-300 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-sky-100 text-sky-700 font-black text-xs">{item.num}</span>
                <h3 className="font-bold text-slate-800 text-sm">{item.name}</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Lưu ý vận hành dao động kí */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col md:flex-row gap-4 items-start">
          <div className="px-3 py-1 bg-amber-500 text-white font-black rounded-lg text-xs uppercase shrink-0">
            Lưu ý cài đặt
          </div>
          <ul className="text-sm text-amber-900 space-y-1 list-disc pl-4">
            <li>Nối dây đo với cổng tín hiệu vào; nối bộ khuếch đại tín hiệu micro vào dây đo.</li>
            <li>Đặt <b>TRIGGER MODE</b> ở chế độ <b>AUTO</b>.</li>
            <li>Điều chỉnh núm <b>VOLTS/DIV</b> và <b>TIME/DIV</b> cho tới khi quan sát rõ 2–4 chu kì sóng ổn định trên màn hình.</li>
          </ul>
        </div>

        {/* 4 câu hỏi thiết kế phương án */}
        <div className="space-y-3">
          <h3 className="font-black text-slate-700 uppercase text-sm tracking-wider">
            Câu hỏi thiết kế phương án (Bấm để xem gợi ý)
          </h3>
          {DESIGN_QUESTIONS.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors"
              >
                <span className="font-bold text-slate-800 text-sm md:text-base">{item.q}</span>
                <span className="text-sky-600 font-bold text-xs shrink-0">{openIdx === idx ? 'Ẩn ▲' : 'Gợi ý ▼'}</span>
              </button>
              {openIdx === idx && (
                <div className="px-5 pb-4 pt-1 text-sm text-slate-600 border-t border-slate-100 bg-sky-50/40 leading-relaxed">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-4 justify-end pt-2">
          <button
            onClick={onPrev}
            className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-colors"
          >
            ← Quay lại
          </button>
          <button
            onClick={onNext}
            className="px-8 py-3 bg-sky-600 text-white font-bold rounded-xl shadow-lg shadow-sky-600/25 hover:bg-sky-700 transition-all"
          >
            Vào Phòng Thí Nghiệm 3D ➔
          </button>
        </div>
      </div>
    </div>
  );
}
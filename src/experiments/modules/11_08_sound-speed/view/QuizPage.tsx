import type {ReactNode} from 'react'
import {useSoundSpeedSession} from '../context'
import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface QuizItem {
  id: number;
  question: ReactNode;
  options: string[];
  correctIdx: number;
  explanation: ReactNode;
}

const LABELS = ['A', 'B', 'C', 'D'];

const QUIZ_LIST: QuizItem[] = [
  {
    id: 1,
    question: (
      <span>
        Trong thí nghiệm đo tốc độ truyền âm với tần số <InlineMath math={String.raw`f = 500\ \text{Hz}`} />, hai vị trí liên tiếp của pít-tông nghe thấy âm to nhất ứng với chiều dài cột khí{' '}
        <InlineMath math={String.raw`l_1 = 15{,}8\ \text{cm}`} /> và <InlineMath math={String.raw`l_2 = 49{,}8\ \text{cm}`} />. Tốc độ truyền âm đo được là:
      </span>
    ),
    options: ['316 m/s', '330 m/s', '340 m/s', '350 m/s'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`d = l_2 - l_1 = 49{,}8 - 15{,}8 = 34{,}0\ \text{cm} = 0{,}34\ \text{m}`} />
        <BlockMath math={String.raw`v = 2df = 2 \times 0{,}34 \times 500 = 340\ \text{m/s}`} />
      </div>
    ),
  },
  {
    id: 2,
    question: 'Trong Bài 15, tại sao ta không tính tốc độ truyền âm trực tiếp từ l₁ (theo công thức λ = 4l₁) mà phải tính qua hiệu d = l₂ - l₁?',
    options: [
      'Vì pít-tông không thể kéo sát xuống đáy ống',
      'Vì bụng sóng ở đầu hở gần loa hơi lệch ra ngoài miệng ống một đoạn Δl₀, lấy hiệu l₂ - l₁ sẽ triệt tiêu sai số này',
      'Vì máy phát tần số không chính xác ở vị trí l₁',
      'Vì tốc độ âm thay đổi khi kéo pít-tông lên cao',
    ],
    correctIdx: 1,
    explanation:
      'Do hiệu ứng đầu hở, bụng sóng nằm lệch ra ngoài miệng ống một đoạn Δl₀. Khi lấy hiệu l₂ - l₁ = (3λ/4 - Δl₀) - (λ/4 - Δl₀) = λ/2, sai số hệ thống Δl₀ bị triệt tiêu hoàn toàn.',
  },
  {
    id: 3,
    question: (
      <span>
        Một phép đo thu được <InlineMath math={String.raw`d = 34{,}0 \pm 0{,}2\ \text{cm}`} /> và{' '}
        <InlineMath math={String.raw`f = 500 \pm 2\ \text{Hz}`} />. Sai số tỉ đối <InlineMath math="\delta v" /> của phép đo tốc độ truyền âm gần nhất với giá trị nào?
      </span>
    ),
    options: ['0,59%', '0,99%', '1,40%', '2,20%'],
    correctIdx: 1,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`\delta v = \frac{\Delta d}{\bar{d}} + \frac{\Delta f}{\bar{f}} = \frac{0{,}2}{34{,}0} + \frac{2}{500} \approx 0{,}00588 + 0{,}004 = 0{,}00988 \approx 0{,}99\%`} />
      </div>
    ),
  },
];

export default function QuizPage() {
  const {controller, navigation}=useSoundSpeedSession();
  const onNext=navigation.next, onPrev=navigation.previous;
  const {selected,setSelected,submitted,setSubmitted}=controller;

  const score = QUIZ_LIST.reduce((acc, q) => (selected[q.id] === q.correctIdx ? acc + 1 : acc), 0);

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-4xl w-full space-y-6 pb-8">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-purple-600 pb-2">
            Luyện Tập Xử Lí Số Liệu Bài 15
          </h2>
          {submitted && (
            <div className="px-4 py-2 rounded-xl bg-emerald-100 text-emerald-800 font-black text-sm">
              Kết quả: {score} / {QUIZ_LIST.length} câu đúng
            </div>
          )}
        </div>

        <div className="space-y-5">
          {QUIZ_LIST.map((item) => {
            const userChoice = selected[item.id];
            return (
              <div key={item.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
                <div className="font-bold text-slate-800 text-base leading-relaxed">
                  <span className="text-purple-600 mr-2">Câu {item.id}:</span>
                  {item.question}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.options.map((opt, idx) => {
                    const isPicked = userChoice === idx;
                    const isCorrect = idx === item.correctIdx;
                    let cls = 'border-slate-200 bg-slate-50 hover:border-purple-300 text-slate-700';
                    if (submitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                      else if (isPicked && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-700';
                    } else if (isPicked) {
                      cls = 'border-purple-500 bg-purple-50 text-purple-800 font-bold';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => !submitted && setSelected({ ...selected, [item.id]: idx })}
                        className={`p-3.5 rounded-xl border text-left text-sm transition-all flex items-start gap-2 ${cls}`}
                      >
                        <span translate="no" className="notranslate font-black shrink-0">
                          {LABELS[idx]}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="p-4 rounded-xl bg-purple-50 border border-purple-200 text-sm text-slate-700">
                    <div className="font-bold text-purple-800 mb-1">Hướng dẫn giải:</div>
                    {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3 justify-between pt-2">
          <button
            onClick={onPrev}
            className="px-6 py-3 bg-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-300 transition-colors"
          >
            ← Quay lại
          </button>

          <div className="flex gap-3">
            {!submitted ? (
              <button
                disabled={QUIZ_LIST.some(q=>selected[q.id]===undefined)}
                onClick={() => setSubmitted(true)}
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-md hover:bg-emerald-700 transition-all"
              >
                Kiểm tra Đáp án
              </button>
            ) : (
              <button
                onClick={() => {
                  setSubmitted(false);
                  setSelected({});
                }}
                className="px-6 py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 transition-all"
              >
                Làm lại
              </button>
            )}
            <button
              onClick={onNext}
              className="px-8 py-3 bg-purple-600 text-white font-bold rounded-xl shadow-lg hover:bg-purple-700 transition-all"
            >
              Xuất Phiếu Báo Cáo ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
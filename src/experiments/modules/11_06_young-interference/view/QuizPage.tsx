import { useYoungInterferenceSession } from '../context'
import type { ReactNode } from 'react';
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
        Trong thí nghiệm Young, biết <InlineMath math={String.raw`a = 0{,}5\ \text{mm}`} />,{' '}
        <InlineMath math={String.raw`D = 1{,}5\ \text{m}`} />, chiếu ánh sáng đơn sắc có bước sóng{' '}
        <InlineMath math={String.raw`\lambda = 600\ \text{nm}`} />. Khoảng cách giữa 5 vân sáng liên tiếp trên màn là bao nhiêu?
      </span>
    ),
    options: ['9,0 mm', '7,2 mm', '1,8 mm', '3,6 mm'],
    correctIdx: 1,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`i = \frac{\lambda D}{a} = \frac{0{,}6 \times 1{,}5}{0{,}5} = 1{,}8\ \text{mm}`} />
        <p>
          Khoảng cách giữa 5 vân sáng liên tiếp bằng <InlineMath math="4i = 4 \times 1{,}8 = 7{,}2\ \text{mm}" />.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    question: (
      <span>
        Chiếu đồng thời hai bức xạ đơn sắc <InlineMath math={String.raw`\lambda_1 = 400\ \text{nm}`} /> và{' '}
        <InlineMath math={String.raw`\lambda_2 = 600\ \text{nm}`} /> vào hai khe Young (<InlineMath math={String.raw`a = 0{,}5\ \text{mm}`} />,{' '}
        <InlineMath math={String.raw`D = 1{,}5\ \text{m}`} />). Khoảng cách ngắn nhất từ vân trung tâm đến vân sáng cùng màu với nó là:
      </span>
    ),
    options: ['1,8 mm', '2,4 mm', '3,6 mm', '4,8 mm'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`\frac{k_1}{k_2} = \frac{\lambda_2}{\lambda_1} = \frac{600}{400} = \frac{3}{2} \implies i_{\text{trùng}} = 3 i_1 = 2 i_2`} />
        <BlockMath math={String.raw`i_2 = \frac{0{,}6 \times 1{,}5}{0{,}5} = 1{,}8\ \text{mm} \implies i_{\text{trùng}} = 2 \times 1{,}8 = 3{,}6\ \text{mm}`} />
      </div>
    ),
  },
  {
    id: 3,
    question: (
      <span>
        Thực hiện giao thoa Young với ánh sáng trắng (<InlineMath math={String.raw`380\ \text{nm} \le \lambda \le 760\ \text{nm}`} />), biết{' '}
        <InlineMath math={String.raw`a = 1\ \text{mm}`} />, <InlineMath math={String.raw`D = 2\ \text{m}`} />. Bề rộng quang phổ bậc 1 trên màn là:
      </span>
    ),
    options: ['0,38 mm', '0,76 mm', '1,14 mm', '1,52 mm'],
    correctIdx: 1,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`\Delta x_1 = \frac{(\lambda_{\text{đỏ}} - \lambda_{\text{tím}})D}{a} = \frac{(0{,}76 - 0{,}38)\times 2}{1} = 0{,}76\ \text{mm}`} />
      </div>
    ),
  },
];

export default function QuizPage() {
  const {navigation, controller} = useYoungInterferenceSession();
  const onPrev = navigation.previous;
  const onNext = navigation.next;
  const {selected,setSelected,submitted,setSubmitted}=controller;

  const score = QUIZ_LIST.reduce((acc, q) => (selected[q.id] === q.correctIdx ? acc + 1 : acc), 0);

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-4xl w-full space-y-6 pb-8">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-indigo-600 pb-2">
            Luyện Tập Giao Thoa Ánh Sáng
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
                  <span className="text-indigo-600 mr-2">Câu {item.id}:</span>
                  {item.question}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.options.map((opt, idx) => {
                    const isPicked = userChoice === idx;
                    const isCorrect = idx === item.correctIdx;
                    let cls = 'border-slate-200 bg-slate-50 hover:border-indigo-300 text-slate-700';
                    if (submitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                      else if (isPicked && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-700';
                    } else if (isPicked) {
                      cls = 'border-indigo-500 bg-indigo-50 text-indigo-800 font-bold';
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
                  <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-sm text-slate-700">
                    <div className="font-bold text-indigo-800 mb-1">Hướng dẫn giải:</div>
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
              className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all"
            >
              Xuất Phiếu Báo Cáo ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
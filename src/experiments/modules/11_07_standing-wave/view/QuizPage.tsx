import {useStandingWaveSession} from '../context'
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
        Một sợi dây dài <InlineMath math={String.raw`L = 1{,}2\ \text{m}`} /> có hai đầu cố định. Khi rung với tần số{' '}
        <InlineMath math={String.raw`f = 60\ \text{Hz}`} />, trên dây hình thành sóng dừng ổn định với <b>3 bó sóng</b> (4 nút kể cả 2 đầu). Tốc độ truyền sóng trên dây là:
      </span>
    ),
    options: ['24 m/s', '36 m/s', '48 m/s', '72 m/s'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`L = 3\frac{\lambda}{2} \implies \lambda = \frac{2L}{3} = \frac{2 \times 1{,}2}{3} = 0{,}8\ \text{m}`} />
        <BlockMath math={String.raw`v = \lambda \cdot f = 0{,}8 \times 60 = 48\ \text{m/s}`} />
      </div>
    ),
  },
  {
    id: 2,
    question: (
      <span>
        Một dây đàn hồi dài <InlineMath math={String.raw`L = 1{,}0\ \text{m}`} />, một đầu cố định và một đầu tự do, tốc độ truyền sóng trên dây là{' '}
        <InlineMath math={String.raw`v = 40\ \text{m/s}`} />. Để trên dây xuất hiện đúng <b>3 nút sóng</b> và <b>3 bụng sóng</b> (tính cả 2 đầu), tần số rung phải bằng:
      </span>
    ),
    options: ['30 Hz', '40 Hz', '50 Hz', '60 Hz'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <p>
          Dây 1 đầu cố định – 1 đầu tự do có 3 nút và 3 bụng ứng với <InlineMath math={String.raw`k + 1 = 3 \implies k = 2 \implies m = 2k + 1 = 5`} />.
        </p>
        <BlockMath math={String.raw`f = m\frac{v}{4L} = 5 \times \frac{40}{4 \times 1{,}0} = 50\ \text{Hz}`} />
      </div>
    ),
  },
  {
    id: 3,
    question: (
      <span>
        Một ống sáo hở hai đầu có chiều dài <InlineMath math={String.raw`L = 0{,}5\ \text{m}`} />. Biết tốc độ truyền âm trong không khí là{' '}
        <InlineMath math={String.raw`v = 340\ \text{m/s}`} />. Tần số âm cơ bản (<InlineMath math="f_1" />) và họa âm bậc 2 (<InlineMath math="f_2" />) của ống sáo lần lượt là:
      </span>
    ),
    options: ['170 Hz và 340 Hz', '340 Hz và 680 Hz', '340 Hz và 1020 Hz', '680 Hz và 1360 Hz'],
    correctIdx: 1,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`f_1 = \frac{v}{2L} = \frac{340}{2 \times 0{,}5} = 340\ \text{Hz} \implies f_2 = 2 f_1 = 680\ \text{Hz}`} />
      </div>
    ),
  },
  {
    id: 4,
    question: (
      <span>
        Một ống nghiệm hình trụ đáy kín, miệng hở có cột không khí dài <InlineMath math={String.raw`L = 25\ \text{cm}`} />, tốc độ âm{' '}
        <InlineMath math={String.raw`v = 340\ \text{m/s}`} />. Khi thổi ngang miệng ống, tần số âm cơ bản nghe được là bao nhiêu?
      </span>
    ),
    options: ['170 Hz', '340 Hz', '680 Hz', '1020 Hz'],
    correctIdx: 1,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`L = 0{,}25\ \text{m} \implies f_1 = \frac{v}{4L} = \frac{340}{4 \times 0{,}25} = 340\ \text{Hz}`} />
        <p>Lưu ý: Ống 1 đầu kín chỉ phát họa âm bậc lẻ (<InlineMath math="340\ \text{Hz},\ 1020\ \text{Hz},\ \dots" />).</p>
      </div>
    ),
  },
];

export default function QuizPage() {
  const {navigation, controller} = useStandingWaveSession();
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
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-teal-500 pb-2">
            Luyện Tập Sóng Dừng &amp; Nhạc Cụ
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
                  <span className="text-teal-600 mr-2">Câu {item.id}:</span>
                  {item.question}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.options.map((opt, idx) => {
                    const isPicked = userChoice === idx;
                    const isCorrect = idx === item.correctIdx;
                    let cls = 'border-slate-200 bg-slate-50 hover:border-teal-300 text-slate-700';
                    if (submitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                      else if (isPicked && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-700';
                    } else if (isPicked) {
                      cls = 'border-teal-500 bg-teal-50 text-teal-800 font-bold';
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
                  <div className="p-4 rounded-xl bg-teal-50 border border-teal-200 text-sm text-slate-700">
                    <div className="font-bold text-teal-800 mb-1">Hướng dẫn giải:</div>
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
                disabled={Object.keys(selected).length!==QUIZ_LIST.length} onClick={() => setSubmitted(true)}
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
              className="px-8 py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transition-all"
            >
              Xuất Phiếu Báo Cáo ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
import type {ReactNode} from 'react'
import {useSoundFrequencySession} from '../context'

import { InlineMath, BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';

interface QuizItem {
  id: number;
  question: ReactNode;
  options: string[];
  correctIdx: number;
  explanation: ReactNode;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const QUIZ_LIST: QuizItem[] = [
  {
    id: 1,
    question: (
      <span>
        Trên màn hình dao động kí, đặt núm <InlineMath math={String.raw`\text{TIME/DIV} = 0{,}5\ \text{ms/ô}`} />. Học sinh đếm được độ dài của 1 chu kì sóng âm chiếm đúng <b>5,1 ô ngang</b>. Tần số sóng âm đo được gần nhất với nốt nhạc nào trong Bảng 10.2?
      </span>
    ),
    options: ['Đô (262 Hz)', 'Mi (330 Hz)', 'Son (392 Hz)', 'La (440 Hz)'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`T = 5{,}1 \times 0{,}5\ \text{ms} = 2{,}55\ \text{ms} = 2{,}55 \times 10^{-3}\ \text{s}`} />
        <BlockMath math={String.raw`f = \frac{1}{T} = \frac{1}{2{,}55 \times 10^{-3}} \approx 392{,}2\ \text{Hz}`} />
        <p>
          Đối chiếu Bảng 10.2, giá trị này tương ứng với nốt <b>Son (G) – 392 Hz</b>.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    question: 'Trong bộ thí nghiệm Hình 10.3, vai trò của bộ khuếch đại tín hiệu (3) là gì?',
    options: [
      'Thay đổi tần số sóng âm phát ra từ âm thoa',
      'Khuếch đại biên độ tín hiệu điện nhỏ từ micro mà không làm thay đổi tần số',
      'Tạo ra sóng âm chuẩn để hiệu chỉnh micro',
      'Loại bỏ hoàn toàn chu kì của dòng điện',
    ],
    correctIdx: 1,
    explanation:
      'Tín hiệu điện tạo ra ở micro có biên độ rất nhỏ nên cần bộ khuếch đại làm tăng biên độ để hiển thị rõ nét trên màn hình dao động kí, đồng thời giữ nguyên tần số dao động.',
  },
  {
    id: 3,
    question: (
      <span>
        Một học sinh đo chu kì sóng âm của một âm thoa 3 lần thu được:{' '}
        <InlineMath math={String.raw`T_1 = 2{,}26\ \text{ms}`} />,{' '}
        <InlineMath math={String.raw`T_2 = 2{,}28\ \text{ms}`} />,{' '}
        <InlineMath math={String.raw`T_3 = 2{,}27\ \text{ms}`} />. Giá trị tần số trung bình của âm thoa này là bao nhiêu?
      </span>
    ),
    options: ['294 Hz', '349 Hz', '440,5 Hz', '494 Hz'],
    correctIdx: 2,
    explanation: (
      <div className="space-y-1">
        <BlockMath math={String.raw`\bar{T} = \frac{2{,}26 + 2{,}28 + 2{,}27}{3} = 2{,}27\ \text{ms} = 2{,}27 \times 10^{-3}\ \text{s}`} />
        <BlockMath math={String.raw`\bar{f} = \frac{1}{\bar{T}} = \frac{1}{2{,}27 \times 10^{-3}} \approx 440{,}5\ \text{Hz}\ \text{(Nốt La - A)}`} />
      </div>
    ),
  },
];

export default function QuizPage() {
  const {controller, navigation}=useSoundFrequencySession();
  const onNext=navigation.next; const onPrev=navigation.previous;
  const {selected,setSelected,submitted,setSubmitted}=controller;

  const score = QUIZ_LIST.reduce(
    (acc, q) => (selected[q.id] === q.correctIdx ? acc + 1 : acc),
    0
  );

  return (
    <div
      translate="no"
      className="notranslate w-full h-full bg-slate-50 flex flex-col items-center p-6 md:p-10 overflow-y-auto"
    >
      <div className="max-w-4xl w-full space-y-6 pb-8">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 uppercase border-b-4 border-emerald-500 pb-2">
            Luyện Tập Xử Lí Số Liệu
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
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4"
              >
                <div className="font-bold text-slate-800 text-base leading-relaxed">
                  <span className="text-sky-600 mr-2">Câu {item.id}:</span>
                  {item.question}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.options.map((opt, idx) => {
                    const isPicked = userChoice === idx;
                    const isCorrect = idx === item.correctIdx;
                    let cls = 'border-slate-200 bg-slate-50 hover:border-sky-300 text-slate-700';
                    if (submitted) {
                      if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 text-emerald-800 font-bold';
                      else if (isPicked && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-700';
                    } else if (isPicked) {
                      cls = 'border-sky-500 bg-sky-50 text-sky-800 font-bold';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => !submitted && setSelected({ ...selected, [item.id]: idx })}
                        className={`p-3.5 rounded-xl border text-left text-sm transition-all flex items-start gap-2 ${cls}`}
                      >
                        <span translate="no" className="notranslate font-black shrink-0">
                          {OPTION_LABELS[idx]}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-sm text-slate-700">
                    <div className="font-bold text-sky-800 mb-1">Hướng dẫn giải:</div>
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
                disabled={QUIZ_LIST.some(q=>selected[q.id]===undefined)} onClick={() => setSubmitted(true)}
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
              className="px-8 py-3 bg-sky-600 text-white font-bold rounded-xl shadow-lg hover:bg-sky-700 transition-all"
            >
              Xuất Phiếu Báo Cáo ➔
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
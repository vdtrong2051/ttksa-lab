import {useSoundFrequencySession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const LinedSpace = ({ rows }: { rows: number }) => (
    <div className="space-y-[1.45rem] mt-3 mb-1 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="w-full border-b border-dotted border-slate-500" />
      ))}
    </div>
  );

export default function ReportPage() {
  const {controller, navigation}=useSoundFrequencySession();
   const onPrev=navigation.previous;
  const handlePrint = () => {
    window.print();
  };



  return (
    <div
      translate="no"
      className="notranslate w-full h-full flex flex-col font-sans text-slate-800 bg-slate-200 sf-report print-wrapper"
    >


      {/* THANH CÔNG CỤ */}
      <div className="no-print flex justify-between items-center bg-white px-4 py-2.5 rounded-xl shadow-sm mx-6 mt-3 mb-3 border border-slate-300 shrink-0">
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-slate-100 font-bold rounded-lg text-xs text-slate-700 hover:bg-slate-200 transition-colors"
        >
          ← Quay lại
        </button>
        <div className="font-black text-sky-700 uppercase tracking-widest text-sm">
          Phiếu Báo Cáo Thực Hành (2 Mặt A4)
        </div>
        <button
          onClick={handlePrint}
          className="px-5 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
        >
          🖨 In Báo Cáo (2 mặt)
        </button>
      </div>

      {/* KHU VỰC XEM TRƯỚC 2 TỜ A4 */}
      <div className="flex-1 min-h-0 overflow-y-auto print-scroll-area px-4 pb-10 space-y-6">
        {/* ================= MẶT TRƯỚC (TRANG 1) ================= */}
        <div className="a4-sheet page-break-after bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13.5px] box-border">
          <div className="text-center mb-3">
            <h1 className="text-[18px] font-bold uppercase tracking-wide">Báo Cáo Thực Hành Vật Lí 11</h1>
            <h2 className="text-[14px] font-bold uppercase text-slate-700 mt-0.5">
              Thực Hành Đo Tần Số Sóng Âm
            </h2>
          </div>

          <div className="mb-3 text-[13px]">
            <div className="flex gap-3 items-end">
              <span className="font-bold whitespace-nowrap">Họ và tên:</span>
              <div className="flex-1 border-b border-dotted border-black" />
              <span className="font-bold whitespace-nowrap ml-3">Lớp:</span>
              <div className="w-24 border-b border-dotted border-black" />
              <span className="font-bold whitespace-nowrap ml-3">Nhóm:</span>
              <div className="w-16 border-b border-dotted border-black" />
            </div>
          </div>

          <hr className="border-slate-800 mb-4 border-t-[1.5px]" />

          <div className="space-y-4">
            {/* MỤC 1 */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">1. Thông số nguồn âm và dao động kí</h3>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 pl-1 text-[13px]">
                <div>
                  Âm thoa chọn (nốt nhạc): <b>{controller.fork.note}</b>
                </div>
                <div>
                  Tần số chuẩn trên âm thoa:{' '}
                  <b>{controller.fork.freq} Hz</b>
                </div>
                <div>
                  Thang thời gian (<InlineMath math={String.raw`\text{TIME/DIV}`} />):{' '}
                  <b>{[...new Set(controller.trials.map(t=>t.timeDivMs))].join(" / ") || "—"}</b> ms/ô
                </div>
                <div>
                  Thang điện áp (<InlineMath math={String.raw`\text{VOLTS/DIV}`} />):{' '}
                  <b>{[...new Set(controller.trials.map(t=>t.voltsDiv))].join(" / ") || "—"}</b> V/ô
                </div>
              </div>
            </section>

            {/* MỤC 2 */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">2. Bảng số liệu đo thực nghiệm (Bảng 10.1)</h3>
              <table className="w-full border-collapse border border-slate-700 text-center text-[12.5px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-700 py-1.5 px-1 w-16">Lần đo</th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`T_i\ (\text{ms})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`T_i\ (\text{s})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`f_i = \frac{1}{T_i}\ (\text{Hz})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`\Delta f_i = \left|\bar{f} - f_i\right|\ (\text{Hz})`} />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((n) => (
                    <tr key={n}>
                      <td className="border border-slate-700 py-2.5 font-bold">Lần {n}</td>
                      <td className="border border-slate-700 py-2.5">{controller.trials[n-1]?.T_ms.toFixed(3) ?? "—"}</td>
                      <td className="border border-slate-700 py-2.5">{controller.trials[n-1]?.T_s.toFixed(6) ?? "—"}</td>
                      <td className="border border-slate-700 py-2.5">{controller.trials[n-1]?.f_hz.toFixed(2) ?? "—"}</td>
                      <td className="border border-slate-700 py-2.5">{controller.trials[n-1] ? Math.abs(controller.avgF-controller.trials[n-1].f_hz).toFixed(2) : "—"}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold">
                    <td className="border border-slate-700 py-2.5">TB</td>
                    <td className="border border-slate-700 py-2.5 text-left pl-2">
                      {controller.trials.length ? controller.avgT_ms.toFixed(3) : "—"}
                    </td>
                    <td className="border border-slate-700 py-2.5 text-left pl-2">
                      {controller.trials.length ? (controller.avgT_ms/1000).toFixed(6) : "—"}
                    </td>
                    <td className="border border-slate-700 py-2.5 text-left pl-2">
                      {controller.trials.length ? controller.avgF.toFixed(2) : "—"}
                    </td>
                    <td className="border border-slate-700 py-2.5 text-left pl-2">
                      {controller.trials.length ? controller.deltaF.toFixed(2) : "—"}
                    </td>
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 3 */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1">3. Chọn 1 lần đo và vẽ đồ thị sóng âm</h3>
              <p className="text-[12.5px] mb-2">
                Chọn số liệu <b>Lần đo thứ .....</b> có <InlineMath math={String.raw`T = \dots\dots\ \text{ms}`} />{' '}
                (ứng với <InlineMath math={String.raw`n = \dots\dots`} /> ô ngang). Vẽ ít nhất 2 chu kì sóng hình sin lên lưới tọa độ và đánh dấu 1 chu kì <InlineMath math={String.raw`T`} />:
              </p>

              <div className="flex flex-col items-center">
                <svg
                  viewBox="0 0 540 194"
                  className="w-[490px] h-auto border border-slate-700 bg-white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {Array.from({ length: 11 }).map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={20 + i * 50}
                      y1={10}
                      x2={20 + i * 50}
                      y2={184}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                  ))}
                  {Array.from({ length: 7 }).map((_, j) => (
                    <line
                      key={`h-${j}`}
                      x1={20}
                      y1={10 + j * 29}
                      x2={520}
                      y2={10 + j * 29}
                      stroke="#cbd5e1"
                      strokeWidth="1"
                    />
                  ))}
                  <line x1="20" y1="184" x2="20" y2="7" stroke="#0f172a" strokeWidth="1.6" />
                  <polygon points="20,3 16.5,11 23.5,11" fill="#0f172a" />
                  <line x1="20" y1="97" x2="526" y2="97" stroke="#0f172a" strokeWidth="1.6" />
                  <polygon points="532,97 524,93.5 524,100.5" fill="#0f172a" />
                  <text x="26" y="16" fontSize="11.5" fontWeight="bold" fill="#0f172a">
                    u (V)
                  </text>
                  <text x="498" y="90" fontSize="11.5" fontWeight="bold" fill="#0f172a">
                    t (ms)
                  </text>
                  <text x="8" y="101" fontSize="11" fontWeight="bold" fill="#0f172a">
                    0
                  </text>
                </svg>
                <div className="text-[12px] text-slate-600 mt-1.5 flex gap-10">
                  <span>Quy ước tỉ lệ vẽ: 1 ô ngang = ............ ms</span>
                  <span>1 ô dọc = ............ V</span>
                </div>
              </div>
            </section>

            {/* MỤC 4 */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                4. Xử lí số liệu: Tính tần số sóng và sai số phép đo
              </h3>
              <div className="pl-1 space-y-3 text-[12.5px]">
                <div>
                  <p className="leading-loose">
                    <b>a) Giá trị trung bình:</b>{' '}
                    <InlineMath math={String.raw`\displaystyle \bar{T} = \frac{T_1 + T_2 + T_3}{3}`} /> ;{' '}
                    <InlineMath math={String.raw`\displaystyle f_i = \frac{1}{T_i}`} /> (đổi{' '}
                    <InlineMath math={String.raw`T_i`} /> ra giây) ;{' '}
                    <InlineMath math={String.raw`\displaystyle \bar{f} = \frac{f_1 + f_2 + f_3}{3}`} />
                  </p>
                  <LinedSpace rows={2} />
                </div>

                <div>
                  <p className="leading-loose">
                    <b>b) Sai số tuyệt đối trung bình của tần số:</b>{' '}
                    <InlineMath math={String.raw`\displaystyle \Delta f_i = \left|\bar{f} - f_i\right|`} /> ;{' '}
                    <InlineMath math={String.raw`\displaystyle \overline{\Delta f} = \frac{\Delta f_1 + \Delta f_2 + \Delta f_3}{3}`} />
                  </p>
                  <LinedSpace rows={2} />
                </div>

                <div>
                  <p className="leading-loose">
                    <b>c) Sai số tỉ đối (phần trăm):</b>{' '}
                    <InlineMath math={String.raw`\displaystyle \delta f = \frac{\overline{\Delta f}}{\bar{f}} \cdot 100\%`} />
                  </p>
                  <LinedSpace rows={2} />
                </div>

                <div>
                  <p className="leading-relaxed">
                    <b>d) Kết quả phép đo:</b>{' '}
                    <InlineMath math={String.raw`\displaystyle f = \bar{f} \pm \overline{\Delta f} = \dots\dots\dots\dots \pm \dots\dots\dots\dots\ (\text{Hz})`} />
                  </p>
                  <p className="mt-1.5">
                    <b>Nhận xét</b> (so sánh với <InlineMath math={String.raw`f_0`} /> ghi trên âm thoa và nguyên nhân gây sai số):
                  </p>
                  <LinedSpace rows={3} />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ================= MẶT SAU (TRANG 2) ================= */}
        <div className="a4-sheet bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13.5px] box-border flex flex-col">
          <div className="space-y-5 flex-1">
            {/* MỤC 5: BẪY LÍ THUYẾT */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-1.5">
                5. Bẫy lí thuyết – Nhận định Đúng / Sai
              </h3>
              <p className="text-[12.5px] mb-2">
                Đánh dấu <b>(X)</b> vào ô <b>Đ</b> (Đúng) hoặc <b>S</b> (Sai) cho mỗi phát biểu sau:
              </p>

              <table className="w-full text-left border-collapse border border-slate-700 text-[12.5px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="py-1.5 px-2 text-center w-9 border border-slate-700">Ý</th>
                    <th className="py-1.5 px-2 border border-slate-700">Phát biểu</th>
                    <th className="py-1.5 px-2 text-center w-11 border border-slate-700">Đ</th>
                    <th className="py-1.5 px-2 text-center w-11 border border-slate-700">S</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">a</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Đường hình sin hiển thị trên dao động kí điện tử là hình ảnh sóng âm trong không gian, nên khoảng cách giữa hai đỉnh liên tiếp trên màn hình chính là bước sóng <InlineMath math={String.raw`\lambda`} />.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">b</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Nếu gõ búa cao su vào âm thoa mạnh hơn, biên độ sóng trên màn hình tăng lên và tần số sóng âm đo được cũng tăng theo.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">c</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Khi dịch chuyển micro ra xa âm thoa hơn (ví dụ từ <InlineMath math={String.raw`20\ \text{cm}`} /> ra <InlineMath math={String.raw`40\ \text{cm}`} />), độ cao của đỉnh sóng giảm xuống nhưng chu kì <InlineMath math={String.raw`T`} /> đo được vẫn không đổi.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">d</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Khi vặn núm <InlineMath math={String.raw`\text{TIME/DIV}`} /> từ <InlineMath math={String.raw`1\ \text{ms/ô}`} /> sang <InlineMath math={String.raw`2\ \text{ms/ô}`} />, số chu kì hiển thị trên màn hình tăng gấp đôi vì tần số sóng âm đã tăng gấp đôi.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">e</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Tín hiệu điện đưa vào dao động kí có tần số bằng tần số âm thoa vì màng micro thực hiện dao động cưỡng bức dưới tác dụng của sóng âm.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">f</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Nếu sóng âm từ âm thoa truyền từ không khí vào nước thì chu kì sóng không đổi nhưng bước sóng sẽ tăng lên.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                </tbody>
              </table>

              <div className="mt-2.5 text-[12.5px]">
                <p className="font-bold">Chỉ ra ngắn gọn lỗi sai trong các phát biểu mà em chọn Sai (S):</p>
                <LinedSpace rows={3} />
              </div>
            </section>

            {/* MỤC 6: ỨNG DỤNG THỰC TIỄN */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-2">6. Ứng dụng thực tiễn</h3>

              <div className="space-y-4 text-[12.5px] pl-1">
                {/* Ứng dụng 1 */}
                <div>
                  <p className="font-bold mb-1">
                    Bài 1 (Lên dây đàn Guitar bằng điện thoại):
                  </p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Dây số 5 (nốt La) của đàn Guitar khi lên chuẩn có tần số <InlineMath math={String.raw`f_0 = 110\ \text{Hz}`} />. Một học sinh dùng ứng dụng dao động kí đặt thang <InlineMath math={String.raw`\text{TIME/DIV} = 2\ \text{ms/ô}`} /> để kiểm tra, quan sát thấy <b>2 chu kì liên tiếp</b> chiếm đúng <b>9,5 ô ngang</b>. Hãy tính tần số hiện tại của dây đàn và cho biết dây đang bị <b>chùng</b> hay <b>quá căng</b>, cần vặn khóa tăng hay giảm sức căng dây?
                  </p>
                  <LinedSpace rows={4} />
                </div>

                {/* Ứng dụng 2 */}
                <div>
                  <p className="font-bold mb-1">
                    Bài 2 (Cảm biến siêu âm hỗ trợ lùi xe ô tô):
                  </p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Cảm biến gắn ở đuôi xe ô tô phát ra một xung siêu âm ngắn truyền thẳng đến bức tường phía sau rồi thu lại xung phản xạ. Quan sát hai xung này trên màn hình dao động kí ở thang <InlineMath math={String.raw`\text{TIME/DIV} = 1\ \text{ms/ô}`} />, khoảng cách ngang giữa xung phát và xung phản xạ là <b>5,0 ô</b>. Biết tốc độ truyền âm trong không khí là <InlineMath math={String.raw`v = 340\ \text{m/s}`} />. Tính khoảng cách từ đuôi xe đến bức tường.
                  </p>
                  <LinedSpace rows={4} />
                </div>
              </div>
            </section>
          </div>

          {/* CHỮ KÝ Ở CUỐI MẶT SAU */}
          <div className="mt-5 pt-2 flex justify-end break-inside-avoid text-[12.5px]">
            <div className="text-center w-60">
              <p className="italic">Ngày ..... tháng ..... năm 20.....</p>
              <p className="font-bold mt-0.5">Người làm báo cáo</p>
              <p className="text-[11px] italic text-slate-500">(Ký và ghi rõ họ tên)</p>
              <div className="h-14" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
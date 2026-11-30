import {useSoundSpeedSession} from '../context'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const LinedSpace = ({ rows }: { rows: number }) => (
    <div className="space-y-[1.45rem] mt-2.5 mb-1 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="w-full border-b border-dotted border-slate-500" />
      ))}
    </div>
  );

export default function ReportPage() {
  const {controller, navigation}=useSoundSpeedSession();
  const onPrev=navigation.previous;
  const handlePrint = () => {
    window.print();
  };



  return (
    <div
      translate="no"
      className="notranslate w-full h-full flex flex-col font-sans text-slate-800 bg-slate-200 print-wrapper ss-report"
    >


      <div className="no-print flex justify-between items-center bg-white px-4 py-2.5 rounded-xl shadow-sm mx-6 mt-3 mb-3 border border-slate-300 shrink-0">
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-slate-100 font-bold rounded-lg text-xs text-slate-700 hover:bg-slate-200 transition-colors"
        >
          ← Quay lại
        </button>
        <div className="font-black text-purple-700 uppercase tracking-widest text-sm">
          Phiếu Báo Cáo Bài 15: Đo Tốc Độ Truyền Âm (2 Mặt A4)
        </div>
        <button
          onClick={handlePrint}
          className="px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
        >
          🖨 In Báo Cáo (2 mặt)
        </button>
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto print-scroll-area px-4 pb-10 space-y-6">
        {/* ================= MẶT TRƯỚC (TRANG 1) ================= */}
        <div className="a4-sheet page-break-after bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border">
          <div className="text-center mb-2.5">
            <h1 className="text-[17.5px] font-bold uppercase tracking-wide">Báo Cáo Thực Hành Vật Lí 11</h1>
            <h2 className="text-[13.5px] font-bold uppercase text-slate-700 mt-0.5">
              Bài 15: Thực Hành Đo Tốc Độ Truyền Âm
            </h2>
          </div>

          <div className="mb-2.5 text-[12.5px]">
            <div className="flex gap-3 items-end">
              <span className="font-bold whitespace-nowrap">Họ và tên:</span>
              <div className="flex-1 border-b border-dotted border-black" />
              <span className="font-bold whitespace-nowrap ml-3">Lớp:</span>
              <div className="w-24 border-b border-dotted border-black" />
              <span className="font-bold whitespace-nowrap ml-3">Nhóm:</span>
              <div className="w-16 border-b border-dotted border-black" />
            </div>
          </div>

          <hr className="border-slate-800 mb-3.5 border-t-[1.5px]" />

          <div className="space-y-4">
            {/* MỤC 1: BẢNG 15.1 */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">1. Bảng kết quả thí nghiệm (Bảng 15.1, đơn vị cm)</h3>
              <p className="text-[12.5px] mb-2">
                Tần số nguồn âm đặt trên máy phát: {controller.freq} Hz (giá trị mô phỏng). &nbsp;|&nbsp; Độ chia nhỏ nhất của thước: <InlineMath math={String.raw`1\ \text{mm}`} />.
              </p>

              <table className="w-full border-collapse border border-slate-700 text-center text-[12px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-700 py-1.5 px-2 w-[28%]">
                      Chiều dài cột không khí khi âm to nhất (cm)
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">Lần 1</th>
                    <th className="border border-slate-700 py-1.5 px-1">Lần 2</th>
                    <th className="border border-slate-700 py-1.5 px-1">Lần 3</th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      Trung bình (<InlineMath math="\bar{l}" />)
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      Sai số (<InlineMath math="\Delta l" />)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-700 py-3 font-bold">
                      <InlineMath math="l_1" />
                    </td>
                    <td className="border border-slate-700 py-3">{controller.series.l1[0]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.series.l1[1]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.series.l1[2]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.summary.l1?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.summary.u1?.toFixed(2) ?? "—"}</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-3 font-bold">
                      <InlineMath math="l_2" />
                    </td>
                    <td className="border border-slate-700 py-3">{controller.series.l2[0]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.series.l2[1]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.series.l2[2]?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.summary.l2?.toFixed(2) ?? "—"}</td>
                    <td className="border border-slate-700 py-3">{controller.summary.u2?.toFixed(2) ?? "—"}</td>
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 2: XỬ LÍ KẾT QUẢ THÍ NGHIỆM */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-2">2. Xử lí kết quả thí nghiệm</h3>{controller.summary.complete?<p className="text-[12px] mb-2">d = {controller.summary.d?.toFixed(2)} cm; v = {controller.summary.v?.toFixed(1)} ± {controller.summary.deltaV?.toFixed(1)} m/s (tần số mô phỏng chính xác).</p>:<p className="text-[12px]">Chưa đủ số liệu để tính kết quả cuối.</p>}
              <div className="space-y-3.5 pl-1 text-[12.5px]">
                <div>
                  <p className="font-bold">
                    a) Tính chiều dài cột không khí giữa hai vị trí của pít-tông khi âm to nhất:
                  </p>
                  <p className="text-[12px] text-slate-600">
                    <InlineMath math={String.raw`\bar{d} = \bar{l}_2 - \bar{l}_1`} /> (đổi sang mét) và{' '}
                    <InlineMath math={String.raw`\Delta d = \Delta l_1 + \Delta l_2`} />:
                  </p>
                  <LinedSpace rows={2} />
                </div>

                <div>
                  <p className="font-bold">
                    b) Tính giá trị trung bình tốc độ truyền âm trong không khí:
                  </p>
                  <p className="text-[12px] text-slate-600">
                    <InlineMath math={String.raw`\bar{v} = \bar{\lambda}\cdot \bar{f} = 2\bar{d}\bar{f}`} />:
                  </p>
                  <LinedSpace rows={2} />
                </div>

                <div>
                  <p className="font-bold">
                    c) Tính sai số tỉ đối (<InlineMath math="\delta v" />), sai số tuyệt đối (<InlineMath math="\Delta v" />) và viết kết quả phép đo:
                  </p>
                  <p className="text-[12px] text-slate-600 leading-loose">
                    <InlineMath math={String.raw`\displaystyle \delta v = \delta d + \delta f = \frac{\Delta d}{\bar{d}} + \frac{\Delta f}{\bar{f}}`} /> ;{' '}
                    <InlineMath math={String.raw`\Delta v = \bar{v}\cdot \delta v`} /> ;{' '}
                    <InlineMath math={String.raw`v = \bar{v} \pm \Delta v = \dots\dots\dots \pm \dots\dots\dots\ (\text{m/s})`} />
                  </p>
                  <LinedSpace rows={3} />
                </div>

                <div>
                  <p className="font-bold">
                    d) Giải thích tại sao không xác định tốc độ truyền âm trực tiếp qua <InlineMath math="l_1" />, <InlineMath math="l_2" /> mà cần xác định qua <InlineMath math="l_2 - l_1" />:
                  </p>
                  <LinedSpace rows={3} />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ================= MẶT SAU (TRANG 2): BẪY LÍ THUYẾT & ỨNG DỤNG ================= */}
        <div className="a4-sheet bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border flex flex-col">
          <div className="space-y-5 flex-1">
            {/* MỤC 3: BẪY LÍ THUYẾT */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-1.5">
                3. Bẫy lí thuyết – Nhận định Đúng / Sai
              </h3>
              <p className="text-[12px] mb-2">
                Đánh dấu <b>(X)</b> vào ô <b>Đ</b> (Đúng) hoặc <b>S</b> (Sai):
              </p>

              <table className="w-full text-left border-collapse border border-slate-700 text-[12px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="py-1.5 px-2 text-center w-9 border border-slate-700">Ý</th>
                    <th className="py-1.5 px-2 border border-slate-700">Phát biểu</th>
                    <th className="py-1.5 px-2 text-center w-10 border border-slate-700">Đ</th>
                    <th className="py-1.5 px-2 text-center w-10 border border-slate-700">S</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">a</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Khi nghe âm thanh to nhất trong ống trụ, mặt pít-tông là một bụng sóng và miệng ống gần loa là một nút sóng.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">b</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Nếu tăng tần số máy phát từ <InlineMath math="500\text{ Hz}" /> lên <InlineMath math="1000\text{ Hz}" /> thì khoảng cách <InlineMath math="d = l_2 - l_1" /> giảm đi một nửa nhưng tốc độ truyền âm <InlineMath math="v" /> không đổi.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">c</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Có thể thay loa nhỏ và máy phát tần số bằng một âm thoa La (<InlineMath math="440\text{ Hz}" />) gõ bằng búa cao su đặt sát miệng ống.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">d</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Theo Bảng 15.2, âm thanh truyền trong không khí nhanh hơn trong nước và trong thép.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 4: ỨNG DỤNG THỰC TIỄN */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-2">4. Ứng dụng thực tiễn</h3>
              <div className="space-y-4 text-[12.5px]">
                <div>
                  <p className="font-bold mb-1">Bài 1 (Chế tạo đàn K'lông Pút – mục Em có thể):</p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Đàn K'lông Pút của đồng bào Tây Nguyên gồm các ống nứa hở hai đầu có độ dài khác nhau, phát âm khi vỗ tay tạo luồng khí cộng hưởng. Biết tốc độ âm trong không khí là <InlineMath math={String.raw`v = 340\ \text{m/s}`} />. Muốn làm một ống nứa phát ra âm cơ bản ứng với nốt <b>La (<InlineMath math="440\text{ Hz}" />)</b> và một ống ứng với nốt <b>Đô (<InlineMath math="262\text{ Hz}" />)</b>, chiều dài mỗi ống nứa cần cắt là bao nhiêu (tính theo cm)?
                  </p>
                  <LinedSpace rows={5} />
                </div>

                <div>
                  <p className="font-bold mb-1">Bài 2 (So sánh thời gian truyền âm trong hai môi trường – Bảng 15.2):</p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Một người dùng búa gõ mạnh vào một đầu đường ray bằng thép dài <InlineMath math={String.raw`1020\ \text{m}`} />. Một người khác áp tai vào đầu kia đường ray sẽ nghe thấy <b>hai tiếng gõ</b> cách nhau bao nhiêu giây? Biết tốc độ âm trong không khí là <InlineMath math={String.raw`340\ \text{m/s}`} /> và trong thép là <InlineMath math={String.raw`6100\ \text{m/s}`} />.
                  </p>
                  <LinedSpace rows={5} />
                </div>
              </div>
            </section>
          </div>

          <div className="mt-5 flex justify-end break-inside-avoid text-[12px]">
            <div className="text-center w-56">
              <p className="italic">Ngày ..... tháng ..... năm 20.....</p>
              <p className="font-bold mt-0.5">Người làm báo cáo</p>
              <p className="text-[11px] italic text-slate-500">(Ký và ghi rõ họ tên)</p>
              <div className="h-12" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
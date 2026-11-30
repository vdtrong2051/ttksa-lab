import { useYoungInterferenceSession } from '../context'
import MeasurementTable from '../components/MeasurementTable'
import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';

const LinedSpace = ({ rows }: { rows: number }) => (
    <div className="space-y-[1.4rem] mt-2.5 mb-1 w-full">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="w-full border-b border-dotted border-slate-500" />
      ))}
    </div>
  );

export default function ReportPage() {
  const {navigation, controller} = useYoungInterferenceSession();
  const onPrev = navigation.previous;
  const handlePrint = () => {
    setTimeout(() => window.print(), 150);
  };



  return (
    <div
      translate="no"
      className="notranslate w-full h-full flex flex-col font-sans text-slate-800 bg-slate-200 print-wrapper yi-report"
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          @page { size: A4 portrait; margin: 10mm 13mm; }
          * { transform: none !important; transition: none !important; color: black !important; box-shadow: none !important; }
          html, body, #root, .print-wrapper, .print-scroll-area {
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            display: block !important;
            position: static !important;
            background: white !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
          .a4-sheet {
            width: 100% !important;
            max-width: none !important;
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            background: white !important;
          }
          .page-break-after { page-break-after: always; break-after: page; }
          .break-inside-avoid { page-break-inside: avoid; break-inside: avoid; }
        }
        .a4-sheet .katex { font-size: 1.02em; }
      `,
        }}
      />

      {/* THANH CÔNG CỤ */}
      <div className="no-print flex justify-between items-center bg-white px-4 py-2.5 rounded-xl shadow-sm mx-6 mt-3 mb-3 border border-slate-300 shrink-0">
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-slate-100 font-bold rounded-lg text-xs text-slate-700 hover:bg-slate-200 transition-colors"
        >
          ← Quay lại
        </button>
        <div className="font-black text-indigo-700 uppercase tracking-widest text-sm">
          Phiếu Thiết Kế &amp; Kiểm Chứng Giao Thoa Đa Sắc (kèm phụ lục)
        </div>
        <button
          onClick={handlePrint}
          className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
        >
          🖨 In Báo Cáo (kèm số liệu)
        </button>
      </div>

      {/* KHU VỰC 2 TỜ A4 */}
      <div className="flex-1 min-h-0 overflow-y-auto print-scroll-area px-4 pb-10 space-y-6">
        {/* ============================================================
            MẶT TRƯỚC (TRANG 1): THIẾT KẾ PHƯƠNG ÁN & DỰ ĐOÁN LÍ THUYẾT
            ============================================================ */}
        <div className="a4-sheet page-break-after bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border">
          <div className="text-center mb-2.5">
            <h1 className="text-[17.5px] font-bold uppercase tracking-wide">
              Báo Cáo Thực Hành Vật Lí 11
            </h1>
            <h2 className="text-[13.5px] font-bold uppercase text-slate-700 mt-0.5">
              Thiết Kế &amp; Kiểm Chứng Giao Thoa 2 – 3 Bức Xạ (Khe Young)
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
            {/* MỤC 1: THIẾT KẾ THÔNG SỐ */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                Phần I. Thiết kế phương án thí nghiệm (Thực hiện trước khi mô phỏng)
              </h3>
              <p className="text-[12.5px] mb-2">
                <b>1. Chọn chế độ và tự thiết kế bộ thông số</b> (chọn{' '}
                <InlineMath math={String.raw`\lambda \in [380;\ 760]\ \text{nm}`} /> có tỉ số đơn giản để quan sát rõ vân trùng):
              </p>

              <div className="flex items-center gap-8 mb-2 pl-2 text-[12.5px] font-semibold">
                <span className="flex items-center gap-2">
                  <span className="inline-block w-3.5 h-3.5 border-[1.5px] border-slate-800" />
                  Phương án A: Giao thoa 2 bức xạ (<InlineMath math={String.raw`\lambda_1,\ \lambda_2`} />)
                </span>
                <span className="flex items-center gap-2">
                  <span className="inline-block w-3.5 h-3.5 border-[1.5px] border-slate-800" />
                  Phương án B: Giao thoa 3 bức xạ (<InlineMath math={String.raw`\lambda_1,\ \lambda_2,\ \lambda_3`} />)
                </span>
              </div>

              <table className="w-full border-collapse border border-slate-700 text-center text-[12px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`a\ (\text{mm})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`D\ (\text{m})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      Bề rộng màn <InlineMath math={String.raw`L\ (\text{mm})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`\lambda_1\ (\text{nm})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`\lambda_2\ (\text{nm})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`\lambda_3\ (\text{nm})`} /> <span className="font-normal">(nếu chọn B)</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-700 py-3" />
                    <td className="border border-slate-700 py-3" />
                    <td className="border border-slate-700 py-3" />
                    <td className="border border-slate-700 py-3" />
                    <td className="border border-slate-700 py-3" />
                    <td className="border border-slate-700 py-3" />
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 2: TÍNH TOÁN & DỰ ĐOÁN LÍ THUYẾT */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-2">
                2. Tính toán và dự đoán lí thuyết trước thí nghiệm
              </h3>

              <div className="space-y-3.5 pl-1 text-[12.5px]">
                {/* 2a */}
                <div>
                  <p className="leading-relaxed">
                    <b>a) Dự đoán các khoảng vân đơn sắc:</b> Áp dụng{' '}
                    <InlineMath math={String.raw`\displaystyle i_j = \frac{\lambda_j \cdot D}{a}`} /> (với{' '}
                    <InlineMath math={String.raw`\lambda_j`} /> đổi sang <InlineMath math={String.raw`\mu\text{m}`} />):
                  </p>
                  <LinedSpace rows={2} />
                </div>

                {/* 2b */}
                <div>
                  <p className="leading-relaxed">
                    <b>b) Dự đoán vị trí vân trùng và khoảng vân trùng chính (<InlineMath math={String.raw`i_{\text{trùng}}`} />):</b>{' '}
                    Tìm bộ số nguyên dương nhỏ nhất thỏa mãn{' '}
                    <InlineMath math={String.raw`k_1 \lambda_1 = k_2 \lambda_2\ (= k_3 \lambda_3)`} /> rồi tính{' '}
                    <InlineMath math={String.raw`i_{\text{trùng}} = k_1 i_1`} />{' '}
                    <i>(nếu chọn 3 bức xạ, tính thêm khoảng vân trùng từng cặp <InlineMath math={String.raw`i_{12},\ i_{23},\ i_{13}`} />)</i>:
                  </p>
                  <LinedSpace rows={4} />
                </div>

                {/* 2c */}
                <div>
                  <p className="leading-relaxed">
                    <b>c) Dự đoán số vân sáng quan sát được trong khoảng giữa 2 vân trùng chính liên tiếp</b> (không tính 2 vân trùng ở hai đầu):
                  </p>
                  <p className="text-[11.5px] text-slate-600 mt-0.5">
                    • 2 bức xạ: <InlineMath math={String.raw`N_{\text{giữa}} = (k_1 - 1) + (k_2 - 1)`} />. &nbsp;
                    • 3 bức xạ: <InlineMath math={String.raw`N_{\text{giữa}} = (k_1 - 1) + (k_2 - 1) + (k_3 - 1) - (n_{12} + n_{23} + n_{13})`} />.
                  </p>
                  <LinedSpace rows={3} />
                </div>

                {/* 2d */}
                <div>
                  <p className="leading-relaxed">
                    <b>d) Dự đoán số vạch sáng quan sát được trên toàn bộ bề rộng màn <InlineMath math="L" /></b> (đối xứng qua <InlineMath math="O" />):
                  </p>
                  <p className="text-[11.5px] text-slate-600 mt-0.5 leading-loose">
                    Tính số vân mỗi loại bằng <InlineMath math={String.raw`\displaystyle N = 2\left[\frac{L}{2i}\right] + 1`} />, sau đó trừ các vị trí trùng theo nguyên lí bù trừ:{' '}
                    <InlineMath math={String.raw`N_{\text{qs}} = N_1 + N_2 - N_{12}`} /> (2 bức xạ) hoặc{' '}
                    <InlineMath math={String.raw`N_{\text{qs}} = N_1 + N_2 + N_3 - N_{12} - N_{23} - N_{13} + N_{123}`} /> (3 bức xạ):
                  </p>
                  <LinedSpace rows={4} />
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* ============================================================
            MẶT SAU (TRANG 2): KIỂM CHỨNG THỰC NGHIỆM & PHÂN TÍCH
            ============================================================ */}
        <div className="a4-sheet bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border flex flex-col">
          <div className="space-y-4 flex-1">
            {/* MỤC 3: BẢNG KIỂM CHỨNG */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                Phần II. Kiểm chứng bằng thí nghiệm ảo và đối chiếu kết quả
              </h3>
              <p className="text-[12.5px] mb-2">
                <b>3. Nhập bộ thông số đã thiết kế</b> ở Mục 1 vào phần mềm mô phỏng, bật <b>Mốc O / Trùng</b>, chọn đúng độ rộng màn <InlineMath math="L" /> và dùng đầu dò chuột đo thực tế để hoàn thành bảng kiểm chứng:
              </p>

              <table className="w-full border-collapse border border-slate-700 text-[12px]">
                <thead>
                  <tr className="bg-slate-100 text-center">
                    <th className="border border-slate-700 py-1.5 px-2 w-[38%]">Đại lượng cần kiểm chứng</th>
                    <th className="border border-slate-700 py-1.5 px-2 w-[22%]">Dự đoán lí thuyết</th>
                    <th className="border border-slate-700 py-1.5 px-2 w-[22%]">Kết quả đo thí nghiệm</th>
                    <th className="border border-slate-700 py-1.5 px-2 w-[18%]">Khớp / Lệch</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Khoảng vân đơn sắc <InlineMath math={String.raw`i_1,\ i_2,\ (i_3)`} /> (mm)
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Khoảng vân trùng chính <InlineMath math={String.raw`i_{\text{trùng}}`} /> (mm)
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Bậc trùng đầu tiên <InlineMath math={String.raw`(k_1 : k_2\ [: k_3])`} />
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Số vân sáng giữa 2 vân trùng chính liên tiếp
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Số vân trùng chính trên bề rộng màn <InlineMath math="L" /> (kể cả <InlineMath math="O" />)
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                  <tr>
                    <td className="border border-slate-700 py-2 px-2">
                      Tổng số vạch sáng quan sát được trên màn <InlineMath math="L" />
                    </td>
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                    <td className="border border-slate-700 py-2 px-2" />
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 4: PHÁC HỌA HỆ VÂN TÁCH LỚP */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1">
                4. Phác họa cấu trúc hệ vân từ vân trung tâm <InlineMath math="O" /> đến vân trùng bậc 1
              </h3>
              <p className="text-[12px] mb-2">
                Dựa vào màn phân tích tách lớp 2D, vạch đúng vị trí tương đối các vân sáng của từng bức xạ và các vân trùng trên khung sau (ghi màu hoặc kí hiệu <InlineMath math={String.raw`\lambda_1, \lambda_2, \lambda_3`} />):
              </p>

              <div className="flex flex-col items-center">
                <svg
                  viewBox="0 0 560 128"
                  className="w-full max-w-[540px] h-auto border border-slate-700 bg-white"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* 4 dải ngang: λ1, λ2, λ3, Tổng hợp */}
                  <line x1="78" y1="0" x2="78" y2="128" stroke="#334155" strokeWidth="1" />
                  <line x1="0" y1="28" x2="560" y2="28" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="0" y1="56" x2="560" y2="56" stroke="#94a3b8" strokeWidth="1" />
                  <line x1="0" y1="84" x2="560" y2="84" stroke="#334155" strokeWidth="1.2" />

                  {/* Mốc O và Mốc x = i_trùng */}
                  <line x1="100" y1="0" x2="100" y2="128" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="4 2" />
                  <line x1="525" y1="0" x2="525" y2="128" stroke="#0f172a" strokeWidth="1.6" strokeDasharray="4 2" />

                  {/* Nhãn bên trái */}
                  <text x="10" y="18" fontSize="11.5" fontWeight="bold" fill="#0f172a">Hệ vân λ₁</text>
                  <text x="10" y="46" fontSize="11.5" fontWeight="bold" fill="#0f172a">Hệ vân λ₂</text>
                  <text x="10" y="74" fontSize="11.5" fontWeight="bold" fill="#64748b">Hệ vân λ₃</text>
                  <text x="10" y="110" fontSize="11.5" fontWeight="bold" fill="#0f172a">Tổng hợp</text>

                  {/* Nhãn tọa độ */}
                  <text x="105" y="122" fontSize="10.5" fontWeight="bold" fill="#0f172a">x = 0 (O)</text>
                  <text x="462" y="122" fontSize="10.5" fontWeight="bold" fill="#0f172a">x = i_trùng</text>
                </svg>
              </div>
            </section>

            {/* MỤC 5: PHÂN TÍCH & BẪY LÍ THUYẾT */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                5. Rút ra nhận xét &amp; Bẫy lí thuyết (Đúng / Sai)
              </h3>

              <div className="text-[12.5px] mb-2.5">
                <p>
                  <b>a) Giải thích kết quả kiểm chứng:</b> Nếu có sai lệch giữa dự đoán và thí nghiệm (hoặc khi vân nằm gần mép màn <InlineMath math="L" />), hãy chỉ ra nguyên nhân. Tại sao trong giao thoa 3 bức xạ, số vạch sáng đếm được lại ít hơn <InlineMath math={String.raw`N_1 + N_2 + N_3`} />?
                </p>
                <LinedSpace rows={2} />
              </div>

              <p className="text-[12.5px] font-bold mb-1.5">
                b) Nhận định Đúng (Đ) / Sai (S) – Đánh dấu (X) vào ô lựa chọn:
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
                    <td className="py-1.5 px-2 text-center font-bold border border-slate-700">1</td>
                    <td className="py-1.5 px-2 border border-slate-700">
                      Khi tăng khoảng cách màn <InlineMath math="D" /> lên gấp đôi (giữ nguyên <InlineMath math="a, \lambda_1, \lambda_2" />), số vân sáng đơn sắc nằm giữa 2 vân trùng liên tiếp cũng tăng gấp đôi.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 text-center font-bold border border-slate-700">2</td>
                    <td className="py-1.5 px-2 border border-slate-700">
                      Trong giao thoa 2 bức xạ đơn sắc, mọi vị trí có hai vân sáng trùng nhau đều có màu giống vân sáng trung tâm <InlineMath math="O" />.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 text-center font-bold border border-slate-700">3</td>
                    <td className="py-1.5 px-2 border border-slate-700">
                      Nếu thay đổi đồng thời <InlineMath math={String.raw`\lambda_1, \lambda_2`} /> sao cho tỉ số <InlineMath math={String.raw`\lambda_1 / \lambda_2`} /> không đổi thì khoảng vân trùng <InlineMath math={String.raw`i_{\text{trùng}}`} /> trên màn không đổi.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-1.5 px-2 text-center font-bold border border-slate-700">4</td>
                    <td className="py-1.5 px-2 border border-slate-700">
                      Trong giao thoa 3 bức xạ, ngoài 3 màu đơn sắc và màu vân trung tâm <InlineMath math="O" />, có thể xuất hiện thêm tối đa 3 màu trộn khác do sự trùng nhau của từng cặp 2 bức xạ.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                </tbody>
              </table>
            </section>
          </div>

          {/* CHỮ KÝ */}
          <div className="mt-4 flex justify-end break-inside-avoid text-[12px]">
            <div className="text-center w-56">
              <p className="italic">Ngày ..... tháng ..... năm 20.....</p>
              <p className="font-bold mt-0.5">Người làm báo cáo</p>
              <p className="text-[11px] italic text-slate-500">(Ký và ghi rõ họ tên)</p>
              <div className="h-12" />
            </div>
          </div>
        </div>
        <div className="a4-sheet bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] border border-slate-300 yi-appendix">
          <h2 className="font-bold text-lg mb-3">Phụ lục: số liệu đo đã lưu</h2>
          <MeasurementTable rows={controller.rows}/>
          <p className="mt-3 text-sm">Số liệu từ hai vị trí do học sinh chọn; đối chiếu với dự đoán, không tự điền đáp án bài tập.</p>
        </div>
      </div>
    </div>
  );
}
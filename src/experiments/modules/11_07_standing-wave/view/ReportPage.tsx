import {useStandingWaveSession} from '../context'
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
  const {navigation, controller} = useStandingWaveSession();
  const onPrev = navigation.previous;
  const last=[...controller.rows].reverse().find(r=>r.system==='fixed-fixed');
  const series=controller.rows.filter(r=>r.system==='fixed-fixed'&&r.L===last?.L&&r.v===last?.v);
  const open=[...controller.rows].reverse().find(r=>r.system==='open-open'&&r.mode===2);
  const closed=[...controller.rows].reverse().find(r=>r.system==='closed-open'&&r.mode===3);
  const handlePrint = () => {
    setTimeout(() => window.print(), 150);
  };



  return (
    <div
      translate="no"
      className="sw-report notranslate w-full h-full flex flex-col font-sans text-slate-800 bg-slate-200 print-wrapper"
    >


      {/* THANH CÔNG CỤ */}
      <div className="no-print flex justify-between items-center bg-white px-4 py-2.5 rounded-xl shadow-sm mx-6 mt-3 mb-3 border border-slate-300 shrink-0">
        <button
          onClick={onPrev}
          className="px-4 py-2 bg-slate-100 font-bold rounded-lg text-xs text-slate-700 hover:bg-slate-200 transition-colors"
        >
          ← Quay lại
        </button>
        <div className="font-black text-teal-700 uppercase tracking-widest text-sm">
          Phiếu Báo Cáo: Sóng Dừng &amp; Nhạc Cụ (2 Mặt A4)
        </div>
        <button
          onClick={handlePrint}
          className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg text-xs shadow-sm transition-all"
        >
          🖨 In Báo Cáo (2 mặt)
        </button>
      </div>

      {/* KHU VỰC 2 TỜ A4 */}
      <div className="flex-1 min-h-0 overflow-y-auto print-scroll-area px-4 pb-10 space-y-6">
        {/* ================= MẶT TRƯỚC (TRANG 1) ================= */}
        <div className="a4-sheet page-break-after bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border">
          <div className="text-center mb-2.5">
            <h1 className="text-[17.5px] font-bold uppercase tracking-wide">Báo Cáo Thực Hành Vật Lí 11</h1>
            <h2 className="text-[13.5px] font-bold uppercase text-slate-700 mt-0.5">
              Khảo Sát Sóng Dừng Trên Dây &amp; Ống Sáo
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
            {/* MỤC 1: KHẢO SÁT SÓNG DỪNG TRÊN DÂY 2 ĐẦU CỐ ĐỊNH */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                1. Khảo sát sóng dừng trên dây hai đầu cố định (Đo tốc độ truyền sóng <InlineMath math="v" />)
              </h3>
              <p className="text-[12.5px] mb-2">
                Giữ cố định chiều dài dây <InlineMath math={String.raw`L = \dots\dots\ \text{m}`} />, lần lượt tạo sóng dừng với <InlineMath math="k = 1, 2, 3, 4" /> bó sóng. Ghi tần số <InlineMath math="f" />, đếm số nút/bụng và tính tốc độ truyền sóng:
              </p>
              <p className="text-[12px]">{last ? `Phiên đã ghi: L = ${last.L.toFixed(2)} m; v đặt = ${last.v} m/s` : "Chưa ghi số liệu thực hành."}</p><table className="w-full border-collapse border border-slate-700 text-center text-[12px]">
                <thead>
                  <tr className="bg-slate-100">
                    <th className="border border-slate-700 py-1.5 px-1">Số bó (<InlineMath math="k" />)</th>
                    <th className="border border-slate-700 py-1.5 px-1">Số nút</th>
                    <th className="border border-slate-700 py-1.5 px-1">Số bụng</th>
                    <th className="border border-slate-700 py-1.5 px-1">Tần số <InlineMath math={String.raw`f\ (\text{Hz})`} /></th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`\lambda = \frac{2L}{k}\ (\text{m})`} />
                    </th>
                    <th className="border border-slate-700 py-1.5 px-1">
                      <InlineMath math={String.raw`v = \lambda f\ (\text{m/s})`} />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4].map((k) => {const row=series.find(r=>r.mode===k);return (
                    <tr key={k}>
                      <td className="border border-slate-700 py-2 font-bold">{k}</td>
                      <td className="border border-slate-700 py-2">{row ? row.nodes : "—"}</td>
                      <td className="border border-slate-700 py-2">{row ? row.antinodes : "—"}</td>
                      <td className="border border-slate-700 py-2">{row ? row.f.toFixed(2) : "—"}</td>
                      <td className="border border-slate-700 py-2">{row ? row.lambda.toFixed(3) : "—"}</td>
                      <td className="border border-slate-700 py-2">{row ? row.estimatedV.toFixed(2) : "—"}</td>
                    </tr>
                  )})}
                </tbody>
              </table>
              <p className="text-[12.5px] mt-2">
                Giá trị trung bình tốc độ truyền sóng trên dây:{' '}
                <InlineMath math={String.raw`\bar{v} = \dots\dots\dots\ \text{m/s}`} /> ; Nhận xét về tỉ số{' '}
                <InlineMath math={String.raw`f_1 : f_2 : f_3 : f_4 = \dots\dots\dots`} />
              </p>
            </section>

            {/* MỤC 2: VẼ HÌNH SÓNG DỪNG SO SÁNH 2 LOẠI ỐNG SÁO */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                2. Vẽ sơ đồ sóng dừng và đánh dấu Nút (N) – Bụng (B)
              </h3>
              <p className="text-[12.5px] mb-2">
                Dựa vào mô phỏng, vẽ dạng sóng dừng (vẽ cả đường nét liền và đường bao nét đứt), đánh dấu rõ các <b>Nút (N)</b> và <b>Bụng (B)</b> vào hai khung bên dưới:
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="border border-slate-700 rounded p-2">
                  <div className="text-[11.5px] font-bold text-center mb-1">
                    a) Ống sáo hở 2 đầu – Họa âm bậc 2 (<InlineMath math="n = 2" />)
                  </div>
                  <svg viewBox="0 0 240 95" className="w-full h-auto bg-white" xmlns="http://www.w3.org/2000/svg">
                    <line x1="16" y1="12" x2="224" y2="12" stroke="#0f172a" strokeWidth="1.6" />
                    <line x1="16" y1="83" x2="224" y2="83" stroke="#0f172a" strokeWidth="1.6" />
                    <line x1="16" y1="47.5" x2="224" y2="47.5" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
                  </svg>
                  <div className="text-[11px] text-center text-slate-600 mt-1">
                    Số nút = {open?.nodes ?? "....."} &nbsp;|&nbsp; Số bụng = {open?.antinodes ?? "....."} &nbsp;|&nbsp; <InlineMath math="L = \dots \lambda" />
                  </div>
                </div>

                <div className="border border-slate-700 rounded p-2">
                  <div className="text-[11.5px] font-bold text-center mb-1">
                    b) Ống 1 đầu kín – Họa âm bậc 3 (<InlineMath math="m = 3" />)
                  </div>
                  <svg viewBox="0 0 240 95" className="w-full h-auto bg-white" xmlns="http://www.w3.org/2000/svg">
                    <line x1="16" y1="12" x2="224" y2="12" stroke="#0f172a" strokeWidth="1.6" />
                    <line x1="16" y1="83" x2="224" y2="83" stroke="#0f172a" strokeWidth="1.6" />
                    <line x1="16" y1="12" x2="16" y2="83" stroke="#0f172a" strokeWidth="2.4" />
                    <line x1="16" y1="47.5" x2="224" y2="47.5" stroke="#94a3b8" strokeWidth="1" strokeDasharray="4 3" />
                  </svg>
                  <div className="text-[11px] text-center text-slate-600 mt-1">
                    Số nút = {closed?.nodes ?? "....."} &nbsp;|&nbsp; Số bụng = {closed?.antinodes ?? "....."} &nbsp;|&nbsp; <InlineMath math="L = \dots \lambda" />
                  </div>
                </div>
              </div>
            </section>

            {/* MỤC 3: SO SÁNH PHỔ HỌA ÂM */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[13.5px] uppercase mb-1.5">
                3. So sánh ống sáo 2 đầu hở và ống khí 1 đầu kín có cùng chiều dài <InlineMath math={String.raw`L = 0{,}5\ \text{m}`} />
              </h3>
              <p className="text-[12.5px]">
                Với tốc độ âm <InlineMath math={String.raw`v = 340\ \text{m/s}`} />, hãy tính 3 tần số cộng hưởng nhỏ nhất mà mỗi ống phát ra được và giải thích tại sao ống 1 đầu kín không có họa âm bậc chẵn:
              </p>
              <LinedSpace rows={5} />
            </section>
          </div>
        </div>

        {/* ================= MẶT SAU (TRANG 2): BẪY LÍ THUYẾT & ỨNG DỤNG NHẠC CỤ ================= */}
        <div className="a4-sheet bg-white w-[210mm] min-h-[297mm] mx-auto px-[13mm] py-[10mm] shadow-lg border border-slate-300 leading-snug text-[13px] box-border flex flex-col">
          <div className="space-y-5 flex-1">
            {/* MỤC 4: BẪY LÍ THUYẾT */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-1.5">
                4. Bẫy lí thuyết – Nhận định Đúng / Sai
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
                      Khoảng cách giữa hai nút sóng liên tiếp trên sóng dừng bằng một bước sóng <InlineMath math="\lambda" />.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">b</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Mọi điểm nằm trong cùng một bó sóng (giữa hai nút liên tiếp) đều dao động cùng pha với nhau.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">c</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Hai điểm nằm ở hai bó sóng liền kề (đối xứng qua một nút) dao động ngược pha với nhau.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">d</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Trên dây đàn 2 đầu cố định, nếu trên dây có 5 nút sóng (kể cả 2 đầu) thì trên dây có 5 bụng sóng.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                  <tr>
                    <td className="py-2 px-2 text-center font-bold border border-slate-700">e</td>
                    <td className="py-2 px-2 border border-slate-700">
                      Khi người thổi sáo mở thêm một lỗ gần miệng thổi hơn thì chiều dài cột khí dao động giảm và âm phát ra trầm hơn.
                    </td>
                    <td className="border border-slate-700" />
                    <td className="border border-slate-700" />
                  </tr>
                </tbody>
              </table>
            </section>

            {/* MỤC 5: ỨNG DỤNG THỰC TIỄN NHẠC CỤ */}
            <section className="break-inside-avoid">
              <h3 className="font-bold text-[14px] uppercase mb-2">5. Ứng dụng thực tiễn trên nhạc cụ</h3>

              <div className="space-y-4 text-[12.5px]">
                <div>
                  <p className="font-bold mb-1">Bài 1 (Bấm phím đàn Guitar):</p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Dây số 1 của đàn Guitar có chiều dài <InlineMath math={String.raw`L = 65\ \text{cm}`} />, khi gảy buông phát ra âm cơ bản tần số <InlineMath math={String.raw`f_1 = 330\ \text{Hz}`} /> (nốt Mi).
                    <br />a) Tính tốc độ truyền sóng <InlineMath math="v" /> trên dây đàn.
                    <br />b) Khi người chơi bấm phím làm phần dây dao động chỉ còn <InlineMath math={String.raw`L' = 50\ \text{cm}`} /> (giữ nguyên sức căng dây), tần số âm cơ bản mới bằng bao nhiêu?
                  </p>
                  <LinedSpace rows={5} />
                </div>

                <div>
                  <p className="font-bold mb-1">Bài 2 (Thổi ngang miệng chai thủy tinh):</p>
                  <p className="bg-slate-50 p-2.5 border border-slate-300 rounded leading-relaxed">
                    Một chai thủy tinh hình trụ cao <InlineMath math={String.raw`20\ \text{cm}`} /> (đáy kín, miệng hở) được rót nước cao <InlineMath math={String.raw`3\ \text{cm}`} />. Biết tốc độ truyền âm trong không khí là <InlineMath math={String.raw`v = 340\ \text{m/s}`} />.
                    <br />a) Tính tần số âm cơ bản nghe được khi thổi ngang miệng chai.
                    <br />b) Nếu rót thêm nước vào chai thì âm thanh nghe thấy sẽ cao hơn hay trầm hơn? Giải thích ngắn gọn.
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
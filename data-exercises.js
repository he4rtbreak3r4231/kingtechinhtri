// Tổng hợp toàn bộ bài tập từ 8 Dạng (tài liệu tải lên) phân chia chuẩn xác vào từng Chương
// Các chương lý thuyết (1, 4, 5, 6) bổ sung bộ câu hỏi ôn tập tự luận/nhận định trọng tâm thi học phần.
window.KTCT_EXERCISES = {
  ch1: {
    hasMathDangs: false,
    intro: "Các dạng bài tập tính toán (Dạng 1 → Dạng 8) nằm ở Chương 2 và Chương 3. Chương 1 là chương lý thuyết nền tảng — dưới đây là 4 câu hỏi ôn thi trọng tâm thường xuất hiện trong đề thi kết thúc học phần.",
    groups: [
      {
        dangTag: "CÂU HỎI ÔN TẬP TRỌNG TÂM CHƯƠNG 1",
        items: [
          {
            id: "ch1-q1",
            label: "Câu 1 (Tự luận ngắn)",
            hasTheory: true,
            prompt: "Phân tích đối tượng nghiên cứu của Kinh tế chính trị Mác - Lênin. Vì sao KTCT Mác - Lênin không nghiên cứu mặt kỹ thuật của quá trình sản xuất?",
            hint: "Quan hệ xã hội của sản xuất & trao đổi ↔ LLSX & KTTT",
            solutionHtml: `
              <div class="sol-step"><strong>1. Đối tượng nghiên cứu:</strong> Là <mark class="hl">các quan hệ xã hội của sản xuất và trao đổi</mark> đặt trong sự liên hệ biện chứng với trình độ phát triển của lực lượng sản xuất và kiến trúc thượng tầng tương ứng của phương thức sản xuất nhất định.</div>
              <div class="sol-step"><strong>2. Giải thích:</strong> Mặt kỹ thuật của sản xuất (máy móc vận hành thế nào, quy trình công nghệ ra sao) thuộc đối tượng của khoa học kỹ thuật – công nghệ. KTCT Mác - Lênin nghiên cứu <strong>quan hệ kinh tế giữa người với người</strong> (sở hữu, tổ chức quản lý, phân phối) thông qua sự vận động của của cải vật chất để tìm ra quy luật kinh tế chi phối xã hội.</div>
            `
          },
          {
            id: "ch1-q2",
            label: "Câu 2 (So sánh)",
            hasTheory: true,
            prompt: "Phân biệt quy luật kinh tế và chính sách kinh tế. Cho ví dụ minh họa.",
            hint: "Khách quan vs Chủ quan",
            solutionHtml: `
              <div class="sol-step">• <strong>Quy luật kinh tế:</strong> Tồn tại <mark class="hl">khách quan</mark>, không phụ thuộc ý muốn chủ quan; con người chỉ có thể nhận thức và vận dụng chứ không thể xóa bỏ hay sáng tạo ra (VD: Quy luật giá trị, quy luật cung – cầu).</div>
              <div class="sol-step">• <strong>Chính sách kinh tế:</strong> Sản phẩm <mark class="hl">chủ quan</mark> do Nhà nước ban hành dựa trên nhận thức quy luật kinh tế; có thể sửa đổi hoặc bãi bỏ khi không còn phù hợp (VD: Chính sách lãi suất, chính sách thuế VAT, chính sách tiền lương tối thiểu).</div>
              <div class="sol-step">• <strong>Mối quan hệ:</strong> Chính sách kinh tế đúng phải tôn trọng quy luật kinh tế khách quan; nếu đi ngược quy luật sẽ gây khủng hoảng, đình trệ.</div>
            `
          },
          {
            id: "ch1-q3",
            label: "Câu 3 (Phương pháp)",
            hasTheory: true,
            prompt: "Tại sao phương pháp trừu tượng hóa khoa học lại là phương pháp quan trọng nhất trong nghiên cứu Kinh tế chính trị Mác - Lênin?",
            hint: "Không thể dùng kính hiển vi hay phản ứng hóa học trong KTCT",
            solutionHtml: `
              <div class="sol-step">• Trong nghiên cứu khoa học xã hội – kinh tế, ta <strong>không thể tiến hành thí nghiệm trong phòng thí nghiệm</strong> như vật lý hay hóa học.</div>
              <div class="sol-step">• Do đó, phải dùng <mark class="hl">trừu tượng hóa khoa học</mark>: gạt bỏ các yếu tố ngẫu nhiên, tạm thời, bề ngoài để tách ra những hiện tượng bền vững, điển hình, bản chất bên trong, từ đó khái quát thành phạm trù và quy luật kinh tế.</div>
            `
          },
          {
            id: "ch1-q4",
            label: "Câu 4 (Lịch sử học thuyết)",
            hasTheory: true,
            prompt: "So sánh ngắn gọn điểm tiến bộ của Chủ nghĩa trọng thương, Chủ nghĩa trọng nông và KTCT tư sản cổ điển Anh trong việc lý giải nguồn gốc của cải/giá trị.",
            hint: "Lưu thông → Nông nghiệp → Lao động sản xuất",
            solutionHtml: `
              <div class="sol-step">• <strong>Trọng thương:</strong> Tìm nguồn gốc giàu có ở <mark class="hl">lưu thông (ngoại thương)</mark>, coi tiền vàng là của cải thực sự.</div>
              <div class="sol-step">• <strong>Trọng nông:</strong> Tiến bộ hơn khi chuyển sang <mark class="hl">lĩnh vực sản xuất</mark>, nhưng phiến diện khi chỉ coi nông nghiệp tạo ra sản phẩm thuần túy.</div>
              <div class="sol-step">• <strong>Cổ điển Anh (Petty, Smith, Ricardo):</strong> Khẳng định <mark class="hl">lao động trong sản xuất</mark> nói chung là nguồn gốc tạo ra giá trị — đặt tiền đề trực tiếp cho học thuyết giá trị của C.Mác.</div>
            `
          }
        ]
      }
    ]
  },

  ch2: {
    hasMathDangs: true,
    intro: "Các bài tập từ bộ đề tải lên xuất hiện trong Chương 2 thuộc Dạng 1 (Phần I: Lượng giá trị & NSLĐ/CĐLĐ; Phần III Bài 1: Thời gian LĐXH cần thiết) và phần lý thuyết thuộc tính giá trị của Dạng 7.",
    groups: [
      {
        dangTag: "DẠNG 1 – PHẦN I: LƯỢNG GIÁ TRỊ VÀ CÁC NHÂN TỐ ẢNH HƯỞNG ĐẾN LƯỢNG GIÁ TRỊ HÀNG HÓA",
        items: [
          {
            id: "d1-p1-b1",
            label: "Dạng 1 (I) – Bài 1",
            prompt: "Ngày lao động 8 giờ sản xuất được 16 sản phẩm, có tổng giá trị là 80$. Hỏi giá trị của tổng sản phẩm trong ngày và giá trị của 1 sản phẩm là bao nhiêu nếu:\na. Năng suất lao động tăng lên 2 lần?\nb. Cường độ lao động tăng lên 1,5 lần?",
            hint: "NSLĐ tăng → Tổng GT không đổi, GT 1 SP giảm | CĐLĐ tăng → GT 1 SP không đổi, Tổng GT tăng",
            solutionHtml: `
              <div class="sol-step"><strong>Ban đầu:</strong> 16 SP có tổng giá trị = 80$ ⇒ Giá trị 1 SP = 80 / 16 = 5$.</div>
              <div class="sol-step"><strong>a. Khi năng suất lao động (NSLĐ) tăng lên 2 lần:</strong><br>
              • Tổng giá trị của tổng sản phẩm trong ngày <mark class="hl">không đổi = 80$</mark>.<br>
              • Tổng số lượng sản phẩm tăng 2 lần = 16 × 2 = <strong>32 sản phẩm</strong>.<br>
              • Giá trị của 1 sản phẩm giảm 2 lần = 80 / 32 = <strong>2,5$</strong>.</div>
              <div class="sol-step"><strong>b. Khi cường độ lao động (CĐLĐ) tăng lên 1,5 lần:</strong><br>
              • Giá trị mỗi sản phẩm <mark class="hl">không đổi = 80 / 16 = 5$</mark>.<br>
              • Tổng số lượng sản phẩm tăng 1,5 lần = 16 × 1,5 = <strong>24 sản phẩm</strong>.<br>
              • Tổng giá trị của tổng sản phẩm = 24 × 5 = <strong>120$</strong>.</div>
              <div class="sol-answer">Đáp số: a) Tổng GT = 80$; 1 SP = 2,5$ | b) Tổng GT = 120$; 1 SP = 5$.</div>
            `
          }
        ]
      },
      {
        dangTag: "DẠNG 1 – PHẦN III (BÀI 1): THỜI GIAN LAO ĐỘNG XÃ HỘI CẦN THIẾT",
        items: [
          {
            id: "d1-p3-b1",
            label: "Dạng 1 (III) – Bài 1",
            prompt: "Có bốn nhóm người sản xuất cùng làm ra một loại hàng hóa:\n- Nhóm 1 hao phí cho một đơn vị hàng hóa là 4 giờ và sản xuất được 100 đơn vị hàng hóa.\n- Nhóm 2 hao phí cho một đơn vị hàng hóa là 5 giờ và sản xuất được 600 đơn vị hàng hóa.\n- Nhóm 3 hao phí cho một đơn vị hàng hóa là 6 giờ và sản xuất được 200 đơn vị hàng hóa.\n- Nhóm 4 hao phí cho một đơn vị hàng hóa là 7 giờ và sản xuất được 100 đơn vị hàng hóa.\nHãy tính thời gian lao động xã hội cần thiết để sản xuất ra một đơn vị hàng hóa?",
            hint: "t_xh = Σ(t_i × q_i) / Σq_i",
            solutionHtml: `
              <div class="sol-step">Áp dụng công thức bình quân gia quyền thời gian lao động xã hội cần thiết:</div>
              <div class="sol-step"><code>t_xh = (4×100 + 5×600 + 6×200 + 7×100) / (100 + 600 + 200 + 100)</code></div>
              <div class="sol-step"><code>t_xh = (400 + 3.000 + 1.200 + 700) / 1.000 = 5.300 / 1.000 = 5,3 (giờ)</code></div>
              <div class="sol-answer">Đáp số: Thời gian lao động xã hội cần thiết = 5,3 giờ/đơn vị hàng hóa.</div>
            `
          }
        ]
      },
      {
        dangTag: "LÝ THUYẾT KẾT HỢP TỪ DẠNG 7 (BÀI 3 & BÀI 4): THUỘC TÍNH GIÁ TRỊ HÀNG HÓA",
        items: [
          {
            id: "d7-ch2-theory",
            label: "Dạng 7 (Lý thuyết Chương 2)",
            hasTheory: true,
            prompt: "Phân tích thuộc tính giá trị của hàng hóa và lượng giá trị của hàng hóa. Lấy ví dụ minh họa sự khác biệt giữa năng suất lao động và độ phức tạp của lao động. (Phần bài tập tính toán đầy đủ của Dạng 7 Bài 3 & Bài 4 được đặt tại Chương 3).",
            hint: "Lao động trừu tượng → Giá trị | Giá trị trao đổi là hình thức biểu hiện",
            solutionHtml: `
              <div class="sol-step"><strong>1. Thuộc tính giá trị của hàng hóa:</strong><br>
              • Giá trị là <mark class="hl">lao động xã hội của người sản xuất hàng hóa kết tinh trong hàng hóa</mark>, do <strong>lao động trừu tượng</strong> tạo ra.<br>
              • Giá trị là nội dung bên trong, cơ sở của trao đổi; còn <strong>giá trị trao đổi</strong> là hình thức biểu hiện bên ngoài của giá trị.<br>
              • Giá trị phản ánh quan hệ kinh tế xã hội giữa những người sản xuất hàng hóa và là phạm trù lịch sử.</div>
              <div class="sol-step"><strong>2. Lượng giá trị & 2 nhân tố minh họa:</strong><br>
              • Đo bằng <strong>thời gian lao động xã hội cần thiết</strong>.<br>
              • <em>Ví dụ về NSLĐ:</em> Chiếc áo sơ mi may bằng máy hiện đại tốn ít thời gian LĐXH cần thiết hơn áo may thủ công nên có lượng giá trị thấp hơn (cùng GTSD là để mặc).<br>
              • <em>Ví dụ về độ phức tạp:</em> Chiếc áo do thợ lành nghề cao cấp may (hoặc bức tranh họa sĩ nổi tiếng) là <strong>lao động phức tạp</strong>, trong cùng thời gian tạo ra nhiều giá trị hơn lao động giản đơn.</div>
            `
          }
        ]
      }
    ]
  },

  ch3: {
    hasMathDangs: true,
    intro: "Chương 3 là trọng tâm bài tập lớn nhất của học phần — bao trọn toàn bộ 8 Dạng bài tập (Dạng 1 Phần II & III, Dạng 2, Dạng 3, Dạng 4, Dạng 5, Dạng 6, Dạng 7, Dạng 8). Toàn bộ các lỗi tính toán/định nghĩa sai trong tài liệu gốc đã được đính chính và gắn nhãn cảnh báo rõ ràng.",
    groups: [
      {
        dangTag: "DẠNG 1 – PHẦN II & III: GIÁ TRỊ SỨC LAO ĐỘNG, TIỀN CÔNG & TGLĐ TẤT YẾU – THẶNG DƯ",
        items: [
          {
            id: "d1-p2-b1",
            label: "Dạng 1 (II) – Bài 1",
            prompt: "Để tái sản xuất sức lao động cần có những vật phẩm tiêu dùng sau đây:\na. Sản phẩm ăn uống: 7$/ngày.\nb. Đồ dùng gia đình: 75$/năm.\nc. Quần áo giày dép: 270$/năm.\nd. Những đồ dùng lâu bền: 5.700$/10 năm.\ne. Đáp ứng nhu cầu văn hóa: 15$/tháng.\nHãy xác định giá trị sức lao động trong một ngày?",
            hint: "Quy ước: 1 năm = 360 ngày, 1 tháng = 30 ngày",
            solutionHtml: `
              <div class="sol-step">Quy đổi toàn bộ chi phí tái sản xuất sức lao động về đơn vị <strong>1 ngày</strong> (theo quy ước 1 năm = 360 ngày, 1 tháng = 30 ngày):</div>
              <div class="sol-step"><code>Giá trị SLĐ/ngày = 7 + 75/360 + 270/360 + 5.700/(360 × 10) + 15/30</code></div>
              <div class="sol-step"><code>= 7 + 0,2083 + 0,75 + 1,5833 + 0,5 = 10,0416$ ≈ 10$</code></div>
              <div class="sol-answer">Đáp số: Giá trị sức lao động trong 1 ngày ≈ 10$ (chính xác: 10,04$).</div>
            `
          },
          {
            id: "d1-p2-b2",
            label: "Dạng 1 (II) – Bài 2",
            prompt: "Giả định tại một công ty tư bản, ban đầu người công nhân làm việc 8 giờ/ngày, tiền lương 1 giờ lao động là 2 USD. Sau đó do nạn thất nghiệp, nhà tư bản cắt giảm 20% tiền lương trả cho công nhân theo giờ. Hỏi để nhận được mức tiền công trong một ngày như cũ, thời gian lao động trong ngày của công nhân phải thay đổi như thế nào?",
            hint: "Lương ngày cũ = 8 × 2 = 16$ | Lương giờ mới = 2 × (1 - 20%)",
            solutionHtml: `
              <div class="sol-step">• Tiền lương 1 ngày ban đầu = 8 × 2 = <strong>16 USD/ngày</strong>.</div>
              <div class="sol-step">• Tiền lương 1 giờ sau khi bị cắt giảm 20% = 2 − (2 × 20%) = <strong>1,6 USD/giờ</strong>.</div>
              <div class="sol-step">• Thời gian lao động mới cần thiết để nhận đủ 16 USD/ngày = 16 / 1,6 = <strong>10 giờ/ngày</strong> (tăng thêm 2 giờ/ngày).</div>
              <div class="sol-answer">Đáp số: Công nhân phải tăng thời gian làm việc từ 8 giờ/ngày lên 10 giờ/ngày (tăng thêm 2 giờ).</div>
            `
          },
          {
            id: "d1-p2-b3",
            label: "Dạng 1 (II) – Bài 3",
            prompt: "Trước kia sức lao động bán theo đúng giá trị, sau đó tiền lương danh nghĩa tăng lên 2 lần, giá cả vật phẩm tiêu dùng tăng 60%, còn giá trị sức lao động tăng lên 35%. Hỏi tiền lương thực tế thay đổi như thế nào?",
            hint: "TL thực tế = (TL danh nghĩa / Giá cả) : Giá trị SLĐ mới",
            solutionHtml: `
              <div class="sol-step">• Coi giá trị sức lao động ban đầu = 100%.</div>
              <div class="sol-step">• Tiền lương danh nghĩa tăng 2 lần ⇒ <strong>200%</strong>. Giá cả vật phẩm tiêu dùng tăng 60% ⇒ <strong>160%</strong>.</div>
              <div class="sol-step">• Tiền lương thực tế (so với trước khi xét GTSLĐ mới) = 200% / 160% = <strong>125%</strong>.</div>
              <div class="sol-step">• So với giá trị sức lao động mới (đã tăng 35% ⇒ <strong>135%</strong>):<br>
              <code>Tiền lương thực tế tương đối = 125% / 135% = 92,59% ≈ 92,6%</code></div>
              <div class="sol-step">• Mức giảm = 100% − 92,6% = <strong>7,4%</strong>.</div>
              <div class="sol-answer">Đáp số: Tiền lương thực tế (so với giá trị sức lao động mới) giảm 7,4%.</div>
            `
          },
          {
            id: "d1-p3-b2",
            label: "Dạng 1 (III) – Bài 2",
            prompt: "Năm 1980 tiền lương trung bình của một công nhân chế biến ở một nước TB là 1.238 USD, giá trị thặng dư do 1 công nhân tạo ra là 2.134 USD. Đến năm 2005 những chỉ tiêu trên tăng lên tương ứng là 1.589 USD và 5.138 USD. Hãy xác định trong những năm đó thời gian công nhân làm việc cho mình và cho nhà tư bản thay đổi như thế nào, nếu ngày làm việc 8 giờ?",
            hint: "Giá trị mới = v + m | 1h tạo ra = (v + m)/8 | t = v / (GT mới 1h)",
            solutionHtml: `
              <div class="sol-step"><strong>1. Năm 1980:</strong> v = 1.238$; m = 2.134$ ⇒ Giá trị mới (v + m) = 3.372$.<br>
              • Giá trị mới tạo ra trong 1 giờ = 3.372 / 8 = 421,5$/h.<br>
              • TGLĐ tất yếu (làm cho mình): <code>t = 1.238 / 421,5 = 2,94h ≈ 3 giờ</code>.<br>
              • TGLĐ thặng dư (làm cho nhà TB): <code>t' = 8 − 3 = 5 giờ</code>.</div>
              <div class="sol-step"><strong>2. Năm 2005:</strong> v = 1.589$; m = 5.138$ ⇒ Giá trị mới (v + m) = 6.727$.<br>
              • Giá trị mới tạo ra trong 1 giờ = 6.727 / 8 = 840,875 ≈ 840,9$/h.<br>
              • TGLĐ tất yếu: <code>t = 1.589 / 840,9 = 1,89h ≈ 1,9 giờ</code>.<br>
              • TGLĐ thặng dư: <code>t' = 8 − 1,9 = 6,1 giờ</code>.</div>
              <div class="sol-answer">Đáp số: Thời gian làm cho mình giảm từ 3h xuống 1,9h; thời gian làm cho nhà TB tăng từ 5h lên 6,1h.</div>
            `
          },
          {
            id: "d1-p3-b3",
            label: "Dạng 1 (III) – Bài 3",
            hasTheory: true,
            prompt: "Trong một doanh nghiệp, năm trước lượng giá trị mới do một công nhân tạo ra là 8.000 USD, trong đó tiền lương trung bình bằng lượng giá trị thặng dư. Năm sau, lượng giá trị mới 1 công nhân tạo ra tăng thêm 1.000 USD, trong đó giá trị thặng dư gấp đôi tiền lương trung bình. Xác định TGLĐ cần thiết (tất yếu) và TGLĐ thặng dư thay đổi thế nào nếu ngày LĐ là 9 giờ? Giá trị mới là gì và gồm những bộ phận nào?",
            hint: "Năm trước v = m → t = t' = 4,5h | Năm sau v + m = 9.000$, m = 2v",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <em>Năm trước:</em> v + m = 8.000$, v = m ⇒ v = m = 4.000$ ⇒ <strong>t = 9/2 = 4,5h</strong>; <strong>t' = 4,5h</strong>.<br>
              • <em>Năm sau:</em> v + m = 8.000 + 1.000 = 9.000$; m = 2v ⇒ 3v = 9.000$ ⇒ v = 3.000$, m = 6.000$.<br>
              • 1 giờ tạo ra giá trị mới = 9.000 / 9 = 1.000$/h ⇒ <strong>t = 3.000 / 1.000 = 3h</strong>; <strong>t' = 9 − 3 = 6h</strong>.</div>
              <div class="sol-step"><strong>2. Lý thuyết Giá trị mới:</strong> Là phần giá trị tăng thêm do lao động sống (lao động trừu tượng) tạo ra trong quá trình sản xuất (<code>v + m</code>), gồm 2 bộ phận: <strong>v</strong> (giá trị sức lao động) và <strong>m</strong> (giá trị thặng dư). Gọi là "giá trị mới" vì nó không tồn tại sẵn trong tư liệu sản xuất (khác với giá trị cũ <code>c</code> chỉ được chuyển dịch).</div>
              <div class="sol-answer">Đáp số: TGLĐ tất yếu giảm từ 4,5h → 3h; TGLĐ thặng dư tăng từ 4,5h → 6h.</div>
            `
          },
          {
            id: "d1-p3-b4",
            label: "Dạng 1 (III) – Bài 4",
            hasTheory: true,
            prompt: "Trong một doanh nghiệp dệt ở thành phố Lion (Pháp), thời kỳ đầu ngày làm việc của công nhân là 9h/ngày, trong đó TGLĐ thặng dư chiếm 1/3. Sau đó tỷ suất giá trị thặng dư tăng lên gấp 3 lần và thời gian làm việc trong ngày tăng lên 10h/ngày. Hãy tính TGLĐ tất yếu và TGLĐ thặng dư lúc sau? Nêu cơ sở phân chia và cách rút ngắn TGLĐ tất yếu / tăng TGLĐ thặng dư?",
            hint: "m'_đầu = 3/6 = 50% → m'_sau = 150% → t + 1,5t = 10h",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <em>Thời kỳ đầu:</em> Ngày LĐ = 9h; TGLĐ thặng dư <code>t' = 1/3 × 9 = 3h</code> ⇒ TGLĐ tất yếu <code>t = 9 − 3 = 6h</code>.<br>
              • Tỷ suất GTTD ban đầu: <code>m'_1 = (3 / 6) × 100% = 50%</code>.<br>
              • <em>Thời kỳ sau:</em> <code>m'_2 = 50% × 3 = 150%</code> ⇒ <code>t' = 1,5t</code>; Ngày LĐ mới = 10h.<br>
              • Ta có: <code>t + t' = t + 1,5t = 2,5t = 10h</code> ⇒ <strong>t = 4h</strong>; <strong>t' = 10 − 4 = 6h</strong>.<br>
              • <em>Nhận xét:</em> Nhà TB đã kết hợp cả <strong>PP sản xuất GTTD tuyệt đối</strong> (kéo dài ngày LĐ từ 9h → 10h) và <strong>PP sản xuất GTTD tương đối</strong> (rút ngắn <code>t</code> từ 6h → 4h).</div>
              <div class="sol-step"><strong>2. Cơ sở phân chia & phương pháp:</strong> Ngày lao động chia thành <strong>TGLĐ tất yếu</strong> (tạo ra giá trị ngang bằng giá trị SLĐ <code>v</code>) và <strong>TGLĐ thặng dư</strong> (tạo ra GTTD <code>m</code> không công cho nhà TB). Để tăng <code>t'</code> hoặc rút ngắn <code>t</code>, nhà TB dùng 2 phương pháp: sản xuất GTTD tuyệt đối (kéo dài ngày LĐ/tăng CĐLĐ) và sản xuất GTTD tương đối (tăng NSLĐ XH ở ngành sản xuất tư liệu sinh hoạt để hạ giá trị SLĐ).</div>
              <div class="sol-answer">Đáp số: TGLĐ tất yếu = 4 giờ; TGLĐ thặng dư = 6 giờ.</div>
            `
          },
          {
            id: "d1-p3-b5",
            label: "Dạng 1 (III) – Bài 5",
            prompt: "Giả định năm trước tiền lương trung bình của 1 công nhân là 10.700$, giá trị thặng dư do 1 công nhân tạo ra cũng là 10.700$. Năm sau, các chỉ tiêu trên tăng lên tương ứng là 20.150$ và 30.225$. Hãy xác định thời gian công nhân làm cho mình và cho nhà tư bản thay đổi thế nào nếu ngày làm việc 10h? Nhà tư bản dùng phương pháp sản xuất GTTD nào?",
            hint: "Ngày LĐ không đổi (10h), t giảm từ 5h → 4h ⇒ GTTD tương đối",
            solutionHtml: `
              <div class="sol-step">• <strong>Năm trước:</strong> v = 10.700$; m = 10.700$ (v = m) ⇒ <strong>t = 5h</strong>; <strong>t' = 5h</strong>.</div>
              <div class="sol-step">• <strong>Năm sau:</strong> v = 20.150$; m = 30.225$ ⇒ v + m = 50.375$.<br>
              • 1 giờ tạo ra = 50.375 / 10 = 5.037,5$.<br>
              • <strong>t = 20.150 / 5.037,5 = 4h</strong>; <strong>t' = 10 − 4 = 6h</strong>.</div>
              <div class="sol-step">• <strong>Phương pháp:</strong> Độ dài ngày lao động không đổi (10h), nhưng TGLĐ tất yếu giảm (5h → 4h) làm tăng tương ứng TGLĐ thặng dư (5h → 6h) ⇒ <mark class="hl">Phương pháp sản xuất GTTD tương đối</mark>.</div>
              <div class="sol-answer">Đáp số: t giảm từ 5h → 4h; t' tăng từ 5h → 6h. Phương pháp: GTTD tương đối.</div>
            `
          },
          {
            id: "d1-p3-b6",
            label: "Dạng 1 (III) – Bài 6",
            prompt: "Trong một nhà máy, cứ 1 giờ 1 công nhân tạo ra lượng giá trị mới là 5 USD, tỷ suất giá trị thặng dư là 300%, giá trị sức lao động 1 ngày của 1 công nhân là 10 USD. Hãy xác định độ dài chung của ngày lao động trong trường hợp này?",
            hint: "1h: v + m = 5$, m = 3v ⇒ 4v = 5$ → tìm TGLĐ tất yếu rồi nhân 4",
            solutionHtml: `
              <div class="sol-step">• Trong 1 giờ, giá trị mới tạo ra: <code>v_1h + m_1h = 5$</code>.</div>
              <div class="sol-step">• Với <code>m' = 300%</code> ⇒ <code>m = 3v</code> ⇒ <code>4 × v_1h = 5$</code> ⇒ <code>v_1h = 1,25$</code>.</div>
              <div class="sol-step">• Giá trị sức lao động 1 ngày là 10$ ⇒ Độ dài ngày lao động = <code>10 / 1,25 = 8 giờ</code>. (Hoặc cách 2: Thời gian LĐ tất yếu <code>t = 10 / 5 = 2h</code>; vì <code>m' = 300%</code> nên <code>t' = 3 × 2 = 6h</code> ⇒ Ngày LĐ = 2 + 6 = 8h).</div>
              <div class="sol-answer">Đáp số: Độ dài chung của ngày lao động = 8 giờ.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 2: TƯ BẢN BẤT BIẾN / KHẢ BIẾN – TƯ BẢN CỐ ĐỊNH / LƯU ĐỘNG",
        items: [
          {
            id: "d2-b1",
            label: "Dạng 2 – Bài 1",
            prompt: "Giả định tại một công ty tư bản, chi phí tư bản cố định là 30 triệu EUR và bằng 50% so với chi phí nguyên vật liệu, tổng giá trị sản phẩm là 120 triệu EUR và tỉ suất giá trị thặng dư là 200%. Hãy xác định chi phí tư bản khả biến trong trường hợp này?",
            hint: "C = c1 + c2 | V + M = W - C | M = 2V",
            solutionHtml: `
              <div class="sol-step">• Tư bản cố định <code>c1 = 30 triệu €</code>; vì c1 = 50% c2 ⇒ <code>c2 = 30 × 2 = 60 triệu €</code>.</div>
              <div class="sol-step">• Tư bản bất biến: <code>C = c1 + c2 = 30 + 60 = 90 triệu €</code>.</div>
              <div class="sol-step">• Tổng giá trị mới: <code>V + M = W − C = 120 − 90 = 30 triệu €</code>.</div>
              <div class="sol-step">• Vì <code>m' = 200%</code> ⇒ <code>M = 2V</code> ⇒ <code>3V = 30 triệu €</code> ⇒ <strong>V = 10 triệu €</strong>.</div>
              <div class="sol-answer">Đáp số: Chi phí tư bản khả biến V = 10 triệu EUR.</div>
            `
          },
          {
            id: "d2-b2-b5",
            label: "Dạng 2 – Bài 2 & Bài 5",
            hasTheory: true,
            prompt: "Giả định trong một tình huống kinh doanh, tư bản đầu tư là 75 triệu SGD, trong đó tư bản khả biến chiếm 40%. Biết rằng trong tư bản bất biến, đầu tư tư bản cố định gấp đôi đầu tư cho nguyên nhiên vật liệu và vật liệu phụ.\n- Hãy tính tư bản lưu động trong trường hợp này?\n- (Bài 5 bổ sung): Tư bản lưu động là gì? Cơ sở phân chia tư bản thành tư bản cố định và tư bản lưu động?",
            hint: "V = 40%K | C = 60%K | c1 = 2c2 ⇒ c2 = C/3 | TBLĐ = c2 + V",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>K = 75 triệu SGD</code> ⇒ <code>V = 40% × 75 = 30 triệu SGD</code> ⇒ <code>C = 75 − 30 = 45 triệu SGD</code>.<br>
              • Vì <code>c1 = 2c2</code> ⇒ <code>3c2 = C = 45</code> ⇒ <code>c2 = 15 triệu SGD</code>.<br>
              • <strong>Tư bản lưu động = c2 + V = 15 + 30 = 45 triệu SGD</strong>.</div>
              <div class="sol-step"><strong>2. Lý thuyết:</strong><br>
              • <strong>Tư bản lưu động</strong> là bộ phận tư bản sản xuất tồn tại dưới hình thái sức lao động, nguyên nhiên vật liệu, vật liệu phụ; giá trị của nó được <mark class="hl">chuyển một lần, toàn phần</mark> vào giá trị sản phẩm sau từng chu kỳ sản xuất.<br>
              • <strong>Cơ sở phân chia TBCĐ – TBLĐ:</strong> Dựa vào <mark class="hl">phương thức chu chuyển giá trị</mark> của tư bản sản xuất vào giá trị sản phẩm.</div>
              <div class="sol-answer">Đáp số: Tư bản lưu động = 45 triệu SGD.</div>
            `
          },
          {
            id: "d2-b3",
            label: "Dạng 2 – Bài 3",
            hasTheory: true,
            prompt: "Tại một công ty con của tập đoàn Walras, lượng tư bản ứng trước là 15.000.000 USD, tư bản đầu tư vào nhà xưởng chiếm 20% và máy móc thiết bị chiếm 25% tổng tư bản ứng trước. Biết rằng giá trị nguyên, nhiên, vật liệu phụ gấp 2 lần giá trị sức lao động.\nHãy xác định: Tư bản cố định, Tư bản lưu động; Tư bản bất biến, Tư bản khả biến? So sánh 2 cách phân chia tư bản này?",
            hint: "c1 = (20% + 25%)K | TBLĐ = K - c1 = c2 + V = 3V",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <strong>Tư bản cố định (c1)</strong> = Nhà xưởng (20%) + Máy móc (25%) = 45% × 15.000.000 = <strong>6.750.000 USD</strong>.<br>
              • <strong>Tư bản lưu động (c2 + V)</strong> = K − c1 = 15.000.000 − 6.750.000 = <strong>8.250.000 USD</strong>.<br>
              • Vì <code>c2 = 2V</code> ⇒ <code>TBLĐ = 2V + V = 3V = 8.250.000</code> ⇒ <strong>Tư bản khả biến V = 2.750.000 USD</strong>.<br>
              • <strong>Tư bản bất biến C</strong> = K − V = 15.000.000 − 2.750.000 = <strong>12.250.000 USD</strong>.</div>
              <div class="sol-step"><strong>2. So sánh 2 cách phân chia:</strong><br>
              • <em>Giống nhau:</em> Đều phân chia tư bản sản xuất (<code>K = c + v = c1 + c2 + v</code>).<br>
              • <em>Khác nhau cốt lõi:</em> TBCĐ/TBLĐ căn cứ vào <mark class="hl">cách thức chu chuyển giá trị</mark> (ý nghĩa quản trị hiệu quả, tốc độ chu chuyển, khấu hao); còn TBBB/TBKB căn cứ vào <mark class="hl">vai trò tạo ra giá trị thặng dư</mark> (vạch rõ nguồn gốc duy nhất của GTTD là <code>v</code>).</div>
              <div class="sol-answer">Đáp số: TBCĐ = 6,75tr$; TBLĐ = 8,25tr$; TBKB = 2,75tr$; TBBB = 12,25tr$.</div>
            `
          },
          {
            id: "d2-b4",
            label: "Dạng 2 – Bài 4",
            hasTheory: true,
            prompt: "Hãy xác định tư bản lưu động khi tư bản đầu tư là 450 triệu Yên, cấu tạo hữu cơ là 4/1. Biết rằng trong tư bản bất biến, đầu tư cho nguyên, nhiên vật liệu và vật liệu phụ bằng 50% đầu tư tư bản cố định. Nêu cơ sở phân chia TBCĐ/TBLĐ và TBBB/TBKB?",
            hint: "c/v = 4/1 ⇒ v = K/5, c = 4K/5 | c2 = 50% c1 ⇒ c1 = 2c2",
            solutionHtml: `
              <div class="sol-step">• Với <code>c/v = 4/1</code> ⇒ <code>5v = 450 triệu</code> ⇒ <code>v = 90 triệu Yên</code>; <code>c = 360 triệu Yên</code>.</div>
              <div class="sol-step">• Vì <code>c2 = 50% c1</code> ⇒ <code>c1 = 2c2</code> ⇒ <code>3c2 = 360</code> ⇒ <code>c2 = 120 triệu Yên</code>.</div>
              <div class="sol-step">• <strong>Tư bản lưu động</strong> = c2 + v = 120 + 90 = <strong>210 triệu Yên</strong>.</div>
              <div class="sol-step">• <strong>Cơ sở phân chia:</strong> TBCĐ/TBLĐ theo <em>phương thức chu chuyển giá trị</em>; TBBB/TBKB theo <em>vai trò tạo ra giá trị mới và GTTD</em>.</div>
              <div class="sol-answer">Đáp số: Tư bản lưu động = 210 triệu Yên.</div>
            `
          },
          {
            id: "d2-b6",
            label: "Dạng 2 – Bài 6",
            hasTheory: true,
            prompt: "Trong một chu kỳ kinh doanh, số lượng công nhân làm thuê là 1.000 người, tiền lương của 1 công nhân là 70.000 USD. Lượng tư bản khả biến chiếm 25% tổng tư bản đầu tư, lượng tư bản cố định chiếm 40% tư bản bất biến. Tính chi phí tư bản cố định và phân tích lý thuyết về tư bản cố định?",
            hint: "V = 1.000 × 70.000$ = 25%K ⇒ K = 4V ⇒ C = 3V ⇒ c1 = 40%C",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>V = 1.000 × 70.000 = 70.000.000 USD</code>.<br>
              • <code>V = 25% K</code> ⇒ <code>K = 4V = 280.000.000 USD</code> ⇒ <code>C = 280 − 70 = 210.000.000 USD</code>.<br>
              • <strong>Tư bản cố định c1</strong> = 40% × 210.000.000 = <strong>84.000.000 USD</strong>.</div>
              <div class="sol-step"><strong>2. Lý thuyết TBCĐ:</strong> Tồn tại dưới hình thái tư liệu lao động (máy móc, thiết bị, nhà xưởng), tham gia toàn bộ vào nhiều chu kỳ sản xuất nhưng chuyển giá trị từng phần (khấu hao) vào sản phẩm; chu chuyển chậm; chịu hao mòn hữu hình và hao mòn vô hình. Việc tăng tỷ trọng TBCĐ làm tăng cấu tạo hữu cơ <code>c/v</code> và thúc đẩy sản xuất GTTD tương đối.</div>
              <div class="sol-answer">Đáp số: Chi phí tư bản cố định = 84.000.000 USD.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 3: GIÁ TRỊ THẶNG DƯ – TỶ SUẤT GTTD – GTTD SIÊU NGẠCH, TƯƠNG ĐỐI",
        items: [
          {
            id: "d3-p1-b1",
            label: "Dạng 3 (I) – Bài 1 / (II) – Bài 2",
            prompt: "Giả sử ngày làm việc của người công nhân là 8 giờ, tỉ suất giá trị thặng dư là 100%, sau đó nhà tư bản kéo dài ngày làm việc lên đến 10 giờ. Hỏi tỉ suất giá trị thặng dư thay đổi thế nào nếu giá trị sức lao động không đổi? Nhà tư bản dùng phương pháp sản xuất GTTD nào?",
            hint: "t = 4h không đổi | t'_mới = 10 - 4 = 6h → m'_mới = 6/4",
            solutionHtml: `
              <div class="sol-step">• Ban đầu: <code>t + t' = 8h</code> và <code>m' = 100%</code> (<code>t = t'</code>) ⇒ <code>t = 4h</code>.</div>
              <div class="sol-step">• Khi kéo dài ngày làm việc lên 10h (<code>t = 4h</code> không đổi) ⇒ <code>t'_2 = 10 − 4 = 6h</code>.</div>
              <div class="sol-step">• <code>m'_2 = (6 / 4) × 100% = 150%</code> (tăng từ 100% lên 150%).</div>
              <div class="sol-step">• <strong>Phương pháp:</strong> <mark class="hl">Sản xuất giá trị thặng dư tuyệt đối</mark> (kéo dài ngày lao động).</div>
              <div class="sol-answer">Đáp số: m' tăng từ 100% lên 150%. Phương pháp: GTTD tuyệt đối.</div>
            `
          },
          {
            id: "d3-p1-b2",
            label: "Dạng 3 (I) – Bài 2",
            hasFix: true,
            prompt: "Trong 1 chu kỳ kinh doanh, tổng đầu tư ban đầu là 100 triệu Yên với cấu tạo hữu cơ 7/2 [Lưu ý: đề gốc PDF giải theo 7/3], số công nhân là 3.000 người, m' = 100%. Chu kỳ sau, tư bản đầu tư tăng gấp đôi và cấu tạo hữu cơ tăng thành 9/1, nhu cầu sức lao động giảm đi 1/3 so với trước, m' = 200%. Xác định GTTD thu được, tổng tiền lương và tiền lương TB của 1 công nhân ở chu kỳ sau?",
            hint: "K2 = 200tr, C2/V2 = 9/1 ⇒ V2 = 20tr | N2 = 3000 × 2/3 = 2000 CN",
            solutionHtml: `
              <div class="callout fix">
                <div class="callout-title">Đính chính lỗi đánh máy trong PDF gốc</div>
                Ở chu kỳ 1, đề ghi "7/2" nhưng bài giải trong PDF tính theo tỷ lệ "7/3" (ra V1 = 30tr, C1 = 70tr). Rất may là đề chỉ hỏi <strong>kết quả của chu kỳ sau</strong> nên kết quả cuối cùng KHÔNG bị ảnh hưởng!
              </div>
              <div class="sol-step"><strong>Chu kỳ kinh doanh sau:</strong><br>
              • Tổng đầu tư tăng gấp đôi: <code>K2 = 2 × 100 = 200 triệu Yên</code>.<br>
              • Cấu tạo hữu cơ mới: <code>C2 / V2 = 9/1</code> ⇒ <code>10 V2 = 200</code> ⇒ <strong>Tổng tiền lương V2 = 20 triệu Yên</strong> (C2 = 180 triệu Yên).<br>
              • Số công nhân chu kỳ sau giảm 1/3: <code>N2 = 3.000 × (1 − 1/3) = 2.000 người</code>.<br>
              • Khối lượng GTTD chu kỳ sau: <code>M2 = V2 × m'2 = 20 triệu × 200% = 40 triệu Yên</code>.<br>
              • Tiền lương trung bình 1 công nhân: <code>v2 = 20.000.000 / 2.000 = 10.000 Yên/người</code>.</div>
              <div class="sol-answer">Đáp số chu kỳ sau: M2 = 40 triệu Yên | Tổng lương V2 = 20 triệu Yên | Lương TB = 10.000 Yên/người.</div>
            `
          },
          {
            id: "d3-p1-b3",
            label: "Dạng 3 (I) – Bài 3",
            hasTheory: true,
            prompt: "Một chủ doanh nghiệp đầu tư 25 triệu USD, tỉ suất tích lũy là 60%. Tiền lương công nhân bằng 25% tư bản bất biến, trình độ bóc lột là 300%. Hãy tính lượng GTTD tư bản hóa? Tỷ suất tích lũy là gì và ảnh hưởng thế nào đến quy mô tích lũy?",
            hint: "V = 25%C ⇒ C = 4V ⇒ 5V = 25tr | M = 3V | M1 = 60%M",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>V = 25% C = C/4</code> ⇒ <code>C = 4V</code> ⇒ <code>K = 5V = 25 triệu$</code> ⇒ <code>V = 5 triệu$</code>, <code>C = 20 triệu$</code>.<br>
              • <code>M = V × 300% = 5 × 3 = 15 triệu$</code>.<br>
              • <strong>GTTD tư bản hóa (Quỹ tích lũy)</strong> <code>M1 = 15 triệu × 60% = 9 triệu USD</code>.</div>
              <div class="sol-step"><strong>2. Lý thuyết:</strong> Tỷ suất tích lũy là tỷ lệ % giữa phần GTTD được tư bản hóa (<code>M1</code>) và tổng GTTD thu được (<code>M</code>). Tỷ suất tích lũy càng cao thì quy mô tích lũy càng lớn, thúc đẩy tái sản xuất mở rộng và tăng cấu tạo hữu cơ tư bản; ngược lại tỷ suất thấp sẽ kìm hãm mở rộng sản xuất.</div>
              <div class="sol-answer">Đáp số: Lượng GTTD tư bản hóa = 9 triệu USD.</div>
            `
          },
          {
            id: "d3-p1-b4",
            label: "Dạng 3 (I) – Bài 4",
            hasTheory: true,
            prompt: "Nhà tư bản ứng trước 120 triệu EUR, lượng tư bản bất biến gấp đôi tư bản khả biến. Xác định lượng GTTD tư bản hóa nếu m' = 200% và tỉ suất tích lũy là 40%? Tỷ suất GTTD ảnh hưởng đến quy mô tích lũy như thế nào?",
            hint: "C = 2V ⇒ 3V = 120tr ⇒ V = 40tr | M = 80tr | M1 = 40%M",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>C = 2V</code> ⇒ <code>3V = 120 triệu €</code> ⇒ <code>V = 40 triệu €</code>; <code>C = 80 triệu €</code>.<br>
              • <code>M = 40 × 200% = 80 triệu €</code> ⇒ <strong>M1 = 80 × 40% = 32 triệu EUR</strong>.</div>
              <div class="sol-step"><strong>2. Ảnh hưởng của m' đến quy mô tích lũy:</strong> Quan hệ <mark class="hl">tỷ lệ thuận</mark>. Với <code>V</code> không đổi, <code>m'</code> càng cao thì khối lượng <code>M = m' × V</code> càng lớn → nguồn để tư bản hóa (<code>M1</code>) càng lớn → mở rộng quy mô tích lũy tư bản.</div>
              <div class="sol-answer">Đáp số: Lượng GTTD tư bản hóa = 32 triệu EUR.</div>
            `
          },
          {
            id: "d3-p1-b5-b6",
            label: "Dạng 3 (I) – Bài 5 & Bài 6",
            hasTheory: true,
            prompt: "Bài 5: Nhà tư bản ứng trước 120 triệu EUR, C = 2V, m' = 200%. Trong điều kiện tái sản xuất giản đơn, sau bao lâu tư bản đó biến thành GTTD tư bản hóa hoàn toàn?\nBài 6: Tư bản đầu tư là 18 triệu EUR, V = 20%C, m' = 150%. Sau bao nhiêu năm tái SX giản đơn tư bản hóa hoàn toàn? Phân biệt tái sản xuất giản đơn và mở rộng?",
            hint: "Thời gian tư bản hóa hoàn toàn = K / M (1 năm)",
            solutionHtml: `
              <div class="sol-step"><strong>Bài 5:</strong> <code>C = 2V</code> ⇒ <code>V = 40 triệu €</code> ⇒ <code>M (1 năm) = 40 × 200% = 80 triệu €</code>.<br>
              • Thời gian TB hóa hoàn toàn = <code>K / M = 120 / 80 = 1,5 năm</code>.</div>
              <div class="sol-step"><strong>Bài 6:</strong> <code>V = 20%C</code> ⇒ <code>C = 5V</code> ⇒ <code>6V = 18 triệu €</code> ⇒ <code>V = 3 triệu €</code> ⇒ <code>M = 3 × 150% = 4,5 triệu €/năm</code>.<br>
              • Thời gian TB hóa hoàn toàn = <code>18 / 4,5 = 4 năm</code>.</div>
              <div class="sol-step"><strong>Phân biệt:</strong> <em>Tái sản xuất giản đơn</em> lặp lại sản xuất với quy mô cũ (tiêu dùng cá nhân hết toàn bộ <code>m</code>); <em>Tái sản xuất mở rộng</em> tư bản hóa một phần <code>m</code> thành tư bản phụ thêm để tăng quy mô sản xuất (cơ sở của tích lũy tư bản).</div>
              <div class="sol-answer">Đáp số: Bài 5 = 1,5 năm | Bài 6 = 4 năm.</div>
            `
          },
          {
            id: "d3-p2-b1",
            label: "Dạng 3 (II) – Bài 1",
            prompt: "Tại công ty con của tập đoàn Omatachi, lượng giá trị mới năm 2010 là 150 tỉ Yên, tiền lương công nhân chiếm 1/3. Đến năm 2015, giá trị mới tăng 150% và tiền lương tăng 130% so với 2010. Hỏi tỉ suất giá trị thặng dư thay đổi như thế nào?",
            hint: "Tăng 150% nghĩa là nhân 250% | Tăng 130% nghĩa là nhân 230%",
            solutionHtml: `
              <div class="sol-step">• <strong>Năm 2010:</strong> <code>V + M = 150 tỉ</code>; <code>V = 150/3 = 50 tỉ</code>; <code>M = 100 tỉ</code> ⇒ <code>m'_2010 = (100/50) × 100% = 200%</code>.</div>
              <div class="sol-step">• <strong>Năm 2015:</strong> <code>(V + M)_2015 = 150 × (100% + 150%) = 375 tỉ</code>.<br>
              • <code>V_2015 = 50 × (100% + 130%) = 115 tỉ</code> ⇒ <code>M_2015 = 375 − 115 = 260 tỉ</code>.<br>
              • <code>m'_2015 = (260 / 115) × 100% = 226,09%</code>.</div>
              <div class="sol-answer">Đáp số: Tỷ suất GTTD tăng từ 200% lên 226,09% (tăng thêm 26,09%).</div>
            `
          },
          {
            id: "d3-p2-b3-b4",
            label: "Dạng 3 (II) – Bài 3 & Bài 4",
            hasTheory: true,
            prompt: "Bài 3: Ngày làm việc 8 giờ, TGLĐ thặng dư là 4 giờ. Do tăng NSLĐ trong ngành sản xuất vật phẩm tiêu dùng và dịch vụ nên hàng hóa rẻ hơn 2 lần. Hỏi m' thay đổi thế nào nếu ngày LĐ không đổi? Dùng PP nào? Ý nghĩa của phương pháp này hiện nay?\nBài 4: Ngày làm việc 10 giờ, TGLĐ tất yếu chiếm 40%. Sau đó NSLĐ ngành SX vật phẩm tiêu dùng tăng gấp đôi. Hỏi m' thay đổi thế nào?",
            hint: "NSLĐ ngành TLTD tăng 2 lần ⇒ GTSLĐ giảm 2 lần ⇒ TGLĐ tất yếu giảm 2 lần",
            solutionHtml: `
              <div class="sol-step"><strong>Bài 3:</strong> Ban đầu: <code>t' = 4h</code>, <code>t = 4h</code> ⇒ <code>m'_1 = 100%</code>.<br>
              • Hàng tiêu dùng rẻ hơn 2 lần ⇒ <code>t</code> giảm 2 lần = 2h ⇒ <code>t' = 8 − 2 = 6h</code> ⇒ <code>m'_2 = (6/2)×100% = 300%</code> (tăng 3 lần).</div>
              <div class="sol-step"><strong>Bài 4:</strong> Ban đầu: <code>t = 40% × 10 = 4h</code>, <code>t' = 6h</code> ⇒ <code>m'_1 = 150%</code>.<br>
              • NSLĐ tăng gấp đôi ⇒ <code>t = 4/2 = 2h</code> ⇒ <code>t' = 10 − 2 = 8h</code> ⇒ <code>m'_2 = (8/2)×100% = 400%</code>.</div>
              <div class="sol-step"><strong>Phương pháp & Ý nghĩa hiện nay:</strong> <mark class="hl">Sản xuất GTTD tương đối</mark>. Ý nghĩa: (1) Khắc phục giới hạn sinh lý và đấu tranh giờ làm của PP tuyệt đối; (2) Tạo động lực mạnh mẽ đổi mới KH-CN (gắn với GTTD siêu ngạch); (3) Hình thức khai thác lao động trí óc, tự động hóa văn minh hơn; (4) <em>Vận dụng ở Việt Nam:</em> Đẩy mạnh CNH-HĐH gắn kinh tế tri thức, ứng dụng KH-CN, nâng cao chất lượng nhân lực để tăng NSLĐ xã hội.</div>
              <div class="sol-answer">Đáp số: Bài 3: m' tăng 100% → 300% | Bài 4: m' tăng 150% → 400%.</div>
            `
          },
          {
            id: "d3-p3-b1",
            label: "Dạng 3 (III) – Bài 1 (GTTD Siêu ngạch)",
            hasTheory: true,
            prompt: "Chi phí TB về tư bản bất biến cho 1 ĐVHH là 90 USD, tư bản khả biến là 10 USD, m' = 200%, 1 năm sản xuất 1.000 ĐVHH. Sau khi áp dụng kỹ thuật mới, năng suất lao động sống của xí nghiệp tăng lên 2 lần, sản lượng tăng tương ứng. Hỏi nhà tư bản thu được bao nhiêu GTTD siêu ngạch? Phân tích bản chất GTTD siêu ngạch?",
            hint: "NSLĐ sống tăng 2 lần ⇒ (v + m) của 1 SP giảm 2 lần, c giữ nguyên 90$; bán theo giá XH cũ 120$",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • Giá trị xã hội 1 SP ban đầu: <code>W_xh = 90c + 10v + (10×200%)m = 120$</code>.<br>
              • Khi NSLĐ sống tăng 2 lần: Sản lượng mới = <code>1.000 × 2 = 2.000 SP</code>; hao phí lao động sống (v + m) trên 1 SP giảm 2 lần: <code>v_mới = 5$</code>, <code>m_mới = 10$</code>.<br>
              • Giá trị cá biệt mới của 1 SP: <code>W_cb = 90 + 5 + 10 = 105$</code>.<br>
              • Hàng vẫn bán theo giá trị xã hội 120$ ⇒ Tổng giá bán = <code>120 × 2.000 = 240.000$</code>; Tổng giá trị cá biệt mới = <code>105 × 2.000 = 210.000$</code>.<br>
              • <strong>Tổng GTTD siêu ngạch</strong> = <code>240.000 − 210.000 = 30.000$</code> (hoặc <code>(120 − 105) × 2.000 = 30.000$</code>).</div>
              <div class="sol-step"><strong>2. Lý thuyết GTTD siêu ngạch:</strong> Phần GTTD trội hơn nhờ giá trị cá biệt thấp hơn giá trị xã hội. Tạm thời ở từng xí nghiệp nhưng thường xuyên trong toàn xã hội; là <mark class="hl">hình thái biến tướng của GTTD tương đối</mark> và là động lực mạnh nhất thúc đẩy cải tiến kỹ thuật.</div>
              <div class="sol-answer">Đáp số: Giá trị thặng dư siêu ngạch thu được = 30.000 USD.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 4: GIÁ TRỊ MỚI (v + m)",
        items: [
          {
            id: "d4-b1-b4",
            label: "Dạng 4 – Bài 1 & Bài 4",
            hasTheory: true,
            prompt: "Trong một chu kỳ kinh doanh, tư bản mua sức lao động chiếm 1/5 tổng tư bản đầu tư, tư bản bất biến là 80 triệu EUR, trình độ bóc lột là 250%. Xác định giá trị mới tạo ra? Giá trị sức lao động là gì? Giá trị sức lao động thay đổi có ảnh hưởng đến giá trị mới không? Tại sao?",
            hint: "V = 1/5 K ⇒ C = 4/5 K ⇒ V = C/4 | Giá trị mới = V + M",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>V = 1/5 K</code> ⇒ <code>C = 4/5 K = 4V</code> ⇒ <code>V = 80 / 4 = 20 triệu €</code>.<br>
              • <code>M = 20 × 250% = 50 triệu €</code> ⇒ <strong>Giá trị mới = V + M = 20 + 50 = 70 triệu EUR</strong>.</div>
              <div class="sol-step"><strong>2. Lý thuyết:</strong> Giá trị SLĐ (<code>v</code>) <mark class="hl">KHÔNG làm thay đổi tổng lượng giá trị mới (v + m)</mark> (vì <code>v + m</code> phụ thuộc độ dài và cường độ lao động sống), mà <strong>chỉ thay đổi tỷ lệ phân chia</strong> giữa <code>v</code> và <code>m</code> theo quan hệ tỷ lệ nghịch (<code>v</code> tăng thì <code>m</code> giảm và ngược lại).</div>
              <div class="sol-answer">Đáp số: Giá trị mới = 70 triệu EUR.</div>
            `
          },
          {
            id: "d4-b2",
            label: "Dạng 4 – Bài 2",
            hasTheory: true,
            prompt: "Tư bản dùng mua sức lao động chiếm 10% tổng tư bản đầu tư, tư bản bất biến là 81 triệu EUR, tỉ suất giá trị thặng dư là 200%. Hãy xác định giá trị mới tạo ra? Giá trị mới là gì và cấu tạo giá trị 1 đơn vị hàng hóa?",
            hint: "V = 10%K ⇒ C = 90%K = 9V ⇒ V = 9tr",
            solutionHtml: `
              <div class="sol-step">• <code>V = 10% K</code> ⇒ <code>C = 90% K = 9V</code> ⇒ <code>V = 81 / 9 = 9 triệu €</code>.</div>
              <div class="sol-step">• <code>M = 9 × 200% = 18 triệu €</code> ⇒ <strong>Giá trị mới = V + M = 9 + 18 = 27 triệu EUR</strong>.</div>
              <div class="sol-step">• <strong>Cấu tạo giá trị 1 ĐVHH:</strong> <code>W = c + v + m</code> gồm giá trị cũ <code>c</code> (chuyển dịch) và giá trị mới <code>v + m</code> (do lao động trừu tượng tạo ra).</div>
              <div class="sol-answer">Đáp số: Giá trị mới = 27 triệu EUR.</div>
            `
          },
          {
            id: "d4-b3",
            label: "Dạng 4 – Bài 3",
            hasTheory: true,
            prompt: "Một nhà tư bản Hồng Kông đầu tư 50 tỉ HKD, tư bản khả biến bằng 25% tư bản bất biến, số công nhân là 10.000 người, trình độ bóc lột là 300%. Tính lượng giá trị mới do 1 công nhân tạo ra? Trình bày về tư bản khả biến và giải thích vì sao gọi là 'khả biến'?",
            hint: "V = 25%C ⇒ 5V = 50 tỉ ⇒ V = 10 tỉ | v = V / 10.000",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>V = 25% C</code> ⇒ <code>C = 4V</code> ⇒ <code>5V = 50 tỉ</code> ⇒ <code>V = 10 tỉ HKD</code>.<br>
              • Tiền lương 1 CN: <code>v = 10 tỉ / 10.000 = 1.000.000 HKD</code>.<br>
              • GTTD 1 CN tạo ra: <code>m = 1.000.000 × 300% = 3.000.000 HKD</code>.<br>
              • <strong>Giá trị mới 1 CN tạo ra</strong> = <code>v + m = 4.000.000 HKD</code>.</div>
              <div class="sol-step"><strong>2. Giải thích "khả biến":</strong> Vì trong quá trình sản xuất, bộ phận tư bản mua sức lao động không giữ nguyên lượng ban đầu mà <mark class="hl">biến đổi (tăng thêm về lượng)</mark> từ <code>v</code> thành <code>v + m</code> nhờ lao động sống của công nhân.</div>
              <div class="sol-answer">Đáp số: Giá trị mới 1 công nhân tạo ra = 4.000.000 HKD.</div>
            `
          },
          {
            id: "d4-b5",
            label: "Dạng 4 – Bài 5",
            hasTheory: true,
            prompt: "Chủ công ty thực phẩm Mitorang đầu tư 100 triệu EUR, cấu tạo hữu cơ là 4/1, trình độ bóc lột 200%, số công nhân là 1.500 người. Xác định lượng giá trị mới do 1 công nhân tạo ra? Giải thích tại sao gọi là giá trị mới?",
            hint: "5V = 100tr ⇒ V = 20tr | v = 20tr / 1.500 | GT mới = v + 2v = 3v",
            solutionHtml: `
              <div class="sol-step">• <code>C/V = 4/1</code> ⇒ <code>5V = 100 triệu €</code> ⇒ <code>V = 20 triệu €</code>.</div>
              <div class="sol-step">• Tiền lương 1 CN: <code>v = 20.000.000 / 1.500 = 13.333,33 €</code>; <code>m = 2v = 26.666,67 €</code>.</div>
              <div class="sol-step">• <strong>Giá trị mới 1 CN tạo ra</strong> = <code>v + m = 3v = 40.000 €</code> (PDF làm tròn từng bước nên ra 39.999 €).</div>
              <div class="sol-answer">Đáp số: Giá trị mới 1 công nhân tạo ra = 40.000 EUR (làm tròn từng bước: 39.999 EUR).</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 5 (TỪ HÌNH ẢNH TẢI LÊN): CHU CHUYỂN TƯ BẢN – HAO MÒN VÔ HÌNH / HỮU HÌNH",
        items: [
          {
            id: "d5-p1-b1",
            label: "Dạng 5 (I) – Bài 1",
            prompt: "Tổng tư bản công nghiệp là 240 tỷ $, thời gian sản xuất trung bình là 2,5 tháng, còn thời gian chu chuyển là 4 tháng. Hãy xác định tổng tư bản hoạt động trong lĩnh vực lưu thông?",
            hint: "T_lưu_thông = T_chu_chuyển - T_sản_xuất | TB 1 tháng = Tổng TB / T_chu_chuyển",
            solutionHtml: `
              <div class="sol-step">• Thời gian chu chuyển = Thời gian sản xuất + Thời gian lưu thông = 4 tháng.</div>
              <div class="sol-step">• Thời gian lưu thông = <code>4 − 2,5 = 1,5 tháng</code>.</div>
              <div class="sol-step">• Tổng tư bản hoạt động trong 1 tháng = <code>240 tỷ / 4 = 60 tỷ $/tháng</code>.</div>
              <div class="sol-step">• <strong>Tư bản hoạt động trong lĩnh vực lưu thông</strong> = <code>1,5 × 60 = 90 tỷ $</code>.</div>
              <div class="sol-answer">Đáp số: Tổng tư bản hoạt động trong lĩnh vực lưu thông = 90 tỷ $.</div>
            `
          },
          {
            id: "d5-p2-b1",
            label: "Dạng 5 (II) – Bài 1",
            prompt: "Nhà tư bản A.Smith mua một dây chuyền máy mới có giá trị quy ra tiền là 6.000.000 Bảng, dự kiến hao mòn hữu hình trong 30 năm. Nhưng sau 5 năm hoạt động, giá trị của các máy cùng loại trên thị trường đã giảm đi 25%. Hãy tính tổn thất do hao mòn vô hình gây ra cho dây chuyền máy đó?",
            hint: "Khấu hao/năm = 6tr/30 | Còn lại sau 5 năm = 6tr - 5×KH | Tổn thất = Còn lại × 25%",
            solutionHtml: `
              <div class="sol-step">• Khấu hao hữu hình 1 năm = <code>6.000.000 / 30 = 200.000 Bảng/năm</code>.</div>
              <div class="sol-step">• Sau 5 năm đã khấu hao được = <code>5 × 200.000 = 1.000.000 Bảng</code>.</div>
              <div class="sol-step">• Giá trị còn lại chưa khấu hao theo giá cũ = <code>6.000.000 − 1.000.000 = 5.000.000 Bảng</code>.</div>
              <div class="sol-step">• Giá máy cùng loại giảm 25% ⇒ <strong>Tổn thất do hao mòn vô hình</strong> = <code>5.000.000 × 25% = 1.250.000 Bảng</code>.</div>
              <div class="sol-answer">Đáp số: Tổn thất do hao mòn vô hình = 1.250.000 Bảng.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 6: TỶ SUẤT TÍCH LŨY – CẤU TẠO HỮU CƠ CỦA TƯ BẢN",
        items: [
          {
            id: "d6-p1-b1",
            label: "Dạng 6 (I) – Bài 1",
            hasTheory: true,
            prompt: "Nhà tư bản đầu tư 10 tỉ USD cho nhà xưởng & trang thiết bị, 5 tỉ USD mua nguyên nhiên vật liệu, tiền lương trả công nhân bằng 20% chi phí tư bản bất biến, trình độ bóc lột 150%. Kết thúc chu kỳ có 1,5 tỉ USD được tư bản hóa. Tính tỉ suất tích lũy? Nếu khối lượng GTTD không đổi, tỷ suất GTTD ảnh hưởng thế nào đến quy mô tích lũy?",
            hint: "C = 10 + 5 = 15 tỉ | V = 20%C = 3 tỉ | M = 4,5 tỉ | TSTL = 1,5 / 4,5",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>C = 10 + 5 = 15 tỉ $</code>; <code>V = 20% × 15 = 3 tỉ $</code>.<br>
              • <code>M = 3 × 150% = 4,5 tỉ $</code>.<br>
              • <strong>Tỷ suất tích lũy</strong> = <code>(1,5 / 4,5) × 100% = 33,33%</code>.</div>
              <div class="sol-step"><strong>2. Khi M không đổi, m' tăng tác động trên 2 khía cạnh:</strong><br>
              • <em>Về mặt giá trị (tiền tệ):</em> Quy mô quỹ tích lũy bằng tiền <strong>không đổi</strong> (nếu tỷ lệ phân chia không đổi).<br>
              • <em>Về mặt tư bản ứng trước & hiện vật:</em> (a) Tiết kiệm <code>V</code> ứng trước (<code>V = M/m'</code> giảm); (b) Vì <code>m'</code> tăng gắn liền tăng NSLĐ xã hội → giá TLSX và TLSH giảm → cùng lượng tiền tích lũy mua được <strong>nhiều hiện vật phụ thêm hơn</strong> → quy mô tích lũy thực tế vẫn tăng.</div>
              <div class="sol-answer">Đáp số: Tỷ suất tích lũy = 33,33%.</div>
            `
          },
          {
            id: "d6-p2-b1-b2",
            label: "Dạng 6 (II) – Bài 1 & Bài 2",
            hasTheory: true,
            prompt: "Bài 1: K = 60 triệu $, C/V = 4/1, 1.000 CN. Sau đó K tăng thành 90 triệu $, C/V tăng thành 9/1. Nhu cầu SLĐ thay đổi thế nào nếu lương 1 CN không đổi? CTHC ảnh hưởng thế nào đến nhu cầu lao động?\nBài 2: K = 120 triệu $, V = 25%C, 2.000 CN. Sau đó K tăng thành 180 triệu $, C/V tăng thành 9/1. Nhu cầu SLĐ thay đổi thế nào? CTHC tăng có phải quy luật?",
            hint: "Tìm lương 1 CN ở kỳ 1 → Tìm V kỳ 2 → Số CN mới = V2 / lương 1 CN",
            solutionHtml: `
              <div class="sol-step"><strong>Bài 1:</strong> Kỳ 1: <code>V1 = 60/5 = 12tr$</code> ⇒ lương 1 CN = <code>12.000$</code>. Kỳ 2: <code>V2 = 90/10 = 9tr$</code> ⇒ Số CN mới = <code>9tr / 12.000 = 750 người</code> ⇒ <strong>Giảm 250 người</strong>.</div>
              <div class="sol-step"><strong>Bài 2:</strong> Kỳ 1: <code>V1 = 120/5 = 24tr$</code> ⇒ lương 1 CN = <code>12.000$</code>. Kỳ 2: <code>V2 = 180/10 = 18tr$</code> ⇒ Số CN mới = <code>18tr / 12.000 = 1.500 người</code> ⇒ <strong>Giảm 500 người</strong>.</div>
              <div class="sol-step"><strong>Lý thuyết:</strong> Tăng cấu tạo hữu cơ <code>c/v</code> là <mark class="hl">quy luật tất yếu</mark> của tích lũy tư bản (do cạnh tranh, đổi mới công nghệ làm tăng cấu tạo kỹ thuật → kéo theo cấu tạo giá trị tăng). Hệ quả: <code>v</code> giảm tương đối so với <code>c</code> → cầu lao động tăng chậm hoặc thu hẹp tuyệt đối → <strong>nạn thất nghiệp tương đối</strong>.</div>
              <div class="sol-answer">Đáp số: Bài 1: Giảm 250 người (1.000 → 750) | Bài 2: Giảm 500 người (2.000 → 1.500).</div>
            `
          },
          {
            id: "d6-p2-b3",
            label: "Dạng 6 (II) – Bài 3",
            hasTheory: true,
            prompt: "Tổng giá trị hàng hóa tạo ra là 120 triệu USD, trong đó giá trị mới chiếm 2/3, trình độ bóc lột là 300%. Hãy xác định cấu tạo hữu cơ của tư bản? Tại sao quy luật tăng cấu tạo hữu cơ là tất yếu trong CNTB?",
            hint: "V + M = 80tr, M = 3V ⇒ 4V = 80tr ⇒ V = 20tr, C = 40tr",
            solutionHtml: `
              <div class="sol-step">• <code>W = C + V + M = 120 triệu$</code>; <code>V + M = 2/3 × 120 = 80 triệu$</code> ⇒ <code>C = 120 − 80 = 40 triệu$</code>.</div>
              <div class="sol-step">• Với <code>m' = 300%</code> ⇒ <code>M = 3V</code> ⇒ <code>4V = 80 triệu$</code> ⇒ <code>V = 20 triệu$</code>.</div>
              <div class="sol-step">• <strong>Cấu tạo hữu cơ:</strong> <code>C / V = 40 / 20 = 2 / 1</code>.</div>
              <div class="sol-answer">Đáp số: Cấu tạo hữu cơ C/V = 2/1.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 7: CHI PHÍ SẢN XUẤT TƯ BẢN CHỦ NGHĨA (k = c + v) & KẾT CẤU GIÁ TRỊ",
        items: [
          {
            id: "d7-b1",
            label: "Dạng 7 – Bài 1",
            hasTheory: true,
            prompt: "Để sản xuất 10 tấn sợi/tháng, nhà tư bản D.Ricardo mua bông & nguyên phụ liệu hết 200.000 USD/tháng; mua máy móc nhà xưởng sử dụng trong 1 năm hết 1.200.000 USD; GTTD thu được 50.000 USD/tháng, m' = 200%. Xác định chi phí sản xuất TBCN cho 1 kg sợi? Phân biệt chi phí SXTBCN và chi phí thực tế?",
            hint: "Quy toàn bộ về 1 tháng: c1 = 1.200.000 / 12 | V = M / 2 | 10 tấn = 10.000 kg",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán (theo 1 tháng):</strong><br>
              • Khấu hao TBCĐ 1 tháng: <code>c1 = 1.200.000 / 12 = 100.000 USD</code>.<br>
              • Nguyên phụ liệu 1 tháng: <code>c2 = 200.000 USD</code>.<br>
              • Với <code>M = 50.000$</code> và <code>m' = 200%</code> ⇒ <code>V = 50.000 / 2 = 25.000 USD</code>.<br>
              • Tổng chi phí SXTBCN 10 tấn (10.000 kg) sợi: <code>k = 100.000 + 200.000 + 25.000 = 325.000 USD</code>.<br>
              • <strong>Chi phí SXTBCN cho 1 kg sợi</strong> = <code>325.000 / 10.000 = 32,5 USD/kg</code>.</div>
              <div class="sol-step"><strong>2. Phân biệt:</strong> <em>Chi phí thực tế</em> là toàn bộ hao phí lao động XH (<code>W = c + v + m</code>); <em>Chi phí SXTBCN</em> chỉ là hao phí tư bản ứng ra (<code>k = c + v</code>), luôn nhỏ hơn chi phí thực tế một lượng bằng <code>m</code> và che giấu nguồn gốc của GTTD.</div>
              <div class="sol-answer">Đáp số: Chi phí sản xuất TBCN cho 1 kg sợi = 32,5 USD/kg.</div>
            `
          },
          {
            id: "d7-b2",
            label: "Dạng 7 – Bài 2",
            hasFix: true,
            hasTheory: true,
            prompt: "Trong một chu kỳ kinh doanh, cấu tạo hữu cơ là 7/3, GTTD tạo ra là 800 triệu USD, m' = 200%. Giả sử tư bản bất biến hao mòn hoàn toàn trong 1 chu kỳ, hãy xác định chi phí SXTBCN và giá trị hàng hóa? Phân biệt chi phí SXTBCN và tư bản ứng trước?",
            hint: "V = M / 2 = 400tr | C = 7/3 V | k = C + V | W = k + M",
            solutionHtml: `
              <div class="callout fix">
                <div class="callout-title">Đính chính lỗi thuật ngữ trong PDF gốc</div>
                Trong PDF Dạng 7 Bài 2 có viết nhầm "chi phí sản xuất TBCN (hay còn gọi là giá cả sản xuất)". <strong>Chính xác phải là:</strong> Chi phí sản xuất TBCN (<code>k = c + v</code>) <strong>KHÁC</strong> với Giá cả sản xuất (<code>GCSX = k + p_bq</code>)!
              </div>
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <code>V = 800 triệu / 2 = 400 triệu USD</code>.<br>
              • <code>C/V = 7/3</code> ⇒ <code>C = (7 × 400) / 3 = 933.333.333 USD</code>.<br>
              • <strong>Chi phí SXTBCN (k)</strong> = <code>C + V = 1.333.333.333 USD</code>.<br>
              • <strong>Giá trị hàng hóa (W)</strong> = <code>k + M = 2.133.333.333 USD</code>.</div>
              <div class="sol-step"><strong>2. Phân biệt Chi phí SXTBCN (k) và Tư bản ứng trước (K):</strong><br>
              • Khi TBCĐ hao mòn hoàn toàn trong 1 chu kỳ thì về lượng <code>k = K = c + v</code>. Khi TBCĐ chỉ chuyển từng phần (khấu hao nhiều năm) thì <strong>tư bản ứng trước (K) lớn hơn chi phí sản xuất (k)</strong> của 1 chu kỳ.<br>
              • Về góc độ ý nghĩa: <em>Tư bản ứng trước (K)</em> là tổng vốn bỏ ra ban đầu để khởi động sản xuất; <em>Chi phí SXTBCN (k)</em> là phần giá trị bù đắp hao phí thực tế đã tiêu dùng tính vào sản phẩm (và che giấu ranh giới giữa <code>c</code> và <code>v</code>).</div>
              <div class="sol-answer">Đáp số: Chi phí SXTBCN = 1.333.333.333 USD | Giá trị HH = 2.133.333.333 USD.</div>
            `
          },
          {
            id: "d7-b3",
            label: "Dạng 7 – Bài 3",
            prompt: "Một xí nghiệp sử dụng 200 công nhân, 1 tháng sản xuất 30.000 ĐVSP với chi phí TBBB là 300.000 USD, giá trị SLĐ 1 tháng của mỗi công nhân là 300 USD, m' = 200%. Xác định giá trị mỗi ĐVSP và kết cấu giá trị của nó?",
            hint: "V = 200 × 300 = 60.000$ | M = 120.000$ | Chia từng thành phần cho 30.000 SP",
            solutionHtml: `
              <div class="sol-step">• <code>C = 300.000$</code>; <code>V = 200 × 300 = 60.000$</code>; <code>M = 60.000 × 200% = 120.000$</code>.</div>
              <div class="sol-step">• Tổng giá trị tháng: <code>W = 300.000 + 60.000 + 120.000 = 480.000$</code>.</div>
              <div class="sol-step">• <strong>Giá trị 1 ĐVSP</strong> = <code>480.000 / 30.000 = 16 USD</code>.</div>
              <div class="sol-step">• <strong>Kết cấu giá trị 1 ĐVSP:</strong> <code>w = (300.000/30.000)c + (60.000/30.000)v + (120.000/30.000)m = 10c + 2v + 4m</code>.</div>
              <div class="sol-answer">Đáp số: Giá trị 1 SP = 16 USD | Kết cấu: w = 10c + 2v + 4m.</div>
            `
          },
          {
            id: "d7-b4",
            label: "Dạng 7 – Bài 4",
            prompt: "Một doanh nghiệp sản xuất kẹo sôcôla ở Bỉ có tư bản đầu tư 300 triệu EUR, sản xuất 2.000.000 thùng, TBBB chiếm 90% tư bản đầu tư, m' = 200%. Tính giá trị mỗi thùng kẹo và kết cấu giá trị của sản phẩm?",
            hint: "C = 270tr, V = 30tr, M = 60tr → Chia cho 2 triệu thùng",
            solutionHtml: `
              <div class="sol-step">• <code>C = 90% × 300 = 270 triệu €</code>; <code>V = 30 triệu €</code>; <code>M = 30 × 200% = 60 triệu €</code>.</div>
              <div class="sol-step">• Tổng giá trị: <code>W = 270 + 30 + 60 = 360 triệu €</code>.</div>
              <div class="sol-step">• <strong>Giá trị 1 thùng kẹo</strong> = <code>360.000.000 / 2.000.000 = 180 EUR</code>.</div>
              <div class="sol-step">• <strong>Kết cấu giá trị 1 thùng:</strong> <code>w = 135c + 15v + 30m</code>.</div>
              <div class="sol-answer">Đáp số: Giá trị 1 thùng = 180 EUR | Kết cấu: w = 135c + 15v + 30m.</div>
            `
          }
        ]
      },

      {
        dangTag: "DẠNG 8: LỢI NHUẬN, p' – LỢI NHUẬN BÌNH QUÂN, GCSX – TƯ BẢN THƯƠNG NGHIỆP",
        items: [
          {
            id: "d8-p1-b1",
            label: "Dạng 8 (I) – Bài 1",
            hasTheory: true,
            prompt: "Xác định lợi nhuận của nhà tư bản công nghiệp và lợi tức của nhà tư bản cho vay khi tổng tư bản hoạt động là 60 tỷ Yên, trong đó vốn đi vay chiếm 1/3, tỷ suất lợi nhuận bình quân 12%, tỷ suất lợi tức 3%. Lợi tức cho vay có tham gia vào quá trình bình quân hóa tỷ suất lợi nhuận không? Tại sao?",
            hint: "Tổng LN = 60 × 12% | Vốn vay = 20 tỷ ⇒ Lợi tức = 20 × 3% | LN CN = Tổng LN - Lợi tức",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • Tổng lợi nhuận thu được: <code>P = 60 tỷ × 12% = 7,2 tỷ Yên</code>.<br>
              • Tư bản đi vay = <code>60 tỷ × 1/3 = 20 tỷ Yên</code>.<br>
              • <strong>Lợi tức của TB cho vay (z)</strong> = <code>20 tỷ × 3% = 0,6 tỷ Yên (600 triệu Yên)</code>.<br>
              • <strong>Lợi nhuận của TBCN</strong> = <code>7,2 − 0,6 = 6,6 tỷ Yên</code>.</div>
              <div class="sol-step"><strong>2. Lợi tức có tham gia bình quân hóa p' không?</strong> <mark class="hl">KHÔNG</mark>. Vì <code>p'_bq</code> đã được hình thành trước đó qua cạnh tranh giữa các ngành; lợi tức chỉ là <strong>kết quả phân chia lại một phần của lợi nhuận bình quân</strong> đã hình thành giữa nhà TB cho vay và nhà TB hoạt động, luôn tuân theo giới hạn <code>0 &lt; z' &lt; p'_bq</code>.</div>
              <div class="sol-answer">Đáp số: Lợi tức = 0,6 tỷ Yên | Lợi nhuận TBCN = 6,6 tỷ Yên.</div>
            `
          },
          {
            id: "d8-p1-b2",
            label: "Dạng 8 (I) – Bài 2",
            hasTheory: true,
            prompt: "Tư bản đầu tư ban đầu là 30 triệu USD, C/V = 4/1, m' = 100%. Năm sau tư bản đầu tư tăng gấp 3 lần với C/V = 9/1, m' = 150%. Tính sự thay đổi của tỷ suất lợi nhuận và giải thích tại sao? Trình bày 4 nhân tố ảnh hưởng đến tỷ suất lợi nhuận?",
            hint: "p' = M / K × 100% | Dù m' tăng nhưng C/V tăng nhanh hơn làm p' giảm!",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • <em>Năm đầu:</em> <code>K1 = 30tr$</code>, <code>C/V = 4/1</code> ⇒ <code>V1 = 6tr$</code>, <code>M1 = 6tr$</code> ⇒ <strong>p'1 = (6 / 30) × 100% = 20%</strong>.<br>
              • <em>Năm sau:</em> <code>K2 = 90tr$</code>, <code>C/V = 9/1</code> ⇒ <code>V2 = 9tr$</code>, <code>M2 = 9 × 150% = 13,5tr$</code> ⇒ <strong>p'2 = (13,5 / 90) × 100% = 15%</strong>.<br>
              • <em>Giải thích:</em> Dù <code>m'</code> tăng 1,5 lần (100% → 150%), nhưng cấu tạo hữu cơ <code>c/v</code> tăng mạnh hơn (4/1 → 9/1, tức tăng 2,25 lần) nên thực tế <code>p'</code> giảm từ 20% xuống 15%.</div>
              <div class="sol-step"><strong>2. 4 nhân tố ảnh hưởng đến p':</strong> (1) Tỷ suất GTTD <code>m'</code> (thuận); (2) Cấu tạo hữu cơ <code>c/v</code> (nghịch); (3) Tốc độ chu chuyển tư bản (thuận); (4) Tiết kiệm tư bản bất biến <code>c</code> (thuận).</div>
              <div class="sol-answer">Đáp số: Tỷ suất lợi nhuận giảm từ 20% xuống còn 15% (giảm 5%).</div>
            `
          },
          {
            id: "d8-p2-b1",
            label: "Dạng 8 (II) – Bài 1",
            hasFix: true,
            prompt: "Giả sử nền sản xuất gồm 3 ngành:\n- Ngành 1: K1 = 100 tỷ $, C/V = 6/4, m' = 140%\n- Ngành 2: K2 = 200 tỷ $, C/V = 7/3, m' = 130%\n- Ngành 3: K3 = 300 tỷ $, C/V = 9/1, m' = 150%\nXác định tỷ suất lợi nhuận bình quân? Các nhà tư bản ở ngành 1 phải bán hàng hóa với giá cả bao nhiêu để thu được lợi nhuận bình quân?",
            hint: "p'_bq = (M1 + M2 + M3) / (K1 + K2 + K3) | GCSX_1 = K1 + K1 × p'_bq",
            solutionHtml: `
              <div class="callout fix">
                <div class="callout-title">Đính chính lỗi gõ phép cộng trong PDF gốc</div>
                Tổng <code>M = 56 + 78 + 45 = 179 tỷ $</code> (PDF gốc gõ nhầm chữ số là 174 nhưng phép chia kết quả vẫn lấy đúng 179 / 600 = 29,83%).
              </div>
              <div class="sol-step">• Ngành 1: <code>C1 = 60</code>, <code>V1 = 40</code> ⇒ <code>M1 = 40 × 140% = 56 tỷ $</code> (W1 = 156 tỷ).</div>
              <div class="sol-step">• Ngành 2: <code>C2 = 140</code>, <code>V2 = 60</code> ⇒ <code>M2 = 60 × 130% = 78 tỷ $</code> (W2 = 278 tỷ).</div>
              <div class="sol-step">• Ngành 3: <code>C3 = 270</code>, <code>V3 = 30</code> ⇒ <code>M3 = 30 × 150% = 45 tỷ $</code> (W3 = 345 tỷ).</div>
              <div class="sol-step">• <strong>Tỷ suất LNBQ:</strong> <code>p'_bq = (56 + 78 + 45) / (100 + 200 + 300) × 100% = 179 / 600 × 100% = 29,83%</code>.</div>
              <div class="sol-step">• <strong>Giá cả sản xuất (giá bán) ngành 1:</strong> <code>100 + (100 × 29,83%) = 129,83 tỷ $</code> (thấp hơn giá trị 26,17 tỷ).<br>
              <em>(Tham khảo: Ngành 2 = 259,66 tỷ $; Ngành 3 = 389,49 tỷ $).</em></div>
              <div class="sol-answer">Đáp số: p'_bq = 29,83% | Giá bán (GCSX) ngành 1 = 129,83 tỷ $.</div>
            `
          },
          {
            id: "d8-p2-b2",
            label: "Dạng 8 (II) – Bài 2",
            hasFix: true,
            hasTheory: true,
            prompt: "Giả sử nền sản xuất gồm 3 ngành:\n- Ngành 1: K1 = 100 tỷ $, C/V = 7/3, m' = 130%\n- Ngành 2: K2 = 200 tỷ $, C/V = 4/1, m' = 150%\n- Ngành 3: K3 = 300 tỷ $, C/V = 9/1, m' = 180%\nXác định p'_bq và giá cả sản xuất của ngành 1? Giá cả sản xuất là gì? Giải thích giá cả sản xuất che giấu quan hệ bóc lột TBCN như thế nào?",
            hint: "GCSX = k + p_bq (TUYỆT ĐỐI KHÔNG nhầm với k = c + v!)",
            solutionHtml: `
              <div class="callout fix">
                <div class="callout-title">Đính chính lỗi định nghĩa nghiêm trọng trong PDF gốc</div>
                Ở câu 2 bài này, PDF gốc định nghĩa nhầm "Giá cả sản xuất là K = c + v" (đó là <em>Chi phí sản xuất</em>!). Dưới đây là định nghĩa <strong>chuẩn Giáo trình Bộ GD&ĐT</strong> để bạn đạt điểm tối đa khi thi.
              </div>
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • Ngành 1: <code>V1 = 30</code> ⇒ <code>M1 = 30 × 130% = 39 tỷ</code> (W1 = 139 tỷ).<br>
              • Ngành 2: <code>V2 = 40</code> ⇒ <code>M2 = 40 × 150% = 60 tỷ</code> (W2 = 260 tỷ).<br>
              • Ngành 3: <code>V3 = 30</code> ⇒ <code>M3 = 30 × 180% = 54 tỷ</code> (W3 = 354 tỷ).<br>
              • <strong>Tỷ suất LNBQ:</strong> <code>p'_bq = (39 + 60 + 54) / 600 × 100% = 153 / 600 = 25,5%</code>.<br>
              • <strong>Giá cả sản xuất ngành 1:</strong> <code>100 + 100 × 25,5% = 125,5 tỷ $</code> (thấp hơn giá trị 13,5 tỷ).<br>
              <em>(Ngành 2 = 251 tỷ $; Ngành 3 = 376,5 tỷ $ — cao hơn giá trị 22,5 tỷ $).</em></div>
              <div class="sol-step"><strong>2. Giá cả sản xuất & cách che giấu quan hệ bóc lột:</strong><br>
              • <strong>Khái niệm:</strong> <mark class="hl">Giá cả sản xuất là hình thái chuyển hóa của giá trị hàng hóa, bằng chi phí sản xuất cộng với lợi nhuận bình quân (<code>GCSX = k + p_bq</code>)</mark>.<br>
              • <strong>Che giấu bóc lột:</strong> Khi lợi nhuận bình quân hóa, các nhà TB có lượng vốn <code>K</code> bằng nhau đều thu lợi nhuận bằng nhau (bất kể dùng nhiều hay ít công nhân). Từ bài tập trên, Ngành 3 dùng ít lao động nhất (<code>C/V = 9/1</code>) lại thu lợi nhuận 76,5 tỷ (cao hơn <code>M3 = 54 tỷ</code>), còn Ngành 1 và 2 bán thấp hơn giá trị — khiến bề ngoài người ta lầm tưởng <strong>toàn bộ tư bản đầu tư sinh ra lợi nhuận</strong> chứ không phải lao động thặng dư của công nhân, đồng thời che giấu bản chất <em>toàn bộ giai cấp tư sản bóc lột toàn bộ giai cấp công nhân</em>.</div>
              <div class="sol-answer">Đáp số: p'_bq = 25,5% | Giá cả sản xuất ngành 1 = 125,5 tỷ $.</div>
            `
          },
          {
            id: "d8-p2-b3",
            label: "Dạng 8 (II) – Bài 3",
            prompt: "Cả 3 ngành đều có tư bản đầu tư K = 100 tỷ $:\n- Ngành 1: C/V = 7/3, m' = 130%\n- Ngành 2: C/V = 4/1, m' = 150%\n- Ngành 3: C/V = 9/1, m' = 180%\nHãy xác định giá cả sản xuất chung trong trường hợp này?",
            hint: "Tổng K = 300 tỷ | Tính M1, M2, M3 → p'_bq → p_bq → GCSX = 100 + p_bq",
            solutionHtml: `
              <div class="sol-step">• Ngành 1: <code>V1 = 30</code> ⇒ <code>M1 = 39 tỷ $</code>.</div>
              <div class="sol-step">• Ngành 2: <code>V2 = 20</code> ⇒ <code>M2 = 30 tỷ $</code>.</div>
              <div class="sol-step">• Ngành 3: <code>V3 = 10</code> ⇒ <code>M3 = 18 tỷ $</code>.</div>
              <div class="sol-step">• <code>p'_bq = (39 + 30 + 18) / 300 × 100% = 87 / 300 = 29%</code>.</div>
              <div class="sol-step">• Lợi nhuận bình quân mỗi ngành: <code>p_bq = 100 × 29% = 29 tỷ $</code> ⇒ <strong>Giá cả sản xuất chung = 100 + 29 = 129 tỷ $</strong>.</div>
              <div class="sol-answer">Đáp số: Giá cả sản xuất chung = 129 tỷ $.</div>
            `
          },
          {
            id: "d8-p3-b1",
            label: "Dạng 8 (III) – Bài 1 (Tư bản thương nghiệp)",
            hasTheory: true,
            prompt: "Tổng tư bản công nghiệp và tư bản thương nghiệp là 16 triệu EUR, tỉ suất lợi nhuận bình quân là 20%, lợi nhuận công nghiệp là 3 triệu EUR. Hỏi các nhà TBTN cần mua và bán hàng hóa theo giá bao nhiêu để cả 2 bên đều thu được lợi nhuận bình quân? Trình bày bản chất lợi nhuận thương nghiệp?",
            hint: "K_CN = P_CN / p'_bq | K_TN = K - K_CN | Mua = K_CN + P_CN | Bán = Mua + P_TN",
            solutionHtml: `
              <div class="sol-step"><strong>1. Tính toán:</strong><br>
              • Tư bản công nghiệp: <code>K_CN = 3.000.000 / 20% = 15.000.000 EUR</code>.<br>
              • Tư bản thương nghiệp: <code>K_TN = 16.000.000 − 15.000.000 = 1.000.000 EUR</code>.<br>
              • Lợi nhuận thương nghiệp: <code>P_TN = 1.000.000 × 20% = 200.000 EUR</code>.<br>
              • <strong>Giá TBTN mua của TBCN</strong> (= giá bán buôn CN, thấp hơn giá trị) = <code>15.000.000 + 3.000.000 = 18.000.000 EUR</code>.<br>
              • <strong>Giá TBTN bán ra thị trường</strong> (= đúng giá trị HH) = <code>18.000.000 + 200.000 = 18.200.000 EUR</code>.</div>
              <div class="sol-step"><strong>2. Bản chất LNTN:</strong> Lưu thông thuần túy không tạo ra giá trị thặng dư. Lợi nhuận thương nghiệp thực chất là <mark class="hl">một phần GTTD</mark> do công nhân sản xuất tạo ra, được nhà TB công nghiệp nhường lại cho nhà TB thương nghiệp nhờ cơ chế bán thấp hơn giá trị để TBTN bán ra đúng giá trị.</div>
              <div class="sol-answer">Đáp số: TBTN mua với giá 18 triệu EUR và bán ra với giá 18,2 triệu EUR.</div>
            `
          }
        ]
      }
    ]
  },

  ch4: {
    hasMathDangs: false,
    intro: "Các dạng bài tập tính toán (Dạng 1 → Dạng 8) không xuất hiện trong Chương 4. Dưới đây là 4 câu hỏi trọng tâm thi tự luận/vấn đáp về Cạnh tranh, Độc quyền và Độc quyền nhà nước.",
    groups: [
      {
        dangTag: "CÂU HỎI ÔN TẬP TRỌNG TÂM CHƯƠNG 4",
        items: [
          {
            id: "ch4-q1",
            label: "Câu 1 (Mối quan hệ)",
            hasTheory: true,
            prompt: "Phân tích mối quan hệ giữa cạnh tranh và độc quyền trong nền kinh tế thị trường. Độc quyền có thủ tiêu cạnh tranh và quy luật giá trị không?",
            hint: "Sinh ra từ cạnh tranh → Không thủ tiêu → Làm gay gắt hơn",
            solutionHtml: `
              <div class="sol-step">• Độc quyền sinh ra từ cạnh tranh tự do (qua tích tụ, tập trung sản xuất cao), nhưng <mark class="hl">không thủ tiêu cạnh tranh</mark>; trái lại tạo ra 3 loại cạnh tranh mới gay gắt hơn: (1) Độc quyền ↔ Ngoài độc quyền; (2) Giữa các tổ chức độc quyền với nhau; (3) Trong nội bộ tổ chức độc quyền.</div>
              <div class="sol-step">• Độc quyền <strong>không thủ tiêu quy luật giá trị</strong>: giá cả độc quyền vẫn vận động trên cơ sở giá trị, xét toàn xã hội tổng giá cả vẫn bằng tổng giá trị.</div>
            `
          },
          {
            id: "ch4-q2",
            label: "Câu 2 (So sánh)",
            hasTheory: true,
            prompt: "Phân biệt Xuất khẩu hàng hóa và Xuất khẩu tư bản. Trình bày các hình thức xuất khẩu tư bản chủ yếu và biểu hiện mới hiện nay?",
            hint: "Tự do cạnh tranh (XKHH) vs Độc quyền (XKTB: FDI & FPI)",
            solutionHtml: `
              <div class="sol-step">• <strong>XK hàng hóa:</strong> Đặc trưng giai đoạn tự do cạnh tranh, mang hàng hóa ra nước ngoài bán nhằm thực hiện giá trị và GTTD đã tạo ra ở trong nước.</div>
              <div class="sol-step">• <strong>XK tư bản:</strong> Đặc trưng giai đoạn độc quyền, xuất khẩu giá trị ra nước ngoài (FDI trực tiếp hoặc FPI gián tiếp) nhằm chiếm đoạt GTTD và nguồn lợi nhuận cao ngay tại nước nhập khẩu tư bản.</div>
              <div class="sol-step">• <strong>Biểu hiện mới:</strong> Dòng vốn chủ yếu luân chuyển giữa các nước phát triển với nhau; chủ thể chính là các TNCs; hình thức đan xen nhiều chiều (BOT, BT...).</div>
            `
          },
          {
            id: "ch4-q3",
            label: "Câu 3 (Độc quyền nhà nước)",
            hasTheory: true,
            prompt: "Trình bày bản chất và 3 biểu hiện chủ yếu của độc quyền nhà nước trong chủ nghĩa tư bản.",
            hint: "Kết hợp nhân sự – Sở hữu nhà nước – Điều tiết kinh tế",
            solutionHtml: `
              <div class="sol-step">• <strong>Bản chất:</strong> Sự kết hợp sức mạnh của tổ chức độc quyền tư nhân với sức mạnh nhà nước tư sản thành một cơ chế thống nhất nhằm phục vụ lợi ích tổ chức độc quyền và cứu nguy cho CNTB.</div>
              <div class="sol-step">• <strong>3 biểu hiện:</strong> (1) Sự kết hợp về nhân sự giữa tổ chức độc quyền và nhà nước; (2) Hình thành, phát triển sở hữu nhà nước; (3) Độc quyền nhà nước trở thành công cụ điều tiết vĩ mô nền kinh tế.</div>
            `
          },
          {
            id: "ch4-q4",
            label: "Câu 4 (Vai trò lịch sử)",
            hasTheory: true,
            prompt: "Phân tích vai trò tích cực và những giới hạn lịch sử của chủ nghĩa tư bản.",
            hint: "Phát triển LLSX & Xã hội hóa vs Mâu thuẫn cơ bản của CNTB",
            solutionHtml: `
              <div class="sol-step">• <strong>Tích cực:</strong> Thúc đẩy LLSX phát triển nhảy vọt nhờ KH-CN; chuyển sản xuất nhỏ sang sản xuất lớn hiện đại; xã hội hóa sản xuất sâu rộng.</div>
              <div class="sol-step">• <strong>Giới hạn lịch sử:</strong> Mục đích vì lợi ích thiểu số tư sản; gây khủng hoảng chu kỳ, chiến tranh thương mại/xung đột, phân hóa giàu nghèo. Bắt nguồn từ <mark class="hl">mâu thuẫn cơ bản giữa tính xã hội hóa cao của LLSX với chế độ chiếm hữu tư nhân TBCN về TLSX</mark>.</div>
            `
          }
        ]
      }
    ]
  },

  ch5: {
    hasMathDangs: false,
    intro: "Các dạng bài tập tính toán (Dạng 1 → Dạng 8) không nằm ở Chương 5. Chương 5 là trọng tâm câu hỏi tự luận liên hệ thực tiễn Việt Nam (thường chiếm 3–4 điểm đề thi cuối kỳ).",
    groups: [
      {
        dangTag: "CÂU HỎI ÔN TẬP TRỌNG TÂM CHƯƠNG 5",
        items: [
          {
            id: "ch5-q1",
            label: "Câu 1 (Đặc trưng VN)",
            hasTheory: true,
            prompt: "Phân tích 5 đặc trưng của nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam. Điểm khác biệt căn bản so với KTTT tư bản chủ nghĩa là gì?",
            hint: "Mục tiêu – Sở hữu – Quản lý – Phân phối – Tăng trưởng gắn Công bằng",
            solutionHtml: `
              <div class="sol-step"><strong>5 đặc trưng:</strong> (1) Mục tiêu "dân giàu, nước mạnh, dân chủ, công bằng, văn minh"; (2) Đa sở hữu, đa thành phần KT, trong đó <mark class="hl">KT nhà nước chủ đạo</mark>, KT tư nhân là một động lực quan trọng; (3) Nhà nước pháp quyền XHCN quản lý dưới sự lãnh đạo của Đảng; (4) Phân phối theo kết quả lao động & hiệu quả kinh tế là chủ yếu kết hợp phúc lợi xã hội; (5) Gắn tăng trưởng kinh tế với tiến bộ và công bằng xã hội ngay trong từng bước, từng chính sách.</div>
              <div class="sol-step"><strong>Khác biệt căn bản:</strong> Định hướng mục tiêu vì con người, sự lãnh đạo của Đảng Cộng sản, vai trò chủ đạo của KT nhà nước và thực hiện công bằng xã hội ngay trong quá trình phát triển.</div>
            `
          },
          {
            id: "ch5-q2",
            label: "Câu 2 (Tính tất yếu)",
            hasTheory: true,
            prompt: "Vì sao phát triển kinh tế thị trường định hướng XHCN là tất yếu khách quan ở Việt Nam?",
            hint: "3 lý do tất yếu khách quan",
            solutionHtml: `
              <div class="sol-step">1. Phù hợp với quy luật phát triển khách quan (Việt Nam hội đủ 2 điều kiện của sản xuất hàng hóa và KTTT).</div>
              <div class="sol-step">2. Do tính ưu việt của KTTT trong phân bổ nguồn lực hiệu quả, thúc đẩy tăng trưởng và đổi mới công nghệ.</div>
              <div class="sol-step">3. Phù hợp nguyện vọng thiết tha của nhân dân về một xã hội dân giàu, nước mạnh, dân chủ, công bằng, văn minh.</div>
            `
          },
          {
            id: "ch5-q3",
            label: "Câu 3 (Lợi ích kinh tế)",
            hasTheory: true,
            prompt: "Phân tích sự thống nhất và mâu thuẫn trong các quan hệ lợi ích kinh tế. Lấy ví dụ thực tiễn về mối quan hệ giữa người lao động và người sử dụng lao động ở Việt Nam.",
            hint: "Thống nhất trong phát triển doanh nghiệp ↔ Mâu thuẫn trong phân chia lương & lợi nhuận",
            solutionHtml: `
              <div class="sol-step">• <strong>Thống nhất:</strong> Doanh nghiệp ăn nên làm ra thì chủ doanh nghiệp có lợi nhuận, người lao động có việc làm ổn định và thu nhập cao; ngược lại công nhân làm việc năng suất giúp doanh nghiệp cạnh tranh tốt.</div>
              <div class="sol-step">• <strong>Mâu thuẫn:</strong> Tại một thời điểm, lợi nhuận của chủ doanh nghiệp tăng lên có thể do cắt giảm tiền lương, tăng ca, cắt bớt phúc lợi công nhân (hoặc ngược lại đòi tăng lương vượt năng suất làm giảm lợi nhuận) → dễ dẫn tới đình công nếu không điều hòa.</div>
            `
          },
          {
            id: "ch5-q4",
            label: "Câu 4 (Vai trò Nhà nước)",
            hasTheory: true,
            prompt: "Trình bày 4 vai trò của Nhà nước Việt Nam trong bảo đảm hài hòa các quan hệ lợi ích kinh tế.",
            hint: "Bảo vệ – Điều hòa – Kiểm soát/Ngăn ngừa – Giải quyết mâu thuẫn",
            solutionHtml: `
              <div class="sol-step">1. <strong>Bảo vệ lợi ích hợp pháp</strong>, tạo môi trường pháp lý – hạ tầng thuận lợi cho các chủ thể.</div>
              <div class="sol-step">2. <strong>Điều hòa lợi ích</strong> giữa cá nhân – doanh nghiệp – xã hội (chính sách thuế thu nhập lũy tiến, lương tối thiểu vùng, trợ cấp xã hội).</div>
              <div class="sol-step">3. <strong>Kiểm soát, ngăn ngừa</strong> các quan hệ lợi ích tiêu cực (chống tham nhũng, lợi ích nhóm, hàng giả, trốn thuế, ô nhiễm).</div>
              <div class="sol-step">4. <strong>Giải quyết kịp thời các mâu thuẫn</strong> trong quan hệ lợi ích theo pháp luật, giữ vững ổn định xã hội.</div>
            `
          }
        ]
      }
    ]
  },

  ch6: {
    hasMathDangs: false,
    intro: "Các dạng bài tập tính toán (Dạng 1 → Dạng 8) không nằm ở Chương 6. Dưới đây là 4 câu hỏi trọng tâm thi tự luận về CNH-HĐH thích ứng CMCN 4.0 và Hội nhập kinh tế quốc tế của Việt Nam.",
    groups: [
      {
        dangTag: "CÂU HỎI ÔN TẬP TRỌNG TÂM CHƯƠNG 6",
        items: [
          {
            id: "ch6-q1",
            label: "Câu 1 (CNH-HĐH & CMCN 4.0)",
            hasTheory: true,
            prompt: "Trình bày nội dung công nghiệp hóa, hiện đại hóa ở Việt Nam thích ứng với cuộc Cách mạng công nghiệp lần thứ tư (4.0).",
            hint: "Chuyển dịch cơ cấu kinh tế + Kinh tế số + Nhân lực chất lượng cao",
            solutionHtml: `
              <div class="sol-step">1. <strong>Hoàn thiện thể chế</strong>, xây dựng nền kinh tế dựa trên nền tảng đổi mới sáng tạo và phát triển kinh tế số.</div>
              <div class="sol-step">2. <strong>Chuyển dịch cơ cấu kinh tế</strong> (ngành, vùng, thành phần) theo hướng hiện đại, hợp lý, hiệu quả (tăng công nghiệp chế biến chế tạo công nghệ cao, dịch vụ số, nông nghiệp công nghệ cao).</div>
              <div class="sol-step">3. <strong>Nắm bắt và đẩy mạnh ứng dụng thành tựu CMCN 4.0</strong> (AI, IoT, Big Data, tự động hóa) và phát triển mạnh <strong>nguồn nhân lực chất lượng cao</strong>.</div>
            `
          },
          {
            id: "ch6-q2",
            label: "Câu 2 (Mô hình CNH)",
            hasTheory: true,
            prompt: "So sánh 3 mô hình công nghiệp hóa tiêu biểu trên thế giới và rút ra bài học cho Việt Nam.",
            hint: "Cổ điển Anh (CN nhẹ) – Liên Xô (CN nặng) – Nhật Bản/NICs (rút ngắn, xuất khẩu)",
            solutionHtml: `
              <div class="sol-step">• <strong>Cổ điển (Anh):</strong> Từ CN nhẹ, mất 60–80 năm, dựa vào bóc lột và thuộc địa.</div>
              <div class="sol-step">• <strong>Liên Xô cũ:</strong> Ưu tiên CN nặng, kế hoạch hóa tập trung, nhanh về hạ tầng nhưng thiếu linh hoạt công nghệ.</div>
              <div class="sol-step">• <strong>Nhật Bản & NICs:</strong> CNH rút ngắn (20–30 năm), hướng về xuất khẩu, tiếp thu công nghệ hiện đại kết hợp phát triển công nghệ nội sinh.</div>
              <div class="sol-step">• <strong>Bài học cho Việt Nam:</strong> Chọn con đường <mark class="hl">CNH-HĐH rút ngắn</mark>, gắn với kinh tế tri thức, chủ động hội nhập quốc tế và phát triển con người làm trung tâm.</div>
            `
          },
          {
            id: "ch6-q3",
            label: "Câu 3 (Hội nhập KTQT)",
            hasTheory: true,
            prompt: "Phân tích tác động tích cực và tiêu cực của hội nhập kinh tế quốc tế đối với sự phát triển của Việt Nam hiện nay.",
            hint: "Cơ hội (thị trường, FDI, công nghệ, thể chế) ↔ Thách thức (cạnh tranh, phụ thuộc, môi trường, bản sắc)",
            solutionHtml: `
              <div class="sol-step">• <strong>Tích cực:</strong> Mở rộng thị trường xuất khẩu (nhờ CPTPP, EVFTA, RCEP...); thu hút vốn FDI và công nghệ cao; nâng cao năng lực quản trị, chất lượng nhân lực và vị thế quốc tế.</div>
              <div class="sol-step">• <strong>Tiêu cực:</strong> Áp lực cạnh tranh khốc liệt với doanh nghiệp nội địa; nguy cơ phụ thuộc chuỗi cung ứng và thị trường bên ngoài; nguy cơ bất bình đẳng thu nhập, ô nhiễm môi trường và thách thức an ninh kinh tế – văn hóa.</div>
            `
          },
          {
            id: "ch6-q4",
            label: "Câu 4 (Độc lập tự chủ)",
            hasTheory: true,
            prompt: "Giải thích mối quan hệ biện chứng giữa xây dựng nền kinh tế độc lập, tự chủ với tích cực, chủ động hội nhập kinh tế quốc tế ở Việt Nam.",
            hint: "Không đối lập nhau mà bổ sung, làm tiền đề cho nhau",
            solutionHtml: `
              <div class="sol-step">• <strong>Độc lập, tự chủ</strong> không có nghĩa là "đóng cửa, tự cung tự cấp", mà là không bị lệ thuộc, bị áp đặt về đường lối, chính sách và có khả năng đứng vững trước biến động bên ngoài.</div>
              <div class="sol-step">• <strong>Mối quan hệ biện chứng:</strong> Giữ vững độc lập, tự chủ là <em>cơ sở, điều kiện tiên quyết</em> để hội nhập quốc tế hiệu quả, bảo vệ lợi ích quốc gia; ngược lại, tích cực hội nhập quốc tế giúp thu hút nguồn lực, nâng cao nội lực để <em>củng cố nền kinh tế độc lập, tự chủ vững mạnh hơn</em>.</div>
            `
          }
        ]
      }
    ]
  }
};

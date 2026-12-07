(function () {
  const STORAGE_DONE = "ktct_done_chapters_v1";
  const STORAGE_THEME = "ktct_theme_v1";

  const state = {
    view: "overview", // 'overview' | 'formulas' | 'printall' | 'ch1'..'ch6'
    chapterFilter: "all", // 'all' | 'theory' | 'exercises'
    searchQuery: "",
    doneChapters: new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || "[]")),
    openSolutions: new Set()
  };

  const chapters = window.KTCT_THEORY.chapters;
  const formulas = window.KTCT_THEORY.formulas;
  const exercises = window.KTCT_EXERCISES;

  const $nav = document.getElementById("sidebarNav");
  const $content = document.getElementById("mainContent");
  const $search = document.getElementById("searchInput");
  const $searchClear = document.getElementById("searchClear");
  const $progressText = document.getElementById("progressText");
  const $progressFill = document.getElementById("progressFill");
  const $sidebar = document.getElementById("sidebar");
  const $overlay = document.getElementById("sidebarOverlay");

  // Init Theme
  const savedTheme = localStorage.getItem(STORAGE_THEME) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeButton();

  function updateThemeButton() {
    const btn = document.getElementById("themeToggle");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀ Chế độ Sáng" : "☾ Chế độ Tối";
  }

  function saveDone() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...state.doneChapters]));
  }

  function updateProgress() {
    const doneCount = state.doneChapters.size;
    const total = chapters.length;
    const pct = Math.round((doneCount / total) * 100);
    $progressText.textContent = `${doneCount}/${total} chương (${pct}%)`;
    $progressFill.style.width = `${pct}%`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function countChapterExercises(chId) {
    const data = exercises[chId];
    if (!data) return 0;
    return data.groups.reduce((acc, g) => acc + g.items.length, 0);
  }

  function renderSidebar() {
    let html = `
      <div class="nav-section-label">Tổng quan ôn thi</div>
      <button class="nav-btn ${state.view === "overview" && !state.searchQuery ? "active" : ""}" data-view="overview">
        <span class="nav-num">★</span>
        <span>Tổng quan 6 Chương<span class="nav-meta">Ma trận 8 Dạng bài tập</span></span>
      </button>
      <button class="nav-btn ${state.view === "formulas" && !state.searchQuery ? "active" : ""}" data-view="formulas">
        <span class="nav-num">∑</span>
        <span>Bảng 12 Công thức<span class="nav-meta">Tra cứu nhanh trước giờ thi</span></span>
      </button>
      <button class="nav-btn ${state.view === "printall" && !state.searchQuery ? "active" : ""}" data-view="printall">
        <span class="nav-num">▤</span>
        <span>Toàn bộ 6 Chương<span class="nav-meta">Chế độ đọc liền & In PDF</span></span>
      </button>
      <div class="nav-section-label">Nội dung theo từng chương</div>
    `;

    chapters.forEach((ch) => {
      const isDone = state.doneChapters.has(ch.id);
      const exCount = countChapterExercises(ch.id);
      const isActive = state.view === ch.id && !state.searchQuery;
      html += `
        <button class="nav-btn ${isActive ? "active" : ""}" data-view="${ch.id}">
          <span class="nav-num">${ch.num}</span>
          <span>
            ${ch.shortTitle}
            <span class="nav-meta">${exCount} bài tập / câu hỏi</span>
          </span>
          ${isDone ? '<span class="nav-done-dot" title="Đã ôn xong">✓</span>' : ""}
        </button>
      `;
    });

    $nav.innerHTML = html;
    updateProgress();
  }

  function renderOverview() {
    const totalMath = countChapterExercises("ch2") + countChapterExercises("ch3");
    const totalTheoryQ =
      countChapterExercises("ch1") +
      countChapterExercises("ch4") +
      countChapterExercises("ch5") +
      countChapterExercises("ch6");

    let cardsHtml = chapters
      .map((ch) => {
        const isDone = state.doneChapters.has(ch.id);
        const exCount = countChapterExercises(ch.id);
        return `
          <div class="overview-card" data-jump="${ch.id}">
            <div class="overview-card-num">Chương ${ch.num} ${isDone ? "• ✓ Đã ôn" : ""}</div>
            <div class="overview-card-title">${ch.shortTitle}</div>
            <div class="overview-card-desc">${ch.lead}</div>
            <div class="overview-card-foot">
              <span>${ch.sections.length} phần lý thuyết</span>
              <span>${exCount} bài tập</span>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="chapter-hero">
        <div class="chapter-eyebrow">
          <span class="chapter-tag">Đề cương ôn thi kết thúc học phần</span>
        </div>
        <h1 class="chapter-title">Kinh tế chính trị Mác – Lênin (Toàn bộ 6 Chương & 8 Dạng Bài tập)</h1>
        <p class="chapter-lead">
          Tổng hợp chuẩn theo Giáo trình Bộ GD&ĐT với hệ thống <mark class="hl">từ khóa highlight</mark>, bảng so sánh trực quan,
          <strong>12 công thức trọng tâm</strong> và toàn bộ <strong>${totalMath} bài tập giải chi tiết từ Dạng 1 → Dạng 8</strong> (đã đính chính 3 lỗi sai trong tài liệu gốc) cộng thêm <strong>${totalTheoryQ} câu hỏi tự luận trọng tâm</strong> cho các chương lý thuyết.
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:14px;">
          <button class="pill-btn primary" data-jump="ch3">Vào ngay Chương 3 (Trọng tâm 8 Dạng bài tập)</button>
          <button class="pill-btn" data-jump="formulas">Xem Bảng 12 Công thức</button>
          <button class="pill-btn" data-jump="printall">Xem toàn bộ 6 chương để in PDF</button>
        </div>
      </div>

      <div class="section-card">
        <h2>Ma trận phân bổ 8 Dạng Bài tập vào từng Chương</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Chương</th><th>Các Dạng bài tập xuất hiện (từ tài liệu tải lên)</th><th>Trọng tâm ghi nhớ</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Chương 1</strong></td>
                <td><em>Lý thuyết nền tảng</em> (+ 4 câu tự luận trọng tâm)</td>
                <td>Đối tượng nghiên cứu, PP trừu tượng hóa khoa học, Quy luật KT vs Chính sách KT.</td>
              </tr>
              <tr>
                <td><strong>Chương 2</strong></td>
                <td><strong>Dạng 1 (Phần I & III Bài 1)</strong> + Lý thuyết giá trị từ <strong>Dạng 7</strong></td>
                <td>2 điều kiện SXHH, 2 thuộc tính, tính 2 mặt LĐ, NSLĐ vs CĐLĐ, <code>t_xh</code>, 4 quy luật thị trường.</td>
              </tr>
              <tr>
                <td><strong>Chương 3</strong></td>
                <td><mark class="hl">Cả 8 Dạng: Dạng 1 (II, III) • Dạng 2 • Dạng 3 • Dạng 4 • Dạng 5 (ảnh) • Dạng 6 • Dạng 7 • Dạng 8</mark></td>
                <td>Hàng hóa SLĐ, <code>c/v</code>, <code>c1/c2+v</code>, chu chuyển & hao mòn, <code>m'</code>, 3 dạng GTTD, tích lũy, <code>k</code>, <code>p'</code>, <code>p'_bq</code>, <code>GCSX</code>, TBTN, lợi tức, địa tô.</td>
              </tr>
              <tr>
                <td><strong>Chương 4</strong></td>
                <td><em>Lý thuyết Độc quyền</em> (+ 4 câu tự luận trọng tâm)</td>
                <td>Quan hệ cạnh tranh – độc quyền, 5 đặc điểm độc quyền của Lênin, Độc quyền nhà nước.</td>
              </tr>
              <tr>
                <td><strong>Chương 5</strong></td>
                <td><em>Lý thuyết thực tiễn VN</em> (+ 4 câu tự luận trọng tâm)</td>
                <td>3 tính tất yếu, 5 đặc trưng KTTT định hướng XHCN VN, 4 vai trò Nhà nước hài hòa lợi ích.</td>
              </tr>
              <tr>
                <td><strong>Chương 6</strong></td>
                <td><em>Lý thuyết CNH-HĐH & Hội nhập</em> (+ 4 câu tự luận trọng tâm)</td>
                <td>CMCN 1.0 → 4.0, 3 mô hình CNH, CNH-HĐH thích ứng 4.0, Hội nhập KTQT & kinh tế độc lập tự chủ.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="callout fix">
          <div class="callout-title">3 Điểm đã đính chính lỗi từ tài liệu PDF gốc (Rất quan trọng!)</div>
          <ul>
            <li><strong>Dạng 7 (Bài 2) & Dạng 8 (II – Bài 2):</strong> Tài liệu gốc định nghĩa nhầm <em>Giá cả sản xuất</em> là <code>K = c + v</code>. Đã sửa chuẩn theo Giáo trình Bộ GD&ĐT: Chi phí sản xuất là <code>k = c + v</code>; còn <strong>Giá cả sản xuất = <code>k + p_bq</code></strong>!</li>
            <li><strong>Dạng 8 (II – Bài 1):</strong> Lỗi gõ phép cộng tổng <code>M = 56 + 78 + 45 = 179</code> (PDF gõ nhầm thành 174 nhưng kết quả chia <code>29,83%</code> vẫn lấy đúng 179/600).</li>
            <li><strong>Dạng 3 (I – Bài 2):</strong> Chu kỳ 1 đề ghi <code>7/2</code> nhưng bài giải PDF dùng tỷ lệ <code>7/3</code>; kết quả chu kỳ sau (câu hỏi chính) hoàn toàn chính xác.</li>
          </ul>
        </div>
      </div>

      <h2 style="font-size:19px; margin-top:24px; color:var(--text-main);">Chọn nhanh chương để ôn tập</h2>
      <div class="overview-grid">${cardsHtml}</div>
    `;
  }

  function renderFormulasView() {
    const items = formulas
      .map(
        (f) => `
        <div class="formula-box">
          <div class="formula-box-title">${f.chapter} • ${f.title}</div>
          <div class="formula-expr">${f.expr}</div>
          <div class="formula-note">${f.note}</div>
        </div>
      `
      )
      .join("");

    return `
      <div class="chapter-hero">
        <div class="chapter-eyebrow">
          <span class="chapter-tag">Tờ công thức mang đi ôn trước phòng thi</span>
        </div>
        <h1 class="chapter-title">Tổng hợp 12 Công thức Cốt lõi (Chương 2 & Chương 3)</h1>
        <p class="chapter-lead">Toàn bộ công thức cần nhớ để giải nhanh gọn 100% các bài tập từ Dạng 1 đến Dạng 8.</p>
      </div>
      <div class="formula-grid">${items}</div>
      <div class="section-card" style="margin-top:20px;">
        <h2>Bảng quy ước ký hiệu & Mẹo đổi nhanh khi giải bài tập</h2>
        <ul>
          <li><code>K = c + v</code>: Tư bản đầu tư (Tư bản ứng trước); <code>k = c + v</code>: Chi phí sản xuất TBCN.</li>
          <li><code>c = c1 + c2</code>: Tư bản bất biến = Tư bản cố định (<code>c1</code>) + Nguyên nhiên vật liệu (<code>c2</code>).</li>
          <li><code>TBLĐ = c2 + v</code> (lưu ý: <code>v</code> thuộc cả Tư bản khả biến lẫn Tư bản lưu động!).</li>
          <li><strong>Mẹo tỷ lệ cấu tạo hữu cơ <code>c/v = a/b</code>:</strong> Suy ra ngay <code>v = K × b / (a + b)</code> và <code>c = K × a / (a + b)</code>. Ví dụ <code>c/v = 4/1</code> ⇒ <code>v = K/5</code>; <code>c/v = 9/1</code> ⇒ <code>v = K/10</code>.</li>
          <li><strong>Mẹo đổi thời gian chuẩn:</strong> 1 năm = 12 tháng = 360 ngày; 1 tháng = 30 ngày.</li>
          <li><strong>Mẹo phân biệt phần trăm "tăng thêm":</strong> "Tăng 150%" nghĩa là bằng <code>100% + 150% = 250%</code> (gấp 2,5 lần), khác với "tăng lên 150%" (bằng 1,5 lần).</li>
        </ul>
      </div>
    `;
  }

  function renderExerciseBlock(chId, forceOpen = false) {
    const exData = exercises[chId];
    if (!exData) return "";

    const groupsHtml = exData.groups
      .map((g) => {
        const itemsHtml = g.items
          .map((item) => {
            const isOpen = forceOpen || state.openSolutions.has(item.id);
            return `
              <div class="exercise-card ${isOpen ? "open" : ""}" data-ex-id="${item.id}">
                <div class="exercise-head">
                  <div class="exercise-meta">
                    <span class="badge-ex">${item.label}</span>
                    ${item.hasTheory ? '<span class="badge-theory">Kèm câu lý thuyết</span>' : ""}
                    ${item.hasFix ? '<span class="badge-fix">Đã đính chính lỗi PDF gốc</span>' : ""}
                  </div>
                  <div class="exercise-prompt">${escapeHtml(item.prompt)}</div>
                </div>
                <div class="exercise-actions">
                  <span class="hint-text">Gợi ý: ${item.hint}</span>
                  <button class="toggle-sol-btn" data-toggle-sol="${item.id}">
                    ${isOpen ? "▲ Ẩn lời giải" : "▼ Xem lời giải chi tiết"}
                  </button>
                </div>
                <div class="exercise-solution">${item.solutionHtml}</div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="dang-group">
            <div class="dang-banner">
              <h3>${g.dangTag}</h3>
              <span class="dang-count">${g.items.length} bài</span>
            </div>
            ${itemsHtml}
          </div>
        `;
      })
      .join("");

    return `
      <div class="exercise-section-header">
        <div>
          <h2>Phần Bài tập áp dụng của Chương ${chId.replace("ch", "")}</h2>
          <p>${exData.intro}</p>
        </div>
        ${
          !forceOpen
            ? `<div style="display:flex; gap:8px;">
                 <button class="pill-btn" data-expand-chapter="${chId}">Mở hết lời giải</button>
                 <button class="pill-btn" data-collapse-chapter="${chId}">Ẩn hết</button>
               </div>`
            : ""
        }
      </div>
      ${groupsHtml}
    `;
  }

  function renderChapterContent(ch, options = {}) {
    const { isPrintAll = false } = options;
    const isDone = state.doneChapters.has(ch.id);
    const showTheory = isPrintAll || state.chapterFilter === "all" || state.chapterFilter === "theory";
    const showEx = isPrintAll || state.chapterFilter === "all" || state.chapterFilter === "exercises";

    const kwHtml = ch.keywords
      .map((kw) => `<button class="keyword-chip" data-kw="${escapeHtml(kw)}"># ${kw}</button>`)
      .join("");

    const sectionsHtml = ch.sections
      .map(
        (sec) => `
        <div class="section-card">
          <h2>${sec.title}</h2>
          ${sec.html}
        </div>
      `
      )
      .join("");

    const idx = chapters.findIndex((c) => c.id === ch.id);
    const prevCh = idx > 0 ? chapters[idx - 1] : null;
    const nextCh = idx < chapters.length - 1 ? chapters[idx + 1] : null;

    return `
      <div class="chapter-hero">
        <div class="chapter-eyebrow">
          <span class="chapter-tag">Chương ${ch.num} • ${ch.exerciseSummary}</span>
          ${
            !isPrintAll
              ? `<button class="done-toggle ${isDone ? "checked" : ""}" data-toggle-done="${ch.id}">
                   ${isDone ? "✓ Đã ôn xong chương này" : "○ Đánh dấu đã ôn xong"}
                 </button>`
              : ""
          }
        </div>
        <h1 class="chapter-title">${ch.title}</h1>
        <p class="chapter-lead">${ch.lead}</p>
        <div class="keyword-strip">
          <span style="font-size:12px; font-weight:700; color:var(--text-muted); margin-right:4px;">Từ khóa cần nhớ:</span>
          ${kwHtml}
        </div>
      </div>

      ${
        !isPrintAll
          ? `<div class="chapter-tabs">
               <button class="tab-btn ${state.chapterFilter === "all" ? "active" : ""}" data-filter="all">Toàn bộ Chương</button>
               <button class="tab-btn ${state.chapterFilter === "theory" ? "active" : ""}" data-filter="theory">Chỉ Lý thuyết (${ch.sections.length} mục)</button>
               <button class="tab-btn ${state.chapterFilter === "exercises" ? "active" : ""}" data-filter="exercises">Chỉ Bài tập (${countChapterExercises(ch.id)} bài)</button>
             </div>`
          : ""
      }

      ${showTheory ? sectionsHtml : ""}
      ${showEx ? renderExerciseBlock(ch.id, isPrintAll) : ""}

      ${
        !isPrintAll
          ? `<div class="chapter-pager">
               ${prevCh ? `<button class="pager-btn" data-jump="${prevCh.id}">← Chương ${prevCh.num}: ${prevCh.shortTitle}</button>` : "<span></span>"}
               ${nextCh ? `<button class="pager-btn" data-jump="${nextCh.id}">Chương ${nextCh.num}: ${nextCh.shortTitle} →</button>` : `<button class="pager-btn" data-jump="formulas">Xem Bảng 12 Công thức →</button>`}
             </div>`
          : ""
      }
    `;
  }

  function renderPrintAll() {
    const header = `
      <div class="chapter-hero">
        <div class="chapter-eyebrow">
          <span class="chapter-tag">Bản tổng hợp đầy đủ 6 Chương + Toàn bộ lời giải 8 Dạng</span>
        </div>
        <h1 class="chapter-title">Đề cương Ôn tập Toàn bộ Kinh tế chính trị Mác – Lênin</h1>
        <p class="chapter-lead">Chế độ này hiển thị trọn vẹn lý thuyết 6 chương, bảng 12 công thức và toàn bộ bài tập kèm lời giải chi tiết. Nhấn nút <strong>"In / Xuất PDF"</strong> ở góc trên bên phải để in hoặc lưu file PDF.</p>
      </div>
    `;
    const formulaSection = `
      <div class="section-card">
        <h2>Bảng tổng hợp 12 Công thức Cốt lõi (Chương 2 & Chương 3)</h2>
        <div class="formula-grid">
          ${formulas
            .map(
              (f) => `
              <div class="formula-box">
                <div class="formula-box-title">${f.chapter} • ${f.title}</div>
                <div class="formula-expr">${f.expr}</div>
                <div class="formula-note">${f.note}</div>
              </div>
            `
            )
            .join("")}
        </div>
      </div>
    `;
    const allChapters = chapters
      .map((ch) => `<div style="margin-top:32px;">${renderChapterContent(ch, { isPrintAll: true })}</div>`)
      .join("");
    return header + formulaSection + allChapters;
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const theoryMatches = [];
    const exMatches = [];

    chapters.forEach((ch) => {
      ch.sections.forEach((sec) => {
        const plain = (ch.title + " " + sec.title + " " + sec.html.replace(/<[^>]+>/g, " ")).toLowerCase();
        if (plain.includes(q)) {
          theoryMatches.push({ ch, sec });
        }
      });

      const exData = exercises[ch.id];
      if (exData) {
        exData.groups.forEach((g) => {
          g.items.forEach((item) => {
            const plain = (
              g.dangTag +
              " " +
              item.label +
              " " +
              item.prompt +
              " " +
              item.hint +
              " " +
              item.solutionHtml.replace(/<[^>]+>/g, " ")
            ).toLowerCase();
            if (plain.includes(q)) {
              exMatches.push({ ch, dangTag: g.dangTag, item });
            }
          });
        });
      }
    });

    const total = theoryMatches.length + exMatches.length;

    let html = `
      <div class="search-banner">
        <div>Tìm thấy <strong>${total}</strong> kết quả cho từ khóa <strong>"${escapeHtml(query)}"</strong> (${theoryMatches.length} mục lý thuyết, ${exMatches.length} bài tập).</div>
        <button class="pill-btn" id="clearSearchInline">Xóa tìm kiếm</button>
      </div>
    `;

    if (total === 0) {
      html += `<div class="section-card"><p>Không tìm thấy nội dung phù hợp. Hãy thử từ khóa ngắn hơn như: <code>thặng dư</code>, <code>cấu tạo hữu cơ</code>, <code>giá cả sản xuất</code>, <code>hao mòn</code>, <code>thương nghiệp</code>, <code>độc quyền</code>...</p></div>`;
      return html;
    }

    if (theoryMatches.length > 0) {
      html += `<h2 style="font-size:17px; margin:14px 0 12px;">Kết quả Lý thuyết (${theoryMatches.length})</h2>`;
      theoryMatches.forEach(({ ch, sec }) => {
        html += `
          <div class="section-card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
              <span class="badge-ex">Chương ${ch.num}: ${ch.shortTitle}</span>
              <button class="pill-btn" data-jump="${ch.id}">Mở chương ${ch.num}</button>
            </div>
            <h2>${sec.title}</h2>
            ${sec.html}
          </div>
        `;
      });
    }

    if (exMatches.length > 0) {
      html += `<h2 style="font-size:17px; margin:20px 0 12px;">Kết quả Bài tập (${exMatches.length})</h2>`;
      exMatches.forEach(({ ch, dangTag, item }) => {
        const isOpen = state.openSolutions.has(item.id);
        html += `
          <div class="exercise-card ${isOpen ? "open" : ""}" data-ex-id="${item.id}">
            <div class="exercise-head">
              <div class="exercise-meta">
                <span class="badge-ex">Chương ${ch.num} • ${item.label}</span>
                <span class="badge-theory">${dangTag}</span>
                ${item.hasFix ? '<span class="badge-fix">Đã đính chính lỗi PDF gốc</span>' : ""}
              </div>
              <div class="exercise-prompt">${escapeHtml(item.prompt)}</div>
            </div>
            <div class="exercise-actions">
              <span class="hint-text">Gợi ý: ${item.hint}</span>
              <button class="toggle-sol-btn" data-toggle-sol="${item.id}">
                ${isOpen ? "▲ Ẩn lời giải" : "▼ Xem lời giải chi tiết"}
              </button>
            </div>
            <div class="exercise-solution">${item.solutionHtml}</div>
          </div>
        `;
      });
    }

    return html;
  }

  function render() {
    renderSidebar();

    if (state.searchQuery.trim().length > 0) {
      $content.innerHTML = renderSearchResults(state.searchQuery);
    } else if (state.view === "overview") {
      $content.innerHTML = renderOverview();
    } else if (state.view === "formulas") {
      $content.innerHTML = renderFormulasView();
    } else if (state.view === "printall") {
      $content.innerHTML = renderPrintAll();
    } else {
      const ch = chapters.find((c) => c.id === state.view) || chapters[0];
      $content.innerHTML = renderChapterContent(ch);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function closeMobileSidebar() {
    $sidebar.classList.remove("open");
    $overlay.classList.remove("open");
  }

  // Event Delegation
  $nav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-view]");
    if (!btn) return;
    state.view = btn.dataset.view;
    state.chapterFilter = "all";
    state.searchQuery = "";
    $search.value = "";
    $searchClear.style.display = "none";
    closeMobileSidebar();
    render();
  });

  $content.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump]");
    if (jump) {
      state.view = jump.dataset.jump;
      state.chapterFilter = "all";
      state.searchQuery = "";
      $search.value = "";
      $searchClear.style.display = "none";
      render();
      return;
    }

    const filterBtn = e.target.closest("[data-filter]");
    if (filterBtn) {
      state.chapterFilter = filterBtn.dataset.filter;
      render();
      return;
    }

    const doneBtn = e.target.closest("[data-toggle-done]");
    if (doneBtn) {
      const id = doneBtn.dataset.toggleDone;
      if (state.doneChapters.has(id)) state.doneChapters.delete(id);
      else state.doneChapters.add(id);
      saveDone();
      render();
      return;
    }

    const solBtn = e.target.closest("[data-toggle-sol]");
    if (solBtn) {
      const id = solBtn.dataset.toggleSol;
      const card = solBtn.closest(".exercise-card");
      if (state.openSolutions.has(id)) {
        state.openSolutions.delete(id);
        card.classList.remove("open");
        solBtn.textContent = "▼ Xem lời giải chi tiết";
      } else {
        state.openSolutions.add(id);
        card.classList.add("open");
        solBtn.textContent = "▲ Ẩn lời giải";
      }
      return;
    }

    const expandAll = e.target.closest("[data-expand-chapter]");
    if (expandAll) {
      const chId = expandAll.dataset.expandChapter;
      exercises[chId].groups.forEach((g) => g.items.forEach((it) => state.openSolutions.add(it.id)));
      render();
      return;
    }

    const collapseAll = e.target.closest("[data-collapse-chapter]");
    if (collapseAll) {
      const chId = collapseAll.dataset.collapseChapter;
      exercises[chId].groups.forEach((g) => g.items.forEach((it) => state.openSolutions.delete(it.id)));
      render();
      return;
    }

    const kwChip = e.target.closest("[data-kw]");
    if (kwChip) {
      const kw = kwChip.dataset.kw;
      state.searchQuery = kw;
      $search.value = kw;
      $searchClear.style.display = "block";
      render();
      return;
    }

    if (e.target.id === "clearSearchInline") {
      state.searchQuery = "";
      $search.value = "";
      $searchClear.style.display = "none";
      render();
    }
  });

  $search.addEventListener("input", () => {
    state.searchQuery = $search.value;
    $searchClear.style.display = state.searchQuery ? "block" : "none";
    render();
  });

  $searchClear.addEventListener("click", () => {
    state.searchQuery = "";
    $search.value = "";
    $searchClear.style.display = "none";
    render();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(STORAGE_THEME, next);
    updateThemeButton();
  });

  document.getElementById("printBtn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("printAllBtn").addEventListener("click", () => {
    state.view = "printall";
    state.searchQuery = "";
    $search.value = "";
    $searchClear.style.display = "none";
    render();
    setTimeout(() => window.print(), 200);
  });

  document.getElementById("menuToggle").addEventListener("click", () => {
    $sidebar.classList.toggle("open");
    $overlay.classList.toggle("open");
  });

  $overlay.addEventListener("click", closeMobileSidebar);

  // Initial render
  render();
})();

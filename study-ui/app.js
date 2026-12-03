(function () {
  const DATA = window.BPM_DATA;
  const LS_KEY = "bpm_study_state_v1";

  const CTX_META = {
    cheat:    { label: "CHEATSHEET • 10 BẪY THI" },
    intro:    { label: "PHASE 1 • NHẬP MÔN & XÁC ĐỊNH" },
    model:    { label: "PHASE 2 • MÔ HÌNH HÓA BPMN" },
    qual:     { label: "PHASE 3 • PHÂN TÍCH ĐỊNH TÍNH" },
    quant:    { label: "PHASE 4 • PHÂN TÍCH ĐỊNH LƯỢNG" },
    redesign: { label: "PHASE 5 • TÁI THIẾT KẾ QUY TRÌNH" },
    auto:     { label: "PHASE 6 • TỰ ĐỘNG HÓA & MINING" },
  };

  function getCtx(idOrQuiz) {
    const map = {
      CHEAT: "cheat",
      L1: "intro",
      L2: "intro",
      "Quiz 1": "intro",
      L3: "model",
      L4: "model",
      "Quiz 3": "model",
      "Quiz 4": "model",
      L5: "qual",
      "Quiz 5": "qual",
      L6: "quant",
      L7: "quant",
      "Quiz 6": "quant",
      L8: "redesign",
      L9: "redesign",
      HEUR: "redesign",
      L10: "auto",
      L12: "auto",
    };
    return map[idOrQuiz] || "intro";
  }

  const state = loadState();
  let currentTheoryId = "CHEAT";
  let activeQuizFilter = "ALL";
  let activeStatusFilter = "ALL";
  let activeFcFilter = "ALL";
  let fcDeck = [...DATA.flashcards];
  let fcIndex = 0;
  let fcFlipped = false;

  function loadState() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      dark: false,
      theoryDone: {},
      quizAnswers: {},
      fcReview: {},
    };
  }

  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (_) {}
    updateGlobalProgress();
  }

  // Theme
  const themeBtn = document.getElementById("theme-toggle");
  function applyTheme() {
    document.body.classList.toggle("dark", !!state.dark);
    themeBtn.textContent = state.dark ? "Light" : "Dark";
  }
  themeBtn.addEventListener("click", () => {
    state.dark = !state.dark;
    applyTheme();
    saveState();
  });
  applyTheme();

  // Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      tabPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
      if (target === "quiz") renderMermaidInView();
    });
  });

  // Markdown + KaTeX helper
  function renderMarkdown(mdText) {
    const cleaned = mdText
      .replace(/\[⬅️.*?\]\(.*?\)/g, "")
      .replace(/>\s*\[!(IMPORTANT|WARNING|CAUTION|TIP|NOTE)\]\s*/g, "> **$1:** ");
    if (window.marked) {
      return window.marked.parse(cleaned);
    }
    return `<pre>${escapeHtml(cleaned)}</pre>`;
  }

  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
        ],
        throwOnError: false,
      });
    }
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // =========================
  // 1. THEORY TAB
  // =========================
  const theoryItems = [
    { id: "CHEAT", tag: "BẪY", label: "10 Bẫy Thi Hay Gặp", markdown: DATA.cheatsheet },
    ...DATA.lectures.map((l) => ({
      id: l.id,
      tag: l.id,
      label: l.title.replace(/^Lecture \d+:\s*/, ""),
      markdown: l.markdown,
    })),
    { id: "HEUR", tag: "H1-9", label: "Ma trận 9 Heuristics", markdown: buildHeuristicsMd() },
  ];

  function buildHeuristicsMd() {
    let md = "## Ma trận 9 Nhóm Heuristic Tái Thiết Kế (Devil's Quadrangle)\n\n";
    md += "| Mã | Cấp | Heuristic | Biến thể | T | C | Q | F | Mô tả & Ví dụ |\n| :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :--- |\n";
    DATA.heuristics.forEach((h) => {
      md += `| \`${h.Code}\` | ${h.Level} | **${h.Heuristic_EN}** (${h.Heuristic_VI}) | ${h.Variant} | ${h.Time || "·"} | ${h.Cost || "·"} | ${h.Quality || "·"} | ${h.Flexibility || "·"} | ${h.Description_And_Example} |\n`;
    });
    return md;
  }

  const theoryNav = document.getElementById("theory-nav");
  const theoryCard = document.getElementById("theory-card");
  const theoryPhaseBadge = document.getElementById("theory-phase-badge");
  const theoryTitle = document.getElementById("theory-title");
  const theoryBody = document.getElementById("theory-body");
  const theoryMarkBtn = document.getElementById("theory-mark-btn");
  const theorySearch = document.getElementById("theory-search");
  const theoryPrevBtn = document.getElementById("theory-prev-btn");
  const theoryNextBtn = document.getElementById("theory-next-btn");

  function renderTheoryNav() {
    const q = theorySearch.value.trim().toLowerCase();
    theoryNav.innerHTML = "";
    let doneCount = 0;
    theoryItems.forEach((item) => {
      if (state.theoryDone[item.id]) doneCount++;
      if (q && !item.label.toLowerCase().includes(q) && !item.tag.toLowerCase().includes(q) && !item.markdown.toLowerCase().includes(q)) {
        return;
      }
      const ctx = getCtx(item.id);
      const btn = document.createElement("button");
      btn.className = `side-item ${item.id === currentTheoryId ? "active" : ""}`;
      btn.dataset.ctx = ctx;
      btn.innerHTML = `
        <span class="side-item-main">
          <span class="lec-tag">${escapeHtml(item.tag)}</span>
          <span>${escapeHtml(item.label)}</span>
        </span>
        <span class="done-mark">${state.theoryDone[item.id] ? "[✓]" : ""}</span>
      `;
      btn.addEventListener("click", () => {
        currentTheoryId = item.id;
        renderTheoryNav();
        renderTheoryContent();
      });
      theoryNav.appendChild(btn);
    });
    document.getElementById("theory-done-count").textContent = `${doneCount}/${theoryItems.length}`;
  }

  function renderTheoryContent() {
    const idx = Math.max(0, theoryItems.findIndex((x) => x.id === currentTheoryId));
    const item = theoryItems[idx];
    const ctx = getCtx(item.id);

    theoryCard.dataset.ctx = ctx;
    theoryPhaseBadge.textContent = CTX_META[ctx].label;
    theoryTitle.textContent = `${item.tag === "BẪY" ? "⚡ " : ""}${item.label}`;
    theoryBody.innerHTML = renderMarkdown(item.markdown);
    renderMath(theoryBody);

    const isDone = !!state.theoryDone[item.id];
    theoryMarkBtn.textContent = isDone ? "✓ Đã ôn (Bỏ đánh dấu)" : "Đánh dấu đã ôn";
    theoryMarkBtn.className = isDone ? "btn-raw btn-ok" : "btn-raw btn-ctx-outline";

    theoryPrevBtn.disabled = idx === 0;
    theoryNextBtn.disabled = idx === theoryItems.length - 1;
  }

  function stepTheory(delta) {
    const idx = theoryItems.findIndex((x) => x.id === currentTheoryId);
    const nextIdx = idx + delta;
    if (nextIdx < 0 || nextIdx >= theoryItems.length) return;
    currentTheoryId = theoryItems[nextIdx].id;
    renderTheoryNav();
    renderTheoryContent();
    theoryCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  theoryPrevBtn.addEventListener("click", () => stepTheory(-1));
  theoryNextBtn.addEventListener("click", () => stepTheory(1));

  theoryMarkBtn.addEventListener("click", () => {
    state.theoryDone[currentTheoryId] = !state.theoryDone[currentTheoryId];
    saveState();
    renderTheoryNav();
    renderTheoryContent();
  });
  theorySearch.addEventListener("input", renderTheoryNav);
  renderTheoryNav();
  renderTheoryContent();

  // =========================
  // 2. FORMULAS & CALCULATORS
  // =========================
  const formulasBody = document.getElementById("formulas-body");
  formulasBody.innerHTML = renderMarkdown(DATA.formulas);
  renderMath(formulasBody);

  function updateCalcs() {
    const t = parseFloat(document.getElementById("c-loop-t").value);
    const r = parseFloat(document.getElementById("c-loop-r").value) / 100;
    const loopOut = document.getElementById("c-loop-out");
    if (!isNaN(t) && !isNaN(r) && r >= 0 && r < 1) {
      loopOut.textContent = `CT = ${t} / (1 - ${r}) = ${(t / (1 - r)).toFixed(3)}`;
    } else {
      loopOut.textContent = "r phải trong khoảng [0, 100)%";
    }

    const lam = parseFloat(document.getElementById("c-lit-lam").value);
    const wip = parseFloat(document.getElementById("c-lit-wip").value);
    const litOut = document.getElementById("c-lit-out");
    if (lam > 0 && wip >= 0) {
      const w = wip / lam;
      litOut.textContent = `CT (W) = ${wip} / ${lam} = ${w.toFixed(3)} (${(w * 60).toFixed(1)} phút nếu đơn vị giờ)`;
    } else {
      litOut.textContent = "λ phải > 0";
    }

    const mLam = parseFloat(document.getElementById("c-mm1-lam").value);
    const mMu = parseFloat(document.getElementById("c-mm1-mu").value);
    const mm1Out = document.getElementById("c-mm1-out");
    if (mLam > 0 && mMu > mLam) {
      const rho = mLam / mMu;
      const L = rho / (1 - rho);
      const Lq = (rho * rho) / (1 - rho);
      const W = 1 / (mMu - mLam);
      const Wq = Lq / mLam;
      mm1Out.textContent = `ρ=${(rho * 100).toFixed(1)}% | L=${L.toFixed(2)} | Lq=${Lq.toFixed(2)} | W=${W.toFixed(2)}h | Wq=${(Wq * 60).toFixed(1)}m`;
    } else {
      mm1Out.textContent = "Không ổn định (yêu cầu μ > λ > 0)";
    }
  }
  ["c-loop-t", "c-loop-r", "c-lit-lam", "c-lit-wip", "c-mm1-lam", "c-mm1-mu"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalcs);
  });
  updateCalcs();

  // =========================
  // 3. QUIZ TAB
  // =========================
  const quizFilterBar = document.getElementById("quiz-filter-bar");
  const quizStatusBar = document.getElementById("quiz-status-bar");
  const quizList = document.getElementById("quiz-list");
  const quizScore = document.getElementById("quiz-score");
  const quizResetBtn = document.getElementById("quiz-reset-btn");

  const QUIZ_FILTERS = [
    { key: "ALL",    label: "Tất cả",        ctx: "auto" },
    { key: "Quiz 1", label: "Quiz 1 • L1",   ctx: "intro" },
    { key: "Quiz 3", label: "Quiz 3 • L3",   ctx: "model" },
    { key: "Quiz 4", label: "Quiz 4 • L4",   ctx: "model" },
    { key: "Quiz 5", label: "Quiz 5 • L5",   ctx: "qual" },
    { key: "Quiz 6", label: "Quiz 6 • L6–7", ctx: "quant" },
  ];

  const STATUS_FILTERS = [
    { key: "ALL",   label: "Tất cả trạng thái" },
    { key: "TODO",  label: "Chưa làm" },
    { key: "WRONG", label: "Làm sai" },
  ];

  let mermaidRenderSeq = 0;

  if (window.mermaid) {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      securityLevel: "loose",
      flowchart: { htmlLabels: true, curve: "linear" },
    });
  }

  async function renderMermaidInView() {
    if (!window.mermaid) return;
    const quizTab = document.getElementById("tab-quiz");
    if (!quizTab || !quizTab.classList.contains("active")) return;

    const boxes = document.querySelectorAll('.q-mermaid[data-rendered="false"]');
    for (const box of boxes) {
      const code = box._mermaidCode;
      if (!code) continue;
      box.dataset.rendered = "pending";
      const uid = `mmd_${Date.now()}_${++mermaidRenderSeq}`;
      try {
        const { svg } = await window.mermaid.render(uid, code);
        box.innerHTML = svg;
        box.dataset.rendered = "true";
      } catch (err) {
        box.dataset.rendered = "error";
        box.innerHTML = `<div class="mono-stat">Không thể dựng sơ đồ Mermaid:</div><pre class="mermaid-fallback">${escapeHtml(code)}</pre>`;
        const orphan = document.getElementById(`d${uid}`);
        if (orphan) orphan.remove();
      }
    }
  }

  function renderQuizFilterBars() {
    quizFilterBar.innerHTML = "";
    QUIZ_FILTERS.forEach((f) => {
      const groupQs = f.key === "ALL" ? DATA.quizzes : DATA.quizzes.filter((q) => q.quiz === f.key);
      const rightCount = groupQs.filter((q) => state.quizAnswers[q.id]?.checked && state.quizAnswers[q.id]?.correct).length;
      const btn = document.createElement("button");
      btn.className = `filter-btn ${activeQuizFilter === f.key ? "active" : ""}`;
      btn.dataset.ctx = f.ctx;
      btn.textContent = `${f.label} (${rightCount}/${groupQs.length})`;
      btn.addEventListener("click", () => {
        activeQuizFilter = f.key;
        renderQuizFilterBars();
        renderQuizzes();
      });
      quizFilterBar.appendChild(btn);
    });

    quizStatusBar.innerHTML = "";
    STATUS_FILTERS.forEach((s) => {
      const btn = document.createElement("button");
      btn.className = `filter-btn ${activeStatusFilter === s.key ? "active" : ""}`;
      btn.dataset.ctx = s.key === "WRONG" ? "redesign" : s.key === "TODO" ? "cheat" : "intro";
      btn.textContent = s.label;
      btn.addEventListener("click", () => {
        activeStatusFilter = s.key;
        renderQuizFilterBars();
        renderQuizzes();
      });
      quizStatusBar.appendChild(btn);
    });
  }

  function applyCardResultState(card, q, saved) {
    const isChecked = !!(saved && saved.checked);
    const isCorrect = !!(saved && saved.correct);
    const selected = new Set(saved ? saved.selected : []);

    card.classList.toggle("is-correct", isChecked && isCorrect);
    card.classList.toggle("is-wrong", isChecked && !isCorrect);

    card.querySelectorAll(".q-opt").forEach((lbl) => {
      const inp = lbl.querySelector("input");
      const key = inp.value;
      const isSel = selected.has(key);
      const isCorr = q.correctKeys.includes(key);

      lbl.classList.toggle("opt-selected", !isChecked && isSel);
      lbl.classList.toggle("opt-correct", isChecked && isCorr);
      lbl.classList.toggle("opt-wrong", isChecked && isSel && !isCorr);
    });

    const statusSpan = card.querySelector(".q-status-text");
    if (isChecked) {
      statusSpan.textContent = isCorrect ? "✓ Chính xác" : "✕ Chưa đúng";
      statusSpan.className = `q-status-text ${isCorrect ? "ok" : "err"}`;
    } else {
      statusSpan.textContent = "";
      statusSpan.className = "q-status-text";
    }

    const expEl = card.querySelector(".q-explain");
    const toggleBtn = card.querySelector(".toggle-exp-btn");
    if (isChecked) {
      expEl.classList.remove("hidden");
      toggleBtn.textContent = "Ẩn/Hiện giải thích";
    }
  }

  function renderQuizzes() {
    quizList.innerHTML = "";
    let shown = 0;

    DATA.quizzes.forEach((q) => {
      if (activeQuizFilter !== "ALL" && q.quiz !== activeQuizFilter) return;
      const saved = state.quizAnswers[q.id];
      if (activeStatusFilter === "TODO" && saved && saved.checked) return;
      if (activeStatusFilter === "WRONG" && (!saved || !saved.checked || saved.correct)) return;

      shown++;
      const ctx = getCtx(q.lecture);
      const card = document.createElement("div");
      card.className = "q-card";
      card.dataset.ctx = ctx;

      const inputType = q.multi ? "checkbox" : "radio";
      const selected = new Set(saved ? saved.selected : []);

      let html = `
        <div class="q-head">
          <div class="q-title"><span class="ctx-badge">${q.id}</span> ${escapeHtml(q.title)}</div>
          <div class="q-badges">
            <span class="ctx-badge">${escapeHtml(q.quiz)}</span>
            <span class="badge-raw">${escapeHtml(q.lecture)}</span>
            <span class="badge-raw">${q.multi ? "Chọn nhiều" : "Chọn 1"}</span>
          </div>
        </div>
        <div class="q-prompt">${renderMarkdown(q.prompt)}</div>
      `;

      if (q.mermaid) {
        html += `<div class="q-mermaid" data-qid="${q.id}" data-rendered="false"></div>`;
      }

      html += `<div class="q-options">`;
      q.options.forEach((opt) => {
        const isSel = selected.has(opt.key);
        const prefix = /^\d+$/.test(opt.key) ? "" : `<strong>${escapeHtml(opt.key)})</strong> `;
        html += `
          <label class="q-opt">
            <input type="${inputType}" name="opt-${q.id}" value="${escapeHtml(opt.key)}" ${isSel ? "checked" : ""} />
            <span>${prefix}${escapeHtml(opt.text)}</span>
          </label>
        `;
      });
      html += `</div>`;

      html += `
        <div class="q-actions">
          <button class="btn-raw btn-ctx check-btn">Kiểm tra</button>
          <button class="btn-raw btn-ctx-outline toggle-exp-btn">Xem giải thích</button>
          <span class="q-status-text"></span>
        </div>
        <div class="q-explain hidden">${renderMarkdown(q.explanation)}</div>
      `;

      card.innerHTML = html;
      if (q.mermaid) {
        card.querySelector(".q-mermaid")._mermaidCode = q.mermaid;
      }
      applyCardResultState(card, q, saved);

      const inputs = card.querySelectorAll(`input[name="opt-${q.id}"]`);
      inputs.forEach((inp) => {
        inp.addEventListener("change", () => {
          const sel = Array.from(inputs).filter((i) => i.checked).map((i) => i.value);
          state.quizAnswers[q.id] = { selected: sel, checked: false, correct: false };
          saveState();
          applyCardResultState(card, q, state.quizAnswers[q.id]);
          updateQuizStats();
          renderQuizFilterBars();
        });
      });

      card.querySelector(".check-btn").addEventListener("click", () => {
        const sel = Array.from(inputs).filter((i) => i.checked).map((i) => i.value);
        const corrSet = new Set(q.correctKeys);
        const isCorrect = sel.length === corrSet.size && sel.every((k) => corrSet.has(k));
        state.quizAnswers[q.id] = { selected: sel, checked: true, correct: isCorrect };
        saveState();
        applyCardResultState(card, q, state.quizAnswers[q.id]);
        updateQuizStats();
        renderQuizFilterBars();
      });

      card.querySelector(".toggle-exp-btn").addEventListener("click", () => {
        card.querySelector(".q-explain").classList.toggle("hidden");
      });

      quizList.appendChild(card);
    });

    if (shown === 0) {
      quizList.innerHTML = `<div class="empty-state">Không có câu hỏi nào khớp với bộ lọc hiện tại.</div>`;
    }

    renderMath(quizList);
    renderMermaidInView();
    updateQuizStats();
  }

  function updateQuizStats() {
    let correct = 0;
    let wrong = 0;
    DATA.quizzes.forEach((q) => {
      const s = state.quizAnswers[q.id];
      if (s && s.checked) {
        if (s.correct) correct++;
        else wrong++;
      }
    });
    quizScore.textContent = `Đúng: ${correct} | Sai: ${wrong} | Tổng: ${DATA.quizzes.length}`;
  }

  quizResetBtn.addEventListener("click", () => {
    state.quizAnswers = {};
    saveState();
    renderQuizFilterBars();
    renderQuizzes();
  });

  // =========================
  // 4. FLASHCARDS TAB
  // =========================
  const fcFilterBar = document.getElementById("fc-filter-bar");
  const fcShuffle = document.getElementById("fc-shuffle");
  const fcCounter = document.getElementById("fc-counter");
  const fcCard = document.getElementById("fc-card");
  const fcId = document.getElementById("fc-id");
  const fcLec = document.getElementById("fc-lec");
  const fcCat = document.getElementById("fc-cat");
  const fcFront = document.getElementById("fc-front");
  const fcBack = document.getElementById("fc-back");

  const FC_GROUPS = [
    { key: "ALL",      label: "Tất cả",   ctx: "auto",     match: () => true },
    { key: "REVIEW",   label: "Cần ôn lại", ctx: "cheat",  match: (f) => state.fcReview[f.ID] === "again" },
    { key: "intro",    label: "L1–L2",    ctx: "intro",    match: (f) => ["L1", "L2"].includes(f.Lecture) },
    { key: "model",    label: "L3–L4",    ctx: "model",    match: (f) => ["L3", "L4"].includes(f.Lecture) },
    { key: "qual",     label: "L5",       ctx: "qual",     match: (f) => f.Lecture === "L5" },
    { key: "quant",    label: "L6–L7",    ctx: "quant",    match: (f) => ["L6", "L7"].includes(f.Lecture) },
    { key: "redesign", label: "L8–L9",    ctx: "redesign", match: (f) => ["L8", "L9"].includes(f.Lecture) },
    { key: "auto",     label: "L10–L12",  ctx: "auto",     match: (f) => ["L10", "L12"].includes(f.Lecture) },
  ];

  function renderFcFilterBar() {
    fcFilterBar.innerHTML = "";
    FC_GROUPS.forEach((g) => {
      const count = DATA.flashcards.filter(g.match).length;
      const btn = document.createElement("button");
      btn.className = `filter-btn ${activeFcFilter === g.key ? "active" : ""}`;
      btn.dataset.ctx = g.ctx;
      btn.textContent = `${g.label} (${count})`;
      btn.addEventListener("click", () => {
        activeFcFilter = g.key;
        rebuildFcDeck();
      });
      fcFilterBar.appendChild(btn);
    });
  }

  function rebuildFcDeck() {
    const grp = FC_GROUPS.find((g) => g.key === activeFcFilter) || FC_GROUPS[0];
    fcDeck = DATA.flashcards.filter(grp.match);
    fcIndex = 0;
    fcFlipped = false;
    renderFcFilterBar();
    renderFc();
  }

  function renderFc() {
    if (fcDeck.length === 0) {
      fcCounter.textContent = "0 / 0";
      fcCard.dataset.ctx = "cheat";
      fcId.textContent = "TRỐNG";
      fcLec.textContent = "—";
      fcCat.textContent = "";
      fcFront.innerHTML = `
        <div class="fc-term-en">Chưa có thẻ nào đánh dấu "Cần ôn lại"</div>
        <div class="fc-term-vi">Nhấn nút "Cần ôn lại" trên bất kỳ thẻ nào để gom vào bộ này.</div>
      `;
      fcBack.innerHTML = "";
      fcFront.classList.remove("hidden");
      fcBack.classList.add("hidden");
      return;
    }

    const item = fcDeck[fcIndex];
    const mark = state.fcReview[item.ID];
    const ctx = getCtx(item.Lecture);

    fcCard.dataset.ctx = ctx;
    fcCounter.textContent = `${fcIndex + 1} / ${fcDeck.length}${mark === "know" ? " [Đã nhớ]" : mark === "again" ? " [Cần ôn]" : ""}`;
    fcId.textContent = item.ID;
    fcLec.textContent = item.Lecture;
    fcCat.textContent = item.Category;

    fcFront.innerHTML = `
      <div class="fc-term-en">${escapeHtml(item.Term_EN)}</div>
      <div class="fc-term-vi">${escapeHtml(item.Term_VI)}</div>
    `;
    fcBack.innerHTML = `
      <div class="fc-def">${escapeHtml(item.Definition_Short)}</div>
      <div class="fc-tip"><strong>Mẹo thi:</strong> ${escapeHtml(item.Exam_Tip)}</div>
    `;
    fcFront.classList.toggle("hidden", fcFlipped);
    fcBack.classList.toggle("hidden", !fcFlipped);
  }

  fcCard.addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    fcFlipped = !fcFlipped;
    renderFc();
  });

  document.getElementById("fc-prev").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
    fcFlipped = false;
    renderFc();
  });
  document.getElementById("fc-next").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex + 1) % fcDeck.length;
    fcFlipped = false;
    renderFc();
  });
  document.getElementById("fc-know").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    const item = fcDeck[fcIndex];
    state.fcReview[item.ID] = "know";
    saveState();
    if (activeFcFilter === "REVIEW") {
      rebuildFcDeck();
    } else {
      fcIndex = (fcIndex + 1) % fcDeck.length;
      fcFlipped = false;
      renderFcFilterBar();
      renderFc();
    }
  });
  document.getElementById("fc-again").addEventListener("click", () => {
    if (fcDeck.length === 0) return;
    const item = fcDeck[fcIndex];
    state.fcReview[item.ID] = "again";
    saveState();
    fcIndex = (fcIndex + 1) % fcDeck.length;
    fcFlipped = false;
    renderFcFilterBar();
    renderFc();
  });

  fcShuffle.addEventListener("click", () => {
    for (let i = fcDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
    }
    fcIndex = 0;
    fcFlipped = false;
    renderFc();
  });

  document.addEventListener("keydown", (e) => {
    const fcPanel = document.getElementById("tab-flashcards");
    if (!fcPanel.classList.contains("active") || fcDeck.length === 0) return;
    if (e.code === "Space") {
      e.preventDefault();
      fcFlipped = !fcFlipped;
      renderFc();
    } else if (e.code === "ArrowRight") {
      fcIndex = (fcIndex + 1) % fcDeck.length;
      fcFlipped = false;
      renderFc();
    } else if (e.code === "ArrowLeft") {
      fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
      fcFlipped = false;
      renderFc();
    }
  });

  function updateGlobalProgress() {
    const checkedCount = Object.values(state.quizAnswers).filter((x) => x && x.checked && x.correct).length;
    document.getElementById("global-progress").textContent = `${checkedCount}/${DATA.quizzes.length} Quiz đúng`;
  }

  // Init
  renderQuizFilterBars();
  renderQuizzes();
  rebuildFcDeck();
  updateGlobalProgress();
})();

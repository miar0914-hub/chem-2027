/* ==========================================================================
   공통 슬라이드 엔진 (ChemDeck)
   - 1920×1080 자동 스케일링 + 모바일/복습 모드 자동·수동 전환
   - curriculum.js 연동 (홈 버튼, 단원 포인트색, 목차 모달, localStorage 진도 기록)
   - 키보드 / 터치 스와이프 / #해시 딥링크 / 슬라이드 생명주기 이벤트
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'chemrxn2022_progress_v1';
  const listeners = [];
  let slides = [];
  let cur = 0;
  let studyMode = false;
  let stageEl = null;
  let chromeEl = null;
  let tocModalEl = null;
  let lessonMeta = null;

  /* ==================== PER-SLIDE WHITEBOARD INK STATE ==================== */
  let inkCanvas = null;
  let inkCtx = null;
  let inkDockEl = null;
  let drawMode = false;
  let inkHidden = false;
  let inkTool = 'pen'; // 'pen' | 'hi' | 'eraser'
  let inkPenColor = '#141414';
  let inkHiColor = '#FACC15';
  let inkSize = 6;
  let inkStore = {}; // { [slideIdx]: [{ tool, color, size, pts: [[x,y], ...] }] }
  let activeStroke = null;
  let activePointerId = null;

  function getInkStorageKey() {
    const id = (lessonMeta && lessonMeta.id) || (document.body.dataset.lessonId) || window.location.pathname;
    return 'chemrxn2022_ink_v1_' + id;
  }

  function loadInkStore() {
    try {
      const raw = localStorage.getItem(getInkStorageKey());
      inkStore = raw ? JSON.parse(raw) : {};
      if (!inkStore || typeof inkStore !== 'object') inkStore = {};
    } catch (e) { inkStore = {}; }
  }

  function saveInkStore() {
    try {
      localStorage.setItem(getInkStorageKey(), JSON.stringify(inkStore));
    } catch (e) {}
  }

  function getCurStrokes() {
    const key = String(cur);
    if (!inkStore[key]) inkStore[key] = [];
    return inkStore[key];
  }

  function renderStrokePath(ctx, st) {
    if (!st || !st.pts || !st.pts.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (st.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = Math.max(26, st.size * 4.5);
    } else if (st.tool === 'hi') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.36;
      ctx.strokeStyle = st.color;
      ctx.lineWidth = Math.max(22, st.size * 3.6);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = st.color;
      ctx.lineWidth = st.size;
    }
    const pts = st.pts;
    ctx.beginPath();
    if (pts.length === 1) {
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[0][0] + 0.1, pts[0][1] + 0.1);
    } else {
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i][0] + pts[i + 1][0]) * 0.5;
        const my = (pts[i][1] + pts[i + 1][1]) * 0.5;
        ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last[0], last[1]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redrawInkForSlide() {
    if (!inkCtx || !inkCanvas) return;
    inkCtx.clearRect(0, 0, 1920, 1080);
    const list = inkStore[String(cur)] || [];
    for (let i = 0; i < list.length; i++) {
      renderStrokePath(inkCtx, list[i]);
    }
    updateInkUI();
  }

  function setDrawMode(on) {
    drawMode = !!on && !studyMode;
    if (inkDockEl) inkDockEl.hidden = !drawMode;
    updateInkUI();
  }

  function updateInkUI() {
    if (chromeEl) {
      const btn = chromeEl.querySelector('.draw-btn');
      if (btn) {
        btn.classList.toggle('on', drawMode);
        const list = inkStore[String(cur)] || [];
        btn.classList.toggle('has-ink', list.length > 0);
      }
    }
    if (inkCanvas) {
      inkCanvas.classList.toggle('drawing', drawMode && inkTool !== 'eraser');
      inkCanvas.classList.toggle('erasing', drawMode && inkTool === 'eraser');
      inkCanvas.classList.toggle('hidden-ink', inkHidden);
    }
    if (!inkDockEl) return;
    inkDockEl.querySelectorAll('[data-ink-tool]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.inkTool === inkTool);
    });
    const penSw = inkDockEl.querySelector('[data-ink-swatches="pen"]');
    const hiSw = inkDockEl.querySelector('[data-ink-swatches="hi"]');
    if (penSw) penSw.hidden = inkTool === 'hi';
    if (hiSw) hiSw.hidden = inkTool !== 'hi';
    inkDockEl.querySelectorAll('[data-ink-color]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.inkColor === inkPenColor);
    });
    inkDockEl.querySelectorAll('[data-ink-hi]').forEach(function (b) {
      b.classList.toggle('on', b.dataset.inkHi === inkHiColor);
    });
    inkDockEl.querySelectorAll('[data-ink-size]').forEach(function (b) {
      b.classList.toggle('on', Number(b.dataset.inkSize) === inkSize);
    });
    const visBtn = inkDockEl.querySelector('[data-ink-act="toggle-vis"]');
    if (visBtn) visBtn.textContent = inkHidden ? '필기 보이기' : '필기 숨기기';
  }

  function undoInk() {
    const list = inkStore[String(cur)];
    if (!list || !list.length) return;
    list.pop();
    saveInkStore();
    redrawInkForSlide();
  }

  function clearCurSlideInk() {
    const list = inkStore[String(cur)];
    if (!list || !list.length) return;
    inkStore[String(cur)] = [];
    saveInkStore();
    redrawInkForSlide();
  }

  function clearAllLessonInk() {
    if (!window.confirm('이 차시의 모든 슬라이드 필기를 전부 지울까요?')) return;
    inkStore = {};
    saveInkStore();
    redrawInkForSlide();
  }

  function buildInkLayer() {
    loadInkStore();
    inkCanvas = document.createElement('canvas');
    inkCanvas.id = 'slideInkCanvas';
    inkCanvas.className = 'slide-ink-canvas';
    inkCanvas.width = 1920;
    inkCanvas.height = 1080;
    inkCtx = inkCanvas.getContext('2d');
    stageEl.appendChild(inkCanvas);

    inkDockEl = document.createElement('div');
    inkDockEl.className = 'ink-dock';
    inkDockEl.hidden = true;
    inkDockEl.innerHTML =
      '<button type="button" class="ink-tool-btn on" data-ink-tool="pen" title="펜 (P)">펜</button>' +
      '<button type="button" class="ink-tool-btn" data-ink-tool="hi" title="형광펜 (H)">형광펜</button>' +
      '<button type="button" class="ink-tool-btn" data-ink-tool="eraser" title="지우개 (E)">지우개</button>' +
      '<span class="ink-sep"></span>' +
      '<div class="ink-swatches" data-ink-swatches="pen">' +
        '<button type="button" class="ink-swatch on" data-ink-color="#141414" style="background:#141414" title="검정"></button>' +
        '<button type="button" class="ink-swatch" data-ink-color="#1D4ED8" style="background:#1D4ED8" title="파랑"></button>' +
        '<button type="button" class="ink-swatch" data-ink-color="#DC2626" style="background:#DC2626" title="빨강"></button>' +
        '<button type="button" class="ink-swatch" data-ink-color="#15803D" style="background:#15803D" title="초록"></button>' +
      '</div>' +
      '<div class="ink-swatches" data-ink-swatches="hi" hidden>' +
        '<button type="button" class="ink-swatch on" data-ink-hi="#FACC15" style="background:#FACC15" title="노랑"></button>' +
        '<button type="button" class="ink-swatch" data-ink-hi="#34D399" style="background:#34D399" title="민트"></button>' +
        '<button type="button" class="ink-swatch" data-ink-hi="#F472B6" style="background:#F472B6" title="분홍"></button>' +
      '</div>' +
      '<span class="ink-sep"></span>' +
      '<button type="button" class="ink-size-btn" data-ink-size="4" title="얇게"><i style="width:6px;height:6px"></i></button>' +
      '<button type="button" class="ink-size-btn on" data-ink-size="6" title="보통"><i style="width:10px;height:10px"></i></button>' +
      '<button type="button" class="ink-size-btn" data-ink-size="11" title="굵게"><i style="width:15px;height:15px"></i></button>' +
      '<span class="ink-sep"></span>' +
      '<button type="button" class="ink-act-btn" data-ink-act="undo" title="실행취소 (Ctrl+Z)">↶</button>' +
      '<button type="button" class="ink-act-btn" data-ink-act="toggle-vis" title="필기 숨기기/보이기">필기 숨기기</button>' +
      '<button type="button" class="ink-act-btn danger" data-ink-act="clear-cur" title="현재 슬라이드 지우기 (C)">이 쪽 지우기</button>' +
      '<button type="button" class="ink-act-btn danger" data-ink-act="clear-all" title="차시 전체 지우기">전체</button>' +
      '<button type="button" class="ink-act-btn done" data-ink-act="close" title="판서 종료 (D / ESC)">완료</button>';
    stageEl.appendChild(inkDockEl);

    function toStagePt(e) {
      const r = inkCanvas.getBoundingClientRect();
      return [
        Math.round(((e.clientX - r.left) / r.width) * 1920 * 10) / 10,
        Math.round(((e.clientY - r.top) / r.height) * 1080 * 10) / 10
      ];
    }

    inkCanvas.addEventListener('pointerdown', function (e) {
      if (!drawMode || e.button === 2) return;
      if (inkHidden) { inkHidden = false; updateInkUI(); }
      e.preventDefault();
      activePointerId = e.pointerId;
      try { inkCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      const pt = toStagePt(e);
      activeStroke = {
        tool: inkTool,
        color: inkTool === 'hi' ? inkHiColor : inkPenColor,
        size: inkSize,
        pts: [pt]
      };
      getCurStrokes().push(activeStroke);
      renderStrokePath(inkCtx, activeStroke);
    });

    inkCanvas.addEventListener('pointermove', function (e) {
      if (!activeStroke || e.pointerId !== activePointerId) return;
      e.preventDefault();
      const pt = toStagePt(e);
      const pts = activeStroke.pts;
      const prev = pts[pts.length - 1];
      const dx = pt[0] - prev[0], dy = pt[1] - prev[1];
      if (dx * dx + dy * dy < 4) return;
      pts.push(pt);
      redrawInkForSlide();
    });

    function finishStroke(e) {
      if (!activeStroke || (activePointerId !== null && e.pointerId !== activePointerId)) return;
      activeStroke = null;
      activePointerId = null;
      saveInkStore();
      updateInkUI();
    }
    inkCanvas.addEventListener('pointerup', finishStroke);
    inkCanvas.addEventListener('pointercancel', finishStroke);

    inkDockEl.querySelectorAll('[data-ink-tool]').forEach(function (b) {
      b.addEventListener('click', function () { inkTool = b.dataset.inkTool; updateInkUI(); });
    });
    inkDockEl.querySelectorAll('[data-ink-color]').forEach(function (b) {
      b.addEventListener('click', function () { inkPenColor = b.dataset.inkColor; inkTool = 'pen'; updateInkUI(); });
    });
    inkDockEl.querySelectorAll('[data-ink-hi]').forEach(function (b) {
      b.addEventListener('click', function () { inkHiColor = b.dataset.inkHi; inkTool = 'hi'; updateInkUI(); });
    });
    inkDockEl.querySelectorAll('[data-ink-size]').forEach(function (b) {
      b.addEventListener('click', function () { inkSize = Number(b.dataset.inkSize); updateInkUI(); });
    });
    inkDockEl.querySelector('[data-ink-act="undo"]').addEventListener('click', undoInk);
    inkDockEl.querySelector('[data-ink-act="toggle-vis"]').addEventListener('click', function () {
      inkHidden = !inkHidden;
      updateInkUI();
    });
    inkDockEl.querySelector('[data-ink-act="clear-cur"]').addEventListener('click', clearCurSlideInk);
    inkDockEl.querySelector('[data-ink-act="clear-all"]').addEventListener('click', clearAllLessonInk);
    inkDockEl.querySelector('[data-ink-act="close"]').addEventListener('click', function () { setDrawMode(false); });
  }

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (e) { return {}; }
  }

  function saveProgress(lessonId, slideIdx, totalSlides) {
    if (!lessonId) return;
    try {
      const data = loadProgress();
      data[lessonId] = {
        slide: slideIdx,
        total: totalSlides,
        updatedAt: Date.now()
      };
      data._lastLesson = lessonId;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function fitStage() {
    if (!stageEl || studyMode) return;
    const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stageEl.style.transform = 'scale(' + scale + ')';
  }

  function notifySlideChange() {
    listeners.forEach(function (fn) {
      try { fn(cur, slides[cur], studyMode); } catch (e) {}
    });
  }

  function updateChrome() {
    if (!chromeEl) return;
    const pct = ((cur + 1) / Math.max(1, slides.length)) * 100;
    chromeEl.querySelector('.pbar i').style.width = pct + '%';
    chromeEl.querySelector('.cnum').textContent = (cur + 1) + ' / ' + slides.length;
    chromeEl.querySelector('.ctitle').textContent = slides[cur].dataset.title || ('슬라이드 ' + (cur + 1));

    const modeBtn = chromeEl.querySelector('.mode-btn');
    if (modeBtn) {
      modeBtn.textContent = studyMode ? '슬라이드' : '복습';
    }
  }

  function buildChromeAndToc() {
    const codeText = lessonMeta ? lessonMeta.code : (document.body.dataset.code || '화학');
    chromeEl = document.createElement('div');
    chromeEl.className = 'chrome';
    chromeEl.innerHTML =
      '<div class="pbar"><i></i></div>' +
      '<a class="chrome-home" href="../index.html" title="홈">홈</a>' +
      '<span class="chrome-code">' + codeText + '</span>' +
      '<span class="ctitle" title="목차 (G)"></span>' +
      '<button class="draw-btn slide-nav-only" title="슬라이드 판서 (D)">판서</button>' +
      '<button class="mode-btn" title="슬라이드/복습 전환 (M)">복습</button>' +
      '<button class="toc-btn" title="목차 (G)">목차</button>' +
      '<button class="prev slide-nav-only" title="이전 (←)">←</button>' +
      '<span class="cnum slide-nav-only" title="목차 (G)">1 / 1</span>' +
      '<button class="next slide-nav-only" title="다음 (→)">→</button>' +
      '<button class="fs slide-nav-only" title="전체화면 (F)">⛶</button>';

    stageEl.appendChild(chromeEl);

    // TOC Modal
    tocModalEl = document.createElement('div');
    tocModalEl.className = 'toc-modal';
    const itemsHtml = slides.map(function (s, i) {
      const t = s.dataset.title || ('슬라이드 ' + (i + 1));
      return '<button class="toc-item" data-idx="' + i + '"><i>' +
        String(i + 1).padStart(2, '0') + '</i><span>' + t + '</span></button>';
    }).join('');

    tocModalEl.innerHTML =
      '<div class="toc-box">' +
        '<div class="toc-hd">' +
          '<h3>' + (lessonMeta ? lessonMeta.code + ' · ' + lessonMeta.title : '슬라이드 목차') + '</h3>' +
          '<button class="ed-btn ghost toc-close" style="height:40px;padding:0 16px;font-size:15px">닫기 (ESC)</button>' +
        '</div>' +
        '<div class="toc-grid">' + itemsHtml + '</div>' +
        '<div class="toc-foot">' +
          '<span>단축키: ←/→ 이동 · G 목차 · M 복습모드 · F 전체화면</span>' +
          '<a href="../index.html" style="color:var(--unit-ac);font-weight:900;text-decoration:none">전체 단원 메인으로 →</a>' +
        '</div>' +
      '</div>';

    stageEl.appendChild(tocModalEl);

    // Bind Chrome Buttons
    chromeEl.querySelector('.prev').addEventListener('click', function () { go(cur - 1); });
    chromeEl.querySelector('.next').addEventListener('click', function () { go(cur + 1); });
    chromeEl.querySelector('.fs').addEventListener('click', toggleFs);
    chromeEl.querySelector('.toc-btn').addEventListener('click', function () { toggleToc(); });
    chromeEl.querySelector('.ctitle').addEventListener('click', function () { toggleToc(); });
    chromeEl.querySelector('.cnum').addEventListener('click', function () { toggleToc(); });
    chromeEl.querySelector('.draw-btn').addEventListener('click', function () { setDrawMode(!drawMode); });
    chromeEl.querySelector('.mode-btn').addEventListener('click', function () { setStudyMode(!studyMode); });
    chromeEl.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () { this.blur(); });
    });

    tocModalEl.querySelector('.toc-close').addEventListener('click', function () { toggleToc(false); });
    tocModalEl.addEventListener('click', function (e) {
      if (e.target === tocModalEl) toggleToc(false);
    });
    tocModalEl.querySelectorAll('.toc-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const idx = parseInt(btn.dataset.idx, 10);
        toggleToc(false);
        go(idx);
        if (studyMode && slides[idx]) {
          slides[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  function toggleToc(force) {
    if (!tocModalEl) return;
    const show = typeof force === 'boolean' ? force : !tocModalEl.classList.contains('show');
    if (show) {
      tocModalEl.querySelectorAll('.toc-item').forEach(function (b, i) {
        b.classList.toggle('cur', i === cur);
      });
    }
    tocModalEl.classList.toggle('show', show);
  }

  function toggleFs() {
    if (!document.fullscreenElement) {
      (document.documentElement.requestFullscreen || function () {}).call(document.documentElement);
    } else {
      document.exitFullscreen();
    }
  }

  function hydrateSlidePhet(slideEl) {
    if (!slideEl) return;
    slideEl.querySelectorAll('iframe[data-phet-src]').forEach(function (fr) {
      if (!fr.getAttribute('src')) {
        fr.setAttribute('src', fr.getAttribute('data-phet-src'));
      }
    });
  }

  function bindPhetControls() {
    stageEl.querySelectorAll('[data-phet-fs]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const shell = btn.closest('.slide').querySelector('.phet-shell');
        if (!shell) return;
        if (document.fullscreenElement === shell) {
          document.exitFullscreen();
        } else if (shell.requestFullscreen) {
          shell.requestFullscreen();
        }
      });
    });
    stageEl.querySelectorAll('[data-phet-reset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const fr = btn.closest('.slide').querySelector('iframe[data-phet-src]');
        if (!fr) return;
        const url = fr.getAttribute('data-phet-src');
        fr.setAttribute('src', 'about:blank');
        setTimeout(function () { fr.setAttribute('src', url); }, 60);
      });
    });
  }

  function setStudyMode(on) {
    studyMode = !!on;
    document.body.classList.toggle('study-mode', studyMode);
    if (!studyMode) {
      fitStage();
    } else {
      setDrawMode(false);
      stageEl.style.transform = 'none';
      slides.forEach(hydrateSlidePhet);
    }
    updateChrome();
    notifySlideChange();
  }

  function pauseSlideMedia(slideEl) {
    if (!slideEl) return;
    slideEl.querySelectorAll('video').forEach(function (v) {
      try { if (!v.paused) v.pause(); } catch (e) {}
    });
    slideEl.querySelectorAll('iframe[data-yt-reset]').forEach(function (fr) {
      try {
        const s = fr.getAttribute('src');
        if (s) fr.setAttribute('src', s);
      } catch (e) {}
    });
  }

  function go(n) {
    if (!slides.length) return;
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (slides[cur] && cur !== n) {
      pauseSlideMedia(slides[cur]);
      slides[cur].classList.remove('active');
    }
    cur = n;
    slides[cur].classList.add('active');
    hydrateSlidePhet(slides[cur]);
    redrawInkForSlide();
    updateChrome();
    if (lessonMeta) saveProgress(lessonMeta.id, cur, slides.length);
    try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) {}
    notifySlideChange();
  }

  function init() {
    stageEl = document.getElementById('stage');
    if (!stageEl) return;
    slides = Array.prototype.slice.call(stageEl.querySelectorAll('.slide'));
    if (!slides.length) return;

    // Resolve lesson metadata from curriculum.js
    const lessonId = document.body.dataset.lessonId;
    if (lessonId && window.ChemData) {
      lessonMeta = window.ChemData.findLesson(lessonId);
      if (lessonMeta) {
        document.body.setAttribute('data-unit', lessonMeta.unitId);
        document.title = lessonMeta.code + ' ' + lessonMeta.title + ' · ' + window.ChemData.site.title;
      }
    }

    buildInkLayer();
    buildChromeAndToc();

    // Auto-select mobile study mode for narrow student screens unless ?mode=slide
    const params = new URLSearchParams(window.location.search);
    const forcedMode = params.get('mode');
    if (forcedMode === 'study' || (!forcedMode && window.innerWidth < 768)) {
      studyMode = true;
      document.body.classList.add('study-mode');
    } else {
      fitStage();
    }

    window.addEventListener('resize', fitStage);

    // Keyboard navigation (presenter → / Space / PageDown reveals blanks step-by-step first)
    document.addEventListener('keydown', function (e) {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].indexOf(e.target.tagName) >= 0) return;
      const k = e.key;
      if (tocModalEl && tocModalEl.classList.contains('show')) {
        if (k === 'Escape' || k === 'g' || k === 'G') { e.preventDefault(); toggleToc(false); }
        return;
      }
      if (!studyMode) {
        if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') {
          e.preventDefault();
          if (window.ChemWidgets && typeof window.ChemWidgets.revealNext === 'function') {
            if (window.ChemWidgets.revealNext(slides[cur])) return;
          }
          go(cur + 1);
        }
        else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { e.preventDefault(); go(cur - 1); }
        else if (k === 'Home') go(0);
        else if (k === 'End') go(slides.length - 1);
      }
      if (k === 'g' || k === 'G') { e.preventDefault(); toggleToc(); }
      else if (k === 'f' || k === 'F') toggleFs();
      else if (k === 'm' || k === 'M') setStudyMode(!studyMode);
      else if (!studyMode && (k === 'd' || k === 'D')) { e.preventDefault(); setDrawMode(!drawMode); }
      else if (drawMode && (e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { e.preventDefault(); undoInk(); }
      else if (drawMode && (k === 'p' || k === 'P')) { inkTool = 'pen'; updateInkUI(); }
      else if (drawMode && (k === 'h' || k === 'H')) { inkTool = 'hi'; updateInkUI(); }
      else if (drawMode && (k === 'e' || k === 'E')) { inkTool = 'eraser'; updateInkUI(); }
      else if (drawMode && (k === 'c' || k === 'C')) { clearCurSlideInk(); }
      else if (drawMode && k === 'Escape') { e.preventDefault(); setDrawMode(false); }
    });

    // Slide background click reveals next hidden blank/card on current slide (wide whiteboard target)
    stageEl.addEventListener('click', function (e) {
      if (studyMode || drawMode) return;
      if (e.target.closest('.chrome, .toc-modal, .ink-dock, button, a, input, select, textarea, canvas, video, iframe, .video-shell, .clip-bar, .phet-shell, .phet-bar, [data-blank], [data-flip-card], .has-blank')) return;
      if (window.ChemWidgets && typeof window.ChemWidgets.revealNext === 'function') {
        window.ChemWidgets.revealNext(slides[cur]);
      }
    });

    // Touch swipe in slide mode (disabled during drawing mode)
    let touchX = null;
    document.addEventListener('touchstart', function (e) {
      if (studyMode || drawMode) return;
      touchX = e.touches[0].clientX;
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (studyMode || drawMode || touchX === null) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 65) go(cur + (dx < 0 ? 1 : -1));
      touchX = null;
    });

    // Initial slide from #hash
    const hashNum = parseInt((window.location.hash || '').replace('#', ''), 10);
    const startIdx = (hashNum >= 1 && hashNum <= slides.length) ? hashNum - 1 : 0;
    slides.forEach(function (s) { s.classList.remove('active'); });
    cur = startIdx;
    go(startIdx);

    // Auto-init shared widgets & PhET controls
    bindPhetControls();
    if (studyMode) slides.forEach(hydrateSlidePhet);
    if (window.ChemWidgets && typeof window.ChemWidgets.initAll === 'function') {
      window.ChemWidgets.initAll();
    }
  }

  window.ChemDeck = {
    go: go,
    next: function () { go(cur + 1); },
    prev: function () { go(cur - 1); },
    getCurrentIndex: function () { return cur; },
    isStudyMode: function () { return studyMode; },
    setStudyMode: setStudyMode,
    isSlideActive: function (idx) { return studyMode || cur === idx; },
    onSlideChange: function (fn) { listeners.push(fn); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

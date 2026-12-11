/* ==========================================================================
   메인 포털 렌더링 & 필터·검색·학습 진도(localStorage) 컨트롤러
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'chemrxn2022_progress_v1';
  const data = window.ChemData;
  if (!data) return;

  let activeUnit = 'all';
  let readyOnly = false;
  let query = '';
  let toastTimer = null;

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch (e) { return {}; }
  }

  function showToast(msg) {
    const el = document.getElementById('portalToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function renderHeaderStats() {
    const all = data.getAllLessons();
    const readyCount = all.filter(function (l) { return l.status === 'ready'; }).length;
    const pill = document.getElementById('progressPill');
    if (pill) {
      pill.textContent = readyCount + ' / ' + all.length;
    }
  }

  function renderSpotlight() {
    const box = document.getElementById('heroSpotlight');
    if (!box) return;

    const progress = loadProgress();
    const all = data.getAllLessons();
    let target = null;
    let isResume = false;
    let resumeSlide = 0;

    if (progress._lastLesson) {
      const found = data.findLesson(progress._lastLesson);
      if (found && found.status === 'ready') {
        target = found;
        isResume = true;
        resumeSlide = (progress[found.id] && progress[found.id].slide) || 0;
      }
    }
    if (!target) {
      target = all.find(function (l) { return l.featured && l.status === 'ready'; })
        || all.find(function (l) { return l.status === 'ready'; });
    }
    if (!target) return;

    const hash = isResume ? ('#' + (resumeSlide + 1)) : '';
    const slideBadge = isResume
      ? '최근 수업 · ' + (resumeSlide + 1) + '/' + (target.slides || 1)
      : target.code;

    box.innerHTML =
      '<div class="spot-top">' +
        '<span class="spot-tag ' + (isResume ? 'resume' : '') + '">' + slideBadge + '</span>' +
        '<span style="font-size:13px;font-weight:800;color:var(--ink-muted)">' + target.standards.join(' ') + '</span>' +
      '</div>' +
      '<h2>' + target.title + '</h2>' +
      '<div class="spot-actions">' +
        '<a class="spot-btn" href="' + target.path + hash + '">' + (isResume ? '이어서 열기 →' : '수업 열기 →') + '</a>' +
        '<a class="spot-btn sub" href="' + target.path + '?mode=study">복습</a>' +
      '</div>';
  }

  function renderUnitTabs() {
    const wrap = document.getElementById('unitTabs');
    if (!wrap) return;

    let html = '<button class="utab on" data-u="all" style="--tc:#FF5A1F">전체 단원</button>';
    data.units.forEach(function (u) {
      html += '<button class="utab" data-u="' + u.id + '" style="--tc:' + u.color + '">' +
        '<span class="dot"></span>' + u.roman + '. ' + u.title +
      '</button>';
    });
    wrap.innerHTML = html;

    wrap.querySelectorAll('.utab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeUnit = btn.dataset.u;
        wrap.querySelectorAll('.utab').forEach(function (b) { b.classList.toggle('on', b === btn); });
        renderUnits();
        renderPhetHub();
      });
    });
  }

  function matchesQuery(lesson, unit) {
    if (!query) return true;
    const hay = [
      unit.roman, unit.title, lesson.code, lesson.title, lesson.subtitle,
      lesson.standards.join(' '), lesson.tags.join(' ')
    ].join(' ').toLowerCase();
    return hay.indexOf(query) >= 0;
  }

  function renderUnits() {
    const container = document.getElementById('unitsWrap');
    if (!container) return;

    const progress = loadProgress();
    const sections = [];

    data.units.forEach(function (u) {
      if (activeUnit !== 'all' && activeUnit !== u.id) return;

      const filtered = u.lessons.filter(function (l) {
        if (readyOnly && l.status !== 'ready') return false;
        return matchesQuery(l, u);
      });
      if (!filtered.length) return;

      const readyInUnit = u.lessons.filter(function (l) { return l.status === 'ready'; }).length;

      const cardsHtml = filtered.map(function (l) {
        const isReady = l.status === 'ready';
        const visited = progress[l.id];
        const statusHtml = isReady
          ? '<span class="lstatus ready">' + (visited ? (visited.slide + 1) + '/' + visited.total + 'p' : l.slides + 'p') + '</span>'
          : '<span class="lstatus planned">준비 중</span>';

        const tagsHtml = l.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
        const btnsHtml = isReady
          ? '<div class="lbtns">' +
              '<a class="lbtn study" href="' + l.path + '?mode=study">복습</a>' +
              '<a class="lbtn" href="' + l.path + '">열기 →</a>' +
            '</div>'
          : '<div class="lbtns">' +
              '<button class="lbtn disabled" data-planned="' + l.code + ' ' + l.title + '">준비 중</button>' +
            '</div>';

        return '<article class="lcard ' + (isReady ? 'ready' : 'planned') + '">' +
          '<div class="lcard-top">' +
            '<span class="lcode">' + l.code + '</span>' +
            statusHtml +
          '</div>' +
          '<h3>' + l.title + '</h3>' +
          '<div class="ltags">' + tagsHtml + '</div>' +
          '<div class="lcard-foot">' +
            '<span class="lstd">' + l.standards.join(' ') + '</span>' +
            btnsHtml +
          '</div>' +
        '</article>';
      }).join('');

      const wbHtml = '';

      sections.push(
        '<section class="unit-section" data-unit-id="' + u.id + '" style="--uc:' + u.color + ';--usoft:' + u.soft + '">' +
          '<div class="unit-hd">' +
            '<div class="unit-hd-left">' +
              '<div class="unit-roman">' + u.roman + '</div>' +
              '<h2>' + u.title + '</h2>' +
            '</div>' +
            '<span class="unit-count">' + readyInUnit + ' / ' + u.lessons.length + '</span>' +
          '</div>' +
          '<div class="lesson-grid">' + cardsHtml + '</div>' +
          wbHtml +
        '</section>'
      );
    });

    if (!sections.length) {
      container.innerHTML = '<div class="empty-state">조건에 맞는 차시가 없습니다. 검색어나 필터를 초기화해 보세요.</div>';
      return;
    }

    container.innerHTML = sections.join('');

    container.querySelectorAll('[data-planned]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showToast(btn.dataset.planned + ' — 준비 중');
      });
    });
  }

  function openPhetModal(sim) {
    const modal = document.getElementById('phetModal');
    const iframe = document.getElementById('phetModalIframe');
    const unitEl = document.getElementById('phetModalUnit');
    const nameEl = document.getElementById('phetModalName');
    const extEl = document.getElementById('phetModalExt');
    if (!modal || !iframe) return;
    if (unitEl) {
      unitEl.textContent = sim.unitLabel;
      unitEl.style.background = sim.color;
    }
    if (nameEl) nameEl.textContent = sim.title;
    if (extEl) extEl.href = sim.url;
    iframe.src = sim.url;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closePhetModal() {
    const modal = document.getElementById('phetModal');
    const iframe = document.getElementById('phetModalIframe');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (iframe) iframe.src = 'about:blank';
    document.body.style.overflow = '';
  }

  function renderPhetHub() {
    const hub = document.getElementById('phetHub');
    const sims = data.phetSims || [];
    if (!hub || !sims.length) return;

    const filtered = sims.filter(function (s) {
      if (activeUnit !== 'all' && activeUnit !== 'up' && s.unitId !== activeUnit) return false;
      if (!query) return true;
      return (s.unitLabel + ' ' + s.title + ' ' + s.desc).toLowerCase().indexOf(query) >= 0;
    });

    if (!filtered.length) {
      hub.innerHTML = '';
      return;
    }

    const cards = filtered.map(function (s) {
      return '<article class="phet-card" style="--pc:' + s.color + '">' +
        '<div class="phet-card-top">' +
          '<span class="phet-unit-chip">' + s.unitLabel + '</span>' +
          '<span class="phet-ko-tag">한국어 HTML5</span>' +
        '</div>' +
        '<h3>' + s.title + '</h3>' +
        '<p>' + s.desc + '</p>' +
        '<div class="phet-card-foot">' +
          '<button type="button" class="lbtn" data-phet-open="' + s.slug + '">바로 실행 →</button>' +
          '<a class="lbtn study" href="' + s.url + '" target="_blank" rel="noopener">새 탭</a>' +
        '</div>' +
      '</article>';
    }).join('');

    hub.innerHTML =
      '<div class="unit-hd">' +
        '<div class="unit-hd-left">' +
          '<div class="unit-roman" style="background:#141414;color:#D9FF00;font-size:18px">PhET</div>' +
          '<div><h2>PhET 한국어 가상 실험실</h2><p class="unit-summary">각 차시 슬라이드 내부에도 자동 탑재되어 있으며, 여기서 바로 전체화면 실행할 수 있습니다. (CC-BY 4.0)</p></div>' +
        '</div>' +
        '<span class="unit-count" style="background:#D9FF00;color:#141414">' + filtered.length + '종</span>' +
      '</div>' +
      '<div class="phet-grid">' + cards + '</div>';

    hub.querySelectorAll('[data-phet-open]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const sim = sims.find(function (x) { return x.slug === btn.dataset.phetOpen; });
        if (sim) openPhetModal(sim);
      });
    });
  }

  function init() {
    renderHeaderStats();
    renderSpotlight();
    renderUnitTabs();
    renderUnits();
    renderPhetHub();

    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        query = searchInput.value.trim().toLowerCase();
        renderUnits();
        renderPhetHub();
      });
    }

    const readyCheck = document.getElementById('readyOnlyCheck');
    if (readyCheck) {
      readyCheck.addEventListener('change', function () {
        readyOnly = readyCheck.checked;
        renderUnits();
      });
    }

    const modal = document.getElementById('phetModal');
    const closeBtn = document.getElementById('phetModalClose');
    const fsBtn = document.getElementById('phetModalFs');
    if (closeBtn) closeBtn.addEventListener('click', closePhetModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closePhetModal();
      });
    }
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        const frame = document.getElementById('phetModalFrame');
        if (!frame) return;
        if (document.fullscreenElement === frame) document.exitFullscreen();
        else if (frame.requestFullscreen) frame.requestFullscreen();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closePhetModal();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

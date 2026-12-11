/* ==========================================================================
   공통 인터랙티브 위젯 라이브러리 (ChemWidgets)
   1. ChatStepper     : [data-chat-stepper] 카톡형 순차 대화 팝업
   2. FlipCards       : [data-flip-card] & [data-flip-all] 블러 해제 카드
   3. BlankReveal     : [data-blank] & [data-blank-all] 본문 빈칸 클릭 공개
   4. QuizWidget      : [data-quiz] 즉석 채점 + 해설
   5. createManagedLoop(slideIdx, drawFn) : 비활성 슬라이드/탭 자동 절전 rAF 루프
   ========================================================================== */

(function () {
  /* 1. Chat Stepper */
  function initChatSteppers() {
    document.querySelectorAll('[data-chat-stepper]').forEach(function (wrap) {
      const rows = Array.prototype.slice.call(wrap.querySelectorAll('.crow'));
      const btn = wrap.querySelector('[data-chat-next]');
      if (!rows.length || !btn) return;

      let shown = rows.filter(function (r) { return r.classList.contains('show'); }).length;
      if (shown === 0) {
        rows[0].classList.add('show');
        shown = 1;
      }

      const doneLabel = btn.dataset.doneLabel || '다음 슬라이드로 이동 →';
      const nextTarget = btn.dataset.nextSlide;

      function syncBtn() {
        btn.textContent = shown < rows.length
          ? '다음 대화 보기 (' + shown + '/' + rows.length + ') ↓'
          : doneLabel;
      }
      syncBtn();

      btn.addEventListener('click', function () {
        if (shown < rows.length) {
          rows[shown].classList.add('show');
          rows[shown].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          shown++;
          syncBtn();
        } else if (nextTarget !== undefined && window.ChemDeck) {
          window.ChemDeck.go(parseInt(nextTarget, 10));
        } else if (window.ChemDeck) {
          window.ChemDeck.next();
        }
      });
    });
  }

  /* 2. Flip Cards */
  function initFlipCards() {
    document.querySelectorAll('[data-flip-card]').forEach(function (card) {
      card.addEventListener('click', function (e) {
        e.stopPropagation();
        card.classList.toggle('open');
      });
    });

    document.querySelectorAll('[data-flip-all]').forEach(function (btn) {
      const scope = btn.closest('.slide') || document;
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const cards = scope.querySelectorAll('[data-flip-card]');
        const anyClosed = Array.prototype.some.call(cards, function (c) {
          return !c.classList.contains('open');
        });
        cards.forEach(function (c) { c.classList.toggle('open', anyClosed); });
      });
    });
  }

  /* 3. Inline Blanks + Card-Wide Click Targets */
  function initBlanks() {
    document.querySelectorAll('[data-blank]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        el.classList.toggle('open');
      });
    });

    // Make parent cards / side panels clickable anywhere to reveal their blanks
    const seen = new Set();
    document.querySelectorAll('[data-blank]').forEach(function (el) {
      const box = el.closest('.ed-card, .photo-side, .ccase, .fchip');
      if (!box || seen.has(box) || box.hasAttribute('data-flip-card')) return;
      seen.add(box);
      box.classList.add('has-blank');
      box.addEventListener('click', function (e) {
        if (e.target.closest('button, a, input, select, textarea, canvas, [data-blank], [data-flip-card]')) return;
        const blanks = box.querySelectorAll('[data-blank]');
        const nextClosed = Array.prototype.find.call(blanks, function (b) {
          return !b.classList.contains('open');
        });
        if (nextClosed) {
          nextClosed.classList.add('open');
        } else {
          blanks.forEach(function (b) { b.classList.remove('open'); });
        }
      });
    });

    document.querySelectorAll('[data-blank-all]').forEach(function (btn) {
      const scope = btn.closest('.slide') || document;
      const mode = btn.dataset.blankAll; // 'open' | 'close' | 'toggle'
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const blanks = scope.querySelectorAll('[data-blank]');
        let openState = mode === 'open';
        if (mode === 'toggle' || !mode) {
          openState = Array.prototype.some.call(blanks, function (b) {
            return !b.classList.contains('open');
          });
        }
        blanks.forEach(function (b) { b.classList.toggle('open', openState); });
      });
    });
  }

  /* Step-reveal next hidden item on a slide (for presenter → / Space / slide tap) */
  function revealNext(slideEl) {
    if (!slideEl) return false;
    const target = slideEl.querySelector('[data-flip-card]:not(.open), [data-blank]:not(.open)');
    if (!target) return false;
    target.classList.add('open');
    return true;
  }

  /* 4. Quiz Widget */
  function initQuizzes() {
    document.querySelectorAll('[data-quiz]').forEach(function (quiz) {
      const opts = quiz.querySelectorAll('.quiz-opt');
      const fb = quiz.querySelector('.quiz-feedback');
      opts.forEach(function (opt) {
        opt.addEventListener('click', function () {
          opts.forEach(function (o) { o.classList.remove('is-correct', 'is-wrong'); });
          const isOk = opt.dataset.correct === 'true';
          opt.classList.add(isOk ? 'is-correct' : 'is-wrong');
          if (fb) {
            fb.classList.remove('ok', 'err');
            fb.classList.add(isOk ? 'ok' : 'err');
            fb.innerHTML = (isOk ? '정답 · ' : '다시 확인 · ') + (opt.dataset.explain || (isOk ? '정답입니다.' : '다시 한 번 생각해 보세요.'));
          }
        });
      });

      const qOpts = quiz.querySelectorAll('.q-opt');
      const qFb = quiz.querySelector('.q-feedback');
      const ansIdx = quiz.dataset.answer;
      qOpts.forEach(function (opt) {
        opt.addEventListener('click', function (e) {
          e.stopPropagation();
          qOpts.forEach(function (o) { o.classList.remove('correct', 'wrong'); });
          const isOk = String(opt.dataset.opt) === String(ansIdx);
          opt.classList.add(isOk ? 'correct' : 'wrong');
          if (!isOk && ansIdx !== undefined) {
            const rightBtn = quiz.querySelector('.q-opt[data-opt="' + ansIdx + '"]');
            if (rightBtn) rightBtn.classList.add('correct');
          }
          if (qFb) qFb.classList.add('show');
        });
      });
    });
  }

  /* 4b. O/X Check Widget */
  function initOX() {
    document.querySelectorAll('.ox-item[data-ox]').forEach(function (item) {
      if (item.dataset.oxBound) return;
      item.dataset.oxBound = '1';
      const ans = item.dataset.ox;
      const fb = item.querySelector('.ox-fb');
      item.querySelectorAll('.ox-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          item.querySelectorAll('.ox-btn').forEach(function (b) { b.classList.remove('ok', 'no'); });
          const right = btn.dataset.pick === ans;
          btn.classList.add(right ? 'ok' : 'no');
          if (fb) fb.textContent = right ? (item.dataset.ok || '정답입니다.') : (item.dataset.no || '다시 확인해 보세요.');
        });
      });
    });
  }

  /* 5. Managed Canvas Animation Loop (Power & FPS Optimization)
     Automatically pauses requestAnimationFrame when slide is inactive or tab hidden. */
  function createManagedLoop(slideIndex, tickFn) {
    let rafId = null;
    let frame = 0;

    function shouldRun() {
      if (document.hidden) return false;
      if (window.ChemDeck && typeof window.ChemDeck.isSlideActive === 'function') {
        return window.ChemDeck.isSlideActive(slideIndex);
      }
      return true;
    }

    function step() {
      if (!shouldRun()) {
        rafId = null;
        return;
      }
      frame++;
      tickFn(frame);
      rafId = requestAnimationFrame(step);
    }

    function sync() {
      if (shouldRun() && rafId === null) {
        rafId = requestAnimationFrame(step);
      } else if (!shouldRun() && rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    document.addEventListener('visibilitychange', sync);
    if (window.ChemDeck && typeof window.ChemDeck.onSlideChange === 'function') {
      window.ChemDeck.onSlideChange(sync);
    }
    sync();

    return {
      sync: sync,
      stop: function () {
        if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      }
    };
  }

  function initDrillExp() {
    document.querySelectorAll('.drill-exp-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const box = btn.closest('.drill-exp-box');
        if (!box) return;
        const open = box.classList.toggle('open');
        const arrow = btn.querySelector('.exp-arrow');
        if (arrow) arrow.textContent = open ? '▲' : '▼';
      });
    });
  }

  function initMediaLightbox() {
    if (document.getElementById('chemLightbox')) return;
    const lb = document.createElement('div');
    lb.id = 'chemLightbox';
    lb.className = 'chem-lightbox';
    lb.setAttribute('hidden', '');
    lb.innerHTML =
      '<div class="chem-lb-inner">' +
        '<button type="button" class="chem-lb-close" aria-label="닫기">✕ 닫기 (ESC)</button>' +
        '<img class="chem-lb-img" alt="" />' +
        '<div class="chem-lb-bar"><span class="chem-lb-src"></span><span class="chem-lb-cap"></span></div>' +
      '</div>';
    document.body.appendChild(lb);

    const imgEl = lb.querySelector('.chem-lb-img');
    const srcEl = lb.querySelector('.chem-lb-src');
    const capEl = lb.querySelector('.chem-lb-cap');
    const closeBtn = lb.querySelector('.chem-lb-close');

    function close() { lb.setAttribute('hidden', ''); }
    function open(src, cap, pub) {
      imgEl.src = src;
      imgEl.alt = cap || '교과서 시각 자료';
      srcEl.textContent = pub || '교과서 자료';
      srcEl.style.display = pub ? 'inline-flex' : 'none';
      capEl.textContent = cap || '';
      lb.removeAttribute('hidden');
    }

    closeBtn.addEventListener('click', function (e) { e.stopPropagation(); close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hasAttribute('hidden')) {
        e.stopPropagation();
        close();
      }
    }, true);

    document.querySelectorAll('[data-zoom]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        const img = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (!img || !img.src) return;
        const cap = el.dataset.caption || img.alt || '';
        const pub = el.dataset.source || '';
        open(img.src, cap, pub);
      });
    });
  }

  window.ChemWidgets = {
    initAll: function () {
      initChatSteppers();
      initFlipCards();
      initBlanks();
      initQuizzes();
      initOX();
      initDrillExp();
      initMediaLightbox();
    },
    revealNext: revealNext,
    createManagedLoop: createManagedLoop
  };
})();

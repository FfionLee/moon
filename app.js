/* ==========================================================================
   SELENE — Interactive Lunar Experience
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Subtle Starfield Background
     ------------------------------------------------------------------------ */
  function initStarfield() {
    const canvas = document.getElementById('starfield-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(160, Math.floor((canvas.width * canvas.height) / 11000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        alpha: Math.random() * 0.65 + 0.2,
        speed: Math.random() * 0.008 + 0.002,
        phase: Math.random() * Math.PI * 2
      }));
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        const twinkle = prefersReducedMotion ? 0 : Math.sin(time * s.speed + s.phase) * 0.25;
        const a = Math.max(0.1, Math.min(0.95, s.alpha + twinkle));
        ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    window.addEventListener('resize', resize);
    resize();
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation
     ------------------------------------------------------------------------ */
  function initNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Overview Tabs
     ------------------------------------------------------------------------ */
  function initOverviewTabs() {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const isSelected = t === tab;
          t.classList.toggle('active', isSelected);
          t.setAttribute('aria-selected', String(isSelected));
        });
        panels.forEach((panel) => {
          const isMatch = panel.id === `panel-${target}`;
          panel.classList.toggle('active', isMatch);
          panel.hidden = !isMatch;
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Internal Structure Interactive Diagram
     ------------------------------------------------------------------------ */
  function initStructureDiagram() {
    const detailCard = document.getElementById('layer-detail-card');
    const buttons = document.querySelectorAll('[data-layer-btn]');
    const rings = document.querySelectorAll('.layer-ring');
    if (!detailCard) return;

    function selectLayer(key) {
      const layer = LUNAR_LAYERS[key];
      if (!layer) return;

      buttons.forEach((btn) => btn.classList.toggle('active', btn.dataset.layerBtn === key));
      rings.forEach((ring) => ring.classList.toggle('selected', ring.dataset.layer === key));

      const badgeClass = layer.status === 'fact' ? 'badge-fact' : 'badge-theory';
      detailCard.innerHTML = `
        <div class="card-top">
          <h3>${layer.name}</h3>
          <span class="badge ${badgeClass}">${layer.statusLabel}</span>
        </div>
        <p><strong>Depth / Size:</strong> ${layer.depth}</p>
        <p>${layer.description}</p>
      `;
    }

    buttons.forEach((btn) => btn.addEventListener('click', () => selectLayer(btn.dataset.layerBtn)));
    rings.forEach((ring) => ring.addEventListener('click', () => selectLayer(ring.dataset.layer)));
    selectLayer('crust');
  }

  /* ------------------------------------------------------------------------
     5. Interactive Lunar Phase Explorer
     ------------------------------------------------------------------------ */
  function initPhaseExplorer() {
    const canvas = document.getElementById('phase-canvas');
    const infoEl = document.getElementById('phase-info');
    const slider = document.getElementById('phase-slider');
    const btnContainer = document.getElementById('phase-buttons');
    if (!canvas || !infoEl || !slider || !btnContainer) return;

    const ctx = canvas.getContext('2d');

    LUNAR_PHASES.forEach((phase, index) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.textContent = phase.name;
      btn.dataset.phaseIdx = String(index);
      btn.addEventListener('click', () => renderPhase(index));
      btnContainer.appendChild(btn);
    });

    function drawMoonPhase(phaseIndex) {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = 74;

      ctx.clearRect(0, 0, w, h);

      // Base dark disc
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = '#0f172a';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Calculate illuminated geometry (0 = New, 4 = Full)
      const phaseAngle = (phaseIndex / 8) * Math.PI * 2;
      const cosA = Math.cos(phaseAngle); // 1 at New, -1 at Full
      const isWaxing = phaseIndex > 0 && phaseIndex < 4;
      const isFull = phaseIndex === 4;
      const isNew = phaseIndex === 0;

      if (!isNew) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();

        // Lit base
        ctx.fillStyle = '#e2e8f0';
        if (isFull) {
          ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
        } else {
          // Right half lit for waxing, left half lit for waning
          ctx.beginPath();
          if (isWaxing) {
            ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2, false);
          } else {
            ctx.arc(cx, cy, r, Math.PI / 2, (Math.PI * 3) / 2, false);
          }
          ctx.fill();

          // Terminator ellipse
          ctx.beginPath();
          const rx = Math.abs(cosA) * r;
          ctx.ellipse(cx, cy, rx, r, 0, 0, Math.PI * 2);
          // Crescent: cover with dark; Gibbous: add light
          ctx.fillStyle = cosA > 0 ? '#0f172a' : '#e2e8f0';
          ctx.fill();
        }

        // Subtle surface texture on lit side
        ctx.fillStyle = 'rgba(100, 116, 139, 0.22)';
        ctx.beginPath();
        ctx.arc(cx - 18, cy - 12, 22, 0, Math.PI * 2);
        ctx.arc(cx + 16, cy + 14, 18, 0, Math.PI * 2);
        ctx.arc(cx + 22, cy - 20, 12, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    function renderPhase(index) {
      const phase = LUNAR_PHASES[index];
      slider.value = String(index);
      btnContainer.querySelectorAll('.chip').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.phaseIdx) === index);
      });

      drawMoonPhase(index);

      infoEl.innerHTML = `
        <h3>${phase.name} <span style="color: var(--accent-cyan); font-size: 0.95rem;">(${phase.illumination} illuminated)</span></h3>
        <p><strong>Sun–Earth–Moon Geometry:</strong> ${phase.geometry}</p>
        <p><strong>Best Viewing:</strong> ${phase.viewing}</p>
      `;
    }

    slider.addEventListener('input', (e) => renderPhase(Number(e.target.value)));
    renderPhase(4); // Start on Full Moon
  }

  /* ------------------------------------------------------------------------
     6. Earth–Moon Orbital Lab Animation
     ------------------------------------------------------------------------ */
  function initOrbitLab() {
    const canvas = document.getElementById('orbit-canvas');
    const playPauseBtn = document.getElementById('orbit-play-pause');
    const resetBtn = document.getElementById('orbit-reset');
    const speedSlider = document.getElementById('orbit-speed');
    const speedVal = document.getElementById('orbit-speed-val');
    const labelsToggle = document.getElementById('orbit-labels');
    const barycenterToggle = document.getElementById('orbit-barycenter');
    const dayReadout = document.getElementById('orbit-day-readout');
    const phaseReadout = document.getElementById('orbit-phase-readout');

    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let isPlaying = !prefersReducedMotion;
    let speed = 1.0;
    let angle = 0; // 0 = Full Moon (Moon on right, Sun on left)
    let lastTime = performance.now();

    function syncPlayBtn() {
      playPauseBtn.textContent = isPlaying ? 'Pause' : 'Play';
      playPauseBtn.setAttribute('aria-pressed', String(isPlaying));
    }
    syncPlayBtn();

    playPauseBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      syncPlayBtn();
    });

    resetBtn.addEventListener('click', () => {
      angle = 0;
      speed = 1.0;
      speedSlider.value = '1';
      speedVal.textContent = '1.0x';
      drawScene();
    });

    speedSlider.addEventListener('input', (e) => {
      speed = Number(e.target.value);
      speedVal.textContent = `${speed.toFixed(2).replace(/\.00$/, '.0')}x`;
    });

    function getPhaseName(rad) {
      // Sun is on the left. rad = 0 -> Moon on right -> Full Moon.
      // Normalize so 0 = New Moon (left), PI = Full Moon (right)
      const norm = ((rad + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const idx = Math.round((norm / (Math.PI * 2)) * 8) % 8;
      return LUNAR_PHASES[idx].name;
    }

    function drawScene() {
      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2 + 20;
      const cy = h / 2;

      const earthOrbitR = 20; // Exaggerated barycenter wobble for visibility
      const moonOrbitR = 158;
      const earthR = 34;
      const moonR = 14;

      ctx.clearRect(0, 0, w, h);

      // Subtle background sunlight rays from left
      const sunGrad = ctx.createLinearGradient(0, 0, 140, 0);
      sunGrad.addColorStop(0, 'rgba(251, 191, 36, 0.16)');
      sunGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, 140, h);

      if (labelsToggle.checked) {
        ctx.fillStyle = '#fde68a';
        ctx.font = '600 12px Inter, sans-serif';
        ctx.fillText('SUNLIGHT ⟶', 16, 28);
      }

      // Moon's orbital path
      ctx.beginPath();
      ctx.arc(cx, cy, moonOrbitR, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.setLineDash([5, 5]);
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Earth's barycenter orbit path
      if (barycenterToggle.checked) {
        ctx.beginPath();
        ctx.arc(cx, cy, earthOrbitR, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.32)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Positions (Earth and Moon are on opposite sides of the barycenter)
      const earthX = cx - Math.cos(angle) * earthOrbitR;
      const earthY = cy - Math.sin(angle) * earthOrbitR;
      const moonX = cx + Math.cos(angle) * moonOrbitR;
      const moonY = cy + Math.sin(angle) * moonOrbitR;

      // Connecting gravity line
      ctx.beginPath();
      ctx.moveTo(earthX, earthY);
      ctx.lineTo(moonX, moonY);
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.25)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Draw Earth
      ctx.save();
      ctx.beginPath();
      ctx.arc(earthX, earthY, earthR, 0, Math.PI * 2);
      const earthGrad = ctx.createRadialGradient(earthX - 10, earthY - 8, 4, earthX, earthY, earthR);
      earthGrad.addColorStop(0, '#60a5fa');
      earthGrad.addColorStop(0.55, '#1d4ed8');
      earthGrad.addColorStop(1, '#0f172a');
      ctx.fillStyle = earthGrad;
      ctx.fill();

      // Night shadow on right half of Earth
      ctx.clip();
      ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
      ctx.fillRect(earthX, earthY - earthR, earthR, earthR * 2);
      ctx.restore();

      // Draw Barycenter crosshair
      if (barycenterToggle.checked) {
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy);
        ctx.lineTo(cx + 6, cy);
        ctx.moveTo(cx, cy - 6);
        ctx.lineTo(cx, cy + 6);
        ctx.stroke();
      }

      // Draw Moon
      ctx.save();
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fillStyle = '#e2e8f0';
      ctx.fill();

      // Night shadow on right half of Moon (since sunlight comes from left)
      ctx.clip();
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.fillRect(moonX, moonY - moonR, moonR, moonR * 2);
      ctx.restore();

      // Tidal lock marker (always faces Earth)
      const lockAngle = Math.atan2(earthY - moonY, earthX - moonX);
      const markerX = moonX + Math.cos(lockAngle) * (moonR - 2);
      const markerY = moonY + Math.sin(lockAngle) * (moonR - 2);
      ctx.beginPath();
      ctx.arc(markerX, markerY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();

      // Labels
      if (labelsToggle.checked) {
        ctx.font = '600 12px Inter, sans-serif';
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText('Earth', earthX - 16, earthY + earthR + 18);
        ctx.fillText('Moon', moonX - 16, moonY + moonR + 18);
        if (barycenterToggle.checked) {
          ctx.fillStyle = '#fde68a';
          ctx.fillText('Barycenter', cx + 10, cy - 10);
        }
      }

      // Update live readouts
      const normAngle = ((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const day = (normAngle / (Math.PI * 2)) * 27.3;
      dayReadout.textContent = `Day ${day.toFixed(1)} / 27.3`;
      phaseReadout.textContent = getPhaseName(angle);
    }

    function loop(now) {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      if (isPlaying) {
        angle += dt * 0.65 * speed; // Counter-clockwise viewed from North Pole
      }
      drawScene();
      requestAnimationFrame(loop);
    }

    drawScene();
    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     7. Lunar Missions Filterable Gallery (Compact + Expandable)
     ------------------------------------------------------------------------ */
  function initMissions() {
    const grid = document.getElementById('missions-grid');
    const filterBtns = document.querySelectorAll('[data-mission-filter]');
    if (!grid) return;

    function render(filter) {
      const items = LUNAR_MISSIONS.filter((m) => {
        if (filter === 'all') return true;
        if (filter === 'crewed' || filter === 'robotic') return m.type === filter;
        return m.agency === filter;
      });

      grid.innerHTML = items
        .map(
          (m, idx) => `
          <article class="card mission-card">
            <div class="mission-meta">
              <span class="mission-year">${m.year}</span>
              <span class="badge badge-agency">${m.agency}</span>
              <span class="badge ${m.type === 'crewed' ? 'badge-fact' : 'badge-theory'}">${m.type}</span>
            </div>
            <h3>${m.name}</h3>
            <p class="mission-headline">${m.headline}</p>
            <p class="mission-details" id="mission-detail-${idx}" hidden>${m.details}</p>
            <button type="button" class="mission-more-btn" aria-expanded="false" aria-controls="mission-detail-${idx}">
              More info +
            </button>
          </article>
        `
        )
        .join('');

      grid.querySelectorAll('.mission-more-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const detailEl = document.getElementById(btn.getAttribute('aria-controls'));
          const expanded = btn.getAttribute('aria-expanded') === 'true';
          btn.setAttribute('aria-expanded', String(!expanded));
          detailEl.hidden = expanded;
          btn.textContent = expanded ? 'More info +' : 'Less info −';
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.missionFilter);
      });
    });

    render('all');
  }

  /* ------------------------------------------------------------------------
     8. Easy-to-Read Vertical Interactive Timeline
     ------------------------------------------------------------------------ */
  function initTimeline() {
    const list = document.getElementById('timeline-list');
    const filterBtns = document.querySelectorAll('[data-timeline-filter]');
    if (!list) return;

    function render(filter) {
      const items = TIMELINE_EVENTS.filter((ev) => filter === 'all' || ev.category === filter);

      list.innerHTML = items
        .map((ev, i) => {
          const badgeClass = ev.status === 'fact' ? 'badge-fact' : 'badge-theory';
          const badgeLabel = ev.status === 'fact' ? 'Established Fact' : 'Scientific Theory';
          return `
            <article class="vtimeline-item ${i === 0 ? 'active' : ''}" tabindex="0">
              <div class="vtimeline-top">
                <div>
                  <span class="vtimeline-year-pill">${ev.year}</span>
                  <span class="badge badge-agency" style="margin-left: 6px;">${ev.category}</span>
                </div>
                <span class="badge ${badgeClass}">${badgeLabel}</span>
              </div>
              <h3>${ev.title}</h3>
              <p class="vtimeline-desc">${ev.description}</p>
            </article>
          `;
        })
        .join('');

      const cards = list.querySelectorAll('.vtimeline-item');
      cards.forEach((card) => {
        const activate = () => {
          cards.forEach((c) => c.classList.remove('active'));
          card.classList.add('active');
        };
        card.addEventListener('click', activate);
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            activate();
          }
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.timelineFilter);
      });
    });

    render('all');
  }

  /* ------------------------------------------------------------------------
     9. Interactive Surprising Moon Facts
     ------------------------------------------------------------------------ */
  function initFacts() {
    const grid = document.getElementById('facts-grid');
    const surpriseBtn = document.getElementById('fact-surprise-btn');
    const toggleAllBtn = document.getElementById('fact-toggle-all');
    if (!grid) return;

    let allExpanded = false;

    grid.innerHTML = MOON_FACTS.map(
      (f, idx) => `
      <article class="card fact-card" tabindex="0" role="button" aria-expanded="false" data-fact-idx="${idx}">
        <div class="fact-stat-row">
          <div class="fact-stat-wrap">
            <span class="fact-icon" aria-hidden="true">${f.icon}</span>
            <span class="fact-stat">${f.stat}</span>
          </div>
          <span class="badge ${f.status === 'fact' ? 'badge-fact' : 'badge-theory'}">
            ${f.status === 'fact' ? 'Fact' : 'Theory'}
          </span>
        </div>
        <h3>${f.title}</h3>
        <p class="fact-teaser">${f.teaser}</p>
        <p class="fact-body" hidden>${f.text}</p>
        <span class="fact-toggle-hint">Tap to reveal why +</span>
      </article>
    `
    ).join('');

    const cards = Array.from(grid.querySelectorAll('.fact-card'));

    function setCardState(card, open) {
      card.setAttribute('aria-expanded', String(open));
      card.querySelector('.fact-body').hidden = !open;
      card.querySelector('.fact-toggle-hint').textContent = open ? 'Hide details −' : 'Tap to reveal why +';
    }

    cards.forEach((card) => {
      const toggle = () => {
        const isOpen = card.getAttribute('aria-expanded') === 'true';
        setCardState(card, !isOpen);
      };
      card.addEventListener('click', toggle);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    if (surpriseBtn) {
      surpriseBtn.addEventListener('click', () => {
        cards.forEach((c) => c.classList.remove('spotlight'));
        const pick = cards[Math.floor(Math.random() * cards.length)];
        setCardState(pick, true);
        pick.classList.add('spotlight');
        pick.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'center' });
      });
    }

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', () => {
        allExpanded = !allExpanded;
        cards.forEach((c) => setCardState(c, allExpanded));
        toggleAllBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
      });
    }
  }

  /* ------------------------------------------------------------------------
     10. Interactive Lunar Quiz
     ------------------------------------------------------------------------ */
  function initQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    let current = 0;
    let score = 0;
    let answered = false;

    function getRank(s, total) {
      const pct = s / total;
      if (pct === 1) return 'Chief Lunar Scientist';
      if (pct >= 0.75) return 'Apollo Mission Specialist';
      if (pct >= 0.5) return 'Orbital Navigator';
      return 'Curious Stargazer';
    }

    function renderQuestion() {
      if (current >= QUIZ_QUESTIONS.length) {
        const rank = getRank(score, QUIZ_QUESTIONS.length);
        container.innerHTML = `
          <div class="quiz-score-summary">
            <span class="badge badge-fact">Quiz Complete</span>
            <div class="quiz-score-big">${score} / ${QUIZ_QUESTIONS.length}</div>
            <h3>Rank: ${rank}</h3>
            <p style="color: var(--text-secondary); margin-bottom: 22px;">
              You answered ${score} out of ${QUIZ_QUESTIONS.length} lunar science questions correctly.
            </p>
            <button type="button" class="btn btn-primary" id="quiz-restart">Retake Quiz</button>
          </div>
        `;
        document.getElementById('quiz-restart').addEventListener('click', () => {
          current = 0;
          score = 0;
          answered = false;
          renderQuestion();
        });
        return;
      }

      const q = QUIZ_QUESTIONS[current];
      const progress = ((current + 1) / QUIZ_QUESTIONS.length) * 100;
      answered = false;

      container.innerHTML = `
        <div class="quiz-progress">
          <span>Question ${current + 1} of ${QUIZ_QUESTIONS.length}</span>
          <span>Score: ${score}</span>
        </div>
        <div class="progress-bar"><div class="progress-fill" style="width: ${progress}%"></div></div>
        <h3>${q.question}</h3>
        <div class="quiz-options" role="group" aria-label="Answer choices">
          ${q.options
            .map(
              (opt, idx) =>
                `<button type="button" class="quiz-option" data-opt="${idx}">${opt}</button>`
            )
            .join('')}
        </div>
        <div id="quiz-feedback-area" aria-live="polite"></div>
        <div style="display: flex; justify-content: flex-end;">
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next" hidden>
            ${current === QUIZ_QUESTIONS.length - 1 ? 'See Final Score' : 'Next Question →'}
          </button>
        </div>
      `;

      const optBtns = container.querySelectorAll('.quiz-option');
      const feedbackArea = document.getElementById('quiz-feedback-area');
      const nextBtn = document.getElementById('quiz-next');

      optBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.opt);
          const isCorrect = chosen === q.correct;
          if (isCorrect) score++;

          optBtns.forEach((b, idx) => {
            b.disabled = true;
            if (idx === q.correct) b.classList.add('correct');
            if (idx === chosen && !isCorrect) b.classList.add('incorrect');
          });

          feedbackArea.innerHTML = `
            <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-incorrect'}">
              <strong>${isCorrect ? 'Correct!' : 'Not quite.'}</strong> ${q.explanation}
            </div>
          `;
          nextBtn.hidden = false;
        });
      });

      nextBtn.addEventListener('click', () => {
        current++;
        renderQuestion();
      });
    }

    renderQuestion();
  }

  /* ------------------------------------------------------------------------
     11. Floating Bottom-Left Voice Agent (Web Speech API + Text Fallback)
     ------------------------------------------------------------------------ */
  function initVoiceAgent() {
    const launcher = document.getElementById('voice-launcher');
    const popup = document.getElementById('voice-popup');
    const closeBtn = document.getElementById('voice-close-btn');
    const openTriggers = document.querySelectorAll('[data-open-voice]');
    const micBtn = document.getElementById('voice-mic-btn');
    const muteBtn = document.getElementById('voice-mute-btn');
    const stopBtn = document.getElementById('voice-stop-btn');
    const statusDot = document.getElementById('voice-status-dot');
    const statusText = document.getElementById('voice-status-text');
    const transcript = document.getElementById('voice-transcript');
    const form = document.getElementById('voice-text-form');
    const textInput = document.getElementById('voice-text-input');
    const promptChips = document.querySelectorAll('.prompt-chip');

    if (!micBtn || !transcript || !popup || !launcher) return;

    function setPopupOpen(open) {
      popup.hidden = !open;
      popup.setAttribute('aria-hidden', String(!open));
      launcher.setAttribute('aria-expanded', String(open));
      if (open) {
        textInput.focus();
      }
    }

    launcher.addEventListener('click', () => {
      setPopupOpen(popup.hidden);
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => setPopupOpen(false));
    }

    openTriggers.forEach((btn) => {
      btn.addEventListener('click', () => setPopupOpen(true));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !popup.hidden) {
        setPopupOpen(false);
        launcher.focus();
      }
    });

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;
    let isListening = false;
    let isMuted = false;

    function setStatus(state, text) {
      statusDot.className = 'status-dot' + (state ? ` ${state}` : '');
      statusText.textContent = text;
    }

    function appendMessage(author, text, type) {
      const div = document.createElement('div');
      div.className = `msg msg-${type}`;
      div.innerHTML = `<div class="msg-author">${author}</div><p></p>`;
      div.querySelector('p').textContent = text;
      transcript.appendChild(div);
      transcript.scrollTop = transcript.scrollHeight;
    }

    function findAnswer(question) {
      const q = question.toLowerCase();
      let bestMatch = null;
      let bestScore = 0;

      for (const entry of VOICE_KNOWLEDGE_BASE) {
        let score = 0;
        for (const kw of entry.keywords) {
          if (q.includes(kw)) score += kw.length > 5 ? 2 : 1;
        }
        if (score > bestScore) {
          bestScore = score;
          bestMatch = entry;
        }
      }

      if (bestMatch) return bestMatch.answer;

      return 'That is a great question! While I focus on lunar science, missions, phases, tides, and this website, I can tell you about how the Moon formed, why we only see one side, water ice at the lunar poles, Apollo, Chang\'e, Chandrayaan, SLIM, or Artemis. Try asking one of those topics!';
    }

    function speak(text) {
      if (isMuted || !('speechSynthesis' in window)) {
        setStatus('', 'Ready — click Speak or type a question below');
        return;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.onstart = () => setStatus('speaking', 'Speaking answer...');
      utterance.onend = () => setStatus('', 'Ready — click Speak or type a question below');
      utterance.onerror = () => setStatus('', 'Ready — click Speak or type a question below');
      window.speechSynthesis.speak(utterance);
    }

    function handleQuestion(question) {
      const clean = question.trim();
      if (!clean) return;
      appendMessage('You', clean, 'user');
      const answer = findAnswer(clean);
      appendMessage('Lunar Expert', answer, 'agent');
      speak(answer);
    }

    // Request microphone permission ONLY when user clicks Speak
    micBtn.addEventListener('click', () => {
      if (!SpeechRecognition) {
        setStatus('', 'Voice input is not supported in this browser — please use the text box below.');
        return;
      }

      if (isListening && recognition) {
        recognition.stop();
        return;
      }

      try {
        if (!recognition) {
          recognition = new SpeechRecognition();
          recognition.lang = 'en-US';
          recognition.interimResults = false;
          recognition.maxAlternatives = 1;

          recognition.onstart = () => {
            isListening = true;
            micBtn.setAttribute('aria-pressed', 'true');
            micBtn.innerHTML = '<span aria-hidden="true">&#127908;</span> Listening...';
            setStatus('listening', 'Listening — ask your question about the Moon...');
          };

          recognition.onresult = (event) => {
            const spoken = event.results[0][0].transcript;
            handleQuestion(spoken);
          };

          recognition.onerror = (event) => {
            if (event.error === 'not-allowed') {
              setStatus('', 'Microphone permission denied. You can still type questions below.');
            } else {
              setStatus('', `Voice input paused (${event.error}). Try again or type below.`);
            }
          };

          recognition.onend = () => {
            isListening = false;
            micBtn.setAttribute('aria-pressed', 'false');
            micBtn.innerHTML = '<span aria-hidden="true">&#127908;</span> Speak';
            if (!window.speechSynthesis || !window.speechSynthesis.speaking) {
              setStatus('', 'Ready — click Speak or type a question below');
            }
          };
        }

        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        recognition.start();
      } catch (err) {
        setStatus('', 'Could not start microphone. Please use the text box below.');
      }
    });

    muteBtn.addEventListener('click', () => {
      isMuted = !isMuted;
      muteBtn.setAttribute('aria-pressed', String(isMuted));
      muteBtn.innerHTML = isMuted
        ? '<span aria-hidden="true">&#128263;</span> Unmute Voice'
        : '<span aria-hidden="true">&#128266;</span> Mute Voice';
      if (isMuted && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        setStatus('', 'Voice output muted — answers will appear in the transcript.');
      }
    });

    stopBtn.addEventListener('click', () => {
      if (recognition && isListening) recognition.stop();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setStatus('', 'Stopped — ready when you are.');
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuestion(textInput.value);
      textInput.value = '';
    });

    promptChips.forEach((chip) => {
      chip.addEventListener('click', () => handleQuestion(chip.textContent));
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initStarfield();
    initNav();
    initOverviewTabs();
    initStructureDiagram();
    initPhaseExplorer();
    initOrbitLab();
    initMissions();
    initTimeline();
    initFacts();
    initQuiz();
    initVoiceAgent();
  });
})();

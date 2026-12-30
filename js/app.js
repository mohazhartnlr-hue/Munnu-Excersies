(() => {
  'use strict';

  const STORAGE_KEY = 'munawwir_state_v1';
  const DATA = window.MUNAWWIR_DATA;

  const TODAY_CIRCUMFERENCE = 2 * Math.PI * 42; // 263.89
  const TIMER_CIRCUMFERENCE = 2 * Math.PI * 96; // 603.19

  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isoToMonIndex(dateStr) {
    const d = dateStr ? new Date(dateStr + 'T00:00:00') : new Date();
    return (d.getDay() + 6) % 7; // Mon=0 ... Sun=6
  }

  function dateForOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      activeProgramId: 'calisthenics',
      selectedDayIndex: isoToMonIndex(),
      completedByDate: {}, // { 'YYYY-MM-DD': { 'exercise-id': true } }
      measurements: [],    // [{ id, date, weight, waist, chest, arms, hips, note }]
      settings: {
        units: 'metric',   // 'metric' | 'imperial'
        sound: true
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        settings: { ...defaultState().settings, ...(parsed.settings || {}) }
      };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  // Always open on today's day-of-week index
  state.selectedDayIndex = isoToMonIndex();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage full or restricted
    }
  }

  function getProgram(id = state.activeProgramId) {
    return DATA.programs.find((p) => p.id === id) || DATA.programs[0];
  }

  function dateForSelectedWeekDay(dayIndex) {
    const todayIdx = isoToMonIndex();
    const diff = dayIndex - todayIdx;
    const d = new Date();
    d.setDate(d.getDate() + diff);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getCompletedMap(dateStr) {
    return state.completedByDate[dateStr] || {};
  }

  function countDayCompletion(program, dayIndex, dateStr) {
    const dayPlan = program.week[dayIndex];
    const doneMap = getCompletedMap(dateStr);
    const total = dayPlan.exercises.length;
    const done = dayPlan.exercises.filter((ex) => Boolean(doneMap[ex.id])).length;
    return { done, total };
  }

  function computeStreak() {
    let streak = 0;
    const todayStr = todayIso();
    const hasTodayActivity = Object.values(getCompletedMap(todayStr)).some(Boolean);
    let offset = hasTodayActivity ? 0 : 1;
    while (offset < 365) {
      const ds = dateForOffset(offset);
      const map = state.completedByDate[ds];
      if (map && Object.values(map).some(Boolean)) {
        streak++;
        offset++;
      } else {
        break;
      }
    }
    return streak;
  }

  function computeTotalActiveDays() {
    return Object.values(state.completedByDate).filter((m) => m && Object.values(m).some(Boolean)).length;
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.round(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    return `${mm}:${ss}`;
  }

  // Web Audio API subtle chime
  let audioCtx = null;
  function playChime(type = 'work') {
    if (!state.settings.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const freqs = type === 'done' ? [523.25, 659.25, 783.99] : type === 'rest' ? [440, 349.23] : [587.33];
      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + idx * 0.12);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.12 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.28);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.3);
      });
    } catch {
      // Ignore audio errors
    }
  }

  // Navigation
  function setView(viewName) {
    const valid = ['today', 'programs', 'timer', 'progress'];
    const target = valid.includes(viewName) ? viewName : 'today';
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${target}`));
    document.querySelectorAll('[data-nav]').forEach((btn) => {
      if (btn.classList.contains('nav-item')) {
        const isActive = btn.dataset.nav === target;
        btn.classList.toggle('active', isActive);
        if (isActive) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      }
    });
    if (location.hash !== `#${target}`) {
      history.replaceState(null, '', `#${target}`);
    }
    if (target === 'progress') renderProgress();
    if (target === 'programs') renderPrograms();
    if (target === 'today') renderToday();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // TODAY VIEW
  function renderToday() {
    const program = getProgram();
    const dayIdx = state.selectedDayIndex;
    const todayIdx = isoToMonIndex();
    const dayPlan = program.week[dayIdx];
    const targetDate = dateForSelectedWeekDay(dayIdx);
    const { done, total } = countDayCompletion(program, dayIdx, targetDate);
    const pct = total ? Math.round((done / total) * 100) : 0;

    const dateObj = new Date(targetDate + 'T00:00:00');
    const niceDate = dateObj.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' });
    document.getElementById('todayDateLabel').textContent = dayIdx === todayIdx ? `Today · ${niceDate}` : niceDate;
    document.getElementById('today-heading').textContent = dayIdx === todayIdx ? 'Today’s Workout' : `${DATA.dayNames[dayIdx]}’s Workout`;

    document.getElementById('activeProgramShort').textContent = program.shortName;
    document.getElementById('dayFocusTitle').textContent = dayPlan.focus;
    const totalSets = dayPlan.exercises.reduce((acc, ex) => acc + ex.sets, 0);
    document.getElementById('dayFocusSub').textContent = `~${dayPlan.duration} min · ${total} exercises · ${totalSets} sets`;

    const offset = TODAY_CIRCUMFERENCE * (1 - pct / 100);
    document.getElementById('todayRingFg').style.strokeDashoffset = String(offset);
    document.getElementById('todayRingPct').textContent = `${pct}%`;

    document.getElementById('streakVal').textContent = String(computeStreak());
    document.getElementById('todayDoneVal').textContent = `${done}/${total}`;
    document.getElementById('totalSessionsVal').textContent = String(computeTotalActiveDays());

    // Day strip
    const strip = document.getElementById('dayStrip');
    strip.innerHTML = DATA.days.map((label, i) => {
      const ds = dateForSelectedWeekDay(i);
      const c = countDayCompletion(program, i, ds);
      const cls = [
        'day-pill',
        i === dayIdx ? 'active' : '',
        c.done > 0 && c.done === c.total ? 'done' : '',
        i === todayIdx ? 'today-mark' : ''
      ].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" role="tab" aria-selected="${i === dayIdx}" data-day-idx="${i}">
        <span>${label}</span>
        <span class="dot" aria-hidden="true"></span>
      </button>`;
    }).join('');

    // Targets bar
    const t = program.dailyTargets;
    document.getElementById('dailyTargetsBar').innerHTML = `
      <span class="target-chip">Steps <strong>${escHtml(t.steps)}</strong></span>
      <span class="target-chip">Water <strong>${escHtml(t.water)}</strong></span>
      <span class="target-chip">Intensity <strong>${escHtml(program.intensity)}</strong></span>
      <span class="target-chip">Nutrition <strong>${escHtml(t.caloriesNote)}</strong></span>
    `;

    // Exercise list
    const doneMap = getCompletedMap(targetDate);
    const list = document.getElementById('exerciseList');
    list.innerHTML = dayPlan.exercises.map((ex) => {
      const isDone = Boolean(doneMap[ex.id]);
      const guide = window.MUNAWWIR_GUIDES.getGuide(ex);
      return `
        <article class="exercise-item ${isDone ? 'completed' : ''}" data-ex-id="${escHtml(ex.id)}">
          <div class="exercise-top">
            <button type="button" class="check-btn" data-toggle-ex="${escHtml(ex.id)}" aria-label="Mark ${escHtml(ex.name)} as ${isDone ? 'incomplete' : 'complete'}" aria-pressed="${isDone}">
              ${isDone ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>' : ''}
            </button>
            <button type="button" class="ex-thumb-btn" data-guide-ex="${escHtml(ex.id)}" aria-label="View demo photo and instructions for ${escHtml(ex.name)}">
              <img src="${escHtml(guide.image)}" alt="${escHtml(ex.name)} demo" loading="lazy">
            </button>
            <div class="exercise-body">
              <button type="button" class="exercise-name-btn" data-guide-ex="${escHtml(ex.id)}">
                <h3 class="exercise-name">${escHtml(ex.name)}</h3>
              </button>
              <div class="exercise-meta tabular">
                <span class="volume-badge">${ex.sets} sets × ${escHtml(ex.reps)}</span>
                <span>Rest ${ex.restSec > 0 ? `${ex.restSec}s` : 'none'}</span>
                <span>${escHtml(ex.muscles)}</span>
              </div>
              <p class="exercise-cue">${escHtml(ex.cue)}</p>
            </div>
            <div class="exercise-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-timer-ex="${escHtml(ex.id)}" title="Load into workout timer">Timer</button>
              <button type="button" class="btn btn-ghost btn-sm" data-guide-ex="${escHtml(ex.id)}" title="Show how to do it">Guide</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    // Complete banner
    const banner = document.getElementById('dayCompleteBanner');
    if (done === total && total > 0) {
      banner.innerHTML = `
        <div class="done-banner">
          <div>
            <strong>Day Complete — Beautiful Work!</strong>
            <span>You finished all ${total} exercises for ${escHtml(dayPlan.focus)}.</span>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-nav="progress">Log Body Check-In</button>
        </div>
      `;
    } else {
      banner.innerHTML = '';
    }
  }

  // PROGRAMS VIEW
  function renderPrograms() {
    const grid = document.getElementById('programGrid');
    grid.innerHTML = DATA.programs.map((p) => {
      const isSelected = p.id === state.activeProgramId;
      const previewRows = p.week.map((w, i) => `
        <div class="week-row">
          <span class="wk-day">${DATA.days[i]}</span>
          <span class="wk-focus">${escHtml(w.focus)}</span>
          <span class="wk-min tabular">${w.duration}m</span>
        </div>
      `).join('');
      return `
        <article class="program-card ${isSelected ? 'selected' : ''}">
          <div class="program-card-top">
            <div>
              <span class="badge ${isSelected ? 'accent' : ''}">${isSelected ? 'Active Plan' : escHtml(p.badge)}</span>
              <h2 style="margin-top:8px;">${escHtml(p.name)}</h2>
              <p class="subtitle" style="font-size:13px;">${escHtml(p.tagline)}</p>
            </div>
          </div>

          <div class="program-specs">
            <div><span>Daily Time</span><strong class="tabular">${escHtml(p.dailyTime)}</strong></div>
            <div><span>Rhythm</span><strong>${escHtml(p.daysPerWeek)}</strong></div>
            <div><span>Intensity</span><strong>${escHtml(p.intensity)}</strong></div>
          </div>

          <div class="week-preview">${previewRows}</div>

          <button type="button" class="btn ${isSelected ? 'btn-secondary' : 'btn-primary'}" data-select-program="${escHtml(p.id)}" ${isSelected ? 'disabled' : ''}>
            ${isSelected ? 'Selected Plan' : 'Activate This Plan'}
          </button>
        </article>
      `;
    }).join('');

    const tbody = document.getElementById('dailyGuideBody');
    tbody.innerHTML = DATA.dailyGuide.map((row) => `
      <tr>
        <td><strong>${escHtml(row.category)}</strong></td>
        <td class="tabular">${escHtml(row.target)}</td>
        <td>${escHtml(row.weeklyDays)}</td>
        <td>${escHtml(row.dailyVolume)}</td>
        <td class="tabular">${escHtml(row.steps)}</td>
        <td class="tabular">${escHtml(row.water)}</td>
      </tr>
    `).join('');
  }

  // TIMER ENGINE
  const timer = {
    mode: 'interval', // 'interval' | 'countdown' | 'stopwatch'
    running: false,
    intervalId: null,
    phase: 'work',    // 'work' | 'rest'
    currentSet: 1,
    totalSets: 3,
    workSec: 40,
    restSec: 30,
    countdownPreset: 45,
    remainingSec: 40,
    elapsedSec: 0,
    exerciseName: 'Custom Interval'
  };

  function updateTimerUI() {
    const phaseEl = document.getElementById('timerPhaseLabel');
    const digitsEl = document.getElementById('timerDigits');
    const nameEl = document.getElementById('timerExerciseName');
    const setEl = document.getElementById('timerSetInfo');
    const fg = document.getElementById('timerRingFg');
    const startBtn = document.getElementById('timerStartBtn');
    const skipBtn = document.getElementById('timerSkipBtn');

    startBtn.textContent = timer.running ? 'Pause' : 'Start';
    nameEl.textContent = timer.exerciseName;

    document.getElementById('intervalConfigCard').hidden = timer.mode !== 'interval';
    document.getElementById('countdownPresets').hidden = timer.mode !== 'countdown';
    skipBtn.hidden = timer.mode !== 'interval';

    if (timer.mode === 'interval') {
      const isRest = timer.phase === 'rest';
      phaseEl.textContent = timer.running ? (isRest ? 'Rest & Breathe' : 'Work') : (isRest ? 'Rest Paused' : 'Ready');
      phaseEl.classList.toggle('rest', isRest);
      fg.classList.toggle('rest', isRest);
      digitsEl.textContent = formatMMSS(timer.remainingSec);
      setEl.textContent = `Set ${timer.currentSet} of ${timer.totalSets}`;
      const base = isRest ? Math.max(1, timer.restSec) : Math.max(1, timer.workSec);
      const frac = Math.min(1, Math.max(0, timer.remainingSec / base));
      fg.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - frac));
    } else if (timer.mode === 'countdown') {
      phaseEl.textContent = timer.running ? 'Counting Down' : 'Countdown';
      phaseEl.classList.remove('rest');
      fg.classList.remove('rest');
      digitsEl.textContent = formatMMSS(timer.remainingSec);
      setEl.textContent = `${timer.countdownPreset}s target`;
      const frac = Math.min(1, Math.max(0, timer.remainingSec / Math.max(1, timer.countdownPreset)));
      fg.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - frac));
    } else {
      phaseEl.textContent = timer.running ? 'Hold Active' : 'Stopwatch';
      phaseEl.classList.remove('rest');
      fg.classList.remove('rest');
      digitsEl.textContent = formatMMSS(timer.elapsedSec);
      setEl.textContent = 'Holds & planks';
      const loopFrac = (timer.elapsedSec % 60) / 60;
      fg.style.strokeDashoffset = String(TIMER_CIRCUMFERENCE * (1 - loopFrac));
    }
  }

  function stopTimerLoop() {
    timer.running = false;
    clearInterval(timer.intervalId);
    timer.intervalId = null;
    updateTimerUI();
  }

  function advanceIntervalPhase() {
    if (timer.phase === 'work') {
      if (timer.currentSet >= timer.totalSets) {
        stopTimerLoop();
        timer.remainingSec = 0;
        playChime('done');
        showToast(`${timer.exerciseName} finished!`);
        updateTimerUI();
        return;
      }
      if (timer.restSec > 0) {
        timer.phase = 'rest';
        timer.remainingSec = timer.restSec;
        playChime('rest');
      } else {
        timer.currentSet++;
        timer.remainingSec = timer.workSec;
        playChime('work');
      }
    } else {
      timer.phase = 'work';
      timer.currentSet++;
      timer.remainingSec = timer.workSec;
      playChime('work');
    }
    updateTimerUI();
  }

  function tickTimer() {
    if (timer.mode === 'stopwatch') {
      timer.elapsedSec++;
      updateTimerUI();
      return;
    }
    if (timer.remainingSec > 1) {
      timer.remainingSec--;
      updateTimerUI();
      return;
    }
    if (timer.mode === 'countdown') {
      timer.remainingSec = 0;
      stopTimerLoop();
      playChime('done');
      showToast('Timer complete!');
      return;
    }
    advanceIntervalPhase();
  }

  function toggleTimer() {
    if (timer.running) {
      stopTimerLoop();
      return;
    }
    if (timer.mode !== 'stopwatch' && timer.remainingSec <= 0) {
      resetTimer();
    }
    timer.running = true;
    playChime('work');
    updateTimerUI();
    timer.intervalId = setInterval(tickTimer, 1000);
  }

  function resetTimer() {
    stopTimerLoop();
    timer.phase = 'work';
    timer.currentSet = 1;
    timer.elapsedSec = 0;
    if (timer.mode === 'interval') {
      timer.remainingSec = timer.workSec;
    } else if (timer.mode === 'countdown') {
      timer.remainingSec = timer.countdownPreset;
    }
    const fg = document.getElementById('timerRingFg');
    if (fg) {
      fg.style.transition = 'none';
      updateTimerUI();
      void fg.getBoundingClientRect();
      fg.style.transition = '';
    } else {
      updateTimerUI();
    }
  }

  function loadExerciseIntoTimer(ex) {
    stopTimerLoop();
    timer.mode = 'interval';
    timer.workSec = Math.max(5, Number(ex.workSec) || 40);
    timer.restSec = Math.max(0, Number(ex.restSec) || 30);
    timer.totalSets = Math.max(1, Number(ex.sets) || 3);
    timer.phase = 'work';
    timer.currentSet = 1;
    timer.remainingSec = timer.workSec;
    timer.exerciseName = ex.name;

    document.getElementById('cfgWork').value = timer.workSec;
    document.getElementById('cfgRest').value = timer.restSec;
    document.getElementById('cfgSets').value = timer.totalSets;
    document.querySelectorAll('[data-timer-mode]').forEach((b) => b.classList.toggle('active', b.dataset.timerMode === 'interval'));
    updateTimerUI();
    setView('timer');
    showToast(`Loaded ${ex.name}`);
  }

  // PROGRESS VIEW
  function applyUnitsLabels() {
    const isImp = state.settings.units === 'imperial';
    document.querySelectorAll('.unit-weight').forEach((el) => { el.textContent = isImp ? 'lb' : 'kg'; });
    document.querySelectorAll('.unit-len').forEach((el) => { el.textContent = isImp ? 'in' : 'cm'; });
    document.getElementById('unitSelect').value = state.settings.units;
    document.getElementById('soundToggle').checked = Boolean(state.settings.sound);
  }

  function renderWeightChart() {
    const container = document.getElementById('weightChartContainer');
    const badge = document.getElementById('weightDeltaBadge');
    const unit = state.settings.units === 'imperial' ? 'lb' : 'kg';

    const points = [...state.measurements]
      .filter((m) => m.weight !== null && m.weight !== undefined && m.weight !== '')
      .sort((a, b) => a.date.localeCompare(b.date));

    if (points.length === 0) {
      badge.textContent = 'No logs yet';
      container.innerHTML = `<div class="chart-empty">Log your first weight below to see your trend curve.</div>`;
      return;
    }

    const first = Number(points[0].weight);
    const last = Number(points[points.length - 1].weight);
    const delta = last - first;
    badge.textContent = points.length === 1
      ? `${last.toFixed(1)} ${unit}`
      : `${delta > 0 ? '+' : ''}${delta.toFixed(1)} ${unit} total`;

    const W = 440;
    const H = 170;
    const padL = 40;
    const padR = 16;
    const padT = 18;
    const padB = 26;

    const vals = points.map((p) => Number(p.weight));
    let minV = Math.min(...vals);
    let maxV = Math.max(...vals);
    if (minV === maxV) { minV -= 1; maxV += 1; }
    else {
      const margin = (maxV - minV) * 0.18;
      minV -= margin;
      maxV += margin;
    }

    const xAt = (i) => points.length === 1
      ? (padL + W - padR) / 2
      : padL + (i / (points.length - 1)) * (W - padL - padR);
    const yAt = (v) => padT + (1 - (v - minV) / (maxV - minV)) * (H - padT - padB);

    const coords = points.map((p, i) => [xAt(i), yAt(Number(p.weight))]);
    const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c[0].toFixed(1)},${c[1].toFixed(1)}`).join(' ');
    const areaPath = coords.length > 1
      ? `${linePath} L${coords[coords.length - 1][0].toFixed(1)},${(H - padB).toFixed(1)} L${coords[0][0].toFixed(1)},${(H - padB).toFixed(1)} Z`
      : '';

    const gridLines = [0, 0.5, 1].map((t) => {
      const y = padT + t * (H - padT - padB);
      const val = (maxV - t * (maxV - minV)).toFixed(1);
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,0.07)" stroke-dasharray="3 4"/>
              <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#6c6c78" font-size="10">${val}</text>`;
    }).join('');

    const dots = coords.map((c, i) => {
      const p = points[i];
      return `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="4.2" fill="#d9f94b" stroke="#09090b" stroke-width="2">
        <title>${p.date}: ${p.weight} ${unit}</title>
      </circle>`;
    }).join('');

    const firstDate = points[0].date.slice(5);
    const lastDate = points[points.length - 1].date.slice(5);

    container.innerHTML = `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight trend chart">
          <defs>
            <linearGradient id="wtGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#d9f94b" stop-opacity="0.24"/>
              <stop offset="100%" stop-color="#d9f94b" stop-opacity="0"/>
            </linearGradient>
          </defs>
          ${gridLines}
          ${areaPath ? `<path d="${areaPath}" fill="url(#wtGrad)"/>` : ''}
          ${coords.length > 1 ? `<path d="${linePath}" fill="none" stroke="#d9f94b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
          ${dots}
          <text x="${padL}" y="${H - 6}" fill="#6c6c78" font-size="10">${firstDate}</text>
          ${points.length > 1 ? `<text x="${W - padR}" y="${H - 6}" text-anchor="end" fill="#6c6c78" font-size="10">${lastDate}</text>` : ''}
        </svg>
      </div>
    `;
  }

  function renderHeatmap() {
    const grid = document.getElementById('consistencyHeatmap');
    let activeCount = 0;
    const cells = [];
    for (let ago = 27; ago >= 0; ago--) {
      const ds = dateForOffset(ago);
      const map = state.completedByDate[ds] || {};
      const doneCount = Object.values(map).filter(Boolean).length;
      if (doneCount > 0) activeCount++;
      const cls = [
        'heat-cell',
        doneCount >= 4 ? 'full' : doneCount > 0 ? 'partial' : '',
        ago === 0 ? 'today' : ''
      ].filter(Boolean).join(' ');
      const dayNum = Number(ds.slice(8, 10));
      cells.push(`<div class="${cls}" title="${ds}: ${doneCount} exercise(s) done">${dayNum}</div>`);
    }
    grid.innerHTML = cells.join('');
    document.getElementById('activeDaysBadge').textContent = `${activeCount} active`;
  }

  function renderHistory() {
    const list = document.getElementById('measurementHistory');
    const wUnit = state.settings.units === 'imperial' ? 'lb' : 'kg';
    const lUnit = state.settings.units === 'imperial' ? 'in' : 'cm';

    if (state.measurements.length === 0) {
      list.innerHTML = `<div class="card-subtle" style="color:var(--text-dim);font-size:13px;">No check-ins saved yet. Log your weight or measurements above to track body shape changes.</div>`;
      return;
    }

    const sorted = [...state.measurements].sort((a, b) => b.date.localeCompare(a.date));
    list.innerHTML = sorted.map((m) => {
      const parts = [];
      if (m.weight !== null && m.weight !== '') parts.push(`${m.weight} ${wUnit}`);
      if (m.waist !== null && m.waist !== '') parts.push(`Waist ${m.waist} ${lUnit}`);
      if (m.chest !== null && m.chest !== '') parts.push(`Chest ${m.chest} ${lUnit}`);
      if (m.arms !== null && m.arms !== '') parts.push(`Arms ${m.arms} ${lUnit}`);
      if (m.hips !== null && m.hips !== '') parts.push(`Hips ${m.hips} ${lUnit}`);
      return `
        <div class="history-item">
          <div class="history-main">
            <div class="history-date tabular">${escHtml(m.date)}</div>
            <div class="history-metrics tabular">${escHtml(parts.join(' · ') || 'Check-in note')}</div>
            ${m.note ? `<div class="history-note">${escHtml(m.note)}</div>` : ''}
          </div>
          <button type="button" class="btn btn-ghost btn-sm" data-del-log="${escHtml(m.id)}" aria-label="Delete check-in">Delete</button>
        </div>
      `;
    }).join('');
  }

  function renderProgress() {
    applyUnitsLabels();
    renderWeightChart();
    renderHeatmap();
    renderHistory();
  }

  // Export JSON
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `munawwir-backup-${todayIso()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Backup exported');
  }

  // Events
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      e.preventDefault();
      setView(navBtn.dataset.nav);
      return;
    }

    const dayBtn = e.target.closest('[data-day-idx]');
    if (dayBtn) {
      state.selectedDayIndex = Number(dayBtn.dataset.dayIdx);
      renderToday();
      return;
    }

    const toggleEx = e.target.closest('[data-toggle-ex]');
    if (toggleEx) {
      const exId = toggleEx.dataset.toggleEx;
      const ds = dateForSelectedWeekDay(state.selectedDayIndex);
      if (!state.completedByDate[ds]) state.completedByDate[ds] = {};
      const next = !state.completedByDate[ds][exId];
      if (next) state.completedByDate[ds][exId] = true;
      else delete state.completedByDate[ds][exId];
      saveState();
      renderToday();
      if (next) {
        const prog = getProgram();
        const c = countDayCompletion(prog, state.selectedDayIndex, ds);
        if (c.done === c.total) {
          playChime('done');
          showToast('Daily workout complete!');
        }
      }
      return;
    }

    const guideExBtn = e.target.closest('[data-guide-ex]');
    if (guideExBtn) {
      const exId = guideExBtn.dataset.guideEx;
      const prog = getProgram();
      const ex = prog.week[state.selectedDayIndex].exercises.find((x) => x.id === exId);
      if (ex) openExerciseGuide(ex);
      return;
    }

    const timerExBtn = e.target.closest('[data-timer-ex]');
    if (timerExBtn) {
      const exId = timerExBtn.dataset.timerEx;
      const prog = getProgram();
      const ex = prog.week[state.selectedDayIndex].exercises.find((x) => x.id === exId);
      if (ex) loadExerciseIntoTimer(ex);
      return;
    }

    const selProg = e.target.closest('[data-select-program]');
    if (selProg) {
      state.activeProgramId = selProg.dataset.selectProgram;
      saveState();
      renderPrograms();
      renderToday();
      showToast(`Switched to ${getProgram().shortName}`);
      return;
    }

    const modeTab = e.target.closest('[data-timer-mode]');
    if (modeTab) {
      stopTimerLoop();
      timer.mode = modeTab.dataset.timerMode;
      document.querySelectorAll('[data-timer-mode]').forEach((b) => b.classList.toggle('active', b === modeTab));
      timer.phase = 'work';
      timer.currentSet = 1;
      timer.elapsedSec = 0;
      timer.remainingSec = timer.mode === 'interval' ? timer.workSec : timer.countdownPreset;
      timer.exerciseName = timer.mode === 'interval' ? 'Custom Interval' : timer.mode === 'countdown' ? 'Quick Countdown' : 'Hold Stopwatch';
      updateTimerUI();
      return;
    }

    const presetBtn = e.target.closest('[data-preset]');
    if (presetBtn) {
      stopTimerLoop();
      timer.countdownPreset = Number(presetBtn.dataset.preset);
      timer.remainingSec = timer.countdownPreset;
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.toggle('active', b === presetBtn));
      updateTimerUI();
      return;
    }

    const delBtn = e.target.closest('[data-del-log]');
    if (delBtn) {
      state.measurements = state.measurements.filter((m) => m.id !== delBtn.dataset.delLog);
      saveState();
      renderProgress();
      showToast('Check-in removed');
      return;
    }

    if (e.target.closest('[data-open-settings]')) {
      applyUnitsLabels();
      document.getElementById('settingsModal').showModal();
    }
  });

  // Start guided button from Today
  document.getElementById('startGuidedBtn').addEventListener('click', () => {
    const prog = getProgram();
    const dayPlan = prog.week[state.selectedDayIndex];
    const ds = dateForSelectedWeekDay(state.selectedDayIndex);
    const doneMap = getCompletedMap(ds);
    const nextEx = dayPlan.exercises.find((x) => !doneMap[x.id]) || dayPlan.exercises[0];
    if (nextEx) loadExerciseIntoTimer(nextEx);
  });

  document.getElementById('resetDayBtn').addEventListener('click', () => {
    const ds = dateForSelectedWeekDay(state.selectedDayIndex);
    const prog = getProgram();
    if (!state.completedByDate[ds]) return;
    prog.week[state.selectedDayIndex].exercises.forEach((ex) => {
      delete state.completedByDate[ds][ex.id];
    });
    saveState();
    renderToday();
    showToast('Day checklist reset');
  });

  // Timer controls
  document.getElementById('timerStartBtn').addEventListener('click', toggleTimer);
  document.getElementById('timerResetBtn').addEventListener('click', resetTimer);
  document.getElementById('timerSkipBtn').addEventListener('click', () => {
    if (timer.mode === 'interval') advanceIntervalPhase();
  });

  ['cfgWork', 'cfgRest', 'cfgSets'].forEach((id) => {
    document.getElementById(id).addEventListener('change', () => {
      timer.workSec = Math.max(5, Math.min(1800, Number(document.getElementById('cfgWork').value) || 40));
      timer.restSec = Math.max(0, Math.min(600, Number(document.getElementById('cfgRest').value) || 30));
      timer.totalSets = Math.max(1, Math.min(20, Number(document.getElementById('cfgSets').value) || 3));
      if (!timer.running && timer.mode === 'interval') {
        timer.phase = 'work';
        timer.currentSet = 1;
        timer.remainingSec = timer.workSec;
      }
      updateTimerUI();
    });
  });

  // Measurement form
  document.getElementById('logDate').value = todayIso();
  document.getElementById('measurementForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('logDate').value || todayIso();
    const weight = document.getElementById('logWeight').value.trim();
    const waist = document.getElementById('logWaist').value.trim();
    const chest = document.getElementById('logChest').value.trim();
    const arms = document.getElementById('logArms').value.trim();
    const hips = document.getElementById('logHips').value.trim();
    const note = document.getElementById('logNote').value.trim();

    if (!weight && !waist && !chest && !arms && !hips && !note) {
      showToast('Enter at least one measurement or note');
      return;
    }

    state.measurements.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      date,
      weight: weight ? Number(weight) : null,
      waist: waist ? Number(waist) : null,
      chest: chest ? Number(chest) : null,
      arms: arms ? Number(arms) : null,
      hips: hips ? Number(hips) : null,
      note
    });
    saveState();

    document.getElementById('logWeight').value = '';
    document.getElementById('logWaist').value = '';
    document.getElementById('logChest').value = '';
    document.getElementById('logArms').value = '';
    document.getElementById('logHips').value = '';
    document.getElementById('logNote').value = '';
    renderProgress();
    showToast('Check-in saved');
  });

  document.getElementById('exportDataBtn').addEventListener('click', exportData);
  document.getElementById('modalExportBtn').addEventListener('click', exportData);

  // Exercise Guide Modal
  let activeGuideEx = null;
  const exModal = document.getElementById('exerciseModal');

  function openExerciseGuide(ex) {
    activeGuideEx = ex;
    const guide = window.MUNAWWIR_GUIDES.getGuide(ex);
    const ds = dateForSelectedWeekDay(state.selectedDayIndex);
    const isDone = Boolean(getCompletedMap(ds)[ex.id]);

    document.getElementById('exModalCat').textContent = guide.category;
    document.getElementById('exModalTitle').textContent = ex.name;
    const img = document.getElementById('exModalImg');
    img.src = guide.image;
    img.alt = `${ex.name} demonstration`;

    document.getElementById('exModalBadges').innerHTML = `
      <span class="badge accent">${ex.sets} sets × ${escHtml(ex.reps)}</span>
      <span class="badge">Rest ${ex.restSec > 0 ? `${ex.restSec}s` : 'none'}</span>
      <span class="badge">${escHtml(ex.muscles)}</span>
    `;

    document.getElementById('exModalSteps').innerHTML = guide.steps
      .map((step) => `<li>${escHtml(step)}</li>`)
      .join('');

    document.getElementById('exModalBreath').textContent = guide.breathing;
    document.getElementById('exModalAvoid').textContent = guide.avoid;
    document.getElementById('exModalToggleBtn').textContent = isDone ? 'Mark Incomplete' : 'Mark Done';

    exModal.showModal();
  }

  document.getElementById('closeExModalBtn').addEventListener('click', () => exModal.close());
  exModal.addEventListener('click', (e) => {
    const rect = exModal.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) exModal.close();
  });

  document.getElementById('exModalTimerBtn').addEventListener('click', () => {
    if (!activeGuideEx) return;
    exModal.close();
    loadExerciseIntoTimer(activeGuideEx);
  });

  document.getElementById('exModalToggleBtn').addEventListener('click', () => {
    if (!activeGuideEx) return;
    const ds = dateForSelectedWeekDay(state.selectedDayIndex);
    if (!state.completedByDate[ds]) state.completedByDate[ds] = {};
    const next = !state.completedByDate[ds][activeGuideEx.id];
    if (next) state.completedByDate[ds][activeGuideEx.id] = true;
    else delete state.completedByDate[ds][activeGuideEx.id];
    saveState();
    document.getElementById('exModalToggleBtn').textContent = next ? 'Mark Incomplete' : 'Mark Done';
    renderToday();
    showToast(next ? 'Marked complete' : 'Marked incomplete');
  });

  // Settings Modal (with backdrop light dismiss)
  const modal = document.getElementById('settingsModal');
  document.getElementById('closeSettingsBtn').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) modal.close();
  });

  document.getElementById('unitSelect').addEventListener('change', (e) => {
    state.settings.units = e.target.value;
    saveState();
    renderProgress();
    showToast(`Units set to ${state.settings.units === 'imperial' ? 'lb / in' : 'kg / cm'}`);
  });

  document.getElementById('soundToggle').addEventListener('change', (e) => {
    state.settings.sound = e.target.checked;
    saveState();
  });

  document.getElementById('resetAllBtn').addEventListener('click', () => {
    if (!confirm('Reset all Munawwir progress, streaks, and measurements on this device?')) return;
    localStorage.removeItem(STORAGE_KEY);
    state = defaultState();
    state.selectedDayIndex = isoToMonIndex();
    saveState();
    modal.close();
    renderToday();
    renderPrograms();
    renderProgress();
    showToast('All data cleared');
  });

  // PWA Install Prompt
  let deferredPrompt = null;
  const railInstallBtn = document.getElementById('railInstallBtn');
  const mobileInstallBtn = document.getElementById('mobileInstallBtn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    railInstallBtn.hidden = false;
    mobileInstallBtn.hidden = false;
  });

  [railInstallBtn, mobileInstallBtn].forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        railInstallBtn.hidden = true;
        mobileInstallBtn.hidden = true;
      }
      deferredPrompt = null;
    });
  });

  // Register Service Worker for offline installable PWA
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Initial render
  applyUnitsLabels();
  renderToday();
  renderPrograms();
  renderProgress();
  updateTimerUI();

  const initialHash = location.hash.replace('#', '');
  if (['today', 'programs', 'timer', 'progress'].includes(initialHash)) {
    setView(initialHash);
  }
})();

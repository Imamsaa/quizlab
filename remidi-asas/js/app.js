(() => {
  'use strict';

  let questionBank = Array.isArray(window.REMIDI_ASAS_QUESTIONS)
    ? window.REMIDI_ASAS_QUESTIONS
    : [];
  const config = window.REMIDI_ASAS_CONFIG || {};
  const questionsPerSession = Number(config.questionsPerSession) || 40;
  const durationSecondsDefault = Math.max(1, Number(config.durationMinutes) || 45) * 60;
  const REMIDI_DEADLINE_AT = new Date('2026-12-15T18:00:00+07:00').getTime();
  const antiCheatEnabled = config.antiCheatEnabled !== false;
  const storagePrefix = 'quizlab-active-session-remidi-asas-';
  const bestScorePrefix = 'quizlab-best-remidi-asas-';
  let sessionStorageKey = storagePrefix + '9a-informatika';
  let bestScoreKey = bestScorePrefix + '9a-informatika';
  const violationPenaltySeconds = 5 * 60;
  const tabSwitchMinDurationMs = 700;
  const classSubjects = {
    '9A': ['Informatika'],
    '9B': ['Informatika'],
    '8B': ['Informatika'],
    '7B': ['Informatika', 'KKA'],
    '7A_TCP_ICP': ['KKA']
  };
  const classLabels = {
    '9A': '9A',
    '9B': '9B',
    '8B': '8B',
    '7B': '7B',
    '7A_TCP_ICP': '7A TCP / ICP'
  };

  const $ = (id) => document.getElementById(id);
  const form = $('participant-form');
  const nameInput = $('student-name');
  const classSelect = $('student-class');
  const trackField = $('student-track-field');
  const trackSelect = $('student-track');
  const subjectSelect = $('student-subject');
  const subjectHint = $('subject-hint');
  const resultPanel = $('form-result');
  const startExamButton = $('start-exam-button');
  const examPanel = $('exam-panel');
  const examResults = $('exam-results');
  const contentGrid = document.querySelector('.content-grid');
  const hero = document.querySelector('.hero');
  const deadlineBanner = $('deadline-banner');
  const deadlineCountdown = $('deadline-countdown');
  const deadlineMessage = $('deadline-message');
  const deadlineClosedPanel = $('deadline-closed-panel');
  let deadlineIntervalId = null;
  const state = {
    participant: null,
    questions: [],
    currentIndex: 0,
    answers: new Map(),
    doubtful: new Set(),
    startedAt: 0,
    endTime: 0,
    durationSeconds: durationSecondsDefault,
    remainingSeconds: durationSecondsDefault,
    timerId: null,
    finished: false,
    violationCount: 0,
    pendingWarningType: '',
    questionFontSize: 19
  };

  let awaySince = null;
  let lastSecurityViolation = { type: '', at: 0 };

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }
    return copy;
  }

  function formatTime(totalSeconds) {
    const safe = Math.max(0, Math.ceil(totalSeconds));
    const hours = Math.floor(safe / 3600);
    const minutes = Math.floor((safe % 3600) / 60).toString().padStart(2, '0');
    const seconds = (safe % 60).toString().padStart(2, '0');
    return hours > 0
      ? String(hours).padStart(2, '0') + ':' + minutes + ':' + seconds
      : minutes + ':' + seconds;
  }

  function isDeadlinePassed(now = Date.now()) {
    return now >= REMIDI_DEADLINE_AT;
  }

  function formatDeadlineCountdown(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const pad = (value) => String(value).padStart(2, '0');
    return (days > 0 ? days + ' hari ' : '') +
      pad(hours) + ':' + pad(minutes) + ':' + pad(seconds);
  }

  function showDeadlineClosedScreen() {
    deadlineBanner.classList.add('is-closed');
    deadlineCountdown.textContent = 'DITUTUP';
    deadlineMessage.textContent =
      'Batas pengerjaan telah berakhir pada Selasa, 15 Desember 2026 pukul 18.00 WIB.';
    $('start-confirm-modal').hidden = true;

    if (form) {
      form.querySelectorAll('input, select, button').forEach((control) => {
        control.disabled = true;
      });
    }

    if (!isExamActive() && examResults.hidden) {
      hero.hidden = true;
      contentGrid.hidden = true;
      examPanel.hidden = true;
      deadlineClosedPanel.hidden = false;
    }
  }

  function updateDeadlineCountdown() {
    const remaining = REMIDI_DEADLINE_AT - Date.now();

    if (remaining <= 0) {
      showDeadlineClosedScreen();

      if (isExamActive() && !state.finished) {
        submitExam(true);
      }

      window.clearInterval(deadlineIntervalId);
      return;
    }

    deadlineBanner.classList.remove('is-closed');
    deadlineCountdown.textContent = formatDeadlineCountdown(remaining);
    deadlineMessage.textContent =
      'Remidi dapat dikerjakan sampai Selasa, 15 Desember 2026 pukul 18.00 WIB.';
  }

  function startDeadlineCountdown() {
    updateDeadlineCountdown();
    window.clearInterval(deadlineIntervalId);
    deadlineIntervalId = window.setInterval(updateDeadlineCountdown, 250);
  }

  function showToast(message) {
    const toast = $('toast');
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function clearErrors() {
    $('name-error').textContent = '';
    $('class-error').textContent = '';
    $('subject-error').textContent = '';
    $('track-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    classSelect.removeAttribute('aria-invalid');
    trackSelect.removeAttribute('aria-invalid');
    subjectSelect.removeAttribute('aria-invalid');
  }

  function hideFormResult() {
    resultPanel.hidden = true;
    startExamButton.hidden = true;
  }

  function setFormMessage(title, summary, pendingMessage, canStart) {
    $('result-title').textContent = title;
    $('result-summary').textContent = summary;
    document.querySelector('.result-pending').textContent = pendingMessage;
    startExamButton.hidden = !canStart;
    resultPanel.hidden = false;
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function updateSubjectOptions() {
    const selectedClass = classSelect.value;
    const subjects = classSubjects[selectedClass] || [];
    subjectSelect.replaceChildren();

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = selectedClass ? 'Pilih mata pelajaran' : 'Pilih kelas terlebih dahulu';
    subjectSelect.appendChild(placeholder);
    subjectSelect.disabled = subjects.length === 0;

    subjects.forEach((subject) => {
      const option = document.createElement('option');
      option.value = subject;
      option.textContent = subject;
      subjectSelect.appendChild(option);
    });

    const isClass7A = selectedClass === '7A_TCP_ICP';
    trackField.hidden = !isClass7A;
    if (!isClass7A) trackSelect.value = '';

    if (subjects.length === 1) {
      subjectSelect.value = subjects[0];
      subjectHint.textContent = isClass7A
        ? 'Mata pelajaran kelas 7A adalah KKA. Pilih program TCP atau ICP.'
        : 'Mata pelajaran untuk kelas ini adalah ' + subjects[0] + '.';
    } else if (subjects.length > 1) {
      subjectHint.textContent = 'Kelas 7B dapat memilih Informatika atau KKA.';
    } else {
      subjectHint.textContent = 'Pilihan mata pelajaran akan muncul setelah kelas dipilih.';
    }
    clearErrors();
    hideFormResult();
  }

  function getBankSlug(participant) {
    const classPart = participant.studentClass === '7A_TCP_ICP'
      ? '7a-' + String(participant.studentTrack || 'unknown').toLowerCase()
      : participant.studentClass;
    return (classPart + '-' + participant.subject)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
  }

  function activateBankForParticipant(participant) {
    const bankKey = participant.studentClass + '|' + participant.subject;
    const banks = window.REMIDI_ASAS_BANKS || {};
    const selectedBank = banks[bankKey] ||
      (bankKey === '9A|Informatika' ? window.REMIDI_ASAS_QUESTIONS : []);

    questionBank = Array.isArray(selectedBank) ? selectedBank : [];
    const slug = getBankSlug(participant);
    sessionStorageKey = storagePrefix + slug;
    bestScoreKey = bestScorePrefix + slug;
    return questionBank;
  }

  function getBestScore() {
    try {
      const raw = localStorage.getItem(bestScoreKey);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function updateBestScore(score) {
    const current = getBestScore();
    if (!current || score > current.score) {
      try {
        localStorage.setItem(bestScoreKey, JSON.stringify({
          score,
          player: state.participant ? state.participant.name : '',
          date: new Date().toISOString()
        }));
      } catch (error) {
        console.warn('QuizLab: rekor nilai tidak dapat disimpan.', error);
      }
    }
    const best = getBestScore();
    $('exam-best-score').textContent = best ? best.score + '/100' : score + '/100';
  }

  function persistSession() {
    if (state.finished || !state.questions.length || !state.endTime) return;
    const snapshot = {
      version: 1,
      participant: state.participant,
      questions: state.questions,
      currentIndex: state.currentIndex,
      answers: Array.from(state.answers.entries()),
      doubtful: Array.from(state.doubtful),
      startedAt: state.startedAt,
      endTime: state.endTime,
      durationSeconds: state.durationSeconds,
      questionFontSize: state.questionFontSize,
      violationCount: state.violationCount,
      pendingWarningType: state.pendingWarningType,
      savedAt: Date.now()
    };
    try {
      localStorage.setItem(sessionStorageKey, JSON.stringify(snapshot));
    } catch (error) {
      console.warn('QuizLab: sesi remedial tidak dapat disimpan.', error);
    }
  }

  function clearSessionDraft(storageKey = sessionStorageKey) {
    try {
      localStorage.removeItem(storageKey);
    } catch (error) {
      console.warn('QuizLab: sesi remedial tidak dapat dihapus.', error);
    }
  }

  function readSessionDraft(storageKey = sessionStorageKey) {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      const snapshot = JSON.parse(raw);
      const participant = snapshot.participant;
      const validParticipant = participant &&
        typeof participant.name === 'string' &&
        participant.name.trim() &&
        (
          (['9A', '9B', '8B'].includes(participant.studentClass) && participant.subject === 'Informatika') ||
          (participant.studentClass === '7B' && ['Informatika', 'KKA'].includes(participant.subject)) ||
          (participant.studentClass === '7A_TCP_ICP' && participant.subject === 'KKA' && ['TCP', 'ICP'].includes(participant.studentTrack))
        );
      const validQuestions = Array.isArray(snapshot.questions) &&
        snapshot.questions.length === questionsPerSession &&
        snapshot.questions.every((question) =>
          question &&
          typeof question.id === 'string' &&
          typeof question.question === 'string' &&
          Array.isArray(question.choices) &&
          question.choices.length === 4 &&
          question.choices.every((choice) =>
            choice && typeof choice.text === 'string' && typeof choice.correct === 'boolean'
          ) &&
          question.choices.filter((choice) => choice.correct).length === 1
        );

      if (
        snapshot.version !== 1 ||
        !validParticipant ||
        !validQuestions ||
        !Number.isInteger(snapshot.currentIndex) ||
        snapshot.currentIndex < 0 ||
        snapshot.currentIndex >= snapshot.questions.length ||
        !Array.isArray(snapshot.answers) ||
        !Array.isArray(snapshot.doubtful) ||
        !Number.isFinite(snapshot.startedAt) ||
        !Number.isFinite(snapshot.endTime) ||
        !Number.isFinite(snapshot.durationSeconds)
      ) {
        clearSessionDraft(storageKey);
        return null;
      }

      const questionIds = new Set(snapshot.questions.map((question) => question.id));
      const answers = snapshot.answers.filter((entry) =>
        Array.isArray(entry) &&
        entry.length === 2 &&
        questionIds.has(entry[0]) &&
        Number.isInteger(entry[1]) &&
        entry[1] >= 0 &&
        entry[1] < 4
      );
      const doubtful = snapshot.doubtful.filter((id) => questionIds.has(id));

      return {
        ...snapshot,
        answers,
        doubtful: [...new Set(doubtful)]
      };
    } catch (error) {
      clearSessionDraft(storageKey);
      return null;
    }
  }

  function isExamActive() {
    return !state.finished && state.questions.length > 0 && !examPanel.hidden;
  }

  function showSecurityWarning(type) {
    const messages = {
      copy: 'Percobaan menyalin teks terdeteksi. Menyalin soal atau materi selama ujian tidak diperbolehkan.',
      cut: 'Percobaan memotong teks terdeteksi. Tindakan ini tidak diperbolehkan selama ujian.',
      paste: 'Percobaan menempelkan teks terdeteksi. Menempelkan jawaban atau teks dari luar tidak diperbolehkan.',
      tab: 'Kamu terdeteksi berpindah tab, membuka jendela lain, atau meninggalkan jendela ujian.'
    };
    $('security-warning-message').textContent = messages[type] || 'Aktivitas yang tidak diizinkan terdeteksi selama ujian.';
    $('security-warning-count').textContent = 'Jumlah pelanggaran: ' + state.violationCount;
    $('security-warning-penalty').textContent = 'Sisa waktu dikurangi 05:00.';
    $('security-warning-modal').hidden = false;
    $('security-warning-ack').focus();
  }

  function registerSecurityViolation(type) {
    if (!antiCheatEnabled || !isExamActive()) return;
    const now = Date.now();
    if (lastSecurityViolation.type === type && now - lastSecurityViolation.at < 300) return;
    lastSecurityViolation = { type, at: now };

    state.violationCount += 1;
    state.pendingWarningType = type;
    state.endTime -= violationPenaltySeconds * 1000;
    state.remainingSeconds = Math.max(0, Math.ceil((state.endTime - now) / 1000));
    $('timer').textContent = formatTime(state.remainingSeconds);
    $('timer-box').classList.toggle('warning', state.remainingSeconds <= 60);
    persistSession();
    showSecurityWarning(type);
  }

  function acknowledgeSecurityWarning() {
    $('security-warning-modal').hidden = true;
    state.pendingWarningType = '';
    persistSession();
    if (state.remainingSeconds <= 0 && isExamActive()) submitExam(true);
  }

  function beginAwayPeriod() {
    if (!antiCheatEnabled || !isExamActive() || awaySince !== null) return;
    awaySince = Date.now();
    persistSession();
  }

  function endAwayPeriod() {
    if (awaySince === null || document.visibilityState === 'hidden') return;
    const awayDuration = Date.now() - awaySince;
    awaySince = null;
    if (awayDuration >= tabSwitchMinDurationMs) registerSecurityViolation('tab');
  }

  function handleClipboardAttempt(event) {
    if (!isExamActive()) return;
    event.preventDefault();
    registerSecurityViolation(event.type);
  }

  function canFinishManually() {
    return state.questions.length > 0 &&
      state.answers.size === state.questions.length &&
      state.doubtful.size === 0;
  }

  function closeInstructionModal() {
    $('instruction-modal').hidden = true;
  }

  function setQuestionListVisible(visible) {
    const sidebar = $('exam-sidebar');
    const layout = $('exam-layout');
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    if (isMobile) {
      sidebar.classList.toggle('mobile-open', visible);
      return;
    }
    sidebar.classList.toggle('is-collapsed', !visible);
    layout.classList.toggle('list-hidden', !visible);
  }

  function toggleQuestionList() {
    const sidebar = $('exam-sidebar');
    const isMobile = window.matchMedia('(max-width: 820px)').matches;
    const visible = isMobile
      ? sidebar.classList.contains('mobile-open')
      : !sidebar.classList.contains('is-collapsed');
    setQuestionListVisible(!visible);
  }

  function updateTimerDisplay() {
    $('timer').textContent = formatTime(state.remainingSeconds);
    $('timer-box').classList.toggle('warning', state.remainingSeconds <= 60);
  }

  function startTimer() {
    window.clearInterval(state.timerId);
    const updateClock = () => {
      if (state.finished) return;
      if (isDeadlinePassed()) {
        submitExam(true);
        return;
      }
      state.remainingSeconds = Math.max(
        0,
        Math.ceil((Math.min(state.endTime, REMIDI_DEADLINE_AT) - Date.now()) / 1000)
      );
      updateTimerDisplay();
      if (state.remainingSeconds <= 0 && $('security-warning-modal').hidden) {
        submitExam(true);
      }
    };
    updateClock();
    if (!state.finished) state.timerId = window.setInterval(updateClock, 1000);
  }

  function showExam() {
    hero.hidden = true;
    contentGrid.hidden = true;
    examResults.hidden = true;
    examPanel.hidden = false;
    setQuestionListVisible(!window.matchMedia('(max-width: 820px)').matches);
  }

  function prepareSession() {
    if (isDeadlinePassed()) {
      showDeadlineClosedScreen();
      return false;
    }

    const pool = shuffle(questionBank);
    state.questions = pool.slice(0, questionsPerSession).map((question) => ({
      ...question,
      choices: shuffle(question.options.map((text, index) => ({
        text,
        correct: index === question.answer
      })))
    }));
    state.currentIndex = 0;
    state.answers = new Map();
    state.doubtful = new Set();
    state.finished = false;
    state.violationCount = 0;
    state.pendingWarningType = '';
    state.questionFontSize = 19;
    state.startedAt = Date.now();
    const secondsUntilDeadline = Math.max(
      0,
      Math.floor((REMIDI_DEADLINE_AT - state.startedAt) / 1000)
    );
    state.durationSeconds = Math.min(durationSecondsDefault, secondsUntilDeadline);
    state.endTime = Math.min(
      state.startedAt + state.durationSeconds * 1000,
      REMIDI_DEADLINE_AT
    );
    state.remainingSeconds = state.durationSeconds;
    awaySince = null;
    lastSecurityViolation = { type: '', at: 0 };
    return state.durationSeconds > 0;
  }

  function startExam() {
    if (isDeadlinePassed()) {
      showDeadlineClosedScreen();
      return;
    }
    if (!state.participant) return;
    activateBankForParticipant(state.participant);
    if (questionBank.length < questionsPerSession) {
      showToast('Bank soal belum mencukupi untuk memulai sesi.');
      return;
    }

    if (!prepareSession()) {
      showDeadlineClosedScreen();
      return;
    }
    $('start-confirm-modal').hidden = true;
    $('exam-participant').textContent =
      'Peserta: ' + state.participant.name + ' · Kelas ' + state.participant.classLabel;
    $('exam-course-label').textContent =
      'REMEDIAL ' + state.participant.subject.toUpperCase() + ' · KELAS ' + state.participant.classLabel;
    showExam();
    renderQuestion();
    persistSession();
    startTimer();
    examPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function restoreActiveSession() {
    const candidateKeys = [
      storagePrefix + '9a-informatika',
      storagePrefix + '9b-informatika',
      storagePrefix + '8b-informatika',
      storagePrefix + '7b-informatika',
      storagePrefix + '7b-kka',
      storagePrefix + '7a-tcp-kka',
      storagePrefix + '7a-icp-kka'
    ];
    let snapshot = null;

    for (const storageKey of candidateKeys) {
      snapshot = readSessionDraft(storageKey);
      if (snapshot) break;
    }

    if (!snapshot) return false;

    state.participant = snapshot.participant;
    activateBankForParticipant(state.participant);
    state.questions = snapshot.questions;
    state.currentIndex = snapshot.currentIndex;
    state.answers = new Map(snapshot.answers);
    state.doubtful = new Set(snapshot.doubtful);
    state.startedAt = snapshot.startedAt;
    state.endTime = Math.min(snapshot.endTime, REMIDI_DEADLINE_AT);
    state.durationSeconds = Math.min(
      snapshot.durationSeconds,
      Math.max(0, Math.floor((REMIDI_DEADLINE_AT - state.startedAt) / 1000))
    );
    state.remainingSeconds = Math.max(0, Math.ceil((state.endTime - Date.now()) / 1000));
    state.violationCount = Number.isInteger(snapshot.violationCount) && snapshot.violationCount >= 0
      ? snapshot.violationCount
      : 0;
    state.pendingWarningType = ['copy', 'cut', 'paste', 'tab'].includes(snapshot.pendingWarningType)
      ? snapshot.pendingWarningType
      : '';
    state.questionFontSize = Number.isFinite(snapshot.questionFontSize)
      ? Math.min(30, Math.max(16, snapshot.questionFontSize))
      : 19;
    state.finished = false;

    nameInput.value = state.participant.name;
    classSelect.value = state.participant.studentClass;
    updateSubjectOptions();
    trackSelect.value = state.participant.studentTrack || '';
    subjectSelect.value = state.participant.subject;
    $('exam-participant').textContent =
      'Peserta: ' + state.participant.name + ' · Kelas ' + state.participant.classLabel;
    $('exam-course-label').textContent =
      'REMEDIAL ' + state.participant.subject.toUpperCase() + ' · KELAS ' + state.participant.classLabel;

    showExam();
    $('instruction-modal').hidden = true;
    $('finish-modal').hidden = true;
    $('start-confirm-modal').hidden = true;
    $('security-warning-modal').hidden = true;
    renderQuestion();

    if (state.pendingWarningType) showSecurityWarning(state.pendingWarningType);
    if (isDeadlinePassed() || (state.remainingSeconds <= 0 && !state.pendingWarningType)) {
      submitExam(true);
    } else {
      startTimer();
      if (!state.pendingWarningType) showToast('Sesi sebelumnya berhasil dipulihkan. Lanjutkan dari soal terakhir.');
    }
    return true;
  }

  function updateExamProgress() {
    const total = state.questions.length;
    const answered = state.answers.size;
    const unanswered = total - answered;
    const doubtful = state.doubtful.size;
    const percent = total ? Math.round((answered / total) * 100) : 0;

    $('exam-progress-text').textContent = 'Terjawab ' + answered + ' dari ' + total;
    $('exam-progress-percent').textContent = percent + '%';
    $('exam-progress-fill').style.width = percent + '%';
    $('exam-answered-count').textContent = answered + '/' + total;
    $('count-answered').textContent = answered;
    $('count-unanswered').textContent = unanswered;
    $('count-doubt').textContent = doubtful;

    const canFinish = canFinishManually();
    $('finish-exam-button').disabled = !canFinish;
    $('finish-exam-hint').textContent = canFinish
      ? 'Semua soal sudah dijawab dan tidak ada tanda ragu-ragu.'
      : (unanswered > 0 && doubtful > 0
        ? 'Jawab ' + unanswered + ' soal yang kosong dan hapus ' + doubtful + ' tanda ragu-ragu.'
        : unanswered > 0
          ? 'Masih ada ' + unanswered + ' soal yang belum dijawab.'
          : 'Hapus tanda ragu-ragu pada ' + doubtful + ' soal.');
  }

  function renderQuestionNavigation() {
    const container = $('exam-question-nav');
    container.replaceChildren();
    state.questions.forEach((question, index) => {
      const button = document.createElement('button');
      const isCurrent = index === state.currentIndex;
      const isAnswered = state.answers.has(question.id);
      const isDoubtful = state.doubtful.has(question.id);
      button.type = 'button';
      button.className = 'question-nav-button';
      if (isAnswered) button.classList.add('answered');
      if (isDoubtful) button.classList.add('doubtful');
      if (isCurrent) button.classList.add('current');
      button.textContent = String(index + 1);
      button.setAttribute('aria-label',
        'Buka soal nomor ' + (index + 1) +
        (isAnswered ? ', sudah dijawab' : ', belum dijawab') +
        (isDoubtful ? ', ragu-ragu' : '')
      );
      button.setAttribute('aria-current', isCurrent ? 'step' : 'false');
      button.addEventListener('click', () => {
        state.currentIndex = index;
        renderQuestion();
        if (window.matchMedia('(max-width: 820px)').matches) {
          $('exam-sidebar').classList.remove('mobile-open');
          document.querySelector('.question-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      container.appendChild(button);
    });
  }

  function renderQuestion() {
    if (!state.questions.length || state.finished) return;
    const question = state.questions[state.currentIndex];
    if (!question) return;

    const selectedIndex = state.answers.get(question.id);
    $('exam-question-number').textContent =
      'SOAL ' + (state.currentIndex + 1) + ' DARI ' + state.questions.length;
    $('exam-question-topic').textContent = question.topic || 'INFORMATIKA';
    $('exam-question-text').textContent = question.question;
    $('exam-question-text').style.fontSize = state.questionFontSize + 'px';

    const optionsContainer = $('exam-options');
    optionsContainer.replaceChildren();
    question.choices.forEach((choice, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'exam-option' + (selectedIndex === index ? ' selected' : '');
      button.setAttribute('aria-pressed', selectedIndex === index ? 'true' : 'false');
      button.setAttribute('aria-label', 'Pilihan ' + String.fromCharCode(65 + index) + ': ' + choice.text);

      const letter = document.createElement('span');
      letter.className = 'exam-option-letter';
      letter.textContent = String.fromCharCode(65 + index);
      const text = document.createElement('span');
      text.className = 'exam-option-text';
      text.textContent = choice.text;
      button.append(letter, text);
      button.addEventListener('click', () => selectAnswer(question.id, index));
      optionsContainer.appendChild(button);
    });

    $('previous-question').disabled = state.currentIndex === 0;
    $('next-question').textContent = state.currentIndex === state.questions.length - 1
      ? 'Periksa & Selesaikan →'
      : 'Berikutnya →';
    $('next-question').disabled = false;

    const isDoubtful = state.doubtful.has(question.id);
    $('doubt-button').classList.toggle('active', isDoubtful);
    $('doubt-button').setAttribute('aria-pressed', isDoubtful ? 'true' : 'false');
    $('doubt-button').textContent = isDoubtful ? '⚑ Hapus Ragu-ragu' : '⚑ Ragu-ragu';

    updateExamProgress();
    renderQuestionNavigation();
    persistSession();
  }

  function selectAnswer(questionId, optionIndex) {
    if (state.finished || !questionId || optionIndex < 0 || optionIndex > 3) return;
    state.answers.set(questionId, optionIndex);
    renderQuestion();
  }

  function toggleDoubt() {
    const question = state.questions[state.currentIndex];
    if (!question || state.finished) return;
    if (state.doubtful.has(question.id)) state.doubtful.delete(question.id);
    else state.doubtful.add(question.id);
    renderQuestion();
  }

  function goNext() {
    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
      return;
    }
    requestFinish();
  }

  function goPrevious() {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  }

  function requestFinish() {
    if (!isExamActive()) return;
    const unanswered = state.questions.filter((question) => !state.answers.has(question.id));
    const doubtful = state.questions.filter((question) => state.doubtful.has(question.id));
    if (unanswered.length || doubtful.length) {
      const firstIncomplete = unanswered[0] || doubtful[0];
      state.currentIndex = state.questions.findIndex((question) => question.id === firstIncomplete.id);
      renderQuestion();
      if (window.matchMedia('(max-width: 820px)').matches) {
        $('exam-sidebar').classList.remove('mobile-open');
      }
      const messages = [];
      if (unanswered.length) messages.push(unanswered.length + ' soal belum dijawab');
      if (doubtful.length) messages.push(doubtful.length + ' soal masih ragu-ragu');
      showToast('Belum bisa selesai: ' + messages.join(' dan ') + '.');
      return;
    }
    $('finish-confirm-message').textContent =
      'Semua 40 soal sudah dijawab dan tidak ada tanda ragu-ragu. Akhiri remidi dan lihat hasilmu?';
    $('finish-modal').hidden = false;
    $('finish-cancel-button').focus();
  }

  function showReview() {
    const container = $('exam-review-list');
    container.replaceChildren();
    state.questions.forEach((question, index) => {
      const selectedIndex = state.answers.get(question.id);
      const selected = selectedIndex === undefined ? null : question.choices[selectedIndex];
      const correct = question.choices.find((choice) => choice.correct);
      const isCorrect = Boolean(selected && selected.correct);
      const details = document.createElement('details');
      details.className = 'exam-review-item ' + (isCorrect ? 'review-correct' : 'review-wrong');
      const summary = document.createElement('summary');
      summary.textContent = (index + 1) + '. ' + question.question;

      const content = document.createElement('div');
      content.className = 'exam-review-content';
      const yourAnswer = document.createElement('p');
      yourAnswer.textContent = 'Jawabanmu: ' + (selected ? selected.text : 'Tidak dijawab');
      const correctAnswer = document.createElement('p');
      correctAnswer.textContent = 'Jawaban benar: ' + correct.text;
      const explanation = document.createElement('p');
      explanation.textContent = question.explanation || 'Tidak ada pembahasan tambahan.';
      content.append(yourAnswer, correctAnswer, explanation);
      details.append(summary, content);
      container.appendChild(details);
    });
  }

  function sendResultToGoogleSheets(result) {
    const endpoint = String(config.googleAppsScriptUrl || '').trim();
    const status = $('sheet-sync-status');

    if (!endpoint) {
      status.hidden = false;
      status.textContent = 'URL Google Apps Script belum dikonfigurasi. Nilai hanya tersedia pada layar ini.';
      return;
    }

    if (!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec(?:\?.*)?$/.test(endpoint)) {
      status.hidden = false;
      status.textContent = 'URL Google Apps Script belum valid. Nilai hanya tersedia pada layar ini.';
      return;
    }

    const participant = state.participant;
    const sheetName = participant.studentClass === '7A_TCP_ICP'
      ? '7A KKA'
      : participant.studentClass + ' ' + participant.subject;

    status.hidden = false;
    status.textContent = 'Mengirim hasil ke sheet "' + sheetName + '" pada Google Spreadsheet…';

    const frameName = 'quizlab-remidi-submit-' + Date.now();
    const frame = document.createElement('iframe');
    frame.name = frameName;
    frame.title = 'Pengiriman hasil Remidi ASAS';
    frame.style.display = 'none';

    const form = document.createElement('form');
    form.method = 'POST';
    form.action = endpoint;
    form.target = frameName;
    form.style.display = 'none';

    const fields = {
      name: participant.name,
      studentClass: participant.studentClass,
      track: participant.studentTrack || '',
      subject: participant.subject,
      score: String(result.score),
      correct: String(result.correct),
      wrong: String(result.wrong),
      unanswered: String(result.unanswered),
      elapsedSeconds: String(result.elapsedSeconds),
      violations: String(result.violations),
      timeExpired: String(result.timeExpired),
      clientSubmittedAt: String(Date.now())
    };

    Object.entries(fields).forEach(([fieldName, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = fieldName;
      input.value = String(value);
      form.appendChild(input);
    });

    document.body.append(frame, form);

    try {
      form.submit();
      status.textContent =
        'Permintaan rekap sudah dikirim ke sheet "' + sheetName +
        '". Periksa Google Spreadsheet untuk memastikan baris hasil tercatat.';
    } catch (error) {
      status.textContent = 'Pengiriman hasil gagal dimulai. Nilai tetap tersedia pada layar ini.';
      console.error('QuizLab Remidi ASAS: gagal mengirim hasil ke Google Sheets.', error);
    } finally {
      form.remove();
      window.setTimeout(() => frame.remove(), 120000);
    }
  }

  function submitExam(timeExpired) {
    if (state.finished || !state.questions.length) return;
    if (!timeExpired && !canFinishManually()) {
      $('finish-modal').hidden = true;
      requestFinish();
      return;
    }

    state.finished = true;
    window.clearInterval(state.timerId);
    $('finish-modal').hidden = true;
    $('security-warning-modal').hidden = true;
    clearSessionDraft();

    const total = state.questions.length;
    const correctCount = state.questions.reduce((count, question) => {
      const selectedIndex = state.answers.get(question.id);
      return count + (selectedIndex !== undefined && question.choices[selectedIndex].correct ? 1 : 0);
    }, 0);
    const answeredCount = state.answers.size;
    const wrongCount = answeredCount - correctCount;
    const unansweredCount = total - answeredCount;
    const score = Math.round((correctCount / total) * 100);
    const elapsedSeconds = Math.max(0, Math.floor((Date.now() - state.startedAt) / 1000));

    const globalDeadlineReached = isDeadlinePassed();
    $('exam-result-heading').textContent = globalDeadlineReached
      ? 'Batas Remidi ASAS telah berakhir'
      : (timeExpired ? 'Waktu remedial habis' : 'Remidi selesai');
    $('exam-result-participant').textContent =
      state.participant.name + ' · Kelas ' + state.participant.classLabel + ' · ' + state.participant.subject;
    $('exam-final-score').textContent = String(score);
    $('exam-correct-count').textContent = String(correctCount);
    $('exam-wrong-count').textContent = String(wrongCount);
    $('exam-unanswered-count').textContent = String(unansweredCount);
    $('exam-time-used').textContent = formatTime(elapsedSeconds);
    $('exam-violation-count').textContent = String(state.violationCount);
    $('exam-result-note').textContent = globalDeadlineReached
      ? 'Batas akhir Remidi ASAS telah tercapai. Nilai dihitung dari jawaban yang tersimpan sampai Selasa, 15 Desember 2026 pukul 18.00 WIB.'
      : (timeExpired
        ? 'Waktu ujian habis. Nilai dihitung dari jawaban yang sudah tersimpan ketika timer mencapai nol.'
        : 'Nilai dihitung dari jumlah jawaban benar terhadap 40 soal yang dikerjakan.');
    updateBestScore(score);
    showReview();
    sendResultToGoogleSheets({
      score,
      correct: correctCount,
      wrong: wrongCount,
      unanswered: unansweredCount,
      elapsedSeconds,
      violations: state.violationCount,
      timeExpired
    });

    examPanel.hidden = true;
    examResults.hidden = false;
    examResults.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setQuestionFontSize(nextSize) {
    state.questionFontSize = Math.max(16, Math.min(30, nextSize));
    $('exam-question-text').style.fontSize = state.questionFontSize + 'px';
    persistSession();
  }

  function closeFinishModal() {
    $('finish-modal').hidden = true;
  }

  function restartRemidi() {
    window.clearInterval(state.timerId);
    clearSessionDraft();
    if (isDeadlinePassed()) {
      state.questions = [];
      state.answers.clear();
      state.doubtful.clear();
      state.finished = true;
      showDeadlineClosedScreen();
      examResults.hidden = true;
      return;
    }
    state.participant = null;
    state.questions = [];
    state.answers.clear();
    state.doubtful.clear();
    state.currentIndex = 0;
    state.finished = false;
    state.violationCount = 0;
    state.pendingWarningType = '';
    state.startedAt = 0;
    state.endTime = 0;
    state.remainingSeconds = durationSecondsDefault;
    awaySince = null;

    $('exam-results').hidden = true;
    examPanel.hidden = true;
    hero.hidden = false;
    contentGrid.hidden = false;
    $('security-warning-modal').hidden = true;
    $('instruction-modal').hidden = true;
    hideFormResult();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  startExamButton.addEventListener('click', () => {
    if (isDeadlinePassed()) {
      showDeadlineClosedScreen();
      return;
    }
    if (!state.participant) return;
    $('confirm-participant').textContent =
      state.participant.name + ' · Kelas ' + state.participant.classLabel + ' · ' + state.participant.subject;
    const secondsAvailable = Math.max(
      0,
      Math.floor((REMIDI_DEADLINE_AT - Date.now()) / 1000)
    );
    $('confirm-duration').textContent =
      formatTime(Math.min(durationSecondsDefault, secondsAvailable)) + ' (maksimum)';
    $('start-confirm-modal').hidden = false;
    $('start-confirm-cancel').focus();
  });
  $('start-confirm-cancel').addEventListener('click', () => {
    $('start-confirm-modal').hidden = true;
  });
  $('start-confirm-button').addEventListener('click', startExam);
  $('previous-question').addEventListener('click', goPrevious);
  $('next-question').addEventListener('click', goNext);
  $('doubt-button').addEventListener('click', toggleDoubt);
  $('finish-exam-button').addEventListener('click', requestFinish);
  $('finish-cancel-button').addEventListener('click', closeFinishModal);
  $('finish-submit-button').addEventListener('click', () => submitExam(false));
  $('restart-remidi').addEventListener('click', restartRemidi);

  $('info-button').addEventListener('click', () => { $('instruction-modal').hidden = false; });
  $('info-close-button').addEventListener('click', closeInstructionModal);
  $('info-understood-button').addEventListener('click', closeInstructionModal);
  $('instruction-modal').addEventListener('click', (event) => {
    if (event.target === $('instruction-modal')) closeInstructionModal();
  });
  $('finish-modal').addEventListener('click', (event) => {
    if (event.target === $('finish-modal')) closeFinishModal();
  });
  $('question-list-toggle').addEventListener('click', toggleQuestionList);
  $('list-close-button').addEventListener('click', () => setQuestionListVisible(false));
  $('font-smaller').addEventListener('click', () => setQuestionFontSize(state.questionFontSize - 2));
  $('font-larger').addEventListener('click', () => setQuestionFontSize(state.questionFontSize + 2));
  $('font-reset').addEventListener('click', () => setQuestionFontSize(19));
  $('security-warning-ack').addEventListener('click', acknowledgeSecurityWarning);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!$('instruction-modal').hidden) closeInstructionModal();
      if (!$('finish-modal').hidden) closeFinishModal();
      if (!$('start-confirm-modal').hidden) $('start-confirm-modal').hidden = true;
    }
    if (!isExamActive()) return;

    const key = event.key.toLowerCase();
    if (antiCheatEnabled && (event.ctrlKey || event.metaKey) && ['c', 'x', 'v'].includes(key)) {
      event.preventDefault();
      registerSecurityViolation(key === 'c' ? 'copy' : key === 'x' ? 'cut' : 'paste');
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (!$('instruction-modal').hidden || !$('finish-modal').hidden || !$('security-warning-modal').hidden) return;

    const active = document.activeElement;
    if (active && ['INPUT', 'SELECT', 'TEXTAREA'].includes(active.tagName)) return;

    if (['a', 'b', 'c', 'd'].includes(key)) {
      const index = key.charCodeAt(0) - 97;
      const question = state.questions[state.currentIndex];
      if (question && question.choices[index]) {
        event.preventDefault();
        selectAnswer(question.id, index);
      }
    } else if (key === 'arrowright') {
      event.preventDefault();
      goNext();
    } else if (key === 'arrowleft') {
      event.preventDefault();
      goPrevious();
    }
  });

  if (antiCheatEnabled) {
    ['copy', 'cut', 'paste'].forEach((eventName) => {
      document.addEventListener(eventName, handleClipboardAttempt, true);
    });
    document.addEventListener('contextmenu', (event) => {
      if (isExamActive()) event.preventDefault();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        beginAwayPeriod();
        persistSession();
      } else {
        endAwayPeriod();
      }
    });
    window.addEventListener('blur', beginAwayPeriod);
    window.addEventListener('focus', endAwayPeriod);
    window.addEventListener('pagehide', persistSession);
  }

  classSelect.addEventListener('change', updateSubjectOptions);
  subjectSelect.addEventListener('change', () => {
    $('subject-error').textContent = '';
    subjectSelect.removeAttribute('aria-invalid');
    hideFormResult();
  });
  trackSelect.addEventListener('change', () => {
    $('track-error').textContent = '';
    trackSelect.removeAttribute('aria-invalid');
    hideFormResult();
  });
  nameInput.addEventListener('input', () => {
    $('name-error').textContent = '';
    nameInput.removeAttribute('aria-invalid');
    hideFormResult();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (isDeadlinePassed()) {
      showDeadlineClosedScreen();
      return;
    }
    clearErrors();
    hideFormResult();

    const studentName = nameInput.value.trim().replace(/\s+/g, ' ');
    const studentClass = classSelect.value;
    const studentTrack = studentClass === '7A_TCP_ICP' ? trackSelect.value : '';
    const studentSubject = subjectSelect.value;
    let valid = true;

    if (!studentName) {
      $('name-error').textContent = 'Nama lengkap wajib diisi.';
      nameInput.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    if (!classSubjects[studentClass]) {
      $('class-error').textContent = 'Silakan pilih kelas.';
      classSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    const allowedSubjects = classSubjects[studentClass] || [];
    if (!allowedSubjects.includes(studentSubject)) {
      $('subject-error').textContent = 'Mata pelajaran tidak sesuai dengan kelas.';
      subjectSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    if (studentClass === '7A_TCP_ICP' && !['TCP', 'ICP'].includes(studentTrack)) {
      $('track-error').textContent = 'Silakan pilih program TCP atau ICP.';
      trackSelect.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    if (!valid) return;

    const participantClassLabel = studentClass === '7A_TCP_ICP'
      ? '7A ' + studentTrack
      : classLabels[studentClass];

    state.participant = {
      name: studentName,
      studentClass,
      studentTrack,
      classLabel: participantClassLabel,
      subject: studentSubject
    };

    activateBankForParticipant(state.participant);
    if (!questionBank.length) {
      setFormMessage(
        'Identitas berhasil diperiksa',
        studentName + ' · Kelas ' + participantClassLabel + ' · ' + studentSubject + '.',
        'Bank soal untuk pilihan ini belum diaktifkan. Bank Informatika tersedia untuk 9A, 9B, 8B, dan 7B; bank KKA tersedia untuk 7A dan 7B.',
        false
      );
      return;
    }
    if (questionBank.length < questionsPerSession) {
      setFormMessage(
        'Bank soal belum mencukupi',
        studentName + ' · Kelas ' + participantClassLabel + ' · ' + studentSubject + '.',
        'Bank soal belum mencapai jumlah yang dibutuhkan untuk satu sesi.',
        false
      );
      return;
    }
    setFormMessage(
      'Data peserta berhasil diperiksa',
      studentName + ' · Kelas ' + participantClassLabel + ' · ' + studentSubject + '.',
      'Bank soal berisi ' + questionBank.length + ' soal. Sistem akan memilih ' + questionsPerSession +
        ' soal secara acak. Durasi pengerjaan ' + Math.floor(durationSecondsDefault / 60) + ' menit.',
      true
    );
  });

  updateSubjectOptions();
  if (!restoreActiveSession()) {
    const best = getBestScore();
    $('exam-best-score').textContent = best ? best.score + '/100' : 'Belum ada';
  }
  startDeadlineCountdown();
})();